# Design System, componentes e experiência

**Revisão editorial:** 29/11/2026. Requisitos de UX e componentes reunidos por superfície. O contrato específico da árvore, inclusive conectores e responsividade, pertence a [Árvore e relacionamentos](ARVORE_E_RELACIONAMENTOS.md). Não confundir regras documentadas com homologação visual.

Os blocos técnicos foram agrupados por responsabilidade; a data das fontes é histórica. Em divergência, código e decisões aprovadas prevalecem. Consulte [auditoria](../AUDITORIA_E_MAPA.md) para rastreabilidade.

## Árvore e componentes de visualização

### Home, mapas e shell compartilhada

| Componente | Papel |
|---|---|
| `Home.tsx` | Orquestra carregamento de pessoas/relacionamentos, pessoa vinculada, filtros, busca, IA, curiosidades, navegação para perfil e painel desktop. No mobile de `/mapa-familiar`, ainda é encaixado no layout compartilhado por `MapaFamiliarSharedRoute`. |
| `src/app/pages/tree/TreeMapSharedLayout.tsx` | Layout compartilhado mobile de `/mapa-familiar` e `/linha-geracional`, com `HomeHeader`, `<Outlet />` e `HomeMobileNav` fora da área trocada. |
| `src/app/pages/tree/MobileTreeChromeContext.tsx` | Contexto de registro do chrome mobile; permite que a rota filha ativa forneça dados de header, busca e navegação. |
| `src/app/pages/tree/MapaFamiliarSharedRoute.tsx` | Adaptador transitório que encaixa `Home` dentro do layout compartilhado mobile e neutraliza header/nav duplicados do shell antigo. |
| `LinhaGeracional.tsx` | Página da linha geracional; aceita `mobileChromeMode="shared"` para usar o chrome compartilhado. |
| `HomeHeader.tsx` | Cabeçalho da experiência de mapa. No mobile deve exibir `Árvore Familiar`. |
| `HomeMobileNav.tsx` | Navegação e ações mobile dos mapas; no chrome compartilhado fica fora do `<Outlet />` e mantém toolbar `Formato`/`Cor`/`Filtros`/`Mapa`/`+`, trays, filtros e ações de mapa. |
| `MobileFamilyMapToolbar.tsx` | Toolbar mobile; o botão `Mapa` abre visão geral de grupos/gerações, não zoom direto. |
| `HomeTreeSection.tsx` | Área de renderização da árvore, ações do painel, modal de `Salvar Imagem`, captura/impressão e helpers internos. |
| `DesktopTreeVisualizationPanel.tsx` | Painel desktop de visualização, dropdown de perspectiva, paletas, grupos, filtros finais (`Todos os cônjuges`/`Apenas familiares`) e exportação; não deve bloquear `Todos os cônjuges` em perspectiva por `?pessoa=`. |
| `SidebarPanelTabs.tsx` | Abas auxiliares do painel lateral. |
| `HomeCuriositiesDialog.tsx` | Diálogo de curiosidades e perguntas assistidas na home. |
| `FirstLoginTutorial.tsx` | Tutorial de primeiro acesso; persiste a etapa corrente em `sessionStorage`, ignora alvos ausentes e usa fallback centralizado quando o spotlight não pode ser calculado. |

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### FamilyTree

