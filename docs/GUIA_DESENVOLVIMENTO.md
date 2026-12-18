# Guia de desenvolvimento e operação

Revisão documental: 29/11/2026. Trabalhar somente no repositório e Supabase originais. Baseline da aplicação a21cdef8. A reconciliação local anterior não equivale a homologação completa. Não alterar ambientes para produzir documentação.

## Estado vigente e limites — 11/12/2026

A reconciliação de main `2b83d7d` foi comprovada no corte de 11/12; os dois stashes foram preservados. Consultar [deploy e checkpoint](operacao/DEPLOY.md) antes de qualquer nova frente. As rotinas abaixo são referências para intervenções autorizadas, não um checklist a repetir nesta organização. Não executar fetch/pull, instalação, build, QA real, CI ou deploy apenas para confirmar o resultado histórico. Se houver uma necessidade nova de sincronização, verificar primeiro a árvore e preservar trabalho local.

## Identificação e retomada segura

A fotografia de continuidade de 23/11/2026 registra main/local/Vercel no SHA a21cdef8; o responsável confirmou acesso local com banco real. Projeto Supabase arvorefamilia, ref jimymkzejbhuseozunxl, região sa-east-1, URL https://jimymkzejbhuseozunxl.supabase.co; selecionar a organização correta. Vercel arvorefamilia, produção familiasouzabarros.com.br. A configuração e a execução atuais exigem verificação própria. [Fotografia preservada](historico/fontes_originais/branches/35f856e3/docs/STATUS_E_CONTINUIDADE.md).

**Governança da frente documental — 30/11/2026:** priorizar documentação antes da execução técnica ordinária. Usar conectores e VS Code manual quando necessário, sem depender de Codex. Não acionar CI, deploy, migrations/repair ou testes com dados reais para fins documentais. Comandos operacionais são referências para intervenções autorizadas, não ordens de execução. Conferir a governança vigente e os gates aplicáveis antes de qualquer publicação.


```powershell
Set-Location -LiteralPath 'C:\Users\Tulius\Documents\03 - Árvore Família\arvorefamilia'
git status --short --branch
git fetch origin
git branch -vv
git rev-list --left-right --count main...origin/main
```

Na verificação autorizada de sincronização, 0 0 indica alinhamento; demais casos exigem revisão. Não usar reset --hard, clean ou pull indiscriminado. Preservar .env.local e arquivos não rastreados. Confirmar Node/npm e projeto Supabase; não revelar chaves. Instalar npm.cmd ci; iniciar npm.cmd run dev. CI versionado usa Node 22; Vercel consultada usa Node 24.x. Conferir compatibilidade antes de atualizar runtime.

## Testes

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

Realizar QA manual por papel em ambiente isolado; não escrever dados reais ou disparar integração sem autorização. Build e smoke não comprovam autorização/privacidade. [QA](operacao/QA_MANUAL.md), [não regressão](operacao/REGRAS_DE_NAO_REGRESSAO.md), [diagnóstico](operacao/GUIA_CORRECAO_ERROS.md).

## Alterações e publicação

Verificar SHA e branch, mudança mínima, git diff --check, testes, backup e rollback. CI é acionado por push/PR na main; Vercel pode gerar previews em branches. Não abrir PR ou mesclar sem avaliar gatilhos e autorização. Não excluir branches vinculadas a domínios; a referência de novo.familiasouzabarros.com.br precisa ser preservada/reconciliada. Conferir publicação por SHA e ambiente. [Deploy](operacao/DEPLOY.md), [migrations](operacao/MIGRATIONS_SUPABASE.md). Nenhum deploy de Edge Function ou db push apenas por atualização documental.

## Backup e continuidade

Git/histórico, banco, Auth, Storage e configuração são artefatos distintos; armazenar em destino privado, criptografar dados pessoais, verificar checksums e restauração isolada. Não confundir inventário com backup. Registrar ID, data, commit, escopo, evidência, risco e rollback no controle oficial. Atualizar documento responsável e [roadmap](ROADMAP.md), não recriar contexto mestre por rodada.
