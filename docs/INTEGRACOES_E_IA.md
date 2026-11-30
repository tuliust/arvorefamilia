# Integrações, inteligência artificial e notificações

**Revisão editorial:** 29/11/2026. Contratos funcionais e técnicos de Google OAuth/Agenda, IA e notificações. Testes devem utilizar ambiente isolado, sem disparo externo nem consumo de APIs reais sem autorização. Variáveis e segredos nunca são reproduzidos como valores. Configuração efetiva precisa ser conferida nos serviços.

Blocos agrupados por responsabilidade; fontes versionadas identificadas ao final de cada seção. Regras históricas devem ser verificadas contra código e requisitos aprovados; este documento não comprova homologação. Consulte [auditoria](../AUDITORIA_E_MAPA.md).

**Governança vigente em 29/11/2026:** execução somente por conectores; não acionar GitHub Actions, deploy, migrations/repair, reativação de executores ou testes com dados reais. Comandos operacionais deste documento são referências para futura execução autorizada, não ordens para executar agora.

## Notificações na experiência do membro

### Notificações no header

O botão de notificações/alertas no header deve abrir dropdown de notificações recentes quando a experiência da página usar header autenticado.

Regras:

- no mobile, o dropdown deve aparecer na camada mais alta da página, acima de toolbar, canvas, painéis, busca e conteúdo;
- em rotas de mapa, abrir notificações não deve deslocar a toolbar mobile nem deixar backdrop preso;
- o rodapé do dropdown usa ações curtas com largura equivalente: `Ver todas` e `Preferências`;
- estado vazio deve permanecer legível, sem cortar botões;
- abrir o dropdown não deve deslocar indevidamente o layout da página.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Notificações

Rotas principais:

- `/notificacoes`;
- `/ajustar-notificacoes`.

Função:

- listar notificações do usuário;
- abrir um dropdown de notificações recentes a partir do header desktop das páginas de mapa e membro;
- permitir ajuste de preferências quando disponível;
- apoiar fluxos de vínculo, fórum ou administração.

Não regressão mínima:

- lista carrega;
- estado vazio renderiza;
- botão desktop de header abre o dropdown sem redirecionar imediatamente para `/notificacoes`;
- ações do rodapé do dropdown permanecem em uma linha e com largura equivalente;
- ajuste de preferência não quebra navegação.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

## IA na página de curiosidades

### Pergunte à IA

A área `Pergunte à IA` permite perguntas em linguagem natural sobre pessoas, relações, cidades, datas e padrões da árvore.

Regras:

- o placeholder do campo deve ser `Faça aqui sua pergunta…`;
- as sugestões rápidas devem preencher o card sem comprometer leitura;
- no mobile, a interface deve limitar visualmente a três sugestões rápidas;
- sugestões mobile devem ter texto alinhado à esquerda;
- a pergunta só deve ser enviada quando houver contexto familiar carregado e texto preenchido;
- a resposta deve usar o contexto estruturado da árvore, sem inventar dados ausentes.

O contrato técnico de IA está nas seções seguintes e no código de `api/ai.ts`.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

## Conteúdo individual e geração de IA

### Geração por IA

`api/ai.ts` usa `purpose === "profile_text"` para gerar textos de perfil.

Payload funcional esperado:

- dados básicos da pessoa ativa;
- fatos familiares disponíveis da pessoa ativa;
- contexto textual limitado;
- tipo de texto solicitado;
- estilo escolhido no questionário quando disponível;
- características, respostas e perguntas geradas vinculadas ao `pessoa.id` ativo;
- modo memorial quando a pessoa ativa estiver marcada como falecida.

A IA não deve ser tratada como fonte de verdade. O usuário deve poder revisar, ajustar ou descartar o texto gerado.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Conteúdos automáticos de pessoa

Além de Mini Bio e Curiosidades individuais, a aplicação possui conteúdos automáticos de perfil administrados em `/admin/gestao-conteudo-pessoas`.

Tipos atuais em `person_generated_insights`:

- `astrology`;
- `historical_events`.

Arquivos principais:

- `src/app/pages/admin/AdminPeopleContentSettings.tsx`;
- `src/app/services/personInsightsService.ts`;
- `supabase/functions/generate-person-insights/index.ts`;
- componentes de perfil que exibem os insights salvos.

#### Astrologia

Conteúdo esperado:

```json
{
  "body": "texto em um parágrafo",
  "sign": "Signo solar"
}
```

Regras:

- depende de data de nascimento completa;
- o signo pode ser calculado por `getZodiacSignFromBirthDate`;
- o admin pode editar manualmente o signo e o resumo;
- `Limpar astrologia` remove o insight correspondente;
- `Gerar conteúdos ausentes` não sobrescreve item já existente;
- `Regenerar conteúdos` força nova geração.

#### Fatos do nascimento

Conteúdo esperado:

```json
{
  "title": "DD/MM/AAAA — principal acontecimento do dia",
  "main_event": "parágrafo sobre o principal acontecimento",
  "period_title": "O que estava acontecendo na época",
  "brazil": {
    "title": "Brasil",
    "body": ["parágrafo 1", "parágrafo 2 opcional"]
  },
  "world": {
    "title": "Mundo",
    "body": ["parágrafo 1", "parágrafo 2 opcional"]
  }
}
```

Regras:

- `period_title` deve ter fallback `O que estava acontecendo na época`;
- `brazil.title` deve ter fallback `Brasil`;
- `world.title` deve ter fallback `Mundo`;
- os corpos de Brasil e Mundo são arrays de parágrafos;
- no admin, o campo de texto usa linha em branco para separar parágrafos;
- ao salvar manualmente, `toParagraphArray` converte o textarea em array;
- ao carregar, `toMultilineText` converte array em texto editável;
- respostas antigas com chaves `brasil`/`mundo` podem ser normalizadas para `brazil`/`world` na Edge Function;
- o conteúdo não deve ser salvo sem data de nascimento completa.

#### Reparo de conteúdo histórico incompleto

A Edge Function `generate-person-insights`:

1. normaliza a data de nascimento em `DD/MM/AAAA` ou `YYYY-MM-DD`;
2. chama a IA para gerar `astrology` e `historical_events`;
3. para `historical_events`, verifica se `brazil.body` e `world.body` têm pelo menos um parágrafo;
4. se faltar contexto, chama prompt de reparo;
5. normaliza o conteúdo final;
6. salva com `prompt_version: "v2-contexto-brasil-mundo"`.

Não regressão:

- não perder `brazil` e `world` ao editar/salvar pelo admin;
- não exibir apenas cards vazios de Brasil/Mundo no perfil;
- não trocar as chaves persistidas para `brasil`/`mundo`;
- erro de IA deve aparecer como feedback não bloqueante;
- deploy da Edge Function é obrigatório quando `supabase/functions/generate-person-insights/index.ts` mudar.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Mini bio

A mini bio deve:

- resumir a pessoa em linguagem natural;
- evitar extrapolações sem base nos dados existentes;
- ser adequada para apresentação na área familiar autenticada e telas internas;
- manter tom respeitoso e familiar;
- respeitar limite de 500 caracteres quando gerada por IA;
- poder permanecer vazia sem bloquear o onboarding.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Curiosidades individuais

As curiosidades individuais devem:

- destacar fatos de perfil, família, locais, datas ou relações;
- evitar inventar eventos;
- ser separadas das estatísticas gerais da página `/curiosidades`;
- respeitar limite de 500 caracteres quando geradas por IA;
- poder permanecer vazias sem bloquear o onboarding.

A página `/curiosidades` continua documentada em `FUNCIONALIDADES_E_MODULOS.md`.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Integrações relevantes

Conferir implementação em:

- `api/ai.ts`;
- `src/app/pages/MeusDados.tsx`;
- `src/app/pages/MeusDadosWithInlineProfileBio.tsx`;
- `src/app/services/memberProfileService.ts`;
- `src/app/services/responsiblePerspectiveService.ts`;
- `src/app/services/profileQuestionnaireService.ts`;
- `src/app/pages/curiosidades` quando aplicável;
- `src/app/services/personInsightsService.ts` quando aplicável;
- `src/app/pages/admin/AdminPeopleContentSettings.tsx` para edição administrativa dos conteúdos automáticos;
- `supabase/functions/generate-person-insights/index.ts` para geração de astrologia e fatos históricos;
- componentes de perfil em `src/app/components`;
- policies de `person_profile_questionnaire_answers` quando houver edição de perfil gerenciado.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

## Catálogo e dispatch de notificações

### Arquivos principais