| Componente / módulo | Papel |
|---|---|
| `FamilyTree.tsx` | Componente principal de árvore com ações expostas por ref. |
| `DesktopFamilyMapView.tsx` | Mapa familiar desktop por grupos; define coordenadas, colunas efetivas, largura adaptativa de tios/primos e controles locais de expansão. |
| `FamilyTreeVisualCards.tsx` | Cards visuais dos grupos, incluindo ordenação de pares conjugais. |
| `MobileFamilyTreeView.tsx` | Mapa familiar mobile por telas/grupos. |
| `DesktopFamilyHorizontalMapView.tsx` | Linha geracional desktop. |
| `DesktopFamilyHorizontalMapFilteredView.tsx` | Linha geracional desktop filtrada; o escopo de pessoas visíveis deve respeitar `directRelativeFilters`, inclusive `conjuge`. |
| `MobileFamilyHorizontalMapView.tsx` | Linha geracional mobile/horizontal. |
| `MobileFamilyHorizontalMapFilteredView.tsx` | Linha geracional mobile filtrada. |
| `MobileFamilyMapBackdrop.tsx` | Backdrop mobile parcial ou imersivo; no modo parcial calcula limite inferior pelo menu inferior real. |
| `MobileFamilyMapContextTray.tsx` | Tray contextual dos botões `Formato`, `Cor`, `Filtros` e `Mapa`; em `/linha-geracional`, renderiza cards compactos `GERAÇÃO` numerados de 1 a 6, contadores e CTA real de mapa completo. |
| `MobileFamilyMapFullLayer.tsx` | Camada completa mobile com base branca reta e container arredondado iniciado logo abaixo da toolbar; a versão atual não renderiza botão `X` próprio. |
| `mobileFamilyTreeModel.ts` | Modelo de parentesco usado para reconhecer grupos, navegação por telas e relações diretas; deve evitar duplicar a mesma pessoa como `Pai` e `Mãe`. |
| `buildTreeGraph.ts` | Montagem do grafo a partir de pessoas e relacionamentos. |
| `MarriageNode.tsx` | Nó conjugal com símbolo, status, tooltip e acessibilidade do vínculo. |
| `TreeConjugalStatusLegend.tsx` | Legenda de status conjugais por símbolo e padrão de linha. |
| `TreeLegend.tsx` | Legenda consolidada da árvore. |
| `treeViewMode.ts` | Conversão entre rota e modo de visualização. |
| `utils/treePreferences.ts` | Preferências visuais e defaults iniciais de filtros; não deve substituir o estado real controlado pelo painel quando o usuário altera `Todos os cônjuges`. |
| `utils/treeExport.ts` | Helpers legados/compartilhados de captura e artefatos internos. |
| `utils/exportColorSanitizer.ts` | Sanitização de cores modernas não suportadas por `html2canvas`. |
| `src/app/utils/screenAreaCapture.ts` | Captura real de área visível por `getDisplayMedia`, overlay de seleção, recorte, PNG e fallback. |
| `modals/AddConnectionModal.tsx` | Modal de nova conexão. |
| `modals/ViewMarriageModal.tsx` | Modal de detalhes de casamento. |

#### Contratos recentes dos componentes desktop

- `DesktopTreeVisualizationPanel.tsx` deve usar `directRelativeFilters` reais para estado visual e clique dos filtros; não deve criar `effectiveDirectRelativeFilters` que bloqueie cônjuges em `?pessoa=`.
- `DesktopFamilyMapView.tsx` deve tratar `paternalUncles`, `maternalUncles`, `paternalCousins` e `maternalCousins` como grupos colaterais adaptativos.
- A compactação de primos deve considerar 2, 4 e 5 cards como `double` e 3 ou 6 cards como `triple`.
- Controles locais `+`/`−` dos grupos devem existir apenas quando houver ganho visual real com expansão.
- `mobileFamilyTreeModel.ts` deve privilegiar relação explícita e metadados confiáveis antes de inferências, e nunca devolver o mesmo ID para pai e mãe.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Runtimes React defensivos

| Componente / módulo | Papel |
|---|---|
| `MobileGlobalTweaks.tsx` | Ajustes mobile transversais de header, overlays, `/meus-dados`, `/meus-vinculos` e mapa quando aplicável. |
| `MobileTopLayerTweaks.tsx` | Ajustes de camada mobile para painéis, busca, notificações e menu do avatar. |
| `LinhaGeracionalMobilePanelLayerTweaks.tsx` | Isolamento de camada e comportamento do painel mobile da linha geracional; no layout compartilhado deve se isolar por `pathname`. |
| `FirstLoginTutorialRuntimeTweaks.tsx` | Ajustes defensivos do tutorial e compatibilidade mobile. |
| `PersonProfileRuntimeTweaks.tsx` | Ocultações e reposicionamentos defensivos em `/pessoa/:id`. |
| `src/memberInteractionLayoutRuntimeFixes.ts` | Runtime transitório importado em `src/main.tsx`; bloqueia ações sociais em perspectiva memorial e ajusta layout de `/meus-dados` e do modal de pet. |
| `src/memberUiRuntimeFixes.ts` | Ajustes defensivos de UI de membro. |
| `src/familyMapDesktopRuntimeFixes.ts` | Ajustes defensivos de mapa desktop. |
| `src/mobileFamilyMapFullPanelStyleFix.ts` | Compatibilidade visual mobile importada por side effect; revisar antes de remover. |
| `AdminDashboardRuntimeTweaks.tsx` | Ajustes defensivos do dashboard administrativo quando montado por wrapper. |
| `MeusVinculosEnhancements.tsx` | Ajustes progressivos de `/meus-vinculos` quando aplicável. |

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Scripts defensivos carregados por `index.html`

