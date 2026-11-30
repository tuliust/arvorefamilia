# Funcionalidades e colaboração familiar

**Revisão editorial:** 29/11/2026. Contratos de navegação, colaboração, arquivos, curiosidades e módulos do website. A árvore tem [documento próprio](ARVORE_E_RELACIONAMENTOS.md), e a geração de conteúdo e integrações têm [referência específica](INTEGRACOES_E_IA.md).

Blocos agrupados por responsabilidade; fontes versionadas identificadas ao final de cada seção. Regras históricas devem ser verificadas contra código e requisitos aprovados; este documento não comprova homologação. Consulte [auditoria](../AUDITORIA_E_MAPA.md).

## Navegação e colaboração

### Busca global do header

A busca global está disponível nos headers das páginas de mapa e nas páginas internas que usam `MemberPageHeader`.

Regras:

- a busca deve sugerir pessoas e páginas enquanto o usuário digita;
- sugestões de pessoas devem navegar para `/pessoa/:id`;
- sugestões de páginas devem navegar para a rota correspondente;
- o botão `Ver todos os resultados` deve enviar para `/busca?q=...`;
- páginas internas como `/curiosidades`, `/forum` e `/calendario-familiar` devem usar o mesmo componente compartilhado de busca do header;
- no mobile, o dropdown de sugestões deve aparecer acima de headers, toolbars sticky, painéis da árvore, menus e conteúdo da página;
- em rotas de mapa, busca e notificações devem continuar acima dos painéis da árvore, mas sem alterar os limites do backdrop/blur documentados em `ARVORE_E_RELACIONAMENTOS.md`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Menu do avatar

O menu do avatar fica disponível no header das páginas internas autenticadas.

Regras:

- o topo do menu deve exibir foto/avatar e primeiro e segundo nome do usuário quando houver nome disponível;
- abaixo do nome deve aparecer subtítulo `Editar perfil` com ícone;
- a ação de edição de perfil fica no bloco superior do menu, não como botão duplicado na lista de atalhos;
- o botão `Dúvidas?` no rodapé do menu deve ter borda cinza;
- o menu deve ficar em camada superior a barras sticky, botões superiores, botão flutuante `?` e demais controles da página;
- quando o usuário for responsável por outros perfis, o menu deve exibir a área `Perfis gerenciados` com subtítulo `Familiares vinculados à sua conta`;
- o seletor de perfis gerenciados deve listar nomes curtos, preferencialmente primeiro e segundo nome, sem sufixo visual `— memorial`;
- ao selecionar perfil administrado, a navegação deve usar a perspectiva do perfil selecionado;
- se o perfil administrado for de pessoa falecida, ações de criação social como fórum/mural devem respeitar as restrições do modo memorial.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Calendário familiar

Rota principal: `/calendario-familiar`.

Função:

- exibir datas familiares relevantes;
- destacar aniversários, eventos e marcos;
- funcionar como consulta complementar aos dados da árvore.

Regras atuais:

- eventos de casamento no calendário devem omitir o prefixo `Data de casamento de` quando exibidos como título;
- nomes de casamentos devem usar primeiro e segundo nome de cada pessoa quando possível;
- memórias devem usar nome curto, com primeiro e segundo nome da pessoa;
- abaixo de `Aniversariantes`, deve haver card `Casamentos` ou `Datas de Casamento` quando existirem casamentos filtrados no mês, conforme o contrato visual vigente da rota.

Não regressão mínima:

- mês atual renderiza;
- eventos aparecem sem quebrar layout;
- datas sem evento não geram estado inválido;
- card de aniversariantes e card de casamentos permanecem legíveis.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Dúvidas

Função:

- oferecer conteúdo de ajuda ao usuário;
- centralizar perguntas frequentes;
- reduzir dependência de suporte manual.

A página pública `/duvidas` não deve exibir o parágrafo legado sobre integração com Google Agenda quando essa integração não estiver implementada no produto.

Quando houver gestão administrativa de dúvidas, conferir também a área `/admin/duvidas`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Fórum

Rotas principais:

- `/forum`;
- `/forum/novo`;
- `/forum/topico/:id`;
- `/forum/topico/:id/editar`.

Função:

- listar tópicos;
- criar tópicos;
- abrir tópico individual;
- editar quando permitido;
- preservar integração com favoritos quando existir.

Regras implementadas:

- `/forum/novo` não deve duplicar título interno de container quando o header já contextualiza a criação;
- categorias de novo tópico podem usar títulos quebrados em duas linhas para preservar legibilidade;
- ao digitar `@` no conteúdo de novo tópico, o menu de pessoas deve aparecer de forma compacta próximo ao cursor, com filtro por letras digitadas e scroll vertical;
- menções já digitadas no campo de conteúdo podem receber destaque visual em azul e negrito sem alterar o valor real do texto;
- `/forum/topico/:id` deve usar largura compatível com o container de `/forum`, não um card estreito isolado;
- no desktop, `/forum/topico/:id` pode exibir coluna lateral de `Tópicos recentes`, excluindo o tópico atual;
- reações devem ficar disponíveis apenas para o tópico principal, não para respostas;
- tópicos e respostas editados devem exibir badge `Editado` quando `updated_at` indicar alteração posterior à criação;
- no campo de resposta do tópico, avatar e input devem permanecer lado a lado e alinhados.

Não regressão mínima:

- lista carrega;
- tópico abre por ID;
- novo tópico respeita autenticação;
- edição respeita permissões;
- menções com `@` não quebram digitação nem layout;
- reações das respostas não reaparecem em `/forum/topico/:id`;
- coluna de tópicos recentes não quebra a leitura do tópico principal no desktop nem cria overflow no mobile.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Favoritos

Rota principal: `/meus-favoritos`.

Função:

- reunir itens marcados pelo usuário;
- permitir retorno rápido a pessoas, tópicos ou conteúdos favoritos quando suportado.

Não regressão mínima:

- estado vazio renderiza;
- favorito adicionado aparece;
- remoção atualiza a lista.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

## Exportação e compatibilidade

### Exportação da árvore

Função:

- permitir que o usuário gere artefato visual da árvore sem alterar dados;
- preservar a visualização atual da pessoa de referência;
- evitar que elementos auxiliares da interface apareçam em arquivos ou impressão;
- tratar erros por `toast` e nunca por diálogo nativo do navegador.

Fluxo atual do painel desktop:

- a seção `Exportar` exibe apenas dois botões: `Salvar Imagem` e `Imprimir`;
- `Salvar Imagem` corresponde à ação interna `select-area`;
- `Imagem` e `PDF` não ficam mais expostos como botões diretos do painel;
- os dois botões devem ficar em uma linha com duas colunas, com visual compacto e sem extrapolar o painel;
- o mesmo contrato de ações deve ser preservado no painel compacto/flyout quando aplicável.

#### Salvar Imagem

O fluxo de `Salvar Imagem` é guiado por modal próprio antes de iniciar a captura real da tela.

Regras:

- clicar em `Salvar Imagem` abre o modal `Salvar área da árvore`;
- o modal deve explicar três etapas: permitir acesso à guia, selecionar a área desejada e salvar o arquivo;
- o botão `Continuar` fecha o modal e inicia a captura;
- a captura usa `navigator.mediaDevices.getDisplayMedia`;
- a permissão deve orientar o usuário a selecionar `Esta aba` ou `Aba atual`;
- capturas de `Janela`, `Tela inteira`, `monitor` ou superfícies equivalentes podem deslocar o recorte e devem ser bloqueadas ou tratadas com erro claro;
- a seleção da área usa overlay próprio com ponteiro/arraste;
- a seleção mínima deve impedir recortes acidentais muito pequenos;
- o arquivo gerado é PNG;
- quando `showSaveFilePicker` estiver disponível, o navegador pode abrir janela nativa para nome e destino do arquivo;
- quando `showSaveFilePicker` não estiver disponível, o fluxo deve cair para download por link temporário;
- durante a seleção de área, os controles de zoom, o botão de favorito/estrela e o botão flutuante `?`/`/duvidas` devem ficar ocultos;
- o toast instrucional `Na janela do navegador...` não deve aparecer depois do modal, porque o modal é a instrução principal.

#### Imprimir

O fluxo de `Imprimir` deve abrir a janela nativa de impressão do navegador.

Regras:

- clicar em `Imprimir` não deve abrir diálogo nativo intermediário próprio da aplicação;
- a impressão usa uma página limpa montada para impressão a partir da árvore capturada internamente;
- a página de impressão deve incluir o título superior da árvore, por exemplo `Árvore Familiar de Tulius`;
- a árvore deve ficar centralizada horizontalmente;
- a árvore deve caber em uma única página usando dimensionamento proporcional;
- o usuário ainda pode escolher `Retrato` ou `Paisagem` na janela do navegador;
- em ambas as orientações, a impressão não deve exibir header, painel lateral, controles de zoom, botão de favorito/estrela, botão flutuante `?` ou overlays;
- `/mapa-familiar` e `/mapa-familiar-horizontal` devem seguir o mesmo contrato visual de impressão.

#### Fluxos internos legados

O código ainda pode manter helpers internos de preview, PNG, PDF ou `html2canvas` para compatibilidade técnica, fallback ou usos internos. Esses fluxos não devem ser tratados como ações principais do painel desktop enquanto não estiverem expostos ao usuário.

Não regressão mínima:

- `Exportar` mostra somente `Salvar Imagem` e `Imprimir`;
- botões de exportação não cortam nem saem do painel;
- textos do painel permanecem em UTF-8 válido;
- `Salvar Imagem` abre modal antes da captura;
- o modal aparece com fundo opaco em `/mapa-familiar` e `/mapa-familiar-horizontal`;
- a seleção de área não exibe zoom, favorito ou botão `?`;
- a captura não inclui overlay, modal, toast, toolbar, header, painel lateral ou botão flutuante;
- `Imprimir` abre a janela nativa do navegador;
- impressão contém o título superior e a árvore centralizada;
- impressão cabe em uma página;
- falhas usam `toast` e encerram estados transitórios de preparação/captura;
- `window.alert`, `alert`, `window.confirm`, `confirm`, `window.prompt` e `prompt` não devem ser reintroduzidos.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

## Acervo histórico, anexos e timeline

### Timeline

Função:

- organizar fatos familiares em ordem temporal;
- usar datas estruturadas quando disponíveis;
- tratar eventos sem data completa sem quebrar a renderização;
- exibir anexos de fatos históricos diretamente nos cards do evento;
- permitir abrir PDFs em modal sem download obrigatório.

Arquivos principais:

- `src/app/components/Timeline/PersonTimeline.tsx`;
- `src/app/components/Timeline/PdfDocumentPreview.tsx`;
- `src/app/utils/buildPersonTimeline.ts`.

Regras atuais:

- não exibir o título intermediário `Arquivos e registros vinculados` na lista de anexos;
- anexos devem aparecer após separador discreto dentro do card da timeline;
- cada anexo deve exibir ícone, título, tipo, ano quando disponível, descrição e ações;
- o botão `Abrir` deve ter a mesma hierarquia visual do botão `Baixar`;
- para PDF, `Abrir` abre `AttachmentPreviewDialog` e renderiza via `PdfDocumentPreview`;
- `PdfDocumentPreview` carrega PDF.js por CDN, busca o PDF por `fetch`, renderiza páginas em `<canvas>` e mantém estados de carregamento/erro;
- `Abrir em nova aba` é fallback dentro do modal;
- `Baixar` permanece disponível no card original e usa o nome derivado do título do anexo;
- imagem ou registro não-PDF com URL pode abrir em nova aba.

Não regressão mínima:

- evento sem anexo renderiza normalmente;
- evento com PDF exibe `Abrir` e `Baixar`;
- o modal de PDF renderiza pelo menos uma página quando o arquivo e CORS permitem;
- falha de preview mostra mensagem contextual e mantém `Abrir em nova aba`;
- o botão `Baixar` continua funcional;
- não reaparecer o texto `Arquivos e registros vinculados`.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Tipos de registro

- Fato sem arquivo.
- Imagem.
- PDF.

Upload é opcional quando o usuário deseja registrar apenas um fato histórico.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Dados esperados

Um registro pode conter:

- título;
- descrição;
- ano ou data aproximada;
- categoria;
- pessoa relacionada;
- relacionamento relacionado;
- metadados de arquivo quando existir anexo.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Exibição na timeline de perfil