| Área | Arquivos principais |
|---|---|
| Página administrativa | `src/app/pages/admin/AdminNotificacoes.tsx` |
| Aba de configuração | `src/app/components/admin/notifications/AdminNotificationConfiguration.tsx` |
| Formatadores de labels e variáveis | `src/app/components/admin/notifications/adminNotificationFormatters.ts` |
| Catálogo base/fallback | `src/app/constants/adminNotificationCatalog.ts` |
| Extensões runtime do catálogo | `src/app/constants/adminNotificationCatalogRuntimeExtensions.ts` |
| Persistência da configuração, catálogo e regras de variáveis | `src/app/services/adminNotificationConfigurationService.ts` |
| Resolução de destinatários | `src/app/services/notificationRecipientsService.ts` |
| Registro do primeiro acesso ao mapa | `src/app/services/firstMapWelcomeNotificationService.ts`, `src/app/components/TreeAccessRoute.tsx` |
| UI base de formulário | `src/app/components/ui/textarea.tsx`, `Input`, `Select`, `Checkbox`, `Button`, `Card` |
| Rascunho local da página | `localStorage` nas chaves `arvorefamilia:admin-notifications-console-config` e `arvorefamilia:admin-notifications-active-tab` |

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Fronteira entre catálogo e dispatch

A administração do catálogo define nomes, textos, canais, destinatários e variáveis disponíveis. O envio real depende do fluxo de dispatch consumir essas configurações no evento correspondente. A UI não deve prometer entrega real quando o gatilho estiver apenas catalogado/preparado.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Camadas de dados

A arquitetura separa três camadas:

| Camada | Responsabilidade |
|---|---|
| `notificacoes_usuario` | Entrega real ao usuário final. |
| `preferencias_notificacao` | Preferências individuais do usuário. |
| `admin_notification_configurations` e `admin_notification_catalogs` | Administração do catálogo, overrides, templates, canais, frequências, grupos, sugestões e regras de variáveis. |

`src/app/constants/adminNotificationCatalog.ts` permanece como base técnica e fallback. `src/app/constants/adminNotificationCatalogRuntimeExtensions.ts` adiciona modelos runtime catalogados sem alterar diretamente o arquivo-base original. Quando houver catálogo persistido válido, a UI administrativa deve preferir os serviços de carregamento do catálogo em vez de depender exclusivamente de imports estáticos.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Aba `Configuração`

A aba de configuração permite ajustar uma notificação específica sem misturar catálogo administrativo com entregas reais.

Regras implementadas:

- o card superior exibe seleção de tipo de notificação, frequência e status;
- o status deve usar opções humanas `Ativo` e `Inativo`;
- o botão `Salvar` persiste overrides, regras de variáveis e definições customizadas;
- o botão `Novo tipo` cria definição customizada com tipo e template associados;
- campos editáveis principais: `Título`, `Texto` e `CTA`;
- em tipos customizados, o título preenchido pelo admin deve virar o nome administrativo exibido no seletor, substituindo o rótulo genérico `Nova notificação N`;
- alterações de conteúdo devem ser mantidas em `contentOverrides` até o salvamento;
- a aba ativa deve ser preservada em `localStorage` para evitar retorno indevido para `Visão geral` ao trocar de aba do navegador ou remontar a página;
- rascunhos ainda não salvos devem ser preservados localmente em `arvorefamilia:admin-notifications-console-config`;
- erros de salvamento devem usar `toast`, não diálogo nativo;
- estado de carregamento deve bloquear duplo clique e mostrar feedback textual.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Modelos runtime catalogados

Modelos adicionados em 2026-07-02:

| Tipo | Template | Nome administrativo | Status |
|---|---|---|---|
| `first_access_welcome` | `first_access_welcome_template` | `Boas-vindas de primeiro acesso` | Catalogado/editável; conexão total do dispatch deve ser validada separadamente. |
| `admin_new_link_confirmed` | `admin_new_link_confirmed_template` | `Novo vínculo confirmado` | Catalogado/editável; conexão total do dispatch deve ser validada separadamente. |

Grupos runtime adicionados:

- `trigger_user`;
- `specific_users`;
- `close_family`.

A existência desses modelos na aba `Configuração` significa que o admin pode editar título, texto, CTA, canais, destinatários e variáveis. Não significa, por si só, que todos os gatilhos reais já renderizam a mensagem a partir do catálogo persistido.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Variáveis