Conferir antes de alterar mobile, mapa familiar, curiosidades, tutorial, notificações de header, painel desktop ou rotas administrativas:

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

#### Critério de uso

- Esses scripts são camada defensiva/transitória.
- Devem ser isolados por rota, breakpoint e seletor explícito.
- Não devem alterar regras de domínio, RLS, permissões ou persistência.
- Quando a regra estiver estável, migrar para componente React, serviço ou utilitário tipado.
- Scripts inexistentes ou não carregados não devem ser tratados como contrato vigente.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Seletores funcionais do mapa mobile

| Seletor / atributo | Uso |
|---|---|
| `data-tree-map-shared-layout` | Raiz do layout compartilhado mobile de mapas. |
| `data-tree-map-shared-outlet` | Área central trocada pelo `<Outlet />`. |
| `data-tree-map-shared-content` | Marca conteúdo adaptado, como `mapa-familiar`. |
| `data-mobile-family-map-toolbar` | Identifica a toolbar mobile de mapa. |
| `data-mobile-family-map-toolbar-active` | Indica painel ativo da toolbar. |
| `data-mobile-family-map-toolbar-action` | Expõe ação ativa (`formato`, `cor`, `grupos`, `zoom`/`Mapa`). |
| `data-mobile-family-map-inline-overview` | Identifica painel inline de visão geral/mapa. |
| `data-mobile-family-map-panel-mode` | Diferencia painel `overview` ou `full`. |
| `data-mobile-family-full-map-button` | Identifica o CTA de mapa completo de `/mapa-familiar`. |
| `data-mobile-family-map-backdrop` | Identifica backdrop React parcial/imersivo. |
| `data-mobile-family-map-context-tray` | Identifica tray contextual aberto pela toolbar. |
| `data-mobile-family-map-context-action` | Expõe a ação do tray. |
| `data-mobile-family-map-context-hidden` | Preserva conteúdo original oculto para reaproveitar ações internas. |
| `data-mobile-generation-map-compact-tray` | Identifica o tray compacto de gerações. |
| `data-mobile-family-map-full-layer` | Identifica a camada React de mapa completo. |
| `data-mobile-family-map-full-flat-base` | Base branca reta atrás do container do mapa completo. |
| `data-family-map-horizontal-mobile-root` | Raiz da linha geracional mobile. |
| `data-mobile-horizontal-generation` | Geração associada a cards. |
| `data-mobile-horizontal-card` | Cards contabilizados por geração. |
| `mobile-family-map-full-overview` | Container do mapa completo mobile de `/mapa-familiar`. |
| `mobile-generation-line-full-overview` | Container da visualização completa de `/linha-geracional`. |

Seletores legados que não devem voltar como contrato vigente:

- `mobile-map-toolbar-panel-backdrop`;
- `data-mobile-map-toolbar-backdrop`;
- `--mobile-map-toolbar-backdrop-top`;
- `--mobile-map-toolbar-backdrop-bottom`.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Componentes e utilitários de exportação

| Componente / módulo | Papel |
|---|---|
| `DesktopTreeVisualizationPanel.tsx` | Expõe `Salvar Imagem` e `Imprimir` na seção `Exportar`. |
| `SidebarPanelTabs.tsx` | Mantém as mesmas ações no painel compacto/flyout. |
| `HomeTreeSection.tsx` | Recebe ações `select-area` e `print`, abre modal de instruções e inicia captura/impressão. |
| `AreaCaptureInstructionsDialog` | Modal local de `HomeTreeSection.tsx`. |
| `screenAreaCapture.ts` | Captura real da tela/aba, overlay de seleção, PNG e salvamento. |
| `exportColorSanitizer.ts` | Sanitização de CSS moderno para fluxos que usam `html2canvas`. |

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Mapa familiar

