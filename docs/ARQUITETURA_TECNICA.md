# Arquitetura técnica, rotas e implementação

**Revisão editorial:** 29/11/2026. React/TypeScript/Vite, Supabase e Vercel. A baseline está em a21cdef8; os contratos abaixo vêm das fontes versionadas. Rotas principais conferidas na etapa anterior; inventários de componentes e runtimes devem ser revalidados antes de alteração. Regras de árvore: [Árvore](ARVORE_E_RELACIONAMENTOS.md); autorização: [Segurança](SEGURANCA_E_PRIVACIDADE.md).

Os blocos técnicos foram agrupados por responsabilidade; a data das fontes é histórica. Em divergência, código e decisões aprovadas prevalecem. Consulte [auditoria](../AUDITORIA_E_MAPA.md) para rastreabilidade.

## Stack e arquitetura

### Camadas

```text
React/Vite UI
Rotas, guards e layouts
Componentes de domínio
Services de aplicação
Supabase Auth, Database, Storage e RLS
APIs serverless
```

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Frontend

- Páginas: `src/app/pages`.
- Componentes compartilhados: `src/app/components`.
- Componentes da árvore: `src/app/components/FamilyTree`.
- Services: `src/app/services`.
- Tipos centrais: `src/app/types`.
- Utilitários: `src/app/utils` quando aplicável.
- Scripts defensivos carregados por `index.html` ou importados por side effect em `src/main.tsx` são aceitos apenas como camada de compatibilidade ou transição; a fonte preferencial para comportamento estabilizado deve ser o componente React de origem.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Fonte de verdade

As rotas são declaradas em `src/app/routes.tsx`. Este documento deve citar apenas rotas existentes na branch `main`.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Perspectiva memorial

A perspectiva memorial não é uma rota separada. É um modo funcional aplicado quando o usuário responsável seleciona pessoa falecida em perfis gerenciados.

Contratos:

- rotas de leitura continuam acessíveis quando o usuário tem permissão;
- `/forum` e `/forum/*` bloqueiam criação, resposta, edição de resposta e reações nessa perspectiva;
- `/curiosidades` bloqueia perguntas à IA, sugestões de IA e publicação no mural nessa perspectiva;
- o bloqueio é funcional/transversal, não substitui `MemberRoute` ou `TreeAccessRoute`;
- a implementação atual é runtime defensivo em `src/memberInteractionLayoutRuntimeFixes.ts`, importado por `src/main.tsx`.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Não regressões

- Não remover preservação de query string onde o fluxo depende dela.
- Não permitir escrita social em fórum/curiosidades quando a perspectiva ativa for memorial.
- Não reintroduzir ações no header do onboarding quando a rota exigir header simplificado.
- Não tratar `/preferencias` como obrigatória para pessoa falecida.
- Não expor rotas admin para membro sem guard.
- Não remover `/aprovacoes` quando o card do dashboard apontar para essa rota.
- Não mover header, toolbar ou menu inferior para dentro do `<Outlet />` do layout compartilhado mobile.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Stack

- Aplicação React com Vite.
- Rotas em `src/app/routes.tsx`, usando `createBrowserRouter`.
- Guards: `ProtectedRoute`, `MemberRoute` e `TreeAccessRoute`.
- Dados via Supabase, com serviços em `src/app/services` e tipos em `src/app/types`.
- IA por endpoint serverless `api/ai.ts` e pela Supabase Edge Function `generate-person-insights` para conteúdos automáticos de pessoa.
- Scripts defensivos carregados por `index.html` ou importados por side effect em `src/main.tsx`.
- Validação esperada: `npm run typecheck`, `npm run build`, `npm test` e `git diff --check`.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Perspectiva memorial e interações sociais

- `src/memberInteractionLayoutRuntimeFixes.ts` é camada defensiva transitória para perfis memoriais gerenciados por responsáveis.
- Quando a perspectiva ativa tiver `falecido = true`, `/forum` e `/curiosidades` devem continuar acessíveis para leitura.
- Ações de escrita, criação de tópico, resposta, reação, pergunta à IA e publicação no mural devem ser bloqueadas nessa perspectiva.
- O bloqueio deve exibir aviso claro e não depender de `alert`, `confirm` ou `prompt` nativos.
- A regra definitiva deve migrar para componentes/serviços tipados quando a experiência estabilizar.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Rotas, guards e layout compartilhado

### Rotas e guards

A fonte de verdade é `src/app/routes.tsx`.

- Rotas públicas: login, termos, privacidade e dúvidas.
- Rotas de membro: mapas, árvore, dados, vínculos, revisão, curiosidades, fórum, favoritos, notificações, preferências e calendário.
- Rotas administrativas: `/admin`, `/aprovacoes` e subrotas administrativas.
- Guards principais: `ProtectedRoute`, `MemberRoute`, `TreeAccessRoute` e checagens administrativas.

Detalhes operacionais ficam em `arquitetura/ROTAS_E_GUARDS.md`.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Layout compartilhado mobile dos mapas

Decisão vigente:

- `/mapa-familiar` e `/linha-geracional` compartilham, no mobile, um shell baseado em `TreeMapSharedLayout`.
- O shell renderiza `HomeHeader`, `<Outlet />` e `HomeMobileNav`, mantendo header, toolbar superior e navegação inferior fora da área central trocada.
- `MobileTreeChromeContext` desacopla o header da implementação específica da rota filha, permitindo que cada rota registre label, busca, sugestões e navegação.
- `MapaFamiliarSharedRoute` é adaptador de transição para encaixar `Home` no layout compartilhado sem duplicar header/nav no mobile.
- `LinhaGeracional` aceita `mobileChromeMode="shared"` para não montar header/nav próprios.
- O evento `arvorefamilia:tree-map-route-change` pode ser usado por runtimes defensivos para reagir à troca de rota sem depender de remount visual do chrome.
- Desktop continua separado: `/mapa-familiar-horizontal` permanece fora desse chrome compartilhado.

Motivação:

- alternar entre `Árvore Familiar` e `Linha Geracional` sem flicker de header, toolbar ou menu inferior;
- reduzir duplicação de shell mobile entre páginas;
- preservar estado e camadas comuns de toolbar;
- criar caminho progressivo para mover regras de compatibilidade para componentes React definitivos.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Rotas públicas

| Rota | Uso |
|---|---|
| `/entrar` | Tela pública de entrada. |
| `/termos` | Termos de uso. |
| `/privacidade` | Política de privacidade. |
| `/duvidas` | Página pública de dúvidas. |

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Rotas de árvore, busca e perfil

| Rota | Uso | Guard |
|---|---|---|
| `/` | Redireciona para `/mapa-familiar`. | `TreeAccessRoute` |
| `/mapa-familiar` | Mapa vertical e principal; no mobile é filha de `TreeMapSharedLayout` via `MapaFamiliarSharedRoute`. | `TreeAccessRoute` |
| `/mapa-familiar-horizontal` | Visualização horizontal baseada na shell `Home`/`TreeHomeShell`. | `TreeAccessRoute` |
| `/linha-geracional` | Visualização geracional mobile/dedicada; filha de `TreeMapSharedLayout` com `mobileChromeMode="shared"`. | `TreeAccessRoute` |
| `/busca` | Resultados da busca global. | `TreeAccessRoute` |
| `/pessoa/:id` | Perfil individual com dados, vínculos, fórum, arquivos e timeline. | `MemberRoute` |
| `/pessoas/:id` | Alias de perfil individual. | `MemberRoute` |

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Layout compartilhado mobile dos mapas

`/mapa-familiar` e `/linha-geracional` compartilham um route element pai no mobile:

```text
TreeAccessRoute
  TreeMapSharedLayout
    /mapa-familiar -> MapaFamiliarSharedRoute
    /linha-geracional -> LinhaGeracional mobileChromeMode="shared"
```

`TreeMapSharedLayout` mantém `HomeHeader`, `<Outlet />` e `HomeMobileNav` montados. A troca de rota deve substituir apenas o conteúdo central. `/mapa-familiar-horizontal` permanece fora desse layout compartilhado.

Contratos:

- header, toolbar superior e navegação inferior ficam fora do `<Outlet />`;
- alternar `Formato` não pode remontar visualmente o chrome;
- `MobileTreeChromeContext` recebe dados da rota filha ativa;
- `MapaFamiliarSharedRoute` é adaptador de transição para `Home`;
- `LinhaGeracional` usa `mobileChromeMode="shared"` para não duplicar shell;
- desktop deve continuar controlado pelas páginas originais.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Rotas de membro autônomas