A timeline exibida em `/pessoa/:id` e `/pessoas/:id` é renderizada por `src/app/components/Timeline/PersonTimeline.tsx`.

Contratos atuais:

- eventos usam o tipo do item para badge, ícone e cor;
- fatos sem arquivo podem ser exibidos como memória/fato histórico sem exigir anexo;
- anexos aparecem dentro do card do evento, após separador visual discreto;
- não deve existir cabeçalho textual `Arquivos e registros vinculados` acima dos anexos;
- cada anexo exibe ícone, título, tipo (`PDF`, `Imagem` ou `Registro`), ano quando disponível, descrição e ações;
- `Abrir` e `Baixar` usam a mesma classe base de ação: texto pequeno, peso semibold, ícone de 14px, cor cinza e hover escuro;
- para PDF, `Abrir` não deve baixar automaticamente e não deve trocar a rota;
- para imagem ou outro registro com URL, `Abrir` pode abrir em nova aba.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Preview de PDF no perfil

O preview de PDF não usa mais `iframe` direto nem Google Viewer. A estratégia vigente é:

1. abrir `AttachmentPreviewDialog`;
2. carregar `PdfDocumentPreview`;
3. carregar PDF.js por CDN quando necessário;
4. buscar o PDF por `fetch(url, { cache: 'no-store' })`;
5. converter a resposta para `ArrayBuffer`;
6. renderizar cada página do PDF em `<canvas>`;
7. exibir estado de carregamento, erro ou ausência de URL;
8. limpar os canvases quando o modal fecha ou o arquivo muda.

Motivação: visualizadores externos podem bloquear embed por `X-Frame-Options: sameorigin`, e alguns navegadores exibem apenas ícone de arquivo quando um PDF remoto é carregado em iframe.

Regras:

- se o PDF não carregar no canvas, o modal deve continuar oferecendo `Abrir em nova aba`;
- o botão `Baixar` permanece no card da timeline e não deve depender do modal;
- falha de preview não deve quebrar a página de perfil;
- arquivos sensíveis continuam dependentes de URL, bucket, RLS/policies e permissões vigentes;
- se o CDN de PDF.js for substituído por pacote local, atualizar `DESIGN_SYSTEM.md`, `ARQUITETURA_TECNICA.md`, `ATTRIBUTIONS.md` e documentação de deploy.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Navegação mobile de edição

Fora do onboarding, `/arquivos-historicos` exibe `ProfileEditMobileTabs` logo após o `MemberPageHeader`, com os atalhos `Dados`, `Vínculos` e `Fatos e Arquivos`.

Durante o onboarding, a página mantém `MemberOnboardingSteps` como navegação principal da etapa.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Integrações

- `/arquivos-historicos` faz parte do fluxo de onboarding.
- Registros podem alimentar timeline em `/pessoa/:id` e `/pessoas/:id`.
- Contexto de fatos históricos pode ser enviado para geração de texto de perfil quando disponível.
- SQLs e storage devem ser validados conforme `docs/operacao/MIGRATIONS_SUPABASE.md`.
- A página usa rascunho local para preservar fatos e uploads até o salvamento.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### Regras de storage e segurança

- Arquivos devem respeitar buckets, permissões e políticas RLS vigentes.
- Falhas de upload devem usar feedback não bloqueante e preservar o rascunho textual quando possível.
- Dados privados ou documentos familiares sensíveis não devem aparecer para usuários sem permissão.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

### QA mínimo

- Criar fato sem arquivo.
- Criar fato com imagem.
- Criar fato com PDF.
- Validar exibição posterior no perfil/timeline quando o serviço estiver configurado.
- Confirmar que o título `Arquivos e registros vinculados` não aparece mais na timeline.
- Confirmar que `Abrir` e `Baixar` têm a mesma hierarquia visual.
- Em PDF, clicar em `Abrir` e confirmar que o modal renderiza páginas em canvas.
- Desligar/bloquear temporariamente o preview e confirmar que `Abrir em nova aba` permanece disponível como fallback.
- Confirmar que `Baixar` continua disponível no card do anexo e baixa o arquivo.
- Confirmar que ausência de arquivo permite avanço do fluxo.
- Em acesso fora do onboarding no mobile, confirmar atalhos abaixo do header e `Fatos e Arquivos` marcado como rota atual.