A UI permite inserir variáveis no campo ativo no ponto do cursor.

Regras:

- o campo ativo pode ser `Título`, `Texto` ou `CTA`;
- clicar em uma variável insere o token no cursor, preservando seleção quando houver texto selecionado;
- após inserir, o campo deve manter foco e cursor após o token;
- `{{nome}}` deve ser inserido como `{{nome_curto}}`;
- `{{nome_autor}}` deve ser inserido como `{{nome_autor_curto}}`;
- novas variáveis digitadas pelo admin devem ser normalizadas para `snake_case`, sem acentos e dentro de `{{ }}`;
- variáveis duplicadas não devem ser adicionadas novamente.

#### Regras de variáveis

A seção `Editar regras das variáveis` permite definir como cada variável deve ser resolvida no momento de renderizar ou disparar a mensagem.

Configurações aceitas por variável:

| Campo | Uso |
|---|---|
| `source` | Origem da variável: `auto`, `fixed`, `trigger_context`, `profile` ou `date`. |
| `value` | Valor fixo ou fallback. Para `{{link}}`, representa o link considerado pela notificação. |
| `dateFormat` | Formato de data: `short`, `long`, `relative` ou `custom`. |
| `customFormat` | Máscara personalizada quando `dateFormat` for `custom`. |
| `description` | Observação administrativa opcional. |

Regras:

- `{{link}}` pode ser configurado com valor fixo, por exemplo `/mapa-familiar`;
- variáveis de data podem receber formato curto, longo, relativo ou personalizado;
- a configuração das variáveis deve persistir em `admin_notification_configurations.variable_settings`;
- o snapshot de catálogo em `admin_notification_catalogs.notification_templates` pode carregar `variableSettings` em cada template;
- as regras de variáveis definem contrato administrativo, mas a resolução final no envio depende do dispatcher ou renderer do template.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Canais

Canais aceitos na configuração administrativa:

- `interna`;
- `email`;
- `push`;
- `whatsapp`.

Um canal fora da lista padrão permitida pelo tipo pode aparecer como extra administrativo, mas isso não garante entrega real se o dispatcher/canal correspondente não estiver implementado ou configurado.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Destinatários

Grupos de destinatários podem vir do catálogo base, do catálogo persistido ou de grupos adicionais da UI.

Destinatários avançados aceitos:

| Grupo | Uso |
|---|---|
| `trigger_user` | Usuário que realizou a ação que originou a notificação. |
| `specific_users` | Usuários selecionados manualmente pelo admin. |
| `close_family` | Familiares próximos do usuário ou pessoa do gatilho. |

`close_family` deve considerar, quando os dados existirem, pai, mãe, irmãos, cônjuge ativo, filhos, netos e sobrinhos.

Usuários específicos devem ser representados com token técnico segmentado, por exemplo `specific_user:<userId>`, para não confundir grupo de destinatário com ID de usuário.

#### Eventos do usuário do gatilho

Quando `trigger_user` é selecionado, a UI deve exibir seleção complementar de eventos que indicam qual ação define o usuário destinatário.

Eventos administrativos previstos:

| Evento | Token | Status |
|---|---|---|
| Primeiro acesso ao mapa familiar | `trigger_event:first_map_access` | Implementado para `/mapa-familiar`. |
| Primeiro login | `trigger_event:first_login` | Preparado para conexão posterior com autenticação. |
| Conclusão do primeiro acesso | `trigger_event:onboarding_completed` | Preparado para conexão posterior com onboarding/revisão. |
| Atualização própria de perfil | `trigger_event:profile_updated` | Preparado para conexão posterior com edição de perfil. |

Regras:

- selecionar `Usuário do gatilho` deve adicionar o grupo `trigger_user`;
- quando `trigger_user` for marcado, `trigger_event:first_map_access` pode ser pré-selecionado por ser o gatilho real já implementado;
- eventos de gatilho devem ser persistidos em `recipientOverrides` como tokens `trigger_event:<evento>`;
- o card `Usuário do gatilho` não executa ação sozinho; ele apenas define que o destinatário será resolvido pelo contexto do evento;
- eventos preparados não devem prometer envio real enquanto não houver conexão no dispatch layer.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Persistência

O botão `Salvar` deve persistir:

- `frequencyOverrides`;
- `contentOverrides`;
- `channelOverrides`;
- `recipientOverrides`;
- `activeOverrides`;
- `variableOverrides`;
- `variableSettings`;
- `customDefinitions`.