| Rota | Uso | Guard |
|---|---|---|
| `/calendario-familiar` | Calendário familiar. | `MemberRoute` |
| `/curiosidades` | Curiosidades, IA e exploração dos dados familiares. | `MemberRoute` |
| `/meus-favoritos` | Favoritos do usuário. | `MemberRoute` |
| `/notificacoes` | Central de notificações. | `MemberRoute` |
| `/ajustar-notificacoes` | Preferências de notificação. | `MemberRoute` |
| `/forum` | Home do fórum. | `MemberRoute` |
| `/forum/novo` | Criação de tópico. | `MemberRoute` |
| `/forum/topico/:id` | Tópico individual. | `MemberRoute` |
| `/forum/topico/:id/editar` | Edição de tópico. | `MemberRoute` |

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Guards principais

#### Usuário não autenticado

- Deve ser redirecionado/impedido conforme AuthContext/rotas autenticadas.

#### Usuário sem pessoa vinculada

- Exibir card de estado vazio ou erro amigável.
- Não quebrar tela.

#### Primeiro acesso

- `resolveFirstAccessLinkForUser` deve ser chamado antes de carregar dados principais.
- Usuário autenticado com vínculo `linked` e `dados_confirmados = false` deve acessar apenas etapas do onboarding.
- `TreeAccessRoute` impede acesso a `/`, `/mapa-familiar`, `/mapa-familiar-horizontal`, `/linha-geracional` e `/busca` enquanto `dados_confirmados = false`.
- `MemberRoute` aplica a mesma restrição para demais rotas internas.
- O retorno para `/mapa-familiar` só é permitido depois de `/revisao-dados` confirmar cadastro e persistir `dados_confirmados = true`.
- Dados já salvos não devem ser descartados pelo redirecionamento de segurança.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Rotas administrativas

| Rota | Uso | Guard |
|---|---|---|
| `/admin/login` | Login administrativo. | Pública |
| `/admin` | Dashboard administrativo. | `ProtectedRoute` |
| `/admin/dashboard` | Alias do dashboard. | `ProtectedRoute` |
| `/aprovacoes` | Aprovações administrativas. | `ProtectedRoute` |
| `/admin/aprovacoes` | Alias administrativo de aprovações. | `ProtectedRoute` |
| `/admin/home` | Configurações públicas/home. | `ProtectedRoute` |
| `/admin/pessoas` | Listagem/gestão administrativa de pessoas. | `ProtectedRoute` |
| `/admin/pessoas/novas` | Alias/listagem de pessoas novas. | `ProtectedRoute` |
| `/admin/pessoas/nova` | Criação administrativa de pessoa. | `ProtectedRoute` |
| `/admin/pessoas/:id` | Workspace de edição de pessoa. | `ProtectedRoute` |
| `/admin/pessoas/:id/editar` | Workspace de edição de pessoa. | `ProtectedRoute` |
| `/admin/relacionamentos` | Listagem administrativa de relacionamentos. | `ProtectedRoute` |
| `/admin/relacionamentos/novo` | Cadastro de relacionamento. | `ProtectedRoute` |
| `/admin/importacao` | Importação administrativa. | `ProtectedRoute` |
| `/admin/migrar-dados` | Ferramenta administrativa de migração. | `ProtectedRoute` |
| `/admin/diagnostico` | Diagnóstico administrativo. | `ProtectedRoute` |
| `/admin/integridade` | Integridade de dados. | `ProtectedRoute` |
| `/admin/atividades` | Histórico de atividades administrativas. | `ProtectedRoute` |
| `/admin/responsaveis` | Responsáveis por perfis legados e crianças. | `ProtectedRoute` |
| `/admin/notificacoes` | Administração de notificações. | `ProtectedRoute` |
| `/admin/gestao-conteudo-pessoas` | Textos automáticos e visibilidade de pessoas. | `ProtectedRoute` |
| `/admin/duvidas` | Administração de dúvidas. | `ProtectedRoute` |

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Rotas declaradas em `src/app/routes.tsx`

#### Públicas

- `/entrar`
- `/termos`
- `/privacidade`
- `/duvidas`

#### Árvore, busca e perfil

- `/`
- `/mapa-familiar`
- `/mapa-familiar-horizontal`
- `/linha-geracional`
- `/busca`
- `/pessoa/:id`
- `/pessoas/:id`

#### Membro e onboarding

- `/minha-arvore/editar`
- `/meus-dados`
- `/meus-vinculos`
- `/arquivos-historicos`
- `/preferencias`
- `/revisao-dados`
- `/vincular-perfil`
- `/calendario-familiar`
- `/curiosidades`
- `/meus-favoritos`
- `/notificacoes`
- `/ajustar-notificacoes`
- `/forum`
- `/forum/novo`
- `/forum/topico/:id`
- `/forum/topico/:id/editar`

#### Administração

- `/admin`
- `/admin/login`
- `/admin/dashboard`
- `/aprovacoes`
- `/admin/aprovacoes`
- `/admin/home`
- `/admin/pessoas`
- `/admin/pessoas/novas`
- `/admin/pessoas/nova`
- `/admin/pessoas/:id`
- `/admin/pessoas/:id/editar`
- `/admin/relacionamentos`
- `/admin/relacionamentos/novo`
- `/admin/importacao`
- `/admin/migrar-dados`
- `/admin/diagnostico`
- `/admin/integridade`
- `/admin/atividades`
- `/admin/responsaveis`
- `/admin/notificacoes`
- `/admin/gestao-conteudo-pessoas`
- `/admin/duvidas`

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Layout compartilhado mobile dos mapas

| Arquivo | Responsabilidade |
|---|---|
| `src/app/pages/tree/TreeMapSharedLayout.tsx` | Shell compartilhado mobile de `/mapa-familiar` e `/linha-geracional`; renderiza `HomeHeader`, `<Outlet />` e `HomeMobileNav`. |
| `src/app/pages/tree/MobileTreeChromeContext.tsx` | Registro dos dados de chrome fornecidos pela rota filha ativa. |
| `src/app/pages/tree/MapaFamiliarSharedRoute.tsx` | Adaptador transitório para renderizar `Home` dentro do layout compartilhado sem duplicar header/nav no mobile. |
| `src/app/pages/LinhaGeracional.tsx` | Aceita `mobileChromeMode="shared"` para operar dentro do layout comum. |
| `src/app/routes.tsx` | Declara `/mapa-familiar` e `/linha-geracional` como filhas de `TreeMapSharedLayout`. |

Essa arquitetura é mobile-first. Desktop continua sendo responsabilidade das páginas originais e da shell `Home` quando aplicável.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Rotas e carregamento

- `src/app/routes.tsx` define lazy loading para páginas públicas, de membro, de árvore e administrativas.
- O fallback de rota exibe estado de carregamento.
- `routes.tsx` mantém error boundary de rota.
- `src/main.tsx` instala recuperação global para falhas de import dinâmico e CSS/cache, com reload controlado por `sessionStorage`.
- `/` redireciona para `/mapa-familiar`.
- `/aprovacoes` e `/admin/aprovacoes` carregam a página administrativa de aprovações.
- Runtime tweaks globais devem ser defensivos, com `requestAnimationFrame`, `try/catch` e observação mínima de mutações para evitar loops.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Layout compartilhado mobile dos mapas

- `/mapa-familiar` e `/linha-geracional` são filhas de um layout comum em `TreeMapSharedLayout`.
- O layout comum renderiza `HomeHeader`, `<Outlet />` e `HomeMobileNav` no mobile, mantendo header, toolbar superior e navegação inferior fora da área que troca ao alternar formato.
- `MobileTreeChromeContext` permite que a rota filha ativa registre label, busca, sugestões, handlers e navegação usados pelo header.
- `/mapa-familiar` usa `MapaFamiliarSharedRoute` como adaptador transitório para encaixar `Home` no `<Outlet />` sem duplicar header/nav no mobile.
- `/linha-geracional` aceita `mobileChromeMode="shared"` para omitir header/nav próprios e registrar o chrome compartilhado.
- `TreeMapSharedLayout` dispara `arvorefamilia:tree-map-route-change` em mudança de rota para facilitar runtimes defensivos isolados por pathname.
- Desktop continua controlado pelas páginas originais; o chrome compartilhado é contrato mobile.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Dados e persistência

### Supabase e dados

A aplicação usa Supabase para autenticação, pessoas, relacionamentos, solicitações de vínculo, responsáveis por perfis, arquivos históricos, favoritos, notificações, fórum, preferências e storage.

