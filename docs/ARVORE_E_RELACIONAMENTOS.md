# Árvore familiar, visualizações e relacionamentos conjugais

**Revisão documental: 29/11/2026.** Baseline Git `a21cdef8e2be06a36135fdae0686a90f54d8d0b3`. Consolida os três contratos de julho preservados no acervo histórico. Rotas e precedência conjugal conferidas no código; demais comportamentos são requisitos documentados, não homologação. Consulte [Design System](DESIGN_SYSTEM.md), [Perfis e vínculos](PERFIS_E_VINCULOS.md) e [QA](operacao/QA_MANUAL.md).

## 1. Escopo e responsabilidades

A árvore apresenta pessoas, relações e perspectivas familiares em agrupamentos e gerações. A fonte de dados é o Supabase real; não inferir novas relações por conveniência visual, alterar vínculos para corrigir layout ou duplicar uma pessoa como Pai e Mãe quando há apenas um vínculo parental seguro. Este documento é responsável pelos contratos de visualização, filtros, conectores, status conjugal, painel e exportação. O modelo completo de dados, regras de autorização, perfis e vínculos de contas estão tratados em [banco](BANCO_DE_DADOS.md), [perfis](PERFIS_E_VINCULOS.md) e [segurança](SEGURANCA_E_PRIVACIDADE.md); guard de frontend não substitui RLS/RPC.

## 2. Rotas e estrutura da experiência

| Rota | Responsabilidade |
|---|---|
| / | Redireciona para /mapa-familiar |
| /mapa-familiar | Mapa por grupos familiares; filho de TreeMapSharedLayout via MapaFamiliarSharedRoute |
| /linha-geracional | Leitura geracional, usa mobileChromeMode="shared" |
| /mapa-familiar-horizontal | Visualização horizontal, Home/TreeHomeShell independente do chrome mobile compartilhado |
| /meus-dados | Edição de dados do usuário autenticado; MemberRoute |
| /minha-arvore/editar | Compatibilidade protegida por MemberRoute, redireciona para /meus-dados; não recriar tela própria |

A experiência de mapa compartilhada é envolvida por TreeAccessRoute. TreeMapSharedLayout mantém HomeHeader, toolbar e HomeMobileNav fora do Outlet; alternar Formato troca somente o conteúdo central. MobileTreeChromeContext recebe header, busca, sugestões e navegação da rota filha. MapaFamiliarSharedRoute adapta Home sem duplicar o shell antigo. Desktop horizontal não herda o chrome compartilhado. Não reativar as views legadas /minha-arvore, /genealogia ou /visao-completa.

Home.tsx carrega pessoas, relacionamentos, pessoa vinculada, perfil e contagens; LinhaGeracional.tsx usa a mesma base e reaproveita cache quando disponível. A ordem documentada de resolução da referência é query pessoa, pessoa em foco, pessoa vinculada, selecionada e primeira disponível. Preservar query string na troca de formato (treeViewMode.ts) e ?voltar= no acesso ao perfil quando fornecido.

## 3. Perspectiva, painel e filtros

Dropdown fechado: Família de [Nome], baseado na pessoa central/visualizada ou principal vinculada. Aberto: primeira opção desabilitada "Visualize a árvore como..."; priorizar pessoas disponíveis sem duplicar a selecionada. Seleção usa ?pessoa= e oculta cônjuges colaterais por padrão. A troca de pessoa pode reiniciar conjuge como inativo, mas o controle Todos os cônjuges deve continuar clicável; respeitar directRelativeFilters.conjuge real após interação, sem false forçado no render. Apenas familiares permanece desabilitado até especificação definitiva.

Filtros de parentes incluem pais, filhos, netos, irmãos, avós, bisavós, tataravós, tios, primos, sobrinhos e cônjuges colaterais. Estados: vivos, falecidos e pets. Persistir preferências de parentes diretos por usuário. O subtipo legado sangue não é critério visual nem de formulário. A pessoa central permanece visível mesmo com filtros externos.

DesktopFamilyHorizontalMapFilteredView.tsx calcula o escopo com collectDirectFamilyScopePersonIds e filtros reais, intersectando visiblePersonIds; não expandir à força cônjuges ocultos. Validar especificamente desktop horizontal, não só mobile. Preservar UTF-8 em Visualização, Família de X e outros rótulos; patch defensivo não substitui corrigir origem.

## 4. Layout desktop e exportação

