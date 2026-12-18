# Roadmap — ARVOREFAMILIA

**Atualização editorial: 30/11/2026.** Este documento não substitui o checklist vivo PROJETOS 2027, nem encerra ações por inferência. Consulte os IDs ARV na planilha oficial.

## Prioridade organizacional — 11/12/2026

O [checkpoint operacional](operacao/DEPLOY.md) registra a integração documental do PR #60 e a main `2b83d7d` reconciliada com Windows. A etapa diagnóstica não precisa ser refeita. Priorizar a organização dos documentos responsáveis, referências de backups e materiais existentes; manter os dois stashes e o acervo histórico. A publicação de `f8f302a` e a homologação funcional são independentes. Não abrir PR para main sem o gate de CI/CD, não alterar configurações de deploy nem retomar limpeza. Os IDs e critérios abaixo continuam dependentes do controle oficial; não marcar ações técnicas concluídas por esta revisão editorial.

## Baseline e restrições (histórico)

Main de referência a21cdef8; aplicação reconciliada localmente em 23/11/2026 com Supabase real, sem homologação completa de produção. A migration de setembro tornou historical-files privado; a leitura autenticada e o escopo de privacidade precisam de teste. Não reabrir tarefa de tornar privado como se não tivesse sido executada. A documentação anterior de setembro sobre consistência do primeiro acesso não comprova segurança de autorização. O domínio novo permanece dependente de uma referência de branch; não excluir sem reconciliar Vercel e GitHub.

## Sequência por ação

| ID | Escopo | Critério/condição |
|---|---|---|
| ARV-003/004/005/006 | Código, schema, RLS/Auth/Storage e Vercel | Evidência e revisão atual; sem alteração durante diagnóstico |
| ARV-009/010 | Plano de correções e backup | Classificar riscos; backup recuperável antes de escrita |
| ARV-011/012/021 | Correções, vínculos, privacidade, funções | Revisar e validar em sandbox; não executar ferramentas destrutivas |
| ARV-013 | Homologação | Typecheck, Vitest, build e E2E; QA autenticado e visual por papel |
| ARV-014 | Documentação | Preparação concluída e estrutura documental adotada via PR #55; revisão complementar em andamento; ARV-015 abrange integração técnica global |
| ARV-015/016/017 | Main, produção e branches | Revisão, CI, aprovação, rollback e domínios preservados |
| ARV-018 | Sincronização Windows | Verificar estado após integração, sem apagar trabalho local |
| ARV-019/020 | Backup definitivo e encerramento | Restauração verificada e critérios de aceite |

## Restrição de execução — histórico e gates preservados

Na frente documental priorizada em 30/11/2026, não acionar CI, deploy, migrations/repair ou testes sobre dados reais. Usar conectores e VS Code manual conforme necessidade; consultar governança vigente antes de retomar a execução técnica. ARV-015 depende de ARV-010, 011, 012, 013 e 014; ARV-016 depende da homologação e integração; ARV-017 depende de produção validada. Documentação organizada não encerra riscos, testes ou backups.

## Pendências funcionais

- Validar privacidade de imagens/PDF, URL assinada, abertura, download e falhas; não remover objetos sem inventário, consentimento e backup.
- Testar mapas desktop/mobile, gestos, filtros, onboarding, perfis gerenciados, revisão, timeline, curiosidades, fórum, calendário, notificações, exportação e módulos admin com fixtures e papéis autorizados.
- Validar Google Calendar API, OAuth consent, redirect e secrets, conectar/callback/sincronizar sem duplicar/desconectar em ambiente controlado.
- Validar IA, erros controlados e persistência de formatos históricos sem disparar consumo real não autorizado.
- Revisar RLS, funções SECURITY DEFINER, proteção contra senhas vazadas, índices/FKs e runtimes defensivos por evidência; não agir em massa para zerar avisos.

## Backlog recuperado e decisões de vigência

Revisão dos planos históricos de julho e setembro: preservar melhorias condicionais sem declará-las implementadas nem reabrir itens já resolvidos. Validar em QA as labels de calendário (nomes curtos, casamentos/falecimentos), o modal de pet, a compactação dos grupos, as labels dos atalhos de `/meus-dados` (a baseline ainda contém `Ajustar Meus Vínculos` e `Ajustar Fatos e Arquivos Históricos`), e eventual simplificação do layout. Alterar labels somente após aprovação do produto. O workspace administrativo já aparece na rota de edição de pessoa; validar o comportamento, não recriar. A migration de `person_visibility_settings` existe e foi relatada aplicada; verificar catálogo remoto, não reaplicar automaticamente. Avaliar consumo do catálogo persistido, aba/rascunho, tipos customizados, eventos first_map_access/first_login/onboarding_completed/profile_updated, destinatários e `variable_settings`; tratar diferenças reais como correção apenas após evidência e decisão. Conferir reforço de dados incompletos na revisão e casos de PDF, parentesco e IA no QA especializado. Os itens antigos e o estado histórico permanecem arquivados.

## Backlog de produto

Persistência do mural de memórias; favoritar/compartilhar descobertas; distância com coordenadas confiáveis; evolução do calendário; refactor gradual de runtimes e componentes estabilizados. Não confundir melhoria com correção comprovada.

## Regras de continuidade

Atualizar a ação existente e o registro correspondente na planilha, evidência por commit/teste. Não marcar fluxo aprovado por inspeção estática. [QA](operacao/QA_MANUAL.md), [guia de desenvolvimento](GUIA_DESENVOLVIMENTO.md), [segurança](SEGURANCA_E_PRIVACIDADE.md). [Plano anterior preservado](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/PLANO_PROXIMOS_PASSOS.md).