Definições customizadas devem incluir tipo e template. Tipos customizados podem usar prefixo `custom_notification_`.

Ao salvar um tipo customizado, o título visível do formulário deve atualizar `administrativeName`, `shortName` e `template.title`. O link padrão deve respeitar `{{link}}` quando essa variável tiver valor configurado.

O rascunho local em `localStorage` é mecanismo de recuperação de edição, não substitui persistência remota. A fonte remota para configuração continua sendo Supabase.


#### Reconciliação do catálogo

Ao carregar a configuração, o serviço deve:

1. montar o catálogo default com base técnica e extensões runtime;
2. carregar o catálogo salvo em `admin_notification_catalogs` quando existir;
3. adicionar itens default/runtime ausentes;
4. preservar itens já existentes e customizados pelo admin;
5. salvar de volta apenas quando houver diferença real.

Essa reconciliação evita perda de customizações e permite que novos modelos versionados apareçam na UI sem migration adicional de conteúdo.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Primeiro acesso real ao mapa

O primeiro acesso real de um usuário autenticado a `/mapa-familiar` pode gerar notificação interna de boas-vindas.

Regras:

- o evento deve ser deduplicado por usuário;
- a deduplicação deve usar registro persistido em `user_first_map_accesses` quando a tabela existir;
- falha ao registrar ou enviar a notificação não deve bloquear o carregamento do mapa;
- a entrega real deve continuar gravando em `notificacoes_usuario`.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Migrations relacionadas

Quando esta frente estiver ativa no ambiente remoto, validar as migrations:

- `supabase/migrations/20260701120000_persist_admin_notification_config_and_first_map_access.sql`;
- `supabase/migrations/20260701143000_persist_full_admin_notification_catalog.sql`;
- `supabase/migrations/20260701170000_add_variable_settings_to_admin_notification_config.sql`.

Se a migration não existir no ambiente remoto, a UI deve falhar de forma defensiva ou cair para catálogo base/fallback sem quebrar a navegação administrativa.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### QA mínimo

1. Abrir `/admin/notificacoes` como admin.
2. Entrar na aba `Configuração`.
3. Trocar tipo de notificação e confirmar que título, texto, CTA, canais, destinatários, frequência, status e variáveis carregam corretamente.
4. Editar `Título`, `Texto` e `CTA`.
5. Confirmar que, em tipo customizado, o título editado aparece no seletor de tipo e substitui `Nova notificação N` após salvar/recarregar.
6. Inserir variável no cursor do campo ativo.
7. Confirmar que `{{nome}}` entra como `{{nome_curto}}`.
8. Confirmar que `{{nome_autor}}` entra como `{{nome_autor_curto}}`.
9. Criar nova variável e validar normalização.
10. Abrir `Editar regras das variáveis`.
11. Configurar `{{link}}` com valor `/mapa-familiar`.
12. Configurar variável de data com `short`, `long`, `relative` e `custom`.
13. Alternar `Ativo/Inativo`.
14. Criar `Novo tipo`.
15. Selecionar destinatário `Usuário do gatilho` e confirmar abertura do seletor de eventos.
16. Confirmar que `Primeiro acesso ao mapa familiar` aparece como implementado.
17. Selecionar `Primeiro login`, `Conclusão do primeiro acesso` ou `Atualização própria de perfil` e confirmar que aparecem como preparados, sem prometer envio real.
18. Selecionar destinatário `Usuários específicos` e escolher mais de um usuário.
19. Selecionar destinatário `Familiares próximos`.
20. Trocar de aba do navegador ou rememorar a rota e confirmar que a aba `Configuração` e o rascunho foram preservados.
21. Salvar e recarregar a página.
22. Confirmar que a configuração salva retorna do Supabase.
23. Confirmar que `variable_settings` foi gravado em `admin_notification_configurations`.
24. Testar falha de rede/serviço e confirmar uso de `toast` sem diálogo nativo.
25. Em usuário membro, acessar `/mapa-familiar` pela primeira vez e verificar deduplicação da notificação quando a migration estiver aplicada.