Regras de banco e migrations ficam em `operacao/MIGRATIONS_SUPABASE.md`.

#### Vínculos entre usuários, pessoas e responsáveis

- `user_person_links`: vínculo entre usuário autenticado (`auth.users.id`) e pessoa da árvore (`pessoas.id`).
- `person_responsible_links`: vínculo pessoa-a-pessoa entre pessoa administrada (`managed_pessoa_id`) e pessoa responsável (`responsible_pessoa_id`).

Essa separação evita gravar `pessoas.id` em campos que referenciam `auth.users.id`.

#### Notificações administrativas

A arquitetura separa três camadas:

- entrega real ao usuário em `notificacoes_usuario`;
- preferências individuais em `preferencias_notificacao`;
- administração de catálogo e configuração em `admin_notification_configurations` e `admin_notification_catalogs`.

Decisão vigente:

- catálogo administrativo deve ser editável e persistido no Supabase;
- `admin_notification_catalogs` guarda snapshot completo em JSONB;
- `admin_notification_configurations` guarda overrides e configurações da UI administrativa;
- `admin_notification_configurations.variable_settings` guarda regras por variável;
- `src/app/constants/adminNotificationCatalog.ts` permanece fallback/base técnica;
- entregas reais não devem ser confundidas com catálogo.


#### Catálogo runtime de notificações

Decisão vigente:

- novos modelos administrativos podem ser adicionados em `adminNotificationCatalogRuntimeExtensions.ts` quando a alteração precisar ser entregue sem reescrever o catálogo base;
- o serviço de configuração deve reconciliar catálogo base, extensões runtime e catálogo persistido;
- a reconciliação preserva customizações administrativas e adiciona apenas itens ausentes;
- catalogação/editabilidade de modelo não equivale automaticamente a disparo real pelo dispatcher.

Modelos runtime atuais:

- `first_access_welcome`;
- `admin_new_link_confirmed`.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Configurações públicas e cache local

- `site_visual_settings` é fonte remota definitiva da versão publicada, rascunho e agendamento.
- `useSiteVisualSettings.ts` pode usar `localStorage` como cache best-effort.
- Cache local não substitui auditoria, publicação, rascunho ou agendamento.
- Falha de cache nunca bloqueia carregamento da página pública.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Migrations recentes relevantes

| Migration | Uso |
|---|---|
| `supabase/migrations/20260701090000_allow_member_link_status_lookup.sql` | Cria função `current_user_has_person_link()` e policy para resolver status de vínculo exibido nos badges de `/meus-vinculos`. |
| `supabase/migrations/20260701120000_persist_admin_notification_config_and_first_map_access.sql` | Persiste configuração administrativa de notificações e deduplica primeiro acesso a `/mapa-familiar`. |
| `supabase/migrations/20260701143000_persist_full_admin_notification_catalog.sql` | Persiste snapshot completo do catálogo administrativo. |
| `supabase/migrations/20260701170000_add_variable_settings_to_admin_notification_config.sql` | Adiciona `variable_settings` em JSONB para regras administrativas de variáveis. |
| `supabase/migrations/20260703120000_fix_admin_reset_profile_storage_api_block.sql` | Corrige `admin_reset_person_profile` para não deletar diretamente `storage.objects`; remoção física deve ser feita pela Storage API. |
| `supabase/migrations/20260703170000_allow_responsible_profile_questionnaire_answers.sql` | Atualiza RLS de `person_profile_questionnaire_answers` para permitir respostas de questionário em perfis sob responsabilidade. |

Revisão de segurança recomendada: substituir leitura ampla de `user_person_links` por RPC que retorne apenas `pessoa_id` quando o dispatch/serviço estiver estabilizado.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

## Runtimes e compatibilidade

### Runtimes defensivos de UI

A aplicação admite runtimes para compatibilidade visual temporária, desde que o escopo seja controlado.

Decisão vigente:

- runtime de UI não substitui lógica de domínio ou regra de banco;
- ajustes de DOM são isolados por rota, breakpoint e seletor explícito;
- `MutationObserver` não observa `attributes` quando o runtime altera `style`, `dataset` ou classes;
- execução deve ser agrupada via `requestAnimationFrame`;
- falhas devem ser capturadas com `try/catch`;
- componentes de origem devem ser corrigidos quando o ajuste deixar de ser pontual;
- scripts vazios ou neutralizados devem ser removidos quando não houver dependência real.


#### Perspectiva memorial

Decisão vigente:

- responsáveis podem alternar para perspectiva de pessoa falecida;
- em perspectiva memorial, leitura de conteúdo continua permitida;
- ações sociais de escrita/interação em fórum, mural e IA devem ficar bloqueadas;
- a implementação atual usa runtime defensivo transitório em `src/memberInteractionLayoutRuntimeFixes.ts`;
- a regra definitiva deve migrar para componentes e serviços tipados quando estabilizada.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Scripts neutralizados ou absorvidos

Arquivos de transição que não devem ser tratados como fonte arquitetural vigente quando vazios, sem carregamento ativo ou absorvidos:

- `src/mobileMapPanelRefinements.ts`;
- `src/mobileMapToolbarBackdropLayerFix.ts`;
- `src/mobileFamilyMapFullPanelStyleFix.ts`;
- `src/mobileFamilyMapFullOverviewButtonGuard.ts`, quando apenas `export {};`;
- `src/desktopTreeVisualizationPanelTextFix.ts`, quando correção textual já estiver aplicada nos componentes.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Montagem de runtimes mobile

- `MobileTopLayerTweaks` pode ser montado globalmente em rotas renderizadas por `lazyRoute`, desde que suas regras internas sejam defensivas por rota/breakpoint.
- `LinhaGeracionalMobilePanelLayerTweaks` pode estar montado no route element compartilhado desde que se isole internamente por `pathname`, breakpoint e seletores da linha geracional.
- O isolamento entre `/mapa-familiar` e `/linha-geracional` continua obrigatório para evitar travamentos, overlays indevidos ou mudança de layout entre rotas.
- Runtimes de mapa mobile importados por side effect devem permanecer isolados por rota, breakpoint e seletor explícito.
- Componentes React de mapa mobile não alteram rota, guard ou estado de autenticação.
- O mapa completo é camada visual temporária da rota atual; a versão vigente não renderiza botão `X` próprio e deve retornar/fechar sem perder rota, perspectiva de pessoa, header, toolbar ou menu inferior.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Runtimes e wrappers relevantes

#### Importados por componentes/rotas React

- `src/app/components/MobileGlobalTweaks.tsx`
- `src/app/components/MobileTopLayerTweaks.tsx`
- `src/app/components/LinhaGeracionalMobilePanelLayerTweaks.tsx`
- `src/app/components/FamilyTree/MobileFamilyMapBackdrop.tsx`
- `src/app/components/FamilyTree/MobileFamilyMapContextTray.tsx`
- `src/app/components/FamilyTree/MobileFamilyMapFullLayer.tsx`
- `src/app/components/FirstLoginTutorialRuntimeTweaks.tsx`
- `src/app/components/person/PersonProfileRuntimeTweaks.tsx`

#### Importados por `src/main.tsx`

| Arquivo | Situação documental |
|---|---|
| `src/mobileFamilyMapFullPanelStyleFix.ts` | Compatibilidade visual mobile importada por side effect; revisar antes de remover. |
| `src/familyMapDesktopRuntimeFixes.ts` | Ajustes defensivos de mapa desktop; não substitui contratos React de origem. |
| `src/memberUiRuntimeFixes.ts` | Ajustes defensivos de UI de membro; manter isolado por rota e seletor. |
| `src/memberInteractionLayoutRuntimeFixes.ts` | Runtime transitório para perspectiva memorial em `/forum` e `/curiosidades`, ajustes de `/meus-dados` e modal de pet em `/meus-vinculos`. |

Wrappers ativos: `AdminDashboardWithTweaks`, `AdminHomeSettingsWithSaveBar`, `MeusDadosWithInlineProfileBio`, `MeusVinculosWithProfileBio` e `MeusVinculosMobileShortcutsPage`.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Scripts carregados por `index.html`