DesktopFamilyMapView.tsx define coordenadas: Pai/Mãe são âncoras estáveis; Irmãos alinha à esquerda de Pai, Cônjuge/Pets à direita de Mãe; Filhos/Netos podem avançar à direita para evitar sobreposição. FamilyTreeVisualCards.tsx pode reordenar singles/pares para evitar terceira linha desnecessária. Painel: Grupos de Familiares, subtítulo "Clique para exibir/ocultar grupos de parentes na árvore"; Resumo, Grupos de Familiares e Exportar com tipografia equivalente. Núcleo, Ascendentes e Colaterais ocupam espaço disponível sem cortar Exportar.

Grupos adaptativos:

| Quantidade | Tios paternos/maternos | Primos paternos/maternos |
|---|---|---|
| 1 | Compactar se configuração original não for coluna única | Mesmo critério |
| 2 | double | double |
| 3 ou 6 | triple | triple |
| 4 ou 5 | configuração padrão | double |
| Demais | configuração padrão | configuração padrão |

Derivar largura pela coluna efetiva; não manter espaço vazio excessivo. Exibir +/− somente quando expansão muda linhas ou altura útil; se todos couberem, mostrar todos sem controle. Essa regra é visual, não altera contagem nem dados.

Exportar nas duas rotas desktop: somente Salvar Imagem e Imprimir, compactos em duas colunas. Salvar Imagem substitui Área, abre modal de instruções antes de captura. Imprimir abre janela nativa, página limpa com título superior e árvore centralizada. Imagem/PDF não são ações diretas do painel.

## 5. Mobile: chrome, grupos e navegação

Header "Árvore Familiar"; conteúdo navegável por gesto; sem painel desktop fixo. Toolbar Formato, Cor, Filtros, Mapa e +; abertura de painéis não desloca toolbar nem oculta menu inferior. Ativos em azul principal; Formato apresenta Linha Geracional e Árvore Familiar com ícones azuis e ordem controlada; filtros inativos em cinza uniforme. Backdrop/blur apenas atrás do painel ativo, nunca sobre header, toolbar, painel, cards, CTA ou menu inferior. Modo imersivo reservado a camadas completas; mapa completo atual mantém topo compartilhado visível.

O painel Mapa do mapa familiar oferece nove grupos: ancestrais paternos, avós, ancestrais maternos, tios paternos, núcleo central, tios maternos, primos paternos, descendentes e primos maternos. Ícones distintos, padding uniforme e centralização; toque navega dentro da mesma rota; guard de ghost click impede clique no card subjacente. Área branca envolve grade e CTA Exibir mapa completo sem cortes ou sobra excessiva.

Tios: até oito cards inicialmente, +/− local para revelar/recolher excedente; contagem total permanece real, sem oscilação de sizing. Primos: scroll vertical com um dedo no iPhone/Safari; navegar para tios ao puxar para baixo somente no topo. Descendentes: linhas verticais acima de Cônjuge e Irmãos têm altura equivalente à conexão Irmãos–Sobrinhos.

### Mapa completo mobile

Abrir pelo CTA dos painéis Mapa/Mapa da família ou da linha geracional. Container arredondado imediatamente abaixo da toolbar, base branca reta acompanha toda a área. MobileFamilyMapFullLayer não renderiza X próprio; retorno é controlado pela toolbar/rota sem blur, overlay ou tray preso. Pan de um dedo e pinça preservam transform: observer, resize, reidratação e runtime não resetam gesto, exceto Reenquadrar ou reconstrução real. Usar modelo próprio de nós, cards e conectores; nomes somente dois primeiros termos, sem data/status junto ao nome. Compactar Tios maternos quando sobrar espaço vertical e reconstruir conectores após alterações.

### Linha geracional

Header compartilhado; espaço superior adequado nos títulos Geração N; cônjuges empilham quando necessário; linhas laterais apenas para pares/relações comprovadas. Painel Mapa independente da outra rota, acima do blur, mantendo chrome; seis cards GERAÇÃO 1–6 em grid preferencial 3x2, ativo com borda azul e acessibilidade equivalente; badge e CTA em azul. Toque navega à geração e fecha tray sem trocar rota. CTA dentro da área branca; visão completa monta colunas lado a lado, preserva pan/zoom e apresenta os dois primeiros nomes completos sem datas/status.

Paletas: branca limpa/neutra; azul moderna/digital; laranja quente, solar e familiar; marrom sépia/documental/memória.

## 6. Conectores e legendas

