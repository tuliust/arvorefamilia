# Regras de não regressão

> Última revisão: 2026-07-04
> Escopo: contratos que não devem ser quebrados em novas alterações, incluindo layout compartilhado mobile dos mapas, scripts defensivos, exportação, onboarding, vínculos, notificações administrativas e perspectiva memorial, timeline com PDF, conexões de parentesco e conteúdos automáticos de pessoa.
> Status: referência operacional especializada; revisão documental 29/11/2026. Procedimentos sensíveis dependem dos gates do projeto.

## Rotas

- `/` deve continuar redirecionando para `/mapa-familiar`.
- No mobile, `/mapa-familiar` e `/linha-geracional` devem permanecer sob o layout compartilhado `TreeMapSharedLayout`, com header, toolbar superior e navegação inferior fora da área trocada pelo `<Outlet />`.
- `/mapa-familiar-horizontal` deve continuar usando a shell `Home`/`TreeHomeShell`, sem herdar o chrome compartilhado mobile.
- `/linha-geracional` deve continuar sendo experiência geracional mobile, mas como filha do layout compartilhado de mapas.
- `/pessoa/:id` e `/pessoas/:id` devem continuar apontando para `PersonProfile`.
- Rotas administrativas, exceto `/admin/login`, devem continuar protegidas por `ProtectedRoute`.
- Usuário com primeiro acesso incompleto (`dados_confirmados = false`) não pode acessar rotas internas fora do fluxo de onboarding.
- `/admin/gestao-conteudo-pessoas` não deve ser removida enquanto estiver listada em `routes.tsx` e no dashboard administrativo.

## Chrome mobile compartilhado

- Alternar `Formato` entre `/mapa-familiar` e `/linha-geracional` não pode remontar visualmente header, toolbar superior ou navegação inferior.
- A área trocada pelo `<Outlet />` deve ser somente o conteúdo central do mapa.
- `TreeMapSharedLayout`, `MobileTreeChromeContext`, `MapaFamiliarSharedRoute` e `LinhaGeracional mobileChromeMode="shared"` são parte do contrato vigente.
- O adaptador `MapaFamiliarSharedRoute` é transição: pode esconder o shell antigo do `Home` no mobile, mas não deve afetar desktop.
- Runtimes específicos de linha geracional podem estar montados no layout compartilhado desde que sejam isolados internamente por `pathname`, breakpoint e seletores explícitos.

## Scripts defensivos

- Scripts carregados por `index.html` devem estar documentados em `ARQUITETURA_TECNICA.md`, `DESIGN_SYSTEM.md` e `ARQUITETURA_TECNICA.md`.
- Novo script defensivo não pode ser adicionado sem escopo por rota, breakpoint e seletor.
- Scripts defensivos não podem substituir regra de domínio, schema, RLS, guard ou serviço.
- Scripts antigos de reorganização documental não devem reescrever `docs/README.md` com índice obsoleto.
- Comportamento estabilizado deve migrar para componente React, serviço ou utilitário tipado.

## Mapa familiar desktop por grupos

- Em `/mapa-familiar` desktop, a alternância de pessoa pelo dropdown `Visualização` deve preservar a perspectiva via query e carregar cônjuges colaterais ocultos por padrão.
- O botão `Todos os cônjuges` não pode ficar `disabled` em perspectiva por `?pessoa=`; deve iniciar inativo, mas permanecer clicável.
- A UI do painel deve refletir `directRelativeFilters.conjuge` real e não um filtro efetivo artificial que force `conjuge: false`.
- Ao trocar a pessoa de referência, é permitido reiniciar `conjuge` como inativo para a nova perspectiva.
- `Apenas familiares` não deve voltar para a nomenclatura antiga `Apenas meus familiares`.
- A mesma pessoa não pode ser renderizada simultaneamente como `Pai` e `Mãe`.
- Grupos de tios e primos não podem manter largura de 4 colunas quando a quantidade visível pede 1, 2 ou 3 colunas.
- `Primos Paternos` e `Primos Maternos` com 4 ou 5 cards devem usar largura visual de 2 colunas.
- Espaço vazio lateral excessivo dentro de grupos colaterais é regressão visual.
- Botão local `+`/`−` em grupos de tios ou primos só deve aparecer quando a expansão muda linhas visíveis ou altura útil; se todos os cards já cabem, eles devem carregar visíveis.