| Arquivo | Situação documental |
|---|---|
| `src/mobileFamilyTreeMutationPerformanceGuard.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/adminActivityAndRelationshipRuntimeFixes.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/visualPatchB.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/meusDadosOptionalFirstAccessFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/headerNotificationsFullTextFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/personProfileHistoricalFilesSectionFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/firstLoginMobileTutorialFixes.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/firstLoginDesktopTutorialPlacementFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileCuriositiesNavigationFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileTreePanelViewportFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/staticMobileFamilyTreeScreens.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeScreenStateGuards.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeGrandparentScreens.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeSwipeHints.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/generationLineSwipeHintDirectionFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeAncestorConnectorsFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeDescendantConnectorsFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeCoreDescendantConnector.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyTreeGroupTitleVisibilityFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyHorizontalZoomOverview.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapUncleSwipeNavigationGuard.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapOverviewGhostClickGuard.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapOverviewButtonFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapStableMobileFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapDirectionalNavigationFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapUncleCardLimit.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapCoreConnectorFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileVisualizationPanelFamilyStatsFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapZoomOverviewVisualFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapOverviewTileVisualAdjustments.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapDescendantsStabilityLock.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapDescendantConnectorHeightFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapExtendedSpouseCards.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapFilterButtonsBehaviorFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/desktopSidebarFilterButtonStateFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/horizontalHiddenSpouseConnectorFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileMapToolbarRequestedBehaviorFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapFullOverview.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapFullOverviewCompactFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapZoomTrayHeightFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileGenerationLineFullOverview.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapFullOverviewConnectorFix.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |
| `src/mobileFamilyMapFullOverviewButtonGuard.ts` | Runtime defensivo carregado por `index.html`; manter isolado por rota, breakpoint e seletor. |

Esses arquivos devem ser tratados como camada defensiva de transição. Quando o comportamento estabilizar, migrar a regra para componentes/serviços tipados e remover a manipulação direta de DOM.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Scripts neutralizados, removidos ou absorvidos

| Arquivo | Situação documental |
|---|---|
| `src/mobileMapPanelRefinements.ts` | Não é contrato vigente se vazio ou não carregado. |
| `src/mobileMapToolbarBackdropLayerFix.ts` | Não é contrato vigente se vazio ou não carregado. |
| `src/mobileFamilyMapFullPanelStyleFix.ts` | Se apenas importado por compatibilidade, revisar absorção por componente React. |
| `src/mobileFamilyMapFullOverviewButtonGuard.ts` | Se estiver carregado mas vazio, é compatibilidade/no-op. |
| `src/desktopTreeVisualizationPanelTextFix.ts` | Não listar como ativo quando a correção textual já estiver no componente de origem. |
| `src/visualPatchA.ts` | Se existir sem carregamento, tratar como resíduo técnico. |
| `scripts/reorganizar-documentacao.sh` | Script legado de reorganização; não executar sem revisão, pois pode recriar índice antigo. |
| `scripts/reorganizar-documentacao.ps1` | Script legado de reorganização; não executar sem revisão, pois pode recriar índice antigo. |

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Runtimes defensivos

Regras de implementação:

- qualquer ajuste de DOM deve ser isolado por rota e breakpoint;
- não observar `attributes` em `MutationObserver` quando o próprio código altera `style`, `dataset` ou classes;
- evitar recriar repetidamente opções de `<select>` ou nós equivalentes;
- usar `requestAnimationFrame` para agrupar mutações;
- usar `try/catch` para impedir que ajuste visual bloqueie a página;
- preferir correção no componente de origem quando o ajuste deixar de ser temporário;
- não usar runtime defensivo para substituir regra de domínio, RLS, guard ou schema.

Componentes e módulos relevantes:

- `MobileGlobalTweaks` para overlays mobile e ajustes transversais;
- `MobileTopLayerTweaks` para busca, notificações, avatar e painéis;
- `LinhaGeracionalMobilePanelLayerTweaks` para isolamento da linha geracional, inclusive quando montado no layout compartilhado;
- `FirstLoginTutorialRuntimeTweaks` para tour;
- `PersonProfileRuntimeTweaks` para `/pessoa/:id`;
- `memberInteractionLayoutRuntimeFixes.ts` para perspectiva memorial transitória;
- `memberUiRuntimeFixes.ts`, `familyMapDesktopRuntimeFixes.ts` e `mobileFamilyMapFullPanelStyleFix.ts` como side effects controlados de `src/main.tsx`.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Scripts carregados por `index.html`

Scripts relevantes antes de alterar mapa, mobile, curiosidades, tutorial, header, notificações, painel desktop ou admin:

- `src/mobileFamilyTreeMutationPerformanceGuard.ts`
- `src/adminActivityAndRelationshipRuntimeFixes.ts`
- `src/visualPatchB.ts`
- `src/meusDadosOptionalFirstAccessFix.ts`
- `src/headerNotificationsFullTextFix.ts`
- `src/personProfileHistoricalFilesSectionFix.ts`
- `src/firstLoginMobileTutorialFixes.ts`
- `src/firstLoginDesktopTutorialPlacementFix.ts`
- `src/mobileCuriositiesNavigationFix.ts`
- `src/mobileTreePanelViewportFix.ts`
- `src/staticMobileFamilyTreeScreens.ts`
- `src/mobileFamilyTreeScreenStateGuards.ts`
- `src/mobileFamilyTreeGrandparentScreens.ts`
- `src/mobileFamilyTreeSwipeHints.ts`
- `src/generationLineSwipeHintDirectionFix.ts`
- `src/mobileFamilyTreeAncestorConnectorsFix.ts`
- `src/mobileFamilyTreeDescendantConnectorsFix.ts`
- `src/mobileFamilyTreeCoreDescendantConnector.ts`
- `src/mobileFamilyTreeGroupTitleVisibilityFix.ts`
- `src/mobileFamilyHorizontalZoomOverview.ts`
- `src/mobileFamilyMapUncleSwipeNavigationGuard.ts`
- `src/mobileFamilyMapOverviewGhostClickGuard.ts`
- `src/mobileFamilyMapOverviewButtonFix.ts`
- `src/mobileFamilyMapStableMobileFix.ts`
- `src/mobileFamilyMapDirectionalNavigationFix.ts`
- `src/mobileFamilyMapUncleCardLimit.ts`
- `src/mobileFamilyMapCoreConnectorFix.ts`
- `src/mobileVisualizationPanelFamilyStatsFix.ts`
- `src/mobileFamilyMapZoomOverviewVisualFix.ts`
- `src/mobileFamilyMapOverviewTileVisualAdjustments.ts`
- `src/mobileFamilyMapDescendantsStabilityLock.ts`
- `src/mobileFamilyMapDescendantConnectorHeightFix.ts`
- `src/mobileFamilyMapExtendedSpouseCards.ts`
- `src/mobileFamilyMapFilterButtonsBehaviorFix.ts`
- `src/desktopSidebarFilterButtonStateFix.ts`
- `src/horizontalHiddenSpouseConnectorFix.ts`
- `src/mobileMapToolbarRequestedBehaviorFix.ts`
- `src/mobileFamilyMapFullOverview.ts`
- `src/mobileFamilyMapFullOverviewCompactFix.ts`
- `src/mobileFamilyMapZoomTrayHeightFix.ts`
- `src/mobileGenerationLineFullOverview.ts`
- `src/mobileFamilyMapFullOverviewConnectorFix.ts`
- `src/mobileFamilyMapFullOverviewButtonGuard.ts`

Arquivos de transição neutralizados ou não contratuais:

- `mobileMapToolbarBackdropLayerFix.ts`;
- `mobileMapPanelRefinements.ts`;
- `mobileFamilyMapFullPanelStyleFix.ts`, quando a regra já estiver absorvida por componente;
- `mobileFamilyMapFullOverviewButtonGuard.ts`, quando estiver vazio/no-op;
- `visualPatchA.ts`, quando não carregado por `index.html`;
- `desktopTreeVisualizationPanelTextFix.ts`, quando a correção textual já estiver no componente de origem.

Handlers de `touchmove`/`touchend` devem avaliar scroll interno antes de chamar `preventDefault()` ou `stopImmediatePropagation()`.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Implementação da árvore

### Mapa familiar e árvore

- `funcionalidades/MAPA_FAMILIAR_VIEW.md`: contrato das views `/mapa-familiar`, `/mapa-familiar-horizontal` e `/linha-geracional`.
- `funcionalidades/ARVORE_LEGENDAS_CONECTORES_PAINEL.md`: painéis, conectores, legendas, seletor de visualização e edição da árvore.

#### Mapa completo mobile por modelo de nós

Decisão vigente:

- o mapa completo mobile não deve ser clone visual frágil de seções renderizadas;
- a renderização usa modelo próprio de pessoas, nós e arestas;
- cards são renderizados por estrutura comum, com variantes visuais declaradas;
- conectores são derivados de âncoras e bordas reais dos nós;
- pan/zoom preservam o `transform` aplicado pelo usuário após o gesto;
- `Reenquadrar`, quando disponível, é forma explícita de recalcular escala e posição;
- a versão atual não renderiza botão `X` próprio; retorno/fechamento é controlado pelo fluxo de toolbar/estado da rota sem deixar overlay preso;
- ajustes de conector, camada ou gesto por runtime são aceitos como etapa de estabilização;
- comportamento estabilizado deve migrar para componentes React definitivos quando possível.

#### Trays mobile e backdrop por componentes React

Decisão vigente:

- `HomeMobileNav.tsx` centraliza estado dos botões `Formato`, `Cor`, `Filtros`, `Mapa` e `+` nas rotas de mapa mobile;
- no layout compartilhado, `HomeMobileNav` fica fora do `<Outlet />`;
- `MobileFamilyMapBackdrop.tsx` é fonte preferencial para backdrop parcial/imersivo;
- `MobileFamilyMapContextTray.tsx` é fonte preferencial para trays contextuais;
- `MobileFamilyMapFullLayer.tsx` é fonte preferencial para a camada completa, base branca e container arredondado abaixo da toolbar;
- novos ajustes não devem recriar scripts globais de backdrop nem depender de `MutationObserver` para posicionamento de blur;
- seletores legados de backdrop de toolbar não devem voltar como contrato operacional.

#### Modelo de camadas mobile

1. Tray contextual com blur parcial:
   - usado por `Formato`, `Cor`, `Filtros` e `Mapa` em modo overview;
   - preserva header, toolbar superior, tray ativo e navegação inferior visíveis e sem blur;
   - blur começa abaixo do tray completo, incluindo CTA quando existir;
   - blur termina no topo real da navegação inferior.

2. Mapa completo ou painel `+`:
   - usado para camadas completas;
   - no mapa completo atual, container inicia abaixo da toolbar compartilhada e não renderiza botão `X` próprio;
   - a camada ativa e o palco do mapa ficam acima do blur;
   - retorno/fechamento remove camada e blur sem deixar overlay preso.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Retorno seguro para árvore

Parâmetros de retorno aceitam apenas paths internos permitidos:

- `/`;
- `/mapa-familiar`;
- `/mapa-familiar-horizontal`;
- `/linha-geracional` quando o fluxo permitir.

Não aceitar URL externa.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Mapa familiar desktop: arquivos de implementação

| Arquivo | Responsabilidade |
|---|---|
| `src/app/pages/home/DesktopTreeVisualizationPanel.tsx` | Painel lateral desktop com dropdown de perspectiva, paletas, resumo, grupos, filtros finais e exportação; usa `directRelativeFilters` reais e mantém `Todos os cônjuges` acionável em `?pessoa=`. |
| `src/app/components/FamilyTree/DesktopFamilyMapView.tsx` | Layout desktop por grupos; calcula coordenadas, colunas efetivas, largura adaptativa de tios/primos e controle local de expansão. |
| `src/app/components/FamilyTree/FamilyTreeVisualCards.tsx` | Renderização visual dos cards e ordenação de singles/pares conjugais nos grupos. |
| `src/app/components/FamilyTree/mobileFamilyTreeModel.ts` | Modelo de parentesco e inferência de relações diretas; não pode duplicar a mesma pessoa como `Pai` e `Mãe`. |
| `src/app/components/FamilyTree/utils/treePreferences.ts` | Preferências persistidas e defaults iniciais de filtros; não substitui o estado real alterado pelo usuário no painel. |

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Mapa mobile: componentes React vigentes

| Arquivo | Responsabilidade |
|---|---|
| `src/app/pages/home/HomeMobileNav.tsx` | Centraliza estado dos botões `Formato`, `Cor`, `Filtros`, `Mapa` e `+`; no chrome compartilhado fica fora do `<Outlet />`. |
| `src/app/components/FamilyTree/MobileFamilyMapToolbar.tsx` | Toolbar mobile; `Mapa` abre visão geral. |
| `src/app/components/FamilyTree/MobileFamilyMapBackdrop.tsx` | Backdrop React parcial/imersivo. |
| `src/app/components/FamilyTree/MobileFamilyMapContextTray.tsx` | Tray contextual; em `/linha-geracional`, cards compactos `GERAÇÃO` numerados de 1 a 6. |
| `src/app/components/FamilyTree/MobileFamilyMapFullLayer.tsx` | Camada de mapa completo com base branca reta e container arredondado abaixo da toolbar; sem botão `X` próprio. |
| `src/mobileFamilyMapFullOverview.ts` | Runtime de compatibilidade do mapa completo de `/mapa-familiar`. |
| `src/mobileGenerationLineFullOverview.ts` | Runtime da visualização completa de `/linha-geracional`. |
| `src/mobileFamilyMapFullOverviewConnectorFix.ts` | Refinamentos de conectores do mapa completo. |
| `src/mobileFamilyMapFilterButtonsBehaviorFix.ts` | Comportamento defensivo dos filtros mobile. |

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Mapa familiar

- `Home.tsx` carrega pessoas e relacionamentos via `dataService`.
- O cache de árvore é segmentado por usuário e pessoa vinculada.
- Mudanças de dados invalidam cache via `treeDataCache`.
- A pessoa de referência usa query string, foco atual, pessoa vinculada ou primeira pessoa disponível.
- Filtros de parentes diretos são persistidos por usuário.
- Em perspectiva por `?pessoa=`, cônjuges colaterais iniciam ocultos.
- O painel desktop usa `DesktopTreeVisualizationPanel`.
- O mapa desktop por grupos usa `DesktopFamilyMapView`.
- Cards em grupos usam `FamilyTreeVisualCards`.
- O subtipo legado `sangue`/`adotivo` não deve ser reintroduzido como texto visível.
- O botão `Todos os cônjuges` continua acionável e deve refletir `directRelativeFilters.conjuge`.
- `DesktopTreeVisualizationPanel.tsx` não deve aplicar filtro efetivo artificial para forçar `conjuge: false` depois que o usuário ativa o filtro.
- Ao trocar a pessoa no dropdown, o filtro de cônjuges pode ser desligado para iniciar a nova perspectiva limpa.
- `DesktopFamilyMapView.tsx` usa grupos colaterais adaptativos para reduzir largura de tios e primos quando a quantidade de cards pede menos colunas.
- Para grupos de primos, 2, 4 e 5 cards usam `double`; 3 e 6 cards usam `triple`.
- O botão local `+`/`−` de grupos só deve ser usado quando a expansão altera linhas visíveis ou altura útil.
- `mobileFamilyTreeModel.ts` não deve usar fallback posicional que atribua a mesma pessoa como `Pai` e `Mãe`; se `motherId === fatherId`, o segundo papel deve ser descartado.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Mapa e linha geracional no mobile

- O header mobile das experiências de árvore usa `Árvore Familiar`.
- A toolbar mobile permanece fixa abaixo do header ao abrir `Formato`, `Cor`, `Filtros`, `Mapa` ou `+`.
- Botões ativos da toolbar usam azul principal do site.
- O botão `Mapa` abre visão geral de grupos/gerações; zoom real é reservado ao mapa completo.
- `MobileFamilyMapBackdrop.tsx` controla o backdrop parcial/imersivo, calculando o limite inferior pelo menu inferior real no modo parcial.
- `MobileFamilyMapContextTray.tsx` controla trays contextuais; em `/linha-geracional`, renderiza cards compactos `GERAÇÃO` numerados de 1 a 6, contadores e CTA.
- `MobileFamilyMapFullLayer.tsx` monta a camada de mapa completo com base branca reta e container arredondado logo abaixo da toolbar; a versão atual não renderiza botão `X` próprio.
- Painéis ativos, cards, CTA e mapas completos permanecem acima do backdrop aplicável.
- Seletores legados de backdrop de toolbar não devem ser reintroduzidos.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Mapa completo mobile

Contrato:

- abertura via `Exibir mapa completo` no painel `Mapa da família` ou no painel de gerações;
- container arredondado inicia abaixo da toolbar superior;
- base branca reta acompanha o container;
- versão atual não renderiza botão `X` próprio;
- retorno/fechamento é controlado pelo estado da toolbar/rota;
- pan e zoom funcionam sem rolar a página por baixo;
- pan/zoom não resetam após gesto;
- observers e runtimes não sobrescrevem `transform` do usuário fora de `Reenquadrar` ou reconstrução real;
- conectores são SVGs derivados de âncoras dos nós;
- cards do mapa completo mostram apenas dois primeiros termos do nome e ocultam datas/status;
- `mobileFamilyMapFullOverviewCompactFix.ts` compacta `Tios maternos` e reconstrói conectores.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Exportação e paletas

- A paleta laranja deve permanecer quente, terracota e solar.
- A paleta marrom preserva caráter documental/sépia.
- A seção `Exportar` do painel desktop exibe somente `Salvar Imagem` e `Imprimir`.
- `Salvar Imagem` é captura de área real da tela.
- `Imprimir` abre janela nativa a partir de página limpa.
- `Imagem` e `PDF` não são ações diretas expostas no painel principal; se existirem helpers internos, são legado/fallback técnico.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Administração e notificações

### Administração

A área administrativa deve manter rotas protegidas, header reduzido e páginas especializadas. Alterações nessa frente devem preservar guards, auditoria, tabelas de configuração e documentação funcional correspondente.

*Origem: [`docs/arquitetura/DECISOES_ARQUITETURAIS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md).*

