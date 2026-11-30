# Painel administrativo e publicação editorial

**Revisão editorial:** 29/11/2026. Gestão de pessoas, aprovações, responsáveis, conteúdo e configurações públicas. A execução de agendamentos e alterações privilegiadas requer autorização, testes e controle de publicação; não executar operações reais para validar documentos.

Blocos agrupados por responsabilidade; fontes versionadas identificadas ao final de cada seção. Regras históricas devem ser verificadas contra código e requisitos aprovados; este documento não comprova homologação. Consulte [auditoria](../AUDITORIA_E_MAPA.md).

**Governança vigente em 29/11/2026:** execução somente por conectores; não acionar GitHub Actions, deploy, migrations/repair, reativação de executores ou testes com dados reais. Comandos operacionais deste documento são referências para futura execução autorizada, não ordens para executar agora.

## Módulos e fluxos administrativos

### Pessoas e perfil administrativo

A área administrativa de pessoas deve permitir manutenção controlada de cadastros, respeitando validações e evitando inconsistências nos vínculos.

Validações de vínculo conjugal e status inferido estão documentadas em `ARVORE_E_RELACIONAMENTOS.md`.

Regras:

- não duplicar pessoas sem confirmação;
- validar campos essenciais;
- preservar relações existentes;
- refletir mudanças nas telas de membro após atualização.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Header administrativo

#### Admin mobile

No dashboard administrativo mobile:

- os quatro cards superiores devem compartilhar a mesma estrutura visual;
- `Membros` e `Relações` mantêm seus títulos;
- `Solicitações de Aprovação` deve usar label compacto `Solicitações`;
- `Responsáveis por Usuários` deve usar label compacto `Responsáveis`;
- ícones, título, alinhamento e formatação desses cards devem permanecer equivalentes entre si.

Nas rotas `/admin/*`, o header global deve ser reduzido para navegação essencial:

- `Painel Administrativo`, com seta de retorno para `/admin`;
- `Principal`, sem seta, apontando para a experiência principal;
- menu do usuário.

Botões como `Membros`, `Conteúdo` e `Responsáveis` não devem aparecer no header global administrativo. Essas entradas devem ficar em cards, menus ou páginas internas quando forem necessárias.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Admin dashboard e aprovações

Rotas principais:

- `/admin`;
- `/admin/dashboard`;
- `/aprovacoes`;
- `/admin/aprovacoes`.

Regras:

- os cards superiores do dashboard devem exibir os números principais sem subtítulos redundantes;
- o card `Relações` deve exibir a contagem total de relacionamentos;
- o card `Solicitações de Aprovações` deve levar para a página de aprovações;
- a página de aprovações concentra solicitações de novos usuários, edições de vínculos e demais revisões pendentes quando implementadas;
- o convite por WhatsApp não deve envolver o código final com asteriscos;
- a ação rápida `Conteúdo de Pessoas` deve aparecer como `Textos automáticos`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### `/admin/home`

A página de configurações públicas deve permitir salvar alterações nas abas depois do carregamento das configurações.

Não regressão mínima:

- botão de salvar visível quando houver alterações aplicáveis;
- toast `Aguarde o carregamento das configurações antes de salvar.` não deve bloquear salvamento depois que os dados carregarem;
- configurações salvas devem persistir após recarregar.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### `/admin/responsaveis`

Rota principal: `/admin/responsaveis`.

Regras:

- `Solicitações de administração` deve aparecer acima de `Perfis legados e crianças`;
- a seção de solicitações deve ficar oculta quando não houver solicitações pendentes;
- `Perfis legados e crianças` deve listar pessoas falecidas e crianças até 10 anos;
- a listagem deve ficar em ordem alfabética, independentemente de já existir responsável;
- deve haver campo de busca e filtro acima do primeiro item;
- pessoas falecidas devem usar ícone de cruz, não caveira;
- cards não devem exibir texto instrucional longo mandando usar formulário externo;
- o seletor inline de responsável deve listar pessoas da tabela `pessoas`, não apenas usuários autenticados;
- vínculos pessoa-a-pessoa de responsáveis devem usar `person_responsible_links`;
- badges devem pluralizar corretamente: `1 responsável`, `2 responsáveis`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Administração de dúvidas

Rota principal: `/admin/duvidas`.

Regras atuais:

- a rota usa a versão refinada `AdminDuvidasRefined`;
- slugs técnicos não devem aparecer nos cards de listagem de categorias ou perguntas;
- `Perguntas e respostas` deve ficar como título da seção em linha superior;
- busca, categoria e status devem aparecer na linha de filtros abaixo do título;
- ações de pergunta devem usar apenas ícones, mantendo `title` e `aria-label`;
- pergunta e resposta devem usar a largura horizontal disponível do card.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Histórico administrativo de atividades

Rota principal: `/admin/atividades`.

Regras atuais:

- filtro de ator deve usar label `Autor` e placeholder `Nome`;
- filtro de entidade afetada deve usar label `Usuário`;
- o botão `Limpar` zera apenas a lista local exibida em tela, sem apagar registros do banco;
- após limpar, apenas novas atividades geradas depois daquele momento devem voltar a aparecer para o usuário local;
- o cabeçalho da tabela deve usar `Autor`;
- a coluna de autor deve exibir primeiro e segundo nome quando possível;
- a coluna `Atividade` não deve repetir subtítulo de entidade abaixo do título da ação;
- a coluna `Resumo` deve usar o resumo legível como texto principal e corrigir termos sem acento quando conhecidos, como `mae` para `mãe`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Gestão de conteúdo de pessoas

Rota principal: `/admin/gestao-conteudo-pessoas`.

A página de gestão de conteúdo de pessoas deve lidar de forma defensiva com a ausência da tabela `person_visibility_settings` no ambiente remoto, usando defaults locais para evitar quebra de carregamento. A migration `20260625122000_create_person_visibility_settings.sql` está na baseline; a referência de setembro registra aplicação remota. Confirmar estado efetivo antes de intervenção; não recriar ou reaplicar por causa do fallback.

Todos os textos visíveis da página devem preservar acentuação correta em UTF-8, incluindo `Gestão`, `Conteúdo`, `Geração`, `páginas`, `Árvore`, `históricos`, `Calendário`, `Fórum`, `sensíveis`, `automáticos`, `Título` e `básica`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Admin notificações e relacionamentos

Rotas principais:

- `/admin/notificacoes`;
- `/admin/relacionamentos`.

O contrato detalhado do catálogo e dispatch está em [Integrações e IA](INTEGRACOES_E_IA.md). A existência de tipo/template no catálogo não comprova entrega; manter neste documento somente a experiência administrativa e suas regras complementares.

Regras de notificações:

- todas as abas de `/admin/notificacoes` devem exibir canais, tipos, status, disponibilidade, frequência e categorias em linguagem humana;
- não exibir slugs crus como texto principal de leitura;
- títulos, labels e badges devem iniciar com maiúscula quando aplicável;
- cards principais da visão geral devem priorizar legibilidade dos números e reduzir excesso visual nos títulos;
- a aba ativa deve ser preservada quando o admin troca de aba do navegador, recarrega ou a página remonta;
- rascunhos locais da aba `Configuração` podem ser preservados em `localStorage` antes do salvamento final;
- o salvamento final deve continuar persistindo no Supabase.

#### `/admin/notificacoes` — aba Configuração

A aba `Configuração` permite ajustar o comportamento administrativo do catálogo de notificações sem alterar diretamente código de constantes.

Regras atuais:

- deve haver botão `Salvar` para persistir frequência, conteúdo, canais, destinatários, status, variáveis, regras de variáveis e tipos personalizados;
- deve haver botão `Novo tipo` para criar definição administrativa customizada com template inicial;
- cada tipo deve permitir status `Ativo` ou `Inativo`;
- o campo `Texto curto` não deve ser exibido nessa aba quando o contrato visual pedir foco em título, texto e CTA;
- variáveis customizadas podem ser criadas pelo botão `+` e normalizadas para o formato `{{nome_da_variavel}}`;
- clicar em uma variável deve inserir o token no cursor do campo ativo ou substituir a seleção atual;
- `{{nome}}` deve inserir `{{nome_curto}}` e `{{nome_autor}}` deve inserir `{{nome_autor_curto}}` para preservar mensagens compactas;
- `Textarea` precisa aceitar `ref` para manter foco, seleção e reposicionamento do cursor;
- a área `Editar regras das variáveis` deve permitir configurar origem, valor/fallback, link considerado e formato de data;
- a variável `{{link}}`, quando configurada com valor fixo, deve atualizar o `defaultLink` do template/tipo salvo;
- variáveis de data podem usar formato curto, longo, relativo ou personalizado;
- falhas de carregamento ou salvamento devem usar `toast`/mensagem não bloqueante e não quebrar as demais abas.