#### Desktop

- `/mapa-familiar` usa visualização por grupos de parentesco.
- `/mapa-familiar-horizontal` usa visualização geracional horizontal.
- O painel lateral apresenta seleção de pessoa de referência, temas, métricas, filtros e exportação.
- O seletor de visualização mantém label fechado do tipo `Família de X` quando houver pessoa de referência.
- O placeholder aberto é `Visualize a árvore como...`.
- O cabeçalho do painel mantém título `Visualização`, ícone de olho sem borda visual e ação de recolher na mesma linha.
- `Pai` e `Mãe` são referências de alinhamento visual no mapa por grupos.
- Em perspectiva por outra pessoa, `Todos os cônjuges` inicia inativo, mas continua visualmente clicável e pode ser ativado pelo usuário.
- `Apenas familiares` usa nomenclatura curta e não deve voltar para `Apenas meus familiares`.
- Grupos de tios e primos no desktop devem encolher quando houver poucos cards.

#### Exportação desktop

- A seção `Exportar` mostra apenas `Salvar Imagem` e `Imprimir`.
- `Salvar Imagem` abre modal de instruções com fundo opaco, três etapas e botões `Cancelar`/`Continuar`.
- Durante seleção de área, zoom, favorito e botão `?` desaparecem.
- A impressão usa página limpa, título superior, árvore centralizada e uma página em retrato ou paisagem.
- `Imagem` e `PDF` não devem aparecer como botões principais do painel.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

## Arquivos e timeline

### Timeline, arquivos históricos e preview de PDF

| Componente / módulo | Papel |
|---|---|
| `src/app/components/Timeline/PersonTimeline.tsx` | Renderiza a linha do tempo de perfil, badges por tipo de evento, anexos e modal de preview. |
| `TimelineAttachments` | Bloco interno de anexos; exibe ícone, título, tipo, ano, descrição e ações `Abrir`/`Baixar`, sem cabeçalho intermediário. |
| `AttachmentPreviewDialog` | Dialog controlado para pré-visualização de arquivo; em PDF usa `PdfDocumentPreview`, em outros arquivos com URL pode usar iframe. |
| `src/app/components/Timeline/PdfDocumentPreview.tsx` | Carrega PDF.js por CDN, busca o PDF por `fetch`, renderiza páginas em `<canvas>` e trata loading, erro e ausência de URL. |
| `src/app/utils/buildPersonTimeline.ts` | Monta itens de timeline e anexos a partir dos dados disponíveis. |

Contratos:

- `Abrir` e `Baixar` usam a mesma classe visual base para ações de anexo.
- PDF não deve depender de Google Viewer ou iframe externo.
- O modal mantém fallback `Abrir em nova aba`.
- A ausência de anexo não impede exibição do evento.
- O texto `Arquivos e registros vinculados` não faz parte da renderização vigente dos anexos.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Linha do Tempo e anexos históricos

A Linha do Tempo da página de pessoa usa `PersonTimeline`.

Contrato visual atual:

- eventos têm ícone circular à esquerda, badge de tipo, título, data e descrição;
- anexos aparecem dentro do card do evento, abaixo da descrição;
- a seção de anexos não deve exibir o título `Arquivos e registros vinculados`;
- cada anexo é um card compacto com ícone, título, selo de tipo (`PDF`, `Imagem`, `Registro`) e ano quando disponível;
- descrição do anexo usa texto pequeno, com `whitespace-pre-line` e quebra segura;
- ações ficam em uma linha compacta: `Abrir` e `Baixar`.

#### Botões `Abrir` e `Baixar`

Contrato atual:

- `Abrir` e `Baixar` compartilham a mesma classe visual base;
- ambos usam `text-xs`, `font-semibold`, `leading-5`, `text-gray-600` e `hover:text-gray-900`;
- ícones usam `h-3.5 w-3.5`;
- `Abrir` não deve parecer botão primário;
- `Baixar` continua visível e separado do preview;
- diferença de fonte, peso, cor ou tamanho entre `Abrir` e `Baixar` é regressão visual.

#### Modal de PDF

Quando o anexo é PDF:

- clicar em `Abrir` abre modal próprio da aplicação;
- o modal usa `Dialog`;
- a largura máxima é ampla, mas limitada ao viewport;
- a altura usa `min(calc(100dvh - 2rem), 860px)`;
- o cabeçalho mostra título do arquivo e descrição curta;
- o conteúdo usa fundo cinza para área de leitura;
- o rodapé mantém fallback `Abrir em nova aba`.

#### Preview de PDF

O preview atual não usa iframe do Google Viewer.

Contrato:

- PDFs são renderizados por `PdfDocumentPreview`;
- o componente carrega PDF.js por CDN;
- busca o arquivo por `fetch`;
- lê o conteúdo como `ArrayBuffer`;
- renderiza página por página em `<canvas>`;
- exibe estado `Carregando PDF...`;
- em erro, exibe mensagem amigável;
- canvas deve respeitar largura do container e permitir rolagem.

Não usar:

- Google Viewer em iframe;
- iframe direto como única forma de preview de PDF;
- download automático ao clicar em `Abrir`.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

## Perfis e onboarding

### Perfil, parentesco e conexões

| Componente / módulo | Papel |
|---|---|
| `src/app/components/person/RelationshipFinder.tsx` | Renderiza `Seu parentesco com ela/ele` no perfil e compara a pessoa do perfil com outra pessoa selecionada. |
| `src/app/pages/curiosidades/CuriosidadesConnectionSection.tsx` | Seção da rota `/curiosidades` para escolher duas pessoas e calcular a conexão familiar. |
| `src/app/pages/home/ConnectionDiscoveryPanel.tsx` | Card/seletor compartilhado para descoberta de conexão, resultado visual com avatares e frase principal. |
| `src/app/utils/relationshipDegree.ts` | Calcula o caminho de parentesco no grafo. |
| `src/app/utils/relationshipDegreeDisplay.ts` | Formata nomes, gêneros, labels, narrativas e frases gerais de parentesco. |
| `src/app/utils/relationshipSentenceOverrides.ts` | Sobrescreve frases para padrões específicos por família de cônjuge e filho em comum. |
| `src/app/utils/relationshipSentenceOverrides.test.ts` | Testes dos casos de sobrescrita de frases de parentesco. |

Contratos:

- Resultado visível deve usar `getRelationshipResultSentenceWithOverrides` quando estiver disponível.
- Fallback genérico só é aceitável quando não houver regra específica.
- O perfil calcula relação com `includeInactiveSpouses: true`.
- `/curiosidades` deve permanecer sincronizada com o painel compartilhado e não aceitar SelectItem vazio.
- Termos com gênero devem ser aplicados quando houver dado suficiente.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Componentes de primeiro acesso, dados pessoais e perfis gerenciados

| Componente / módulo | Papel |
|---|---|
| `MeusDados.tsx` | Página base de dados pessoais, foto, status vivo/falecido, redes sociais e questionário `Sobre Mim`. Deve carregar a pessoa ativa pela lista editável, incluindo perfis sob responsabilidade. |
| `MeusDadosWithInlineProfileBio.tsx` | Wrapper de `/meus-dados`; renderiza `MeusDados` e injeta por portal a tela final de Mini Bio/Curiosidades. Mantém `Pular Tudo`, exibe `Voltar ao questionário` e não deve ser aplicado em `/meus-vinculos`. |
| `MeusDadosProfileBioResults` | Tela final do questionário; mostra etapa `Perfil`, campos editáveis de Mini Bio/Curiosidades, mensagens opcionais e botão `Voltar ao questionário`. Só permite gerar/regenerar com IA quando houver fonte suficiente. |
| `MeusDadosInlineProfileBioController` | Controla os hosts DOM da tela final, alterna conteúdo original do questionário, cria o portal e dispara `meus-dados:questionnaire-reset` ao voltar para a etapa inicial. |
| `memberProfileService.ts` | Resolve vínculos editáveis do usuário, incluindo vínculo direto e pessoa sob responsabilidade, e centraliza atualização de pessoa ativa. |
| `responsiblePerspectiveService.ts` | Persiste e notifica a perspectiva ativa de perfil gerenciado no navegador. |
| `profileQuestionnaireService.ts` | Lê e salva respostas do questionário em `person_profile_questionnaire_answers`; deve receber o `pessoa.id` ativo. |
| `UserProfileMenu.tsx` | Permite selecionar perfil gerenciado no menu do avatar, troca nome/avatar ativos e deve preservar clareza entre usuário responsável e pessoa administrada. |

