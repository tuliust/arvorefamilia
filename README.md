# Árvore Família

Website familiar da Família Souza Barros: árvore genealógica, perfis, relacionamentos, acervo histórico, calendário, colaboração e gestão administrativa. Projeto independente de Sua Família. React/TypeScript/Vite, Supabase Postgres/Auth/Storage/Edge Functions, Vercel; Vitest e Playwright.

## Começar

Acesse o [índice canônico e instruções permanentes](docs/README.md). Consulte [produto](docs/PRODUTO_E_ESTRATEGIA.md), [arquitetura](docs/ARQUITETURA_TECNICA.md), [banco](docs/BANCO_DE_DADOS.md), [segurança](docs/SEGURANCA_E_PRIVACIDADE.md) e [roadmap](docs/ROADMAP.md). [Auditoria e fontes](AUDITORIA_E_MAPA.md) e [histórico](docs/historico/README.md) preservam a evolução.

## Estado de continuidade — 11/12/2026

O [checkpoint operacional vigente](docs/operacao/DEPLOY.md) registra o alinhamento de main em `2b83d7d` no corte de 11/12. A publicação anterior e o aceite funcional são evidências independentes. Não repetir sincronizações já comprovadas, acionar CI ou publicar apenas para atualizar documentação. Preservar stashes, histórico e backups; limpeza suspensa.

## Desenvolvimento local

No diretório local existente (referência de retomada C:\Users\Tulius\Documents\03 - Árvore Família\arvorefamilia), verificar estado antes de sincronizar. Não substituir o projeto real ou dados familiares por mocks. A instalação requer Node/npm compatíveis com o projeto. O CI versionado usa Node 22; o ambiente de referência Vercel usa Node 24.x. Confirmar as versões do ambiente local.

```powershell
git status --short --branch
git fetch origin
git rev-list --left-right --count main...origin/main
npm.cmd ci
npm.cmd run dev
```

Configurar .env.local com VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY do projeto correto. Nunca publicar valores de credenciais, service-role keys ou segredos de IA. URL local usual: http://localhost:5173/. Veja [guia de desenvolvimento](docs/GUIA_DESENVOLVIMENTO.md) para testes e restrições.

## Rotas e ambientes

- Árvore: /mapa-familiar, /mapa-familiar-horizontal e /linha-geracional.
- Perfil/conta: /meus-dados, /meus-vinculos; /minha-arvore/editar é compatibilidade protegida com redirect.
- Administração: /admin; ferramentas destrutivas permanecem desativadas.
- Produção de referência: https://familiasouzabarros.com.br. O subdomínio novo tem vínculo independente e não deve ser alterado por limpeza documental.

## Validação e publicação

**Governança da frente documental — 30/11/2026:** priorizar documentação antes da execução técnica ordinária. Usar conectores e VS Code manual quando necessário, sem depender de Codex. Não acionar CI, deploy, migrations/repair ou testes com dados reais para fins documentais. Comandos operacionais são referências para intervenções autorizadas, não ordens de execução. Conferir a governança vigente e os gates aplicáveis antes de qualquer publicação.


```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

Não fazer push/merge na main automaticamente: pode disparar publicação. Não executar migrations ou funções por conveniência. Consultar [deploy](docs/operacao/DEPLOY.md), [QA](docs/operacao/QA_MANUAL.md) e [atribuições](docs/ATTRIBUTIONS.md). Alterações documentais não constituem homologação do aplicativo.

## Histórico — ciclo reduzido PROJETOS 2027, 05/12/2026

Registro histórico daquele candidato, não fila de execução vigente. Naquele corte, a branch candidata continha estabilização seletiva; a main e produção ainda não haviam sido atualizadas por aquele candidato. Evidência local anterior: 58/58 testes, typecheck e build aprovados; audit produção 0/completo 1. Candidato final: override escopado de tar 8.1.3 no Tailwind oxide, lockfile resolvido e audit completo zero em sandbox (sem scripts). Naquele corte, a validação prevista no Windows incluía npm ci, auditorias, typecheck, testes e build, sem configuração de produção. A compatibilidade da mudança maior de tar ainda precisava ser confirmada. REG-241 restante, D9, homologação integrada e reconciliação de Storage estavam pendentes naquele corte. Nenhuma migration havia sido aplicada.