## Mapa familiar mobile

- A alternância entre mapa familiar e linha geracional deve preservar query string e pessoa de referência.
- No mobile, o header deve exibir `Árvore Familiar`.
- O painel do botão `+` deve ficar acima de todos os demais elementos da página.
- A visão geral/Mapa mobile não deve duplicar ícones, disparar ghost click ou deslocar conectores.
- O botão da toolbar mobile deve se chamar `Mapa`; `Zoom` não deve ser usado para visão geral.
- Ao abrir `Formato`, `Cor`, `Filtros`, `Mapa` ou `+`, a toolbar não pode mudar de posição e a navegação inferior não pode desaparecer.
- Backdrop/blur parcial deve ficar atrás do painel ativo e nunca cobrir header, toolbar, cards, CTA ou navegação inferior.
- O fundo branco de `Mapa da família` e `Gerações` deve envolver cards e CTA, sem corte nem sobra excessiva.
- `Tios Paternos` e `Tios Maternos` devem exibir inicialmente no máximo 8 cards quando houver muitos registros.
- O botão local `+` dos tios revela os demais cards e alterna para `−`.
- `Primos Paternos` e `Primos Maternos` devem rolar com um dedo em iPhone/Safari.
- Handlers de toque não podem bloquear scroll interno antes de avaliar se há rolagem disponível.

## Mapa completo mobile

- `Exibir mapa completo` abre camada completa com container arredondado abaixo da toolbar.
- O mapa completo não pode ficar por baixo de backdrop/blur.
- A versão atual não deve renderizar botão `X` próprio.
- Retorno/fechamento deve ser controlado pelo fluxo da toolbar/estado da rota, sem deixar blur, overlay ou tray preso.
- Pan e zoom por pinça funcionam sem rolar a página por baixo.
- Pan e zoom não podem resetar automaticamente após o gesto.
- Runtimes e observers não podem sobrescrever o `transform` do usuário, salvo por `Reenquadrar` ou reconstrução real.
- Cards exibem somente os dois primeiros termos do nome e não exibem datas/status ao lado do nome.
- `Tios maternos` não pode deixar espaço vazio excessivo abaixo da última linha.
- Conectores devem partir da borda real de grupos/cards e não podem ficar soltos ou duplicados.

## Linha geracional mobile

- `/linha-geracional` preserva título `Árvore Familiar` no header mobile.
- O painel `Mapa` preserva header, toolbar superior e navegação inferior.
- O painel `Mapa` exibe cards compactos `GERAÇÃO` numerados de 1 a 6, preferencialmente em grid `3x2`.
- Cada card navega para a geração correspondente, atualiza estado ativo e fecha o tray sem trocar rota.
- O fundo branco do painel envolve grade e CTA inferior.
- A visualização completa preserva `transform` após pan ou pinch.

## Exportação

- A seção `Exportar` do painel desktop deve mostrar apenas `Salvar Imagem` e `Imprimir`.
- `Imagem` e `PDF` não devem voltar como ações principais do painel.
- `Salvar Imagem` deve abrir modal de instruções antes de solicitar captura.
- Durante seleção de área, controles de zoom, favorito e botão `?` devem ficar ocultos.
- `Imprimir` deve abrir janela nativa de impressão com página limpa e árvore centralizada.
- Falhas de exportação devem usar `toast`, não diálogo nativo.

## Perfil, timeline e arquivos históricos