#### Contratos do questionário `Sobre Mim`

- O questionário é opcional.
- `Pular Tudo` não pode exigir característica, tom ou resposta.
- Mini Bio e Curiosidades podem ficar vazias.
- `Voltar ao questionário` deve retornar à primeira etapa.
- A geração com IA deve usar a pessoa ativa editável, não dados de autenticação do usuário responsável.
- `MeusDadosWithInlineProfileBio` não deve ser confundido com `MeusVinculosWithProfileBio`.
- Eventos funcionais:
  - `meus-dados:questionnaire-finished`;
  - `meus-dados:questionnaire-reset`.
- Hosts funcionais:
  - `meus-dados-profile-bio-result-host`;
  - `meus-dados-profile-bio-actions-host`;
  - `data-meus-dados-questionnaire-original`.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Regra específica para wrappers de membro

- `MeusDadosWithInlineProfileBio` pertence à rota `/meus-dados` e ao questionário `Sobre Mim`.
- `MeusVinculosWithProfileBio` pertence à rota `/meus-vinculos` e não deve receber ajustes de Mini Bio/Curiosidades.
- Alterações em wrappers devem ser revisadas por rota, porque nomes semelhantes aumentam o risco de copiar lógica para o arquivo errado.
- Quando uma regra estabilizar, preferir incorporá-la ao componente React de origem em vez de manter controle por portal/DOM.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Fluxo de onboarding

```text
/meus-dados
  -> /meus-vinculos
  -> /arquivos-historicos
  -> /preferencias
  -> /revisao-dados
  -> /mapa-familiar
```

Pessoa marcada como falecida em `/meus-dados` pula `/preferencias` e segue para `/revisao-dados`.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

### Perspectiva memorial

- Em perspectiva de pessoa falecida administrada por responsável, áreas sociais permanecem em modo leitura.
- O fórum deve bloquear criação de tópico, resposta, edição de resposta e reações nessa perspectiva.
- `/curiosidades` deve bloquear perguntas à IA, uso de sugestões rápidas e publicação no mural nessa perspectiva.
- O aviso de modo memorial deve ser discreto, legível e não bloquear a leitura do conteúdo já existente.
- O bloqueio não deve usar `alert`, `confirm` ou `prompt` nativos.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

## Administração

### Administração de conteúdos automáticos de pessoa

| Componente / módulo | Papel |
|---|---|
| `src/app/pages/admin/AdminPeopleContentSettings.tsx` | Gestão de geração, edição manual, limpeza e salvamento de astrologia e fatos do nascimento por pessoa. |
| `src/app/services/personInsightsService.ts` | Serviço de leitura, geração via Edge Function, upsert manual e remoção de insights gerados. |
| `supabase/functions/generate-person-insights/index.ts` | Edge Function que gera astrologia e fatos históricos, normaliza conteúdo e salva em `person_generated_insights`. |
| `src/app/utils/zodiac.ts` | Apoia cálculo do signo solar quando há data de nascimento. |

Contratos:

- `Conteúdos automáticos` tem ações `Gerar conteúdos ausentes`, `Regenerar conteúdos`, `Limpar astrologia`, `Limpar fatos` e `Salvar conteúdos automáticos`.
- `Fatos do nascimento` deve expor título, resumo principal, subtítulo do período, título/texto Brasil e título/texto Mundo.
- O salvamento deve preservar `brazil.body` e `world.body` como arrays de parágrafos.
- A função remota deve ser redeployada quando o arquivo da Edge Function for alterado.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Administração de notificações

