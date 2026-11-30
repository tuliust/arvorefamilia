# Documentação canônica — Árvore Família

Revisão documental: 29/11/2026. Baseline da aplicação a21cdef8e2be06a36135fdae0686a90f54d8d0b3. Esta estrutura substitui os guias ativos anteriores nesta branch de revisão; somente a adoção na main torna esta estrutura a referência principal. O histórico não constitui instrução vigente. Os contratos reunidos refletem fontes versionadas e confrontos parciais com código; não certificam todos os fluxos nem segurança de produção.

**Governança vigente em 29/11/2026:** execução somente por conectores; não acionar GitHub Actions, deploy, migrations/repair, reativação de executores ou testes com dados reais. Comandos operacionais deste documento são referências para futura execução autorizada, não ordens para executar agora.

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