Destinatários:

- `Usuário do gatilho` deve abrir uma configuração de eventos;
- os eventos disponíveis devem incluir `Primeiro acesso ao mapa familiar`, `Primeiro login`, `Conclusão do primeiro acesso` e `Atualização própria de perfil`;
- `Primeiro acesso ao mapa familiar` representa o evento já implementado;
- `Primeiro login`, `Conclusão do primeiro acesso` e `Atualização própria de perfil` representam regras preparadas até que os fluxos reais sejam conectados;
- `Usuários específicos` deve continuar abrindo lista de usuários e gravando seleção múltipla;
- `Familiares próximos` deve permanecer disponível para fluxos que consigam resolver pessoa/usuário do contexto.

Tipos personalizados:

- um novo tipo pode nascer com nome temporário `Nova notificação N`;
- depois que o admin preenche o campo `Título`, esse título deve ser usado como nome administrativo exibido no seletor;
- ao salvar, o título deve ser persistido no tipo e no template customizado;
- o catálogo persistido não deve depender apenas dos arrays de `src/app/constants/adminNotificationCatalog.ts`.

Não regressão mínima:

- carregar configuração persistida sem duplicar tipos customizados;
- salvar alterações e recarregar a página confirmando persistência;
- inserir variável no meio do texto, no fim do texto e substituindo uma seleção;
- criar novo tipo e confirmar que ele aparece no seletor pelo título editado;
- alternar `Ativo/Inativo` sem perder conteúdo editado;
- selecionar `Usuário do gatilho` e confirmar que aparece a configuração de eventos;
- selecionar `Usuários específicos` e confirmar que aparece a lista de usuários;
- editar `{{link}}` e confirmar que a regra é salva;
- trocar de aba do navegador e confirmar que a aba `Configuração` e o rascunho continuam preservados.

Regras de relacionamentos:

- os cards `Total de Relacionamentos`, `Casamentos` e `Filiações` funcionam como filtros da listagem;
- a busca abaixo dos cards deve aceitar nomes de pessoas e exibir sugestões conforme caracteres digitados;
- cards de casamento devem exibir `Casamento`, não `Tipo: casamento`;
- cards de filiação devem exibir `Pai`, `Mãe` ou `Filho` com capitalização correta;
- classificações legadas `sangue` e `adotivo` não devem aparecer na interface de listagem nem em aprovações, embora o campo técnico possa continuar existindo para compatibilidade futura.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

## Configurações públicas, publicação e agendamento

### Arquivos principais

| Arquivo | Função |
|---|---|
| `src/app/pages/admin/AdminHomeSettings.tsx` | Interface administrativa de configurações públicas, histórico e visualização detalhada de alterações. |
| `src/app/pages/admin/AdminHomeSettingsWithSaveBar.tsx` | Wrapper/composição atual com barra ou ação de salvar quando aplicável. |
| `src/app/services/siteVisualSettingsService.ts` | Leitura, normalização, salvamento, rascunho, publicação e diff. |
| `src/app/services/siteVisualSettingsAuditService.ts` | Listagem e criação de registros de auditoria. |
| `src/app/services/siteVisualSettingsAuditDiffService.ts` | Cliente RPC para consultar diferenças campo a campo por registro de auditoria. |
| `src/app/hooks/useSiteVisualSettings.ts` | Hook compartilhado para páginas públicas consumirem o tema. |
| `src/app/components/public/PublicThemeFrame.tsx` | Frame visual público reutilizável. |
| `src/app/pages/Entrar.tsx` | Tela pública de entrada e primeiro acesso. |
| `src/app/pages/Duvidas.tsx` | Central pública de dúvidas usando o tema público. |
| `src/app/pages/legal/PublicLegalDocumentPage.tsx` | Layout temático de `/termos` e `/privacidade`. |
| `supabase/functions/publish-scheduled-site-settings/index.ts` | Edge Function chamada pelo scheduler. |
| `.github/workflows/publish-scheduled-site-settings.yml` | Cron GitHub Actions para acionar a Edge Function. |

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Páginas públicas tematizadas