Legendas explicam centralidade, parentes diretos, casamento/outros vínculos, pets, seleção/destaque/foco e status conjugais. Distinguir por símbolo e padrão de linha, não só cor. Pais conectam à pessoa central, descendentes legíveis, relações conjugais distinguíveis sem competir com laços sanguíneos. Não inventar ligação entre pessoas para preencher espaço.

Mapa completo mobile usa âncoras top/right/bottom/left na borda real do grupo/card. Contratos de conexão:

- Bisavós paternos → Avós paternos: uma linha saindo pela lateral direita dos bisavós; equivalente materno pela esquerda.
- Tios paternos → Pai e Tios maternos → Mãe: horizontais.
- Tios → Primos do mesmo lado: verticais quando houver conteúdo.
- Pessoa central → Pai/Mãe: uma linha vertical superior ramificada; Pessoa central → Irmãos/Cônjuge: uma inferior ramificada.
- Irmãos → Sobrinhos: vertical; Cônjuge → Filhos/Pets e Filhos → Netos: legíveis quando presentes.
- Rótulos Pai/Mãe com overflow visível. Proibir linhas soltas, duplicadas, cruzando títulos ou deslocadas por offsets arbitrários. Recalcular após compactação; não manter âncoras antigas.

## 7. Semântica do status conjugal

Não existe coluna de status adicional prevista: calcular em src/app/utils/conjugalRelationshipStatus.ts, a partir de relacionamentos e dados de falecimento. No relacionamento considerar subtipo_relacionamento, data_casamento, data_separacao, data_fim, local_casamento, local_separacao, ativo e observacoes; nas pessoas, falecido, data_falecimento e local_falecimento.

A precedência abaixo foi confirmada por leitura da função getConjugalRelationshipStatus na baseline (não execução):

| Ordem | Status | Critério | Símbolo | Linha | Grupo no perfil |
|---|---|---|---|---|---|
| 1 | divorced | subtipo divorciado/divorcio | × | tracejada | anteriores |
| 2 | separated | data_separacao/data_fim ou subtipo separado | ∕ | tracejada | anteriores |
| 3 | historical | ambos falecidos, sem separação/divórcio | ◇ | discreta | uniões históricas |
| 4 | widowed | um falecido, sem separação/divórcio | ◌ | discreta | uniões históricas |
| 5 | inactive | ativo false sem condição anterior | … | pontilhada | anteriores |
| 6 | active | nenhuma condição anterior | ♥ | sólida | atual |

Falecimento é inferido pelo helper se houver flag, data ou local de falecimento. Usar funções compartilhadas getConjugalRelationshipStatus, getConjugalRelationshipStatusLabel, getConjugalRelationshipStatusDescription, isConjugalRelationshipEnded, buildConjugalRelationshipHeadline, buildConjugalRelationshipNarrative, buildConjugalRelationshipTooltip, parseConjugalDateValue e formatConjugalRelationshipPlace. O código também exporta getConjugalRelationshipSubtypeLabel e isPersonDeceasedForConjugalStatus. Não duplicar regras locais.

Consumidores documentados: FamilyTree/buildTreeGraph.ts, MarriageNode.tsx, TreeConjugalStatusLegend.tsx, TreeLegend.tsx, FamilyTree/modals/ViewMarriageModal.tsx, person/PersonRelationshipsView.tsx e pages/admin/AdminRelacionamentoForm.tsx. Modal: status, descrição, chamada, narrativa de datas/locais, contexto para sugestão de correção. Admin: status inferido antes de salvar, inativar subtipo separado/data de separação, bloquear combinação ativo+separação e local de separação isolado sem data/subtipo separado. Esses consumidores e validações ainda exigem confronto integral e testes.

Limites históricos: uniao_estavel usava cast local sem ampliação de SubtipoRelacionamento; divorced depende de dado apropriado. Não criar coluna/migration para status enquanto não houver requisito aprovado de edição manual independente; uma segunda fonte criaria divergência. Confirmar a tipagem atual antes de tratar o cast como pendência vigente.

## 8. Runtimes defensivos e manutenção

A fonte de verdade para carregamento é index.html e imports por side effect de src/main.tsx. Os nomes abaixo são inventário documentado em 03/07, não certificação de carregamento em 29/11. Conferir existência, import e escopo antes de mexer; patches neutralizados são compatibilidade, não nova regra. visualPatchA.ts não é contrato operacional se não carregado. Isolar por rota, breakpoint e seletor; remover/neutralizar patch quando componente React corrigir origem, documentando.