### Notificações administrativas: arquivos de implementação

| Área | Arquivos principais |
|---|---|
| Painel administrativo | `src/app/pages/admin/AdminNotificacoes.tsx` |
| Configuração | `src/app/components/admin/notifications/AdminNotificationConfiguration.tsx` |
| Formatadores | `src/app/components/admin/notifications/adminNotificationFormatters.ts` |
| Catálogo base | `src/app/constants/adminNotificationCatalog.ts` |
| Extensões runtime de catálogo | `src/app/constants/adminNotificationCatalogRuntimeExtensions.ts` |
| Persistência e reconciliação | `src/app/services/adminNotificationConfigurationService.ts` |
| Destinatários | `src/app/services/notificationRecipientsService.ts` |
| Primeiro acesso ao mapa | `src/app/services/firstMapWelcomeNotificationService.ts`, `src/app/components/TreeAccessRoute.tsx` |
| Modelos runtime catalogados | `first_access_welcome`, `admin_new_link_confirmed` e respectivos templates |
| Dispatch | `src/app/services/notificationDispatchService.ts`, `src/app/services/notificationAdminService.ts`, `src/app/services/notificationScheduledService.ts` |
| Header/dropdown | `src/app/components/layout/HeaderNotificationsDropdown.tsx` |

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Catálogo administrativo de notificações

