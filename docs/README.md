# Documentação canônica — Árvore Família

> **Navegação vigente — 10/12/2026.** O fechamento da organização de 10/12 encontra-se em [operação e deploy](operacao/DEPLOY.md). Usar o [guia de desenvolvimento](GUIA_DESENVOLVIMENTO.md) para procedimentos, o [roadmap](ROADMAP.md) para planejamento e o histórico para evidências datadas. Não tratar os checkpoints anteriores como fila atual nem inferir homologação pela sincronização.

> **Ciclo reduzido — 05/12/2026.** Para execução atual, consultar o [checkpoint no README](../README.md#ciclo-reduzido-projetos-2027--checkpoint-05122026) e o [plano central vigente](https://github.com/tuliust/projetos2027-automation/blob/main/RETOMADA.md). As revisões, baselines e roadmaps abaixo permanecem referências históricas e temáticas; não são ordens para retomar escopo ampliado. Candidato de segurança auditado no lockfile, com validação Windows e aceite pendentes. Sem alterações de banco ou produção nesta rodada.

Revisão documental: 29/11/2026. Baseline da aplicação a21cdef8e2be06a36135fdae0686a90f54d8d0b3. A estrutura temática foi adotada na main pelo [merge documental #55](https://github.com/tuliust/arvorefamilia/pull/55), confirmado no commit c30d446814481db346a302a99899bb4aa72e410a em 30/11/2026. Esta revisão complementar não constitui nova homologação. O histórico não constitui instrução vigente. Os contratos reunidos refletem fontes versionadas e confrontos parciais com código; não certificam todos os fluxos nem segurança de produção.

**Governança da frente documental — 30/11/2026:** priorizar documentação antes da execução técnica ordinária. Usar conectores e VS Code manual quando necessário, sem depender de Codex. Não acionar CI, deploy, migrations/repair ou testes com dados reais para fins documentais. Comandos operacionais são referências para intervenções autorizadas, não ordens de execução. Conferir a governança vigente e os gates aplicáveis antes de qualquer publicação.

## Índice por responsabilidade

| Documento | Responsabilidade |
|---|---|
| [PRODUTO_E_ESTRATEGIA.md](PRODUTO_E_ESTRATEGIA.md) | Objetivos e modelo de domínio |
| [ARQUITETURA_TECNICA.md](ARQUITETURA_TECNICA.md) | Stack, rotas, guards, componentes técnicos e runtimes |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | UX, layout e componentes |
| [BANCO_DE_DADOS.md](BANCO_DE_DADOS.md) | Modelo, migrations e integridade |
| [ARVORE_E_RELACIONAMENTOS.md](ARVORE_E_RELACIONAMENTOS.md) | Árvore, filtros, conectores e semântica conjugal |
| [PERFIS_E_VINCULOS.md](PERFIS_E_VINCULOS.md) | Perfis, onboarding, responsáveis e revisão |
| [FUNCIONALIDADES_E_MODULOS.md](FUNCIONALIDADES_E_MODULOS.md) | Colaboração, curiosidades, calendário e arquivos |
| [PAINEL_ADMINISTRATIVO.md](PAINEL_ADMINISTRATIVO.md) | Módulos administrativos e publicação editorial |
| [INTEGRACOES_E_IA.md](INTEGRACOES_E_IA.md) | Google, IA e notificações |
| [SEGURANCA_E_PRIVACIDADE.md](SEGURANCA_E_PRIVACIDADE.md) | Autorização, Storage e limites operacionais |
| [GUIA_DESENVOLVIMENTO.md](GUIA_DESENVOLVIMENTO.md) | Retomada, testes e publicação controlada |
| [ROADMAP.md](ROADMAP.md) | Pendências e critérios de aceite |

## Operação especializada

- [Deploy](operacao/DEPLOY.md): checklist e release autorizado.
- [Migrations](operacao/MIGRATIONS_SUPABASE.md): contratos SQL e Edge Functions.
- [Storage](operacao/STORAGE_MAINTENANCE.md): procedimentos e proteção de objetos.
- [QA manual](operacao/QA_MANUAL.md), [Não regressão](operacao/REGRAS_DE_NAO_REGRESSAO.md), [Correção de erros](operacao/GUIA_CORRECAO_ERROS.md): critérios e diagnóstico especializado.
- [Atribuições](ATTRIBUTIONS.md), [guidelines](../guidelines/Guidelines.md).
- [Histórico](historico/README.md), [auditoria e mapa de fontes](../AUDITORIA_E_MAPA.md).

## Instruções permanentes para agentes e desenvolvedores

1. Identificar projeto, ref, SHA e ambiente. Antes de mudar arquivos locais, git status; preservar mudanças existentes. Não misturar Sua Família com este produto.
2. Ler o documento responsável pelo tema, as regras de segurança e QA. Decisão expressamente aprovada define requisito; código demonstra implementação; catálogo Supabase demonstra configuração; Vercel demonstra publicação; planilha PROJETOS 2027 é a fonte viva de ações/riscos/homologação.
3. Classificar afirmações: requisito documentado, implementação observada, configuração observada, teste executado, candidato, pendência ou histórico. Não promover hipótese a fato. Resolver contradições por fonte e data.
4. Não reexecutar migrations, seeds, repair, resets, operações administrativas destrutivas, disparos, OAuth/IA real ou deploy sem gates e autorização pertinente. Nunca incluir dados pessoais, dumps ou segredos em documentação pública.
5. Registrar alteração, testes, risco, backup/rollback e ID operacional. Atualizar o documento canônico existente e referências cruzadas; não criar novo guia mestre por rodada. Preservar decisões substituídas no histórico; não apagar fontes sem verificar cobertura.
6. Antes de encerrar, verificar referências, diff, testes pertinentes e planilha. Concluir ARV-014 quando a preparação documental estiver atualizada e o histórico preservado conforme critério oficial; registrar cobertura e limites. A adoção na main é ARV-015, sujeita aos seus próprios gates, e não deve ser confundida com conclusão da preparação. [Roadmap](ROADMAP.md) não substitui planilha.

## Abertura de uma frente

> Frente: [objetivo]. Identificar SHA e ambiente de ArvoreFamilia, consultar este índice, contratos pertinentes e evidências. Delimitar requisitos, implementação observada, divergências, riscos e critérios de aceite. Não confundir este sistema familiar com a landing Sua Família. Preservar dados familiares, privacidade, decisões aprovadas e referências de domínio.

## Encerramento de uma frente

> Conferir diff, SHA, resultados efetivos e limites dos testes. Atualizar os documentos temáticos responsáveis e o roadmap quando necessário, preservar decisões superadas no histórico, registrar os IDs pertinentes no controle operacional. Separar preparação documental, integração, publicação e homologação. Informar próxima ação; não criar novo guia mestre por rodada.

## Integração documental sem publicação — 30/11/2026

A regra temporária `git.deploymentEnabled.main: false` em `vercel.json` destina-se exclusivamente a permitir a adoção dos documentos na main sem deployment automático. Não modifica o aplicativo publicado nem autoriza desativar proteções, alterar dados ou efetuar release. Antes da próxima publicação técnica autorizada, após reconciliação, build, QA e rollback, remover apenas a entrada `main: false` em revisão explícita; preservar outras regras. A publicação técnica não é parte do aceite documental. Conferir estado efetivo da Vercel por SHA e registrar evidência.