26. Confirmar que `Boas-vindas de primeiro acesso` aparece no seletor de tipo.
27. Confirmar que `Novo vínculo confirmado` aparece no seletor de tipo.
28. Editar e salvar um desses modelos, recarregar a página e confirmar que a customização não foi sobrescrita pela reconciliação.
29. Criar tipo customizado, recarregar e confirmar que a reconciliação não removeu o tipo.
30. Validar que a UI não promete disparo real por template persistido quando o gatilho ainda estiver apenas preparado.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

### Não regressão

- Slugs crus não devem aparecer como texto principal de leitura quando houver label humano.
- `Texto`, `Título`, `CTA`, `Frequência`, `Canais`, `Destinatários`, `Status` e `Variáveis` devem preservar acentuação correta.
- O botão `Salvar` não deve sumir quando houver alteração configurável.
- O botão `Novo tipo` não deve criar tipo sem template correspondente.
- Tipos customizados não devem permanecer como `Nova notificação N` depois que o admin preencher título e salvar.
- `Usuário do gatilho` deve abrir configuração de eventos e persistir tokens `trigger_event:<evento>`.
- A seleção de `Usuários específicos` deve continuar persistindo tokens `specific_user:<userId>`.
- `variable_settings` não deve ser perdido ao salvar ou reabrir a aba de configuração.
- Trocar de aba do navegador não deve levar o admin de volta para `Visão geral` nem apagar rascunhos da aba `Configuração`.
- A inserção de variável não deve sempre ir para o fim do campo quando o cursor estiver no meio do texto.
- A configuração administrativa não deve criar notificação real em `notificacoes_usuario` por si só; entrega continua sendo responsabilidade do fluxo de dispatch.
- A reconciliação do catálogo não deve apagar `customDefinitions`, templates editados ou labels alterados pelo admin.
- Os modelos `first_access_welcome` e `admin_new_link_confirmed` devem permanecer editáveis na aba `Configuração`.
- Entrega real e catálogo administrativo devem permanecer separados.