Diretamente relacionados: mobileFamilyMapUncleCardLimit.ts, mobileFamilyMapDescendantConnectorHeightFix.ts, mobileFamilyMapFullOverviewCompactFix.ts, mobileFamilyMapZoomTrayHeightFix.ts, mobileFamilyMapFullOverviewConnectorFix.ts, mobileGenerationLineFullOverview.ts, mobileFamilyMapFilterButtonsBehaviorFix.ts, mobileFamilyMapFullOverview.ts, mobileFamilyMapFullOverviewButtonGuard.ts, generationLineSwipeHintDirectionFix.ts, desktopSidebarFilterButtonStateFix.ts, horizontalHiddenSpouseConnectorFix.ts, mobileMapToolbarRequestedBehaviorFix.ts.

Transversais: mobileFamilyTreeMutationPerformanceGuard.ts, visualPatchB.ts, firstLoginMobileTutorialFixes.ts, mobileCuriositiesNavigationFix.ts, mobileTreePanelViewportFix.ts, staticMobileFamilyTreeScreens.ts, mobileFamilyTreeScreenStateGuards.ts, mobileFamilyTreeGrandparentScreens.ts, mobileFamilyTreeSwipeHints.ts, mobileFamilyTreeAncestorConnectorsFix.ts, mobileFamilyTreeDescendantConnectorsFix.ts, mobileFamilyTreeCoreDescendantConnector.ts, mobileFamilyTreeGroupTitleVisibilityFix.ts, mobileFamilyHorizontalZoomOverview.ts, mobileFamilyMapUncleSwipeNavigationGuard.ts, mobileFamilyMapOverviewGhostClickGuard.ts, mobileFamilyMapOverviewButtonFix.ts, mobileFamilyMapStableMobileFix.ts, mobileFamilyMapDirectionalNavigationFix.ts, mobileFamilyMapCoreConnectorFix.ts, mobileVisualizationPanelFamilyStatsFix.ts, mobileFamilyMapZoomOverviewVisualFix.ts, mobileFamilyMapOverviewTileVisualAdjustments.ts, mobileFamilyMapDescendantsStabilityLock.ts, mobileFamilyMapExtendedSpouseCards.ts.

## 9. Critérios de aceite e não regressão

Verificar mapa por grupos e horizontal em desktop, linha geracional e mapa por grupos em mobile, edição /meus-dados e redirect legado. Usar fixtures sintéticas com pessoa central, pais, cônjuge, filhos, irmãos, pets e perspectivas alternativas; preservar teste de três perspectivas registrado na fonte sem reproduzir nomes pessoais. Testar ausência de duplicação Pai/Mãe; alternância manual de cônjuges e filtros, compactação de tios/primos, toolbar/ghost click, scroll iPhone/Safari, pan/zoom persistente, exportação, conectores e seis estados conjugais. Testar positivos e negativos de permissão em ambiente isolado. Não declarar aceite por leitura estática.

Após adoção, alterações de árvore devem atualizar este contrato, requisitos específicos de design, matriz de QA e regras de não regressão sem duplicar regras. Não recriar MINHA_ARVORE_EDITAR.md.

## 10. Rastreabilidade e pendências antes de adoção

| Fonte (ref imutável da baseline) | Blob Git | Conteúdo incorporado |
|---|---|---|
| [MAPA_FAMILIAR_VIEW.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MAPA_FAMILIAR_VIEW.md) | 77d0dea42740dc8578c1c103cd9f187da2bec9d5 | §§ 2–6, 8–9 |
| [ARVORE_LEGENDAS_CONECTORES_PAINEL.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARVORE_LEGENDAS_CONECTORES_PAINEL.md) | 776ffb475352628aa1b2d45d1487f0f3b08f21a9 | §§ 2–4, 6, 9 |
| [STATUS_CONJUGAL.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/STATUS_CONJUGAL.md) | 6caa75281d711fb4eb865fd65db4cef8a8c2245f | §§ 6–7, 9 |
| [routes.tsx](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/src/app/routes.tsx) | 4d0891bf7ef10466469ea1a2ed7b9b8aebae22c3 | Rotas e redirects verificados |
| [conjugalRelationshipStatus.ts](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/src/app/utils/conjugalRelationshipStatus.ts) | 4cb2a0008cd37c68f650f8a8dee04262e773122f | Precedência e exports verificados |

Pendências: conferir runtimes, consumidores e regras transversais contra código e QA; nenhum teste funcional foi executado nesta reorganização. As fontes originais são preservadas no histórico Git e no acervo documental.