- `adminNotificationCatalogRuntimeExtensions.ts` adiciona modelos runtime sem alterar o catálogo base original.
- `adminNotificationConfigurationService.ts` deve mesclar catálogo base, extensões runtime e catálogo persistido.
- A reconciliação deve preservar itens customizados pelo admin e adicionar apenas definições ausentes.
- Modelos catalogados nesta etapa: `first_access_welcome` e `admin_new_link_confirmed`.
- A catalogação/editabilidade não implica, por si só, que todos os gatilhos reais já usem o template persistido; a conexão do dispatch deve ser etapa separada e testada.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Identidade, onboarding e autorização — implementação

### Rotas de onboarding

| Rota | Etapa | Observações |
|---|---:|---|
| `/minha-arvore/editar` | Alias | Redireciona para `/meus-dados`. |
| `/meus-dados` | 1 | Dados pessoais, status vivo/falecido, redes sociais e questionário IA. |
| `/meus-vinculos` | 2 | Vínculos familiares, cônjuges, filhos, irmãos e pets. |
| `/arquivos-historicos` | 3 | Fatos e arquivos históricos. |
| `/preferencias` | 4 | Apenas pessoa viva. |
| `/revisao-dados` | 5 | Revisão final e pendências. |
| `/vincular-perfil` | Apoio | Vinculação de usuário a perfil. |
| `/mapa-familiar` | Pós-onboarding | Visualização da árvore. |

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Fluxos de onboarding

Pessoa viva:

```text
/meus-dados -> /meus-vinculos -> /arquivos-historicos -> /preferencias -> /revisao-dados -> /mapa-familiar
```

Pessoa falecida:

```text
/meus-dados -> /meus-vinculos -> /arquivos-historicos -> /revisao-dados -> /mapa-familiar
```

`/preferencias` deve redirecionar pessoa falecida para `/revisao-dados` após aplicar defaults seguros.

*Origem: [`docs/arquitetura/ROTAS_E_GUARDS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md).*

### Primeiro acesso: arquivos de implementação

| Área | Arquivos principais |
|---|---|
| Dados pessoais e questionário `Sobre Mim` | `src/app/pages/MeusDados.tsx`, `src/app/pages/MeusDadosWithInlineProfileBio.tsx` |
| Texto de perfil e IA | `src/app/services/profileQuestionnaireService.ts`, `api/ai.ts` |
| Pessoa ativa e perfis gerenciados | `src/app/services/memberProfileService.ts`, `src/app/services/responsiblePerspectiveService.ts`, `src/app/services/personResponsibleLinksService.ts`, `src/app/components/layout/UserProfileMenu.tsx` |
| Vínculos, pets, cônjuges e rascunhos | `src/app/pages/MeusVinculos.tsx`, `src/app/pages/MeusVinculosWithProfileBio.tsx`, `src/app/pages/MeusVinculosMobileShortcutsPage.tsx` |
| Modal de pet | `src/app/pages/meus-vinculos/MeusVinculosPetEditorPortal.tsx` |
| Fatos e arquivos históricos | `src/app/components/ArquivosHistoricos.tsx`, `src/app/pages/ArquivosHistoricosPage.tsx` |
| Revisão final | `src/app/pages/RevisaoDados.tsx`, `src/app/pages/RevisaoDadosFlowPage.tsx` |
| Guards | `src/app/components/MemberRoute.tsx`, `src/app/components/TreeAccessRoute.tsx`, `src/app/services/memberProfileService.ts` |

Contratos atuais:

- o questionário `Sobre Mim` é opcional;
- Mini Bio e Curiosidades são opcionais;
- `Pular Tudo` abre a tela final sem exigir característica selecionada;
- `Voltar ao questionário` retorna à primeira etapa via `meus-dados:questionnaire-reset`;
- a geração de Mini Bio/Curiosidades deve usar a pessoa ativa editável;
- quando há `responsiblePerspective`, a pessoa administrada tem prioridade sobre o perfil principal do usuário responsável;
- rascunhos de `/meus-dados` devem ser segmentados por `user.id` e `pessoa.id`.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Perfis gerenciados e pessoa ativa

| Elemento | Responsabilidade |
|---|---|
| `person_responsible_links` | Vínculo pessoa-a-pessoa que define quem pode administrar perfis legados, crianças ou pessoas sob responsabilidade. |
| `responsiblePerspectiveService.ts` | Perspectiva ativa no cliente; guarda `pessoaId`, nome, estado memorial e metadados de exibição. |
| `getCurrentUserEditablePeopleWithPessoa()` | Deve retornar pessoas editáveis por vínculo direto e por responsabilidade. |
| `person_profile_questionnaire_answers` | Respostas do questionário `Sobre Mim`; RLS precisa aceitar vínculo direto e responsabilidade válida. |

A regra transversal é não misturar usuário autenticado, pessoa principal e pessoa administrada. Páginas de primeiro acesso devem sempre operar sobre o `pessoa.id` ativo.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Primeiro acesso e rascunhos locais

- O primeiro acesso usa rotas de membro com estado preservado por usuário e pessoa vinculada.
- Rascunhos de `/meus-dados` e `/meus-vinculos` podem usar `sessionStorage` com chave segmentada por `user.id` e `pessoa.id`.
- Rascunhos são proteção auxiliar de UX; falhas de storage não bloqueiam salvamento nem navegação.
- O fluxo preserva a ordem `/meus-dados` → `/meus-vinculos` → `/arquivos-historicos` → `/preferencias` → `/revisao-dados` → `/mapa-familiar`.
- `MemberRoute` e `TreeAccessRoute` bloqueiam rotas internas enquanto `dados_confirmados = false`.
- Pessoa marcada como falecida em `/meus-dados` pula `/preferencias`.
- Alterações de vínculos que dependem de aprovação são pendência, não gravação definitiva.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Tutorial de primeiro acesso

- `FirstLoginTutorial.tsx` deve armazenar o índice da etapa em `sessionStorage` com chave de versão.
- Ao reabrir o tutorial na mesma sessão, a etapa corrente pode ser restaurada.
- Seletores inválidos, elementos ausentes, targets não visíveis e falhas de cálculo de layout não podem quebrar a rota.
- Quando nenhum alvo válido for encontrado, o painel deve cair para posição centralizada/segura, preservando o avanço do tutorial.
- A finalização limpa a etapa armazenada e chama o fluxo normal de conclusão.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Badges de vínculos e RLS

- `/meus-vinculos` depende de `user_person_links` para distinguir `Cadastrado` de `Pré-cadastrado`.
- A migration `20260701090000_allow_member_link_status_lookup.sql` viabiliza a leitura necessária por membros autenticados.
- Qualquer endurecimento futuro deve preferir RPC que retorne apenas `pessoa_id`, evitando expor colunas não necessárias de `user_person_links`.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Perfis, conteúdo e integrações

### Perfil, timeline e conexões: arquivos de implementação

| Área | Arquivos principais |
|---|---|
| Timeline de perfil | `src/app/components/Timeline/PersonTimeline.tsx`, `src/app/utils/buildPersonTimeline.ts` |
| Preview de PDF | `src/app/components/Timeline/PdfDocumentPreview.tsx` |
| Relação no perfil | `src/app/components/person/RelationshipFinder.tsx` |
| Conexão em `/curiosidades` | `src/app/pages/curiosidades/CuriosidadesConnectionSection.tsx`, `src/app/pages/home/ConnectionDiscoveryPanel.tsx` |
| Cálculo e formatação | `src/app/utils/relationshipDegree.ts`, `src/app/utils/relationshipDegreeDisplay.ts`, `src/app/utils/relationshipSentenceOverrides.ts` |
| Testes de frases | `src/app/utils/relationshipSentenceOverrides.test.ts` |

Contratos atuais:

- `PersonTimeline` renderiza anexos sem cabeçalho intermediário e usa modal para PDF.
- `PdfDocumentPreview` carrega PDF.js por CDN e renderiza páginas em canvas.
- `RelationshipFinder` calcula no perfil com `includeInactiveSpouses: true`.
- `ConnectionDiscoveryPanel` centraliza a frase final de conexão na aba de `/curiosidades`.
- `relationshipSentenceOverrides.ts` cobre padrões por filho em comum e família de cônjuge.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Conteúdos automáticos de pessoa: arquivos de implementação

| Área | Arquivos principais |
|---|---|
| Admin | `src/app/pages/admin/AdminPeopleContentSettings.tsx` |
| Serviço frontend | `src/app/services/personInsightsService.ts` |
| Edge Function | `supabase/functions/generate-person-insights/index.ts` |
| Signo solar | `src/app/utils/zodiac.ts` |
| Tabela esperada | `person_generated_insights` |

Contratos atuais:

- tipos de insight: `astrology` e `historical_events`;
- `historical_events` deve conter `title`, `main_event`, `period_title`, `brazil` e `world`;
- geração automática depende de data de nascimento completa;
- alteração na Edge Function exige deploy próprio no Supabase;
- salvamento manual do admin usa `upsertPersonGeneratedInsight`.

#### Dependência externa carregada em runtime

`PdfDocumentPreview.tsx` carrega PDF.js via CDN:

```text
https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js
https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js
```

Essa dependência não aparece em `package.json`. Alterações nessa estratégia devem atualizar `ATTRIBUTIONS.md`, deploy/cache/CDN e este inventário.

*Origem: [`docs/INVENTARIO_TECNICO.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md).*