| Rota | Status |
|---|---|
| `/entrar` | Usa configurações públicas de identidade, texto, logo, fundo, links e SEO. |
| `/termos` | Usa layout público temático e links públicos. |
| `/privacidade` | Usa layout público temático e links públicos. |
| `/duvidas` | Usa `PublicThemeFrame`, background configurável e rodapé público. |

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Banco de dados

#### Tabela principal

`public.site_visual_settings`

Contém a versão publicada e, quando houver, o rascunho/agendamento.

Campos operacionais relevantes:

- `publication_status`: `published`, `draft` ou `scheduled`;
- `draft_payload`: JSON com a versão preparada para publicação;
- `scheduled_publish_at`: data/hora prevista para publicação;
- `last_published_at`: data/hora da última publicação;
- `last_published_by`: usuário que publicou manualmente, quando aplicável.

#### Tabela de auditoria

`public.site_visual_settings_audit`

Registra ações administrativas:

- `created`;
- `updated`;
- `published`;
- `scheduled`;
- `draft_saved`;
- `restored`.

#### Diff detalhado da auditoria

A função SQL:

```sql
public.get_site_visual_settings_audit_changes(audit_record_id uuid)
```

Retorna, para um registro de auditoria específico:

- `field_key`;
- `field_label`;
- `previous_value`;
- `next_value`.

Ela compara `previous_payload` e `next_payload`, filtra apenas campos realmente alterados e só retorna dados para usuários administradores autenticados.

Cliente frontend:

```text
src/app/services/siteVisualSettingsAuditDiffService.ts
```

Uso na interface:

```text
/admin/home > Histórico > Ver alterações
```

A abertura mostra tabela campo a campo com coluna `Antes` e `Depois` para o registro selecionado.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Salvamento de alterações

A página deve permitir salvar alterações depois que as configurações terminarem de carregar.

Regras:

- o botão ou barra de salvar deve estar disponível nas abas quando houver alteração aplicável;
- o toast `Aguarde o carregamento das configurações antes de salvar.` só pode bloquear ações enquanto o carregamento realmente estiver pendente;
- depois do carregamento, o salvamento deve chamar o serviço correto e persistir os campos alterados;
- salvar não deve quebrar rascunho, publicação manual ou agendamento;
- estados de carregamento devem evitar clique duplo e feedback deve ser exibido por `toast`.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Publicação manual

Fluxo:

1. Admin altera campos em `/admin/home`.
2. Admin clica em `Publicar agora`.
3. `saveSiteVisualSettings()` grava os campos na tabela principal.
4. `draft_payload` e `scheduled_publish_at` são limpos.
5. `publication_status` volta para `published`.
6. Auditoria é registrada.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Rascunho

Fluxo:

1. Admin altera campos em `/admin/home`.
2. Admin clica em `Salvar rascunho`.
3. `saveSiteVisualSettingsDraft()` grava os campos em `draft_payload`.
4. A versão pública não muda.
5. O comparativo `publicado x rascunho` passa a exibir diferenças.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Agendamento

Fluxo:

1. Admin altera campos em `/admin/home`.
2. Admin define data/hora.
3. Admin clica em `Agendar`.
4. `scheduleSiteVisualSettingsPublication()` grava `publication_status = scheduled`, `draft_payload` e `scheduled_publish_at`.
5. A versão pública não muda até a publicação ser executada.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Execução de publicações vencidas

A função SQL:

```sql
public.publish_due_site_visual_settings()
```

Executa a publicação se:

- `publication_status = 'scheduled'`;
- `scheduled_publish_at <= now()`;
- `draft_payload` não está vazio.

Ela publica o rascunho, limpa o agendamento, registra auditoria e retorna status da operação.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Edge Function

A Edge Function `publish-scheduled-site-settings` chama a RPC acima usando a service role.

Variáveis necessárias no Supabase:

| Variável | Obrigatória | Função |
|---|---:|---|
| `SUPABASE_URL` | Sim | URL do projeto Supabase. |
| `SUPABASE_SERVICE_ROLE_KEY` | Sim | Chave service role para executar a RPC com segurança. |
| `SITE_SETTINGS_CRON_SECRET` | Recomendado | Segredo para proteger chamadas externas. |

Deploy sugerido:

```bash
supabase functions deploy publish-scheduled-site-settings --no-verify-jwt
```

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Agendamento versionado (referência histórica; execução suspensa)

Workflow:

```text
.github/workflows/publish-scheduled-site-settings.yml
```

O workflow versionado declara cron a cada 15 minutos e acionamento manual. Isso não demonstra execução atual. Pela governança vigente, não disparar nem reativar Actions; avaliar agendador autorizado e validar em ambiente isolado antes de implantação.

Secrets necessários no GitHub:

| Secret | Exemplo |
|---|---|
| `SITE_SETTINGS_PUBLISH_URL` | `https://<project-ref>.functions.supabase.co/publish-scheduled-site-settings` |
| `SITE_SETTINGS_CRON_SECRET` | Mesmo valor configurado em `SITE_SETTINGS_CRON_SECRET` no Supabase. |

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Cache público local

`useSiteVisualSettings.ts` usa cache local best-effort para reduzir flicker visual e preservar o último tema público conhecido quando a leitura remota falha.

Contrato:

- chave de cache: `arvorefamilia:site-visual-settings:public`;
- o hook inicializa o estado com o cache quando disponível e válido;
- após leitura bem-sucedida de `getSiteVisualSettings()`, o cache é atualizado com a versão retornada pelo Supabase;
- quando a leitura remota falha, o hook retorna o cache válido; se não houver cache, retorna `DEFAULT_SITE_VISUAL_SETTINGS`;
- falha de `localStorage`, JSON inválido ou ambiente sem `window` não podem bloquear renderização;
- o cache não substitui o Supabase como fonte de verdade e não deve ser usado para gravação administrativa.

QA específico:

1. Abrir página pública com cache existente e confirmar que o tema aparece antes da resposta remota.
2. Simular erro de leitura remota e confirmar fallback para o cache.
3. Remover cache e confirmar fallback para `DEFAULT_SITE_VISUAL_SETTINGS`.
4. Publicar alteração em `/admin/home`, recarregar página pública e confirmar atualização posterior do cache.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### QA mínimo

1. Salvar alteração simples em uma aba e recarregar para confirmar persistência.
2. Confirmar que o botão/barra de salvar aparece quando há alteração aplicável.
3. Confirmar que o toast de carregamento não bloqueia salvamento após dados carregados.
4. Salvar rascunho e confirmar comparativo.
5. Publicar rascunho manualmente.
6. Agendar publicação para horário vencido.
7. Clicar em `Executar vencidas` no admin.
8. Confirmar que a publicação foi aplicada.
9. Confirmar novo registro em `Histórico`.
10. Validar o handler de agendamento com mock/fixture em ambiente isolado; não disparar Actions ou publicação real sob a regra vigente.
11. Confirmar que chamada sem `x-cron-secret` falha quando o segredo está configurado.
12. Conferir `/duvidas` com o mesmo background, rodapé público e links configurados em `/admin/home`.
13. Executar a RPC `get_site_visual_settings_audit_changes` para um registro de auditoria e confirmar retorno campo a campo.
14. Em `/admin/home`, abrir `Histórico`, clicar em `Ver alterações` e validar a tabela `Antes`/`Depois`.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

### Limites conhecidos

- O cron histórico do GitHub pode sofrer atrasos; a execução vigente e a adoção de agendador autorizado precisam de confirmação.
- A publicação agendada depende da Edge Function estar deployada e dos secrets estarem configurados.
- O comparativo atual é textual/campo a campo. Comparativo visual por screenshots é uma etapa futura.
- A auditoria detalhada mostra valores textuais retornados pela RPC. Campos JSON extensos, como `draft_payload`, podem aparecer serializados.

*Origem: [`docs/admin-home-configuracoes-publicas.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md).*

## Evolução administrativa e segurança

A rota de edição administrativa de pessoa usa `AdminPessoaEditWorkspace` na baseline; não tratar o workspace como inexistente. Conferir seus contratos por QA, em vez de abrir nova implementação automaticamente. A administração de vínculo de conta deve distinguir relação genealógica, papel e escopo de edição. Reutilização de formulários deve preservar os guards e o contexto da pessoa ativa. Consultar [perfis](PERFIS_E_VINCULOS.md) e [segurança](SEGURANCA_E_PRIVACIDADE.md). Não executar reset de perfil, publicação real ou alterações em Storage durante validação documental.