*Origem: [`docs/funcionalidades/ARQUIVOS_HISTORICOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md).*

## Curiosidades, conhecimento e memória

### Dados usados

A página depende principalmente de:

- pessoas;
- relacionamentos;
- datas de nascimento, casamento e falecimento;
- locais de nascimento, falecimento e residência atual;
- profissão;
- indicador humano/pet;
- campos de perfil;
- foto principal dos perfis;
- memórias publicadas no mural;
- badges selecionadas do questionário de perfil, com fallback quando a RPC de leitura não estiver disponível no ambiente remoto.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Estrutura atual da página

A página `/curiosidades` é composta por blocos responsivos, renderizados a partir de `Curiosidades.tsx`:

1. navegação sticky por atalhos internos;
2. `Hoje na família` e slide de fotos;
3. `Pergunte à IA`;
4. `Teste seus conhecimentos` e `Mural da família`;
5. `Você Sabia?`;
6. `Gráficos da família`;
7. `Gerações da família`;
8. `Relacionamentos` e `Rota da família`;
9. card inferior com abas de exploração.

Os cards numéricos superiores de `Pessoas`, `Localização`, `In memoriam`, `Pets` e `Casais` não fazem parte da estrutura final da página.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Navegação interna

A barra superior deve funcionar como navegação sticky da página. Os atalhos canônicos são:

- Hoje;
- IA;
- Fotos;
- Quiz;
- Mural;
- Você Sabia;
- Gráficos;
- Gerações;
- Relacionamentos;
- Rotas;
- Conexões.

No mobile, a barra usa rolagem horizontal com botões circulares laterais para avançar e voltar. Esses botões devem ficar ao lado da lista de atalhos, sem sobrepor os cards.

A página usa desbloqueio de overflow específico para permitir o comportamento sticky da navegação sem afetar outras rotas. Enquanto `/curiosidades` está montada, `html`, `body` e o wrapper direto da página devem permitir overflow compatível com a fixação da barra.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Hoje na família e fotos

`Hoje na família` exibe eventos da data atual a partir de aniversários, casamentos, falecimentos e memórias cadastradas.

O slide de fotos usa fotos principais de pessoas humanas, excluindo pets. No desktop, o componente pode exibir miniaturas em grade. No mobile, deve exibir uma foto por vez, com botões circulares de avançar e voltar sobre a imagem e legenda em faixa abaixo da foto.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Teste seus conhecimentos

O quiz é gerado a partir dos dados familiares cadastrados.

Regras:

- cada rodada deve exibir até cinco perguntas;
- cada pergunta deve exibir até seis opções quando houver dados suficientes;

- a base mínima para gerar perguntas completas é de seis pessoas humanas elegíveis;
- o estado vazio deve orientar cadastrar pelo menos seis familiares com datas, cidades ou profissões;
- testes unitários devem validar seis opções por pergunta quando o dataset de teste contém seis pessoas elegíveis;
- opções de pessoas devem usar nome curto sempre que possível;
- quando houver homônimos, a opção deve ser desambiguada com último sobrenome ou nome completo, evitando duas respostas visualmente idênticas;
- perguntas de profissão, localidade, longevidade e quantidade de filhos devem variar candidatos quando houver base suficiente, evitando repetir sempre o mesmo bloco de alternativas;
- a pergunta de longevidade usa o texto `Quem é a pessoa com mais tempo de vida?`;
- o indicador da pergunta deve usar formato compacto, como `1/5`;
- a etapa visual pode usar pílulas ou pontos, mas não deve exibir ícone de interrogação no cabeçalho da pergunta;
- botões de resposta devem ocupar a área disponível, com altura confortável, avatares ou iniciais legíveis e texto sem truncamento desnecessário;
- a resposta correta e a explicação devem aparecer somente após seleção;
- após seleção, o feedback deve substituir a área das alternativas e usar animação de entrada;
- o avanço para a próxima pergunta ou resultado deve ocorrer por botão dentro do painel de feedback;
- ao final, o quiz deve exibir resultado consolidado e opção de refazer.

Mensagens finais canônicas:

- `Parabéns! Você acertou todas as perguntas.`;
- `Quase lá... Você acertou X/Y perguntas.`;
- `Ah... Você acertou somente X/Y das perguntas.`;
- `Que pena! Você não acertou nenhuma pergunta.`.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Mural da família

O mural coleta lembranças familiares.

Regras:

- não exibir campo manual de nome;
- não exibir dropdown de visibilidade;
- a pergunta deve aparecer como título destacado: `Qual sua lembrança favorita da família?`;
- não exibir o prefixo `Responda:`;
- a publicação deve ser familiar internamente, sem exibir chips como `Todos da família` ou `lembrança` nos cards;
- o autor deve ser derivado do usuário logado;
- o texto da lembrança deve ser limitado a 200 caracteres;
- a lista deve exibir rolagem vertical quando houver mais lembranças do que a área visível comporta;
- o botão de apagar deve aparecer apenas para o autor da lembrança;
- estado vazio deve indicar que nenhuma lembrança foi publicada.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Perspectiva memorial

Quando a perspectiva ativa for de pessoa falecida administrada por responsável, `/curiosidades` deve funcionar em modo leitura.

Regras:

- blocos informativos, gráficos, fotos, rankings, rota, gerações e relacionamentos continuam visíveis quando houver dados;
- `Pergunte à IA` deve bloquear digitação, sugestões rápidas e envio de perguntas;
- `Mural da família` deve bloquear publicação de novas lembranças nessa perspectiva;
- o bloqueio deve exibir aviso legível de modo memorial;
- ações bloqueadas não devem usar diálogo nativo do navegador;
- a regra depende da perspectiva ativa, não apenas do usuário autenticado.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Gráficos da família

A área de gráficos deve priorizar visualizações simples e legíveis.

Blocos atuais:

- `Aniversários por mês`: gráfico vertical com meses abreviados `Jan`, `Fev`, `Mar`, `Abr`, `Mai`, `Jun`, `Jul`, `Ago`, `Set`, `Out`, `Nov` e `Dez`, com o número de aniversários acima de cada barra.
- `Profissões mais comuns`: até cinco profissões no desktop; no mobile, limite visual de três círculos. Cada círculo deve manter proporção perfeita e conter ícone, contagem e título sem corte inferior.
- `Faixa Etária`: barras horizontais com números em círculos e sem repetição da label abaixo da barra.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Gerações da família

A seção agrupa pessoas por geração social.

Regras:

- a primeira geração com pessoas cadastradas deve iniciar expandida;
- ao expandir outra geração, a geração anterior deve ser recolhida;
- apenas uma geração deve permanecer expandida por vez;
- cards recolhidos não devem exibir usuários;
- cada card recolhido deve exibir o número de pessoas da categoria;
- ao expandir uma geração, os usuários aparecem apenas no card expandido;
- o botão de expansão deve ser claro e acessível.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Relacionamentos

`Relacionamentos` consolida indicadores de casamentos, uniões ativas e bodas.

Regras:

- o card deve exibir três métricas: `Uniões`, `Média` e `Faixa`;
- `Uniões` deve ser o primeiro card métrico, à esquerda no desktop;
- `Média` representa a idade média ao casar quando houver datas suficientes;
- `Faixa` representa a menor e a maior idade ao casar calculadas;
- quando não houver dados suficientes para média/faixa, o card de `Uniões` deve continuar visível e o restante deve exibir estado informativo;
- bodas devem listar somente casais ativos, sem separação registrada e sem data de falecimento em nenhuma das duas pessoas do casal.

Marcos permitidos de bodas: 1 ano Papel; 5 anos Madeira; 10 anos Estanho; 15 anos Cristal; 20 anos Porcelana; 25 anos Prata; 30 anos Pérola; 40 anos Esmeralda; 45 anos Rubi; 50 anos Ouro; 60 anos Diamante; 75 anos Brilhante.

Não exibir boda por aproximação. O número de anos precisa corresponder exatamente a um dos marcos permitidos.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Rota da família

A rota apresenta um percurso editorial pelas cidades familiares cadastradas.

Regras atuais:

- exibir título `Rota da família` em UTF-8 válido;
- exibir subtítulo `Uma rota pelas cidades onde familiares têm residência cadastrada.`;
- exibir `Trajeto de carro` com o total rodoviário `4.231 km`;
- usar a ilustração `src/app/components/layout/mapa.png`;
- no desktop, renderizar a ilustração no card com 575 x 327 px, permitindo que a imagem extrapole visualmente o card sem alterar a altura principal;
- no mobile, manter a imagem contida e proporcional;
- ordenar as cidades como Natal/RN, Recife/PE, Paulo Afonso/BA, Aracaju/SE, Belo Horizonte/MG e Porto Alegre/RS;
- mostrar pins, linha pontilhada e badges de distância;
- a última cidade deve exibir estado de chegada.

Distâncias editoriais:

- Natal → Recife: 285 km;
- Recife → Paulo Afonso: 445 km;
- Paulo Afonso → Aracaju: 262 km;
- Aracaju → Belo Horizonte: 1.533 km;
- Belo Horizonte → Porto Alegre: 1.706 km.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Card inferior com abas

O card inferior consolida quatro explorações:

- `Descubra mais sobre...`;
- `Qual a minha conexão?`;
- `Comparar interesses`;
- `Astrologia da família`.

Regras:

- abas devem alternar conteúdo sem criar cards independentes duplicados;
- o hash da URL pode selecionar a aba correspondente;
- botões das abas devem caber em uma linha no mobile;
- ícones ficam acima dos títulos no mobile;
- títulos dos botões podem quebrar em até duas linhas;
- o título interno da aba ativa deve alinhar à margem esquerda no mobile;
- o ícone ao lado do título interno pode ser ocultado no mobile para preservar leitura.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Qual a minha conexão?

A aba `Qual a minha conexão?` usa `CuriosidadesConnectionSection` e `ConnectionDiscoveryPanel`.

Contrato atual:

- a seção carrega pessoas humanas elegíveis, excluindo pets;
- quando há usuário autenticado com pessoa vinculada, a primeira pessoa do seletor pode iniciar com essa pessoa;
- os dois seletores não devem aceitar pessoa vazia nem quebrar quando a base tem menos de duas pessoas;
- `Descobrir conexão` calcula o caminho familiar com `calculateRelationshipDegree`;
- o resultado visual exibe avatar ou ícone, origem, destino, frase principal e, quando útil, resumo narrativo;
- a frase principal deve passar por `getRelationshipResultSentenceWithOverrides`;
- narrativas genéricas como `Há uma ligação familiar entre...` só são aceitáveis quando o algoritmo realmente não possui classificação mais específica;
- quando houver caminho conhecido, preferir frase explicativa e legível.

#### Sobrescritas de frases de parentesco

`src/app/utils/relationshipSentenceOverrides.ts` cobre caminhos que o algoritmo pode encontrar por filho em comum antes de chegar à família do cônjuge.

Padrões cobertos:

- `parent > child > sibling > parent`: descreve a pessoa destino como sobrinho/sobrinha do cônjuge da origem;
- `parent > child > sibling > parent > spouse`: descreve a pessoa destino como cônjuge de sobrinho/sobrinha do cônjuge da origem.

Exemplos esperados quando a base de dados contém os vínculos correspondentes:

- `Caio Cavalcanti Souza é sobrinho de Márcio Ailton, que foi casado com Condilênia Souza.`;
- `Absalon Limeira de Souza Neto é sobrinho de Márcio Ailton, que foi casado com Condilênia Souza.`;
- `Adalberto Bezerra Neto é cônjuge de Tatiane Barros, sobrinha de Márcio Ailton, que foi casado com Condilênia Souza.`;
- `Condilênia Souza é avó de Heitor Tsangaropulos.`.

#### Observação de implementação

Na rota `/curiosidades`, a chamada atual de `calculateRelationshipDegree` em `CuriosidadesConnectionSection` usa `includeInactiveSpouses: false`. A frase final ainda passa pelo componente compartilhado `ConnectionDiscoveryPanel` e pelo utilitário de sobrescrita.

Se uma conexão futura depender exclusivamente de vínculo conjugal inativo explícito para ser descoberta, revisar esse parâmetro na implementação e atualizar este documento, `operacao/QA_MANUAL.md` e `operacao/REGRAS_DE_NAO_REGRESSAO.md`.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Comparar interesses

A comparação de interesses cruza dados objetivos do perfil e badges do questionário de `/meus-dados`.

Regras:

- considerar interesses e características selecionados no questionário de perfil, incluindo grupos como estilo, autodefinição e família/vínculos;
- manter fallback quando as badges do questionário não estiverem disponíveis;
- pluralizar corretamente o resultado: `1 ponto em comum`, `2 pontos em comum` etc.;
- não criar afinidade com dado inexistente ou inferido fora do cadastro.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Tipos de curiosidade

A página pode apresentar rankings, agrupamentos por local, aniversários, estatísticas de longevidade, perfis com campos preenchidos, pets, vínculos, gerações sociais, bodas, rota familiar, mural, quiz e descobertas orientadas por pessoa e tópicos.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Regras gerais de exibição

- Não inventar fatos ausentes no banco.
- Distinguir dado vazio de dado desconhecido.
- Não misturar pessoa humana e pet em rankings que exijam semântica humana.
- Usar badges e cards de forma consistente com `DESIGN_SYSTEM.md`.
- Dropdowns que dependem de escolha do usuário devem iniciar neutros, salvo quando o comportamento implementado define pessoa vinculada como contexto inicial.
- O fluxo `Descubra mais sobre...` deve iniciar com `Selecione` e não pode quebrar sem pessoa selecionada.
- Badges de status devem manter texto em uma linha.
- Layout mobile e desktop devem ser equivalentes em conteúdo, mas podem usar composições diferentes.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

### Não regressão

Validar:

- em perspectiva memorial, perguntas à IA e publicação no mural ficam bloqueadas;
- em perspectiva memorial, leitura de estatísticas e conteúdos existentes continua disponível;
- carregamento com dados completos;
- carregamento com dados incompletos;
- ausência de quebra quando não houver data, local, profissão, relacionamento ou foto;
- navegação sticky e rolagem horizontal dos atalhos no mobile;
- slide de fotos com uma foto por vez no mobile;
- cards responsivos sem overflow horizontal;
- seletor de conexão entre pessoas sem SelectItem vazio;
- aba `Qual a minha conexão?` sem fallback genérico quando houver frase específica de parentesco por sangue ou afinidade;
- conexões Condilênia/Caio, Condilênia/Absalon, Condilênia/Adalberto e Condilênia/Heitor quando esses dados existirem na base;
- fallback da RPC de badges sem impedir a página;
- descoberta sem erro quando nenhuma pessoa estiver selecionada;
- primeira geração expandida inicialmente e apenas uma geração aberta por vez;
- regras de bodas listadas neste documento;
- ranking de profissões sem corte visual nos círculos;
- IA com placeholder e limite visual de sugestões no mobile;
- quiz com homônimos desambiguados, alternativas variadas, feedback animado na área das opções e resultado final consolidado;
- quiz com seis alternativas quando houver dados suficientes e estado vazio citando seis familiares;
- mural publicando com usuário logado, limite de 200 caracteres, scroll vertical e exclusão restrita ao autor;
- rota com textos acentuados em UTF-8 válido e ilustração `mapa.png` no tamanho desktop documentado;
- comparação de interesses com pluralização correta de `ponto/pontos` e badges do questionário quando disponíveis;
- consistência com favoritos, pessoa pública e arquivos históricos quando houver ligação.

*Origem: [`docs/funcionalidades/CURIOSIDADES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md).*

## Manutenção transversal dos módulos

Fato histórico sem arquivo é válido; tratar eventos sem data completa sem quebrar a renderização. Acesso a anexos privados, MIME types, RLS e bucket são governados por [Storage](operacao/STORAGE_MAINTENANCE.md) e [migrations](operacao/MIGRATIONS_SUPABASE.md). A seção de conexões filtra pets da seleção e inicia com a pessoa vinculada quando disponível; os termos de gênero e afinidade devem respeitar dados conhecidos. Não igualar por inferência os parâmetros de cônjuges inativos do perfil e de Curiosidades: o código de Curiosidades usa `includeInactiveSpouses: false` na baseline; eventual mudança exige decisão de produto. Mudanças nesses módulos refletem [QA](operacao/QA_MANUAL.md) e [não regressão](operacao/REGRAS_DE_NAO_REGRESSAO.md).