| Componente / módulo | Papel |
|---|---|
| `AdminNotificacoes.tsx` | Página administrativa de notificações. |
| `AdminNotificationConfiguration.tsx` | Aba de configuração de tipos, conteúdo, canais, destinatários, variáveis e status. |
| `adminNotificationCatalog.ts` | Catálogo base/fallback versionado no frontend. |
| `adminNotificationCatalogRuntimeExtensions.ts` | Extensões runtime catalogadas, incluindo `first_access_welcome`, `admin_new_link_confirmed`, `trigger_user`, `specific_users` e `close_family`. |
| `adminNotificationConfigurationService.ts` | Carrega, reconcilia e salva catálogo/configurações persistidas em Supabase sem sobrescrever customizações existentes. |

A UI administrativa deve consumir preferencialmente o catálogo carregado/reconciliado pelo serviço, não apenas arrays estáticos importados diretamente.

*Origem: [`docs/GUIA_COMPONENTES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md).*

### Administração

- No dashboard administrativo mobile, cards principais devem manter estrutura visual equivalente.
- `Conteúdo de Pessoas` deve aparecer como ação administrativa quando a rota `/admin/gestao-conteudo-pessoas` estiver ativa.
- Nas rotas `/admin/*`, o header global deve ser reduzido para navegação essencial.

#### `/admin/gestao-conteudo-pessoas`

Contrato visual da área de conteúdos automáticos:

- coluna lateral para busca/seleção de pessoa;
- card de geração manual;
- card de visibilidade;
- card de conteúdos automáticos;
- card de privacidade básica.

Na área de conteúdos automáticos:

- `Astrologia` possui `Signo solar`, `Resumo`, estado atual e ação `Limpar astrologia`;
- `Fatos do nascimento` possui `Título`, `Resumo principal`, `Subtítulo do período`, `Título Brasil`, `Texto Brasil`, `Título Mundo`, `Texto Mundo` e ação `Limpar fatos`;
- textos Brasil/Mundo usam áreas de texto com placeholder sobre linha em branco entre parágrafos;
- botões `Gerar conteúdos ausentes` e `Regenerar conteúdos` ficam acima dos blocos.

Regressão visual:

- campos Brasil/Mundo sumirem;
- `Subtítulo do período` voltar a não ser editável;
- o layout dos dois blocos ficar comprimido em telas grandes;
- conteúdos salvos voltarem vazios ao recarregar.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

## Princípios e superfícies

### Princípios

- Priorizar navegação familiar clara, com foco em pessoas, vínculos e memória.
- Evitar telas com excesso de ações concorrentes.
- Manter desktop e mobile como experiências equivalentes, não idênticas.
- Proteger fluxos de onboarding contra perda acidental de contexto.
- Preservar contraste, legibilidade e áreas clicáveis confortáveis.
- Alterações mobile devem ser isoladas por breakpoint/rota e não podem alterar desktop por herança.
- Ajustes visuais transitórios devem migrar para componentes React quando estabilizados.
- Componentes de modal devem usar overlays próprios da aplicação, nunca diálogos nativos do navegador.
- Uploads familiares e documentos históricos devem ter hierarquia visual discreta, sem parecer biblioteca pública de arquivos.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

### Mobile compartilhado

- Em `/mapa-familiar` e `/linha-geracional`, o mobile usa chrome compartilhado: header, toolbar superior e navegação inferior ficam fora da área central trocada pelo `<Outlet />`.
- Alternar `Formato` entre mapa familiar e linha geracional preserva visualmente header, toolbar e menu inferior.
- A navegação mobile evita manter painéis abertos por padrão.
- O painel aberto pelo botão `+` fica na camada mais alta.
- A toolbar mobile usa o rótulo `Mapa`; `Zoom` não deve ser usado para visão geral.
- O zoom real fica no fluxo `Exibir mapa completo`.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

### Conexões familiares e parentesco

#### Perfil da pessoa

A seção `Seu parentesco com ela/ele` usa `RelationshipFinder`.

Contrato visual:

- card com título e ícone `Users`;
- bloco azul claro com resultado do vínculo da pessoa logada com a pessoa do perfil;
- seletor para “Veja qual a relação dela/dele com outra pessoa”;
- resultado em card branco translúcido;
- se não houver seleção, mostrar `O resultado aparece aqui após a seleção.`

Contrato de frase:

- o resultado deve usar `getRelationshipResultSentenceWithOverrides`;
- vínculos conjugais inativos devem ser considerados no perfil (`includeInactiveSpouses: true`);
- o fallback `Há uma ligação familiar entre...` não deve aparecer para padrões já conhecidos;
- quando houver gênero conhecido ou inferível, usar `avó`, `avô`, `sobrinha`, `sobrinho`, `tia`, `tio`, `casada`, `casado`.

Casos de referência:

```txt
Caio Souza é sobrinho de Márcio Ailton, que foi casado com Condilênia Souza.
Adalberto Bezerra Neto é cônjuge de Tathiane/Tatiane, sobrinha de Márcio Ailton, que foi casado com Condilênia Souza.
Absalon Limeira de Souza Neto é sobrinho de Márcio Ailton, que foi casado com Condilênia Souza.
Condilênia Souza é avó de Heitor Tsangaropulos.
```

#### `/curiosidades`

A seção `Qual a minha conexão com alguém?` usa `ConnectionDiscoveryPanel`.

Contrato visual:

- dois selects (`Pessoa 1`, `Pessoa 2`);
- botão `Descobrir conexão`;
- resultado em card azul claro com avatares, seta e frase principal;
- narrativa secundária só aparece quando agrega informação real;
- não deve duplicar frase principal como narrativa.

Contrato de frase:

- usar a mesma função de sobrescrita do perfil;
- resultado principal vem de `getRelationshipResultSentenceWithOverrides`;
- narrativa complementar pode usar `getRelationshipNarrative`, desde que não seja genérica ou duplicada;
- seletores não devem receber pessoas sem ID ou pets.

*Origem: [`docs/GUIA_UX_LAYOUT.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md).*

## Critérios visuais complementares recuperados da revisão histórica

Os critérios abaixo complementam [Árvore e relacionamentos](ARVORE_E_RELACIONAMENTOS.md); quando houver sobreposição, aquele documento governa o comportamento de mapa e este governa apresentação. Validar em QA, sem tratar requisitos documentados como testes já aprovados.

- Painel `Visualização` abaixo da hierarquia do header; subtítulos compactos `Visão por grupos` e `Por gerações`; títulos de resumo, grupos e exportação coerentes. Exportação desktop com `Salvar Imagem` e `Imprimir` em duas colunas; não reintroduzir `Imagem` e `PDF` como ações primárias. Grupos de tios/primos adaptam largura ao número efetivo de cards; `+`/`−` local só quando necessário.
- Estado ativo com azul principal, controles inativos uniformes, labels de cards estreitos com espaçamento compacto. A camada global de painel e menus de header deve respeitar os limites de backdrop e navegação inferior do contrato atual; não confundir controle de grupo e controle global. Em linha geracional, cards de gerações com número, contador, estado ativo e CTA dentro da base branca; mudança de geração fecha tray sem trocar rota.
- Mapa completo abaixo da toolbar compartilhada, preservando pan/pinch e transform do usuário; `Reenquadrar` é ação explícita, sem botão `X` próprio. Conectores não atravessam títulos/badges. Regra de exibição dos nomes e alinhamento dos grupos é definida pelo contrato da árvore.
- Perspectiva memorial: controles desabilitados têm semântica acessível e estado visual de apoio; não disparam teclado ou escrita. Não acrescentar sufixo visual `— memorial` indevido. Perfis gerenciados permanecem no menu do avatar quando aplicável.
- Formulário desktop: campo de dia/ano de nascimento compacto; local de falecimento e opção exterior em linha quando houver espaço. Modal de pet em coluna única, sem lista redundante que comprima formulário. A absorção de runtimes defensivos em componentes tipados exige teste de regressão.

Fonte histórica: [guia UX de julho](historico/fontes_originais/branches/71a4c7c2/docs/GUIA_UX_LAYOUT.md). As variantes históricas de layout não substituem o contrato mais recente da baseline.