*Origem: [`docs/funcionalidades/NOTIFICACOES_ADMIN.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md).*

## Google OAuth e Agenda

### 1. Objetivo

Este documento orienta a configuração e manutenção da integração com Google OAuth/Google Agenda.

Use para:

- configurar consent screen;
- revisar domínio e redirect URI;
- adicionar test users;
- configurar secrets;
- publicar Edge Functions;
- diagnosticar bloqueios de OAuth;
- validar conexão no calendário familiar.

Não use este documento para ajustes visuais do calendário mobile.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 2. Escopo da integração

Arquivos relevantes:

```txt
src/app/pages/CalendarioFamiliar.tsx
src/app/services/googleCalendarService.ts
supabase/functions/google-calendar-auth/index.ts
supabase/functions/google-calendar-callback/index.ts
supabase/functions/google-calendar-sync/index.ts
docs/FUNCIONALIDADES_E_MODULOS.md
```

Regras:

- frontend não manipula client secret;
- tokens sensíveis ficam em Edge Function/backend/Supabase;
- usuário precisa estar autenticado;
- falha do Google deve ser exibida como erro controlado;
- app em Testing exige usuários cadastrados como test users.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 3. O que não é OAuth

Ajustes abaixo não alteram OAuth:

- cinco botões mobile de categoria;
- bolinha colorida acima do texto;
- layout mobile do calendário;
- copy local do botão;
- CSS do calendário;
- filtro visual de categorias.

OAuth só entra no escopo quando mudar:

- escopos;
- redirect URI;
- consent screen;
- domínio;
- Edge Functions `google-calendar-*`;
- secrets;
- service `googleCalendarService.ts`;
- textos públicos exigidos pela verificação Google.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 4. Secrets

Secrets devem ficar no Supabase/Edge Functions ou backend seguro.

Exemplos conceituais:

```bash
supabase secrets set GOOGLE_CLIENT_ID="..."
supabase secrets set GOOGLE_CLIENT_SECRET="..."
supabase secrets set GOOGLE_REDIRECT_URI="https://seudominio.com/..."
supabase secrets set SITE_URL="https://seudominio.com"
```

Regras:

- não usar `VITE_GOOGLE_CLIENT_SECRET`;
- não commitar `.env.local`;
- não colar client secret em prompt, issue, log ou documentação;
- preview e produção podem exigir redirect URIs diferentes;
- confirmar projeto Supabase antes de testar.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 5. Consent screen

A tela de consentimento deve estar alinhada com:

- domínio final;
- nome público do app;
- descrição da integração;
- política de privacidade pública;
- termos de uso públicos;
- escopos solicitados;
- e-mail de suporte;
- redirect URI autorizado.

Páginas públicas necessárias:

```txt
/entrar
/privacidade
/termos
```

Regras:

- `/privacidade` e `/termos` devem abrir sem login;
- `/entrar` deve explicar a plataforma de forma pública;
- não prometer funcionalidade Google além do implementado/aprovado.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 6. Modo Testing

Enquanto o app OAuth não estiver aprovado para produção:

```txt
Usuários reais que testarem Google Agenda devem ser adicionados como test users.
```

Checklist:

1. abrir Google Cloud Console;
2. selecionar projeto correto;
3. confirmar OAuth consent screen;
4. confirmar app em Testing;
5. adicionar e-mail do usuário;
6. conferir redirect URI;
7. testar em `/calendario-familiar`.

Bloqueio por usuário não cadastrado como test user não é bug de frontend.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 7. Edge Functions

Comandos de referência para futura janela autorizada; não executar deploy durante revisão documental:

```bash
supabase functions list
supabase functions deploy google-calendar-auth
supabase functions deploy google-calendar-callback
supabase functions deploy google-calendar-sync
```

Antes de testar:

- secrets configurados;
- domínio e redirect URI corretos;
- usuário testador cadastrado quando Testing;
- frontend apontando para Supabase correto.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 8. Checklist manual

```txt
1. Abrir /entrar sem login.
2. Abrir /privacidade sem login.
3. Abrir /termos sem login.
4. Entrar com usuário autorizado.
5. Abrir /calendario-familiar.
6. Clicar para conectar Google Agenda.
7. Confirmar redirect para Google.
8. Autorizar escopos.
9. Confirmar callback ao app.
10. Confirmar estado conectado ou erro controlado.
11. Sincronizar, se ação disponível.
12. Desconectar, se ação disponível.
```

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 9. Troubleshooting

| Sintoma | Causa provável | Ação |
|---|---|---|
| usuário bloqueado | app em Testing sem test user | adicionar e-mail no Google Cloud |
| redirect mismatch | URI diferente da configurada | corrigir redirect URI |
| erro de secret | secret ausente/incorreto | revisar secrets da Edge Function |
| callback não conclui | função não publicada ou erro server-side | conferir logs e deploy |
| calendário não conecta | escopo/domínio/consent screen | revisar configuração OAuth |
| UI quebra após falha Google | erro não tratado | corrigir tratamento no service/UI |

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 10. Segurança

- não expor tokens OAuth no frontend;
- não salvar client secret no repositório;
- não registrar tokens em logs;
- não usar service role no navegador;
- revogar tokens quando desconectar, se o fluxo implementar;
- respeitar escopos mínimos necessários;
- manter política de privacidade coerente com o uso real.

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 11. Relação com migrations

OAuth pode depender de tabelas/conexões no banco.

Se houver alteração de schema:

```txt
Criar migration revisada e seguir docs/operacao/MIGRATIONS_SUPABASE.md; não aplicar sem autorização.
```

Se a mudança for apenas consent screen, redirect URI, test user ou secret:

```txt
Não criar migration.
```

---

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

### 12. Critérios para atualizar este documento

Atualize quando houver:

- novo escopo Google;
- mudança de redirect URI;
- mudança de domínio;
- aprovação para produção;
- nova Edge Function Google;
- mudança em `googleCalendarService.ts`;
- alteração de exigência pública de privacidade/termos;
- novo troubleshooting recorrente.

*Origem: [`docs/operacao/OAUTH_GOOGLE.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md).*

## Regras de manutenção e fontes de verdade

IA auxilia redação, não constitui fonte de verdade genealógica. Questionário, Mini Bio e Curiosidades individuais são opcionais; a geração deve usar exclusivamente a pessoa ativa editável em perfil gerenciado, nunca misturar dados do responsável. Preservar o limite documentado de 500 caracteres dos textos gerados por IA, permitir revisão e fallback. A persistência do catálogo administrativo não implica que dispatch, destinatários ou `variable_settings` sejam consumidos por todos os gatilhos; validar cada evento e renderização isoladamente, sem envio real. Alterações de prompt/payload/RLS atualizam este documento, [perfis](PERFIS_E_VINCULOS.md), [migrations](operacao/MIGRATIONS_SUPABASE.md) quando cabível e [QA](operacao/QA_MANUAL.md).