### Timeline, anexos e preview de PDF

- `PersonTimeline.tsx` renderiza eventos e anexos no perfil.
- `TimelineAttachments` retorna `null` quando não há anexos.
- Anexos aparecem em cards internos sem título intermediário.
- `ATTACHMENT_ACTION_CLASS` padroniza visualmente `Abrir` e `Baixar`.
- Para PDF, `Abrir` altera o estado `previewAttachment` e abre `AttachmentPreviewDialog`.
- `AttachmentPreviewDialog` usa `PdfDocumentPreview` quando `attachment.kind === 'pdf'`.
- Para não-PDF com URL, a pré-visualização pode usar iframe ou nova aba, conforme o tipo.
- `PdfDocumentPreview` carrega PDF.js por CDN, configura `GlobalWorkerOptions.workerSrc`, busca o arquivo por `fetch(url, { cache: 'no-store' })`, lê `ArrayBuffer` e renderiza cada página em canvas.
- O componente mantém estados `idle`, `loading`, `ready` e `error`.
- Ao desmontar, remove canvases renderizados e limpa o container.
- `Abrir em nova aba` é fallback permanente no rodapé do modal.

Regras técnicas:

- não usar Google Viewer em iframe, pois pode ser bloqueado por `X-Frame-Options: sameorigin`;
- não depender do viewer nativo do navegador para renderizar PDF remoto dentro do modal;
- não remover o botão `Baixar` do card da timeline;
- se o projeto migrar de CDN para `pdfjs-dist`, atualizar dependências, atribuições e inventário.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Parentesco, conexões e sobrescritas de frases

- `calculateRelationshipDegree` continua sendo a fonte do caminho no grafo.
- `relationshipDegreeDisplay.ts` formata o resultado geral, aplica inferência de gênero e gera frases para parentesco direto, avós/netos, tios/sobrinhos, primos e vínculos conjugais.
- `relationshipSentenceOverrides.ts` atua como camada final de frase para caminhos específicos que o classificador genérico encontra por filho em comum e família de cônjuge.
- `RelationshipFinder.tsx` usa `getRelationshipResultSentenceWithOverrides` no perfil.
- `ConnectionDiscoveryPanel.tsx` usa `getRelationshipResultSentenceWithOverrides` na aba de conexões.
- `CuriosidadesConnectionSection.tsx` delega a renderização do resultado ao painel compartilhado.

Padrões cobertos pela camada de sobrescrita:

- `parent>child>sibling>parent`;
- `parent>child>sibling>parent>spouse`.

Regras:

- frases devem privilegiar narrativa familiar clara;
- `Há uma ligação familiar entre...` deve ser fallback, não resultado para caminhos já conhecidos;
- termos de gênero devem respeitar `pessoa.genero` e, quando ausente, inferência conservadora por nome;
- novos padrões devem ter teste em `relationshipSentenceOverrides.test.ts` ou teste equivalente.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

### Conteúdos automáticos de pessoa

- `AdminPeopleContentSettings.tsx` permite gerar, regenerar, editar, limpar e salvar astrologia e fatos do nascimento.
- `personInsightsService.ts` invoca a Supabase Edge Function `generate-person-insights`, lê e persiste registros em `person_generated_insights`.
- `generate-person-insights/index.ts` exige data de nascimento completa, usa `OPENAI_API_KEY`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
- A Edge Function gera `astrology` e `historical_events`.
- Para fatos históricos, o prompt exige `title`, `main_event`, `period_title`, `brazil` e `world`.
- Se `brazil.body` ou `world.body` vierem vazios, a função chama um prompt de reparo.
- O conteúdo histórico final é normalizado antes do upsert.
- Registros históricos gerados pela função usam `prompt_version: v2-contexto-brasil-mundo`; salvamento manual do admin usa `prompt_version: admin-manual-v1`.

Regras:

- alteração na Edge Function exige `supabase functions deploy generate-person-insights`;
- alteração apenas no admin/frontend exige deploy do frontend;
- o admin deve impedir geração/salvamento sem data de nascimento completa;
- erro de IA deve retornar mensagem clara e não bloquear edição manual.

*Origem: [`docs/GUIA_IMPLEMENTACOES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md).*

## Contratos transversais

### Contratos transversais recentes

#### Linha do Tempo, anexos e PDF

- `PersonTimeline` renderiza eventos automáticos/manuais da pessoa.
- Anexos aparecem diretamente nos cards, sem título “Arquivos e registros vinculados”.
- PDFs têm botão `Abrir` e `Baixar`.
- `Abrir` abre modal controlado por `Dialog`.
- PDF é renderizado por `PdfDocumentPreview` com PDF.js + canvas.
- Google Viewer em iframe não deve ser usado por bloqueio potencial de `X-Frame-Options`.
- O botão `Abrir` deve manter a mesma hierarquia visual de `Baixar`.
- `Abrir em nova aba` permanece como fallback no rodapé do modal.

#### Conteúdos automáticos de pessoas

- `/admin/gestao-conteudo-pessoas` permite gerar, regenerar, editar, salvar e limpar conteúdos automáticos por pessoa.
- `astrology` e `historical_events` são os tipos atuais em `person_generated_insights`.
- Fatos do nascimento devem preservar `period_title`, `brazil` e `world`.
- A Edge Function `generate-person-insights` normaliza conteúdo histórico e tenta reparo automático se Brasil/Mundo vierem incompletos.
- Alterações na Edge Function exigem deploy com `supabase functions deploy generate-person-insights`.

#### Conexões familiares e parentesco

- A seção `Seu parentesco com ela/ele` usa `RelationshipFinder`.
- A seção `Qual a minha conexão com alguém?` usa `ConnectionDiscoveryPanel`.
- Frases principais devem usar `getRelationshipResultSentenceWithOverrides` quando disponível.
- `relationshipSentenceOverrides` cobre padrões por filho em comum e família do cônjuge.
- Termos com gênero conhecido/inferido devem usar forma específica (`avó`, `avô`, `sobrinha`, `sobrinho`, `casada`, `casado`).
- O fallback `Há uma ligação familiar entre...` não deve aparecer para padrões conhecidos.

*Origem: [`docs/README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/README.md).*