- A timeline de perfil não pode voltar a exibir o título `Arquivos e registros vinculados` acima dos anexos.
- Eventos sem anexo não podem sumir da timeline.
- Anexos com URL devem manter as ações `Abrir` e `Baixar`.
- `Abrir` e `Baixar` devem permanecer visualmente equivalentes em fonte, peso, tamanho de ícone e cor base.
- PDF deve abrir em modal sem download obrigatório.
- Preview de PDF não pode voltar a depender de Google Viewer em iframe.
- Erro `Refused to display 'https://docs.google.com/' in a frame because it set 'X-Frame-Options' to 'sameorigin'` é regressão se o fluxo principal de preview voltar a usar Google Viewer.
- Falha de canvas, fetch, CORS ou PDF.js deve exibir fallback e manter `Abrir em nova aba`.
- `Baixar` deve continuar disponível no card mesmo quando o preview falha.
- Fechar e reabrir o modal não pode duplicar canvases nem manter documento anterior.

## Parentesco e conexões familiares

- Frases de conexão não devem voltar ao fallback `Há uma ligação familiar entre...` quando houver regra específica conhecida.
- `Condilênia Souza é avó de Heitor Tsangaropulos.` não deve regredir para `avô/avó`.
- Para Caio Cavalcanti Souza e Absalon Limeira de Souza Neto, quando os dados de família estiverem disponíveis, a frase deve indicar que são sobrinhos de Márcio Ailton, que foi casado com Condilênia Souza.
- Para Adalberto Bezerra Neto, quando os dados estiverem disponíveis, a frase deve indicar que é cônjuge de Tatiane/Tathiane, sobrinha de Márcio Ailton, que foi casado com Condilênia Souza.
- O perfil deve usar `getRelationshipResultSentenceWithOverrides` nas comparações da seção `Seu parentesco com ela/ele`.
- A aba `Qual a minha conexão?` de `/curiosidades` deve usar a mesma função final de frase.
- Pets não devem entrar nos seletores de conexão de `/curiosidades`.
- Novos padrões de parentesco por afinidade devem ter teste automatizado ou QA manual explícito.
- Inferência de gênero deve preferir `pessoa.genero` quando disponível e não deve produzir termos neutros quando há informação suficiente.

## Conteúdos automáticos de pessoa

- `/admin/gestao-conteudo-pessoas` não pode perder os campos de Brasil/Mundo dos fatos do nascimento.
- `historical_events` deve persistir `title`, `main_event`, `period_title`, `brazil` e `world`.
- `brazil.body` e `world.body` devem permanecer arrays de parágrafos no JSON salvo.
- Salvar conteúdo manual no admin não pode converter `brazil`/`world` para `brasil`/`mundo`.
- A Edge Function deve reparar ou rejeitar resposta histórica sem contexto de Brasil e Mundo.
- `Gerar conteúdos ausentes` não deve sobrescrever conteúdo existente quando `force = false`.
- `Regenerar conteúdos` pode sobrescrever conteúdo existente quando `force = true`.
- Pessoa sem data de nascimento completa deve receber erro claro, não conteúdo incompleto.
- Alteração em `supabase/functions/generate-person-insights/index.ts` exige deploy da função antes de validar produção.
- Erro de IA não pode bloquear edição manual dos campos existentes.

## Primeiro acesso e vínculos

