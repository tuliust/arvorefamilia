import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { timingSafeEqual } from 'node:crypto';
import { stripTypeScriptTypes } from 'node:module';
const root = new URL('./', import.meta.url);
async function invoke(file, {secret='fixture-secret',method='POST',header,missingService=false,rpcError=false}={}) {
  let handler, calls=0, clients=0;
  const env={SUPABASE_URL:'http://invalid.local',SUPABASE_SERVICE_ROLE_KEY:'fixture-only',SITE_SETTINGS_CRON_SECRET:secret};
  if (missingService) delete env.SUPABASE_SERVICE_ROLE_KEY;
  const context=vm.createContext({Request,Response,TextEncoder,console:{error(){}},Deno:{env:{get:k=>env[k]},serve:h=>handler=h}});
  const src=stripTypeScriptTypes(fs.readFileSync(new URL(file,root),'utf8'));
  const mod=new vm.SourceTextModule(src,{context});
  await mod.link(async spec=>{
    if(spec==='node:crypto')return new vm.SyntheticModule(['timingSafeEqual'],function(){this.setExport('timingSafeEqual',timingSafeEqual)},{context});
    if(spec==='https://esm.sh/@supabase/supabase-js@2')return new vm.SyntheticModule(['createClient'],function(){this.setExport('createClient',()=>{clients++;return {rpc:async name=>{calls++;assert.equal(name,'publish_due_site_visual_settings');return rpcError?{data:null,error:{message:'fixture rpc failure'}}:{data:{published:1},error:null}}}})},{context});
    throw Error('Unexpected import: '+spec);
  });
  await mod.evaluate();
  const response=await handler(new Request('http://invalid.local/',{method,headers:header===undefined?{}:{'x-cron-secret':header}}));
  return {status:response.status,calls,clients,body:await response.json()};
}
const cases=[
 ['GET rejected',{method:'GET'},405,0],
 ['missing service',{missingService:true},500,0],
 ['missing secret',{secret:null},503,0],
 ['empty secret',{secret:''},503,0],
 ['whitespace secret',{secret:'   '},503,0],
 ['missing header',{},401,0],
 ['wrong length',{header:'x'},401,0],
 ['wrong equal length',{header:'fixture-secreu'},401,0],
 ['valid secret',{header:'fixture-secret'},200,1],
 ['RPC error',{header:'fixture-secret',rpcError:true},500,1],
 ['no accidental trim',{secret:' fixture-secret ',header:'fixture-secret'},401,0]
];
for (const [name,options,status,calls] of cases) { const r=await invoke('../../../supabase/functions/publish-scheduled-site-settings/index.ts',options); assert.equal(r.status,status,name);assert.equal(r.calls,calls,name);assert.equal(r.clients,calls,name);console.log('PASS',name); }
const baseline=await invoke('baseline.ts',{secret:''});assert.equal(baseline.calls,1);console.log('PASS baseline reproduces missing-secret condition in mock only');
console.log('12/12 fixture groups PASS; no real network, data or RPC');