## Referência de instalação e operação (README anterior)

### Stack principal

- React 18;
- TypeScript;
- Vite 6;
- React Router 7;
- Tailwind CSS v4;
- Supabase Auth;
- Supabase Postgres;
- Supabase Storage;
- Supabase Edge Functions;
- ReactFlow/Dagre como legado ativo/dependência técnica, não como renderer público principal das views oficiais;
- Vitest;
- Playwright.

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Estrutura do repositório

```txt
src/app/
  components/        componentes reutilizáveis
  components/FamilyTree/
  contexts/          AuthContext e estado compartilhado
  lib/               cliente Supabase e utilitários base
  pages/             telas públicas, membro, fórum e admin
  services/          acesso a dados e regras de negócio
  types/             contratos TypeScript
  routes.tsx         rotas e guards

docs/
  README.md          índice canônico da documentação
  QA_MANUAL.md       QA manual centralizado
  arquitetura/       rotas, guards, usuários e modelo de dados
  funcionalidades/   documentação por funcionalidade
  operacao/          migrations, deploy, OAuth, Storage e manutenção
  historico/         registros históricos, rotas removidas e SQLs legados

supabase/
  migrations/        fonte da verdade do schema
  functions/         Edge Functions
```

Regra de organização:

- o root deve conter apenas arquivos essenciais do projeto;
- documentação técnica detalhada deve ficar em `docs/`;
- diagnósticos, relatórios antigos e SQLs soltos devem ficar em `docs/historico/` ou fora do repositório quando forem dumps sensíveis;
- `supabase/migrations` é a fonte da verdade do banco;
- SQL solto não substitui migration oficial.

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Variáveis de ambiente

Crie `.env.local` na raiz do projeto:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

Opcional, apenas para rotinas server/API que usem OpenAI:

```env
OPENAI_API_KEY=sua-chave
```

Opcional, apenas para liberar ferramentas destrutivas em ambiente controlado:

```env
VITE_ENABLE_DESTRUCTIVE_ADMIN_TOOLS=true
```

Não versionar `.env.local`, service role, dumps, tokens, backups ou secrets.

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Comandos principais

Instalação:

```bash
npm install
```

Desenvolvimento local:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Preview local do build:

```bash
npm run preview
```

Testes unitários:

```bash
npm test
```

Testes E2E:

```bash
npm run test:e2e
```

Testes E2E com UI:

```bash
npm run test:e2e:ui
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Rotas principais

#### Entrada e área de membro

- `/entrar`: login, cadastro e primeiro acesso;
- `/`: redireciona para `/mapa-familiar`, preservando query string;
- `/mapa-familiar`: Árvore Familiar, protegida por `TreeAccessRoute`;
- `/mapa-familiar-horizontal`: Mapa Genealógico, protegido por `TreeAccessRoute`;
- `/busca`: busca global autenticada, protegida por `TreeAccessRoute`;
- `/minha-arvore/editar`: edição da própria árvore/dados pelo membro, protegida por `MemberRoute`;
- `/meus-dados`: dados pessoais do usuário vinculado;
- `/meus-vinculos`: vínculos usuário-pessoa;
- `/vincular-perfil`: fluxo de solicitação/vínculo;
- `/calendario-familiar`: calendário familiar;
- `/meus-favoritos`: favoritos;
- `/notificacoes`: central de notificações;
- `/ajustar-notificacoes`: preferências de notificação.

#### Pessoas e fórum

- `/pessoa/:id`: perfil público/autenticado de pessoa;
- `/pessoas/:id`: alias/rota de perfil;
- `/forum`: fórum familiar;
- `/forum/novo`: novo tópico;
- `/forum/topico/:id`: detalhe do tópico;
- `/forum/topico/:id/editar`: edição do tópico.

#### Admin

- `/admin/login`: entrada admin pública/legada;
- `/admin` e `/admin/dashboard`: dashboard administrativo;
- `/admin/home`: configuração visual da entrada;
- `/admin/pessoas`: listagem de pessoas;
- `/admin/pessoas/novas`: pessoas com usuário autenticado vinculado;
- `/admin/pessoas/nova`: criação de pessoa;
- `/admin/pessoas/:id`: detalhe administrativo da pessoa;
- `/admin/pessoas/:id/editar`: edição administrativa da pessoa;
- `/admin/relacionamentos`: listagem de relacionamentos;
- `/admin/relacionamentos/novo`: criação de relacionamento;
- `/admin/responsaveis`: responsáveis por usuários e vínculos entre cadastros e pessoas;
- `/admin/importacao`: importação;
- `/admin/migrar-dados`: ferramenta destrutiva protegida por confirmação;
- `/admin/diagnostico`: diagnósticos administrativos;
- `/admin/integridade`: integridade de dados;
- `/admin/atividades`: histórico de atividades;
- `/admin/notificacoes`: administração de notificações.

A documentação detalhada de rotas fica em:

```txt
docs/arquitetura/ROTAS_E_GUARDS.md
```

O histórico das rotas removidas fica em:

```txt
docs/historico/ROTAS_REMOVIDAS.md
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Guards e permissões

- `MemberRoute`: exige usuário autenticado;
- `TreeAccessRoute`: protege as views da árvore e a busca autenticada;
- `ProtectedRoute`: protege rotas administrativas com verificação de admin;
- `permissionService`: centraliza permissões de admin e edição por pessoa vinculada.

Admin deve ser definido no banco por `profiles.role = 'admin'` ou fluxo equivalente documentado.

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Banco de dados e migrations

Use sempre:

```txt
supabase/migrations
```

como fonte da verdade do schema.

Não use SQLs soltos como schema principal em ambientes novos. Arquivos como `database-schema.sql`, `supabase_schema.sql`, `supabase_data.sql`, `diagnostico-*.sql`, `verificar-irmaos.sql`, `supabase/forum-schema.sql`, `supabase/google-calendar-schema.sql` ou similares devem ser tratados como histórico, diagnóstico ou backup local, não como fonte oficial.

Referência preventiva:

```txt
docs/historico/SQLS_LEGADOS.md
```

Antes de aplicar migrations em staging/produção:

1. revisar o SQL;
2. fazer backup quando aplicável;
3. validar em ambiente local/staging;
4. rodar build e testes;
5. aplicar apenas com autorização explícita.

Documentação operacional:

```txt
docs/operacao/MIGRATIONS_SUPABASE.md
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Ferramentas destrutivas

A rota abaixo é sensível:

```txt
/admin/migrar-dados
```

Ela pode apagar pessoas e relacionamentos antes de importar seed.

Em produção, deve permanecer bloqueada por padrão. Para liberar em ambiente controlado, use:

```env
VITE_ENABLE_DESTRUCTIVE_ADMIN_TOOLS=true
```

A tela ainda exige confirmação textual:

```txt
MIGRAR DADOS
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Deploy

Fluxo padrão:

```bash
npm install
npm run build
```

O artefato final fica em:

```txt
dist/
```

Para deploy estático, configure as variáveis de ambiente no provedor e publique `dist/`.

Se o provedor exigir, configure fallback SPA para:

```txt
index.html
```

Documentação de deploy:

```txt
docs/operacao/DEPLOYMENT.md
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Anti-regressão de rotas antigas

Não reativar como views de produto:

```txt
/minha-arvore
/genealogia
/visao-completa
```

Permitido:

- `/minha-arvore/editar` como rota vigente de edição do membro;
- termos como “minha árvore”, “genealogia” e “visão completa” como keywords, rótulos históricos ou texto explicativo, desde que apontem para rotas vigentes;
- ocorrências em `docs/historico/` claramente marcadas como legado.

Regra:

```txt
Keyword antiga não reativa rota antiga.
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*