- O tutorial de primeiro acesso não pode quebrar a rota quando um alvo visual não existir.
- A etapa corrente do tutorial deve ser preservada durante a sessão e limpa ao finalizar.
- Badges de `/meus-vinculos` não podem regredir para `Pré-cadastrado` quando há vínculo real em `user_person_links`.
- O modal de pet não deve voltar a comprimir o formulário principal com lista lateral redundante.
- Modais mobile de vínculo e pet não devem abrir teclado automaticamente antes de foco explícito.
- Pessoa falecida no primeiro acesso não deve ser obrigada a passar por `/preferencias`.
- O questionário `Sobre Mim` em `/meus-dados` é opcional e não pode bloquear o primeiro acesso.
- `Pular Tudo` não pode acionar erro de característica obrigatória.
- Mini Bio e Curiosidades podem permanecer vazias no primeiro acesso e fora dele.
- `Voltar ao questionário` deve retornar à primeira etapa sem perder a tela ou quebrar o scroll da seção.
- `Confirmar meus dados` não pode depender de respostas do questionário, Mini Bio ou Curiosidades.
- A geração de Mini Bio/Curiosidades deve usar a pessoa ativa editável, inclusive pessoa sob responsabilidade.
- Perfil gerenciado não pode gerar textos com dados da pessoa responsável.

## Perfis gerenciados e RLS

- A seleção de perfil gerenciado no menu do avatar deve trocar nome, avatar, contexto de edição e navegação para a pessoa administrada.
- `/meus-dados` deve priorizar `responsiblePerspective` quando existir.
- Serviços de edição devem consultar a lista editável, incluindo vínculo direto e `person_responsible_links`.
- `person_profile_questionnaire_answers` deve permitir leitura/escrita para o usuário responsável quando houver vínculo válido com a pessoa administrada.
- RLS não pode ser contornada gravando vínculo indevido em `user_person_links.user_id`.
- Falha de RLS em questionário de perfil gerenciado é regressão funcional.
- Rotas de primeiro acesso não devem misturar dados do usuário responsável com dados da pessoa administrada.

## Perspectiva memorial

- Perfis memoriais gerenciados por responsáveis podem navegar e ler conteúdo em `/forum` e `/curiosidades`.
- Perfis memoriais não podem criar tópico, responder, editar resposta, reagir, publicar no mural ou perguntar à IA.
- O bloqueio de ações memoriais não pode usar `alert`, `confirm` ou `prompt` nativos.
- A seleção de perfil memorial no menu de avatar não deve exibir sufixo visual `— memorial`, mas deve aplicar as restrições funcionais.

## Notificações administrativas

- O catálogo persistido em `admin_notification_catalogs` não pode sobrescrever customizações do admin durante reconciliação.
- Novos modelos runtime devem ser adicionados ao catálogo salvo apenas quando ausentes.
- `Boas-vindas de primeiro acesso` e `Novo vínculo confirmado` devem aparecer na aba `Configuração`.
- A presença de modelo editável não deve ser confundida com disparo real até que o dispatch correspondente esteja conectado e testado.
- `variable_settings` deve ser preservado ao salvar e reabrir configuração.
- `Usuário do gatilho`, `Usuários específicos` e `Familiares próximos` não devem desaparecer quando suportados pelo catálogo/UI.

## Validação documental

- Não pode haver caractere `U+FFFD` nos arquivos textuais de `docs/`.
- Comando Bash de busca de mojibake não deve ser documentado como se funcionasse em Windows PowerShell.
- Em PowerShell, usar busca filtrada por arquivos textuais:

```powershell
Get-ChildItem -Path .\docs -Recurse -File |
  Where-Object { $_.Extension -in ".md", ".txt", ".json", ".sql" } |
  Select-String -SimpleMatch ([char]0xFFFD)
```
- Índices não devem apontar para documentos removidos ou consolidados.
- Documentos históricos fragmentados não devem ser recriados quando `historico/LEGADO_TECNICO.md` já absorveu o conteúdo.

## Escopo documental

- Alterações documentais finais devem ficar restritas a `docs/`, salvo quando o ajuste necessário for no `README.md` raiz ou em scripts legados.
- Alterações funcionais de mapa mobile devem atualizar `docs/ARVORE_E_RELACIONAMENTOS.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARQUITETURA_TECNICA.md` e os guias operacionais `docs/operacao/QA_MANUAL.md` e `docs/operacao/REGRAS_DE_NAO_REGRESSAO.md` conforme o impacto, sem duplicar requisitos.
