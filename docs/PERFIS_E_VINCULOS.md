# Perfis, vínculos, revisão e primeiro acesso

**Revisão editorial:** 29/11/2026. Contrato funcional de pessoas, contas, perfis gerenciados e revisão. A associação de usuário e pessoa não é autorização implícita: papel, escopo, RLS e RPC precisam ser verificados no servidor. Os requisitos a seguir são os contratos versionados; não certificam as políticas atuais. Consulte [segurança](SEGURANCA_E_PRIVACIDADE.md) e [arquitetura](ARQUITETURA_TECNICA.md).

Blocos agrupados por responsabilidade; fontes versionadas identificadas ao final de cada seção. Regras históricas devem ser verificadas contra código e requisitos aprovados; este documento não comprova homologação. Consulte [auditoria](../AUDITORIA_E_MAPA.md).

## Perfil e onboarding de membro

### Perfil de pessoa

Rotas principais:

- `/pessoa/:id`;
- `/pessoas/:id`.

Regras:

- o perfil deve respeitar privacidade e permissões de exibição;
- o botão duplicado `Voltar para a árvore` não deve aparecer ao lado do avatar quando o header já fornece navegação;
- o card `Administração do perfil` não deve aparecer em `/pessoa/:id`;
- o card `Irmãos` deve ficar oculto quando não houver irmãos cadastrados;
- `Discussões relacionadas` deve aparecer abaixo da linha do tempo;
- o botão superior `Criar discussão sobre esta pessoa` não deve aparecer quando houver CTA interno no estado vazio;
- badges derivadas do questionário de perfil podem ser ocultadas quando o contrato visual pedir uma página mais limpa;
- `Seu parentesco com ele` não deve aparecer quando a página estiver sendo vista pelo próprio usuário;
- no mobile, o conteúdo final deve ter respiro inferior para não ficar atrás da navegação inferior.

#### Parentesco no perfil

A seção `Seu parentesco com ela/ele` é renderizada por `RelationshipFinder`.

Regras atuais:

- a frase inicial compara a pessoa vinculada do usuário com a pessoa do perfil;
- a comparação adicional permite selecionar outra pessoa da árvore;
- o cálculo no perfil usa `includeInactiveSpouses: true`;
- o resultado final usa `getRelationshipResultSentenceWithOverrides`;
- a frase deve preferir parentesco específico a fallback genérico;
- termos com gênero devem ser usados quando possível: `avó`, `avô`, `sobrinha`, `sobrinho`, `tia`, `tio`, `casada` e `casado`;
- vínculos por afinidade com família de cônjuge podem ser descritos por narrativa, por exemplo: `X é sobrinho de Y, que foi casado com Z`;
- o bloco não deve aparecer quando a página estiver sendo vista pela própria pessoa, quando esse for o contrato visual vigente.

Casos de validação recomendados:

- Condilênia Souza × Caio Cavalcanti Souza;
- Condilênia Souza × Absalon Limeira de Souza Neto;
- Condilênia Souza × Adalberto Bezerra Neto;
- Condilênia Souza × Heitor de Albuquerque Tsangaropulos.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

### Onboarding de membro

Função:

- orientar usuário recém-vinculado;
- explicar próximos passos;
- reduzir fricção inicial de navegação.

O onboarding deve respeitar sessão, perfil e vínculo familiar disponível.


Durante o primeiro acesso, o usuário pode salvar dados parcialmente em cada etapa, mas não deve acessar a experiência interna principal até finalizar `/revisao-dados`.

Se abandonar o fluxo antes da confirmação final, ao retornar autenticado deve ser direcionado para `/meus-dados`. Dados já salvos devem continuar carregados nos formulários existentes.

Rotas internas de membro e árvore ficam bloqueadas até `dados_confirmados = true`. Esse bloqueio cobre `/mapa-familiar`, `/mapa-familiar-horizontal`, `/linha-geracional`, `/busca`, `/curiosidades`, `/forum`, `/calendario-familiar`, `/meus-favoritos`, `/notificacoes`, `/ajustar-notificacoes`, `/pessoa/:id` e `/pessoas/:id`.

Fluxo funcional:

- `/meus-dados` revisa dados pessoais, privacidade, avatar e questionário `Sobre Mim`;
- `/meus-vinculos` revisa pais, cônjuges, filhos, pets e irmãos;
- `/arquivos-historicos` permite registrar fatos e arquivos antes da entrada na árvore;
- `/preferencias` é exibida para pessoa viva e pulada quando a pessoa está marcada como falecida;
- `/revisao-dados` consolida o que será mantido, atualizado ou enviado para aprovação antes de seguir para `/mapa-familiar`.

Regras complementares:

- o questionário `Sobre Mim` deve preservar a posição de leitura ao trocar etapas, voltando ao topo da própria seção;
- a última etapa do questionário usa `Finalizar` como CTA principal e não deve exibir `Pular Tudo`;
- pets são tratados como grupo próprio, cadastrados por modal e refletidos na área `Pets`;
- tutores adicionais de pet devem ser restritos a cônjuges cadastrados;
- fatos e arquivos históricos podem ocultar o seletor de participantes até o usuário clicar em `Adicionar outras pessoas`;
- a revisão final deve exibir pets pendentes e manter o CTA final no fim da página mobile.

*Origem: [`docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md).*

## Meus dados, questionários e perfis gerenciados

### Separação entre perfil individual e página de curiosidades

- Este documento trata de textos individuais de pessoa e geração assistida por IA.
- A rota `/curiosidades` trata exploração familiar agregada, quiz, mural, gráficos e perguntas sobre a árvore.
- Contratos compartilhados de IA devem ser mantidos coerentes entre este documento, `CURIOSIDADES.md` e `api/ai.ts`.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Campos de perfil

A aplicação trabalha com textos curtos associados à pessoa:

- `minibio`;
- `curiosidades`.

Quando gerados por IA, os textos devem ser curtos, revisáveis e compatíveis com exibição em cards, apresentação do perfil na área familiar autenticada e telas internas.

Esses campos não são obrigatórios. O usuário pode:

- deixá-los vazios;
- preenchê-los manualmente;
- responder ao questionário e usar a IA como sugestão;
- editar ou descartar sugestões geradas.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Fluxo em `/meus-dados`

A área `Sobre Mim` contém o questionário que pode alimentar a geração de textos de perfil.

Contrato atual:

- o questionário tem oito etapas de perguntas;
- a tela final aparece como etapa `Perfil`/`Etapa 9 de 9`;
- a tela final exibe campos editáveis de Mini Bio e Curiosidades;
- enquanto a IA gera os textos, deve haver estado de loading;
- o usuário pode editar Mini Bio e Curiosidades antes de confirmar;
- o botão `Pular Tudo` avança diretamente para a tela final de perfil/textos;
- `Pular Tudo` não pode exigir tom, badge, resposta ou característica;
- a mensagem `Selecione ao menos uma característica antes de continuar.` não pode aparecer ao pular o questionário ou confirmar dados pessoais;
- `Confirmar meus dados` só deve aparecer na tela final;
- Mini Bio e Curiosidades não devem aparecer como bloco de edição em `/meus-vinculos`;
- o botão `Voltar ao questionário` deve estar disponível na tela final;
- `Voltar ao questionário` deve esconder a tela final, voltar visualmente à etapa 1 e rolar para o início da seção `Sobre Mim`;
- a comunicação entre a tela final e o questionário usa o evento `meus-dados:questionnaire-reset`;
- a conclusão do questionário usa o evento `meus-dados:questionnaire-finished`.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Comportamento opcional

O questionário e os textos de perfil são opcionais.

Regras:

- `saveProfileQuestionnaire` pode retornar `skipped: true` quando não houver insumo mínimo;
- `skipped: true` não é erro de validação;
- o salvamento de dados pessoais deve continuar mesmo com questionário vazio;
- Mini Bio e Curiosidades podem permanecer vazias;
- a geração/regeneração por IA só deve aparecer ou executar quando houver fonte suficiente;
- se o usuário tentar gerar IA sem fonte, a mensagem deve orientar a responder ao menos uma opção do questionário, sem bloquear a página inteira;
- erros reais de IA ou Supabase devem aparecer como feedback não bloqueante, preferencialmente `toast` ou mensagem contextual.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Perfis gerenciados e pessoa ativa

Quando o usuário for responsável por outra pessoa, `/meus-dados` pode operar sobre a pessoa administrada.

Contrato:

- a pessoa ativa deve ser resolvida pela lista editável, não apenas por vínculo direto do usuário logado;
- `getCurrentUserEditablePeopleWithPessoa()` deve incluir pessoas com vínculo direto e pessoas sob responsabilidade quando permitido;
- `responsiblePerspective` deve ter prioridade sobre a pessoa principal do usuário quando houver perspectiva ativa;
- rascunhos locais devem ser segmentados por `user.id` e `pessoa.id`;
- `readQuestionnaireDraft`, `getProfileQuestionnaireAnswers`, `upsertProfileQuestionnaireAnswers`, `buildSafeProfileContext` e `updateOwnLinkedPerson` devem receber o `pessoa.id` da pessoa ativa;
- `profiles.nome_exibicao`, `auth.user.email`, `user_metadata` e outros dados do usuário autenticado não devem alimentar Mini Bio/Curiosidades;
- a IA deve usar dados da pessoa ativa: nome, nascimento, locais, profissão, relacionamentos, fatos, arquivos históricos e respostas do questionário da própria pessoa.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Mobile em `/meus-dados`

Regras específicas de mobile:

- a área `Outros ajustes` não deve aparecer;
- o botão de foto deve usar o rótulo `Adicionar foto`, não `Cadastrar`;
- o toggle `Vivo/Falecido` deve ter largura compacta, sem espaço vazio excessivo após `Falecido`;
- os botões do questionário devem manter ícones visíveis e com contraste adequado;
- o botão `Voltar` do questionário deve exibir apenas ícone de seta para esquerda;
- o botão `Avançar` deve exibir apenas ícone de seta para direita;
- `Voltar`, `Pular Tudo` e `Avançar` devem ficar na mesma linha quando a largura permitir;
- a tela final deve manter campos legíveis e botão `Voltar ao questionário` acessível;
- ajustes mobile devem ser isolados por breakpoint e não alterar desktop.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Layout desktop em `/meus-dados`

Regras complementares:

- `Dia ou Ano de Nascimento` deve manter largura compacta em desktop para preservar a hierarquia do formulário;
- quando a pessoa estiver marcada como falecida, `Local de falecimento` e `Falecimento no exterior` devem permanecer legíveis no mesmo grupo visual quando houver espaço;
- labels importantes não devem quebrar de forma a prejudicar leitura;
- ajustes atuais podem existir em runtime defensivo, mas o destino preferencial é o componente React de origem;
- mudanças visuais em desktop não podem alterar o contrato mobile do questionário e dos botões.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Redes sociais

O editor de redes sociais deve tratar o perfil digitado como rascunho até confirmação explícita.

Não regressão:

- digitar uma única letra não pode converter automaticamente o campo em rede social salva;
- o usuário deve conseguir preencher perfil completo ou URL;
- salvar e recarregar deve preservar o valor completo.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

### Não regressão

Validar:

- geração de mini bio;
- geração de curiosidades individuais;
- geração de astrologia e fatos do nascimento em `/admin/gestao-conteudo-pessoas`;
- persistência de `period_title`, `brazil.body` e `world.body` em `historical_events`;
- edição manual em `/meus-dados`;
- exibição em `/pessoa/:id`;
- ausência de texto salvo automaticamente sem ação do usuário;
- tratamento de erro quando IA falhar;
- ausência dos campos de Mini Bio/Curiosidades em `/meus-vinculos`;
- presença da tela final `Perfil` ao concluir ou pular o questionário;
- ausência da mensagem `Selecione ao menos uma característica antes de continuar.` após `Pular Tudo`;
- possibilidade de confirmar dados pessoais sem questionário;
- possibilidade de deixar Mini Bio e Curiosidades vazias;
- botão `Voltar ao questionário` retornando à primeira etapa;
- IA de perfil gerenciado usando dados da pessoa gerenciada, não do responsável;
- ausência de erro RLS em `person_profile_questionnaire_answers` para pessoa sob responsabilidade;
- layout legível de nascimento e falecimento em desktop;
- ausência de regressão mobile ao ajustar campos de desktop.

*Origem: [`docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md).*

## Vínculos e responsáveis

### Estrutura da página

A página deve concentrar os grupos de vínculo sem cabeçalho redundante de pessoa. A área superior com avatar, título `Familiares de X` e texto explicativo longo não faz parte do contrato atual.

Grupos funcionais:

- Pais;
- Cônjuges;
- Filhos;
- Irmãos;
- Pets.

No mobile, os atalhos de grupos devem ficar compactos, na mesma linha/grade, sem subtítulo, preservando distância visual dos botões principais `Dados`, `Vínculos` e `Fatos e Arquivos`.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Contratos gerais

- Pets são grupo próprio.
- Pessoa humana não deve aparecer como pet.
- Pet usa `humano_ou_pet: 'Pet'` quando criado pelo fluxo.
- Badge `Cadastrado` depende de vínculo real em `user_person_links`.
- Pessoa sem vínculo de usuário aparece como pré-cadastrada quando o fluxo assim indicar.
- Alterações que dependem de aprovação devem ser registradas como solicitação, não como gravação definitiva direta.
- Parentes adicionados ou removidos no fluxo devem ficar marcados como pendentes ou `Em análise` até revisão.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Badges de cadastro

A página usa o status de vínculo de usuário para diferenciar pessoas com conta vinculada de pessoas apenas cadastradas na árvore.

Contrato:

- `Cadastrado` deve aparecer quando houver vínculo real em `user_person_links` para a pessoa exibida;
- `Pré-cadastrado` deve aparecer quando não houver vínculo de usuário detectado para aquela pessoa;
- a leitura dos IDs vinculados depende de RLS compatível no Supabase;
- a migration `supabase/migrations/20260701090000_allow_member_link_status_lookup.sql` habilita a consulta necessária para status de badge;
- a UI deve continuar defensiva: falha de leitura não pode quebrar `/meus-vinculos`.

Revisão técnica recomendada: substituir, em etapa futura, a policy ampla de leitura por RPC `security definer` que retorne apenas `pessoa_id` dos IDs consultados.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Pais

- A seção de pais deve permitir confirmar pai e mãe cadastrados.
- No desktop, pai e mãe podem ficar lado a lado quando houver espaço.
- Contadores redundantes como `2 vínculos` não devem ser exibidos no corpo do título quando não agregarem informação.
- Cards devem diferenciar pessoa cadastrada, pré-cadastrada, viva ou falecida por badges legíveis.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Cônjuges

- A seção `Cônjuges` deve aparecer antes de `Filhos`.
- Cônjuges ativos devem respeitar a regra de no máximo um relacionamento ativo no estado local.
- Ao abrir o modal mobile de adicionar cônjuge, o teclado do navegador não deve abrir automaticamente antes de ação explícita do usuário no campo.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Filhos

- A seção `Filhos` depende do contexto conjugal quando o fluxo pedir o outro pai/mãe.
- Quando não houver cônjuge cadastrado, o fluxo deve exibir a mensagem: `Cadastre inicialmente um cônjuge na seção anterior.`
- O seletor do outro responsável deve usar o rótulo `Mãe do filho(a)` quando estiver pedindo a mãe.
- O seletor deve listar as pessoas válidas do contexto esperado, sem travar a página mobile.
- Filhos adicionados ou removidos devem aparecer como `Em análise` até aprovação.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Irmãos

- Irmãos adicionados ou removidos devem aparecer como `Em análise` até aprovação.
- A revisão deve preservar o mesmo tratamento visual de pendência usado para filhos, cônjuges e demais parentes.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Pets

- A página deve manter apenas a seção `Pets`; a área separada `Cadastro e edição de pets` não deve aparecer como bloco permanente.
- Ao clicar em `Adicionar pet`, abrir modal próprio para cadastro.
- O modal de pet deve usar campos específicos:
  - nome;
  - data de nascimento;
  - raça;
  - local de nascimento;
  - data de falecimento quando marcado como falecido;
  - upload de foto.
- Pets não devem ser tratados como filhos humanos.
- A experiência atual do modal deve priorizar formulário em coluna única; listas laterais redundantes de `Pets cadastrados` não devem comprimir o formulário principal.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Mobile

- Botão de apagar/lixeira deve ficar na área superior direita do card.
- Badges como `Pré-cadastrado`, `Vivo`, `Falecido` e `Falecida` devem usar formatação consistente e, quando possível, ficar na mesma linha.
- Modais de adicionar parentes não devem abrir teclado automaticamente antes de foco explícito no campo.
- Ajustes mobile devem ser isolados por breakpoint/rota e não alterar comportamento desktop.
- Manipulações defensivas de DOM não podem recriar opções de select repetidamente a ponto de travar a página.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Responsáveis familiares

Quando o usuário for responsável por outro perfil, a rota deve preservar clareza entre vínculos do próprio usuário e vínculos do perfil administrado. A perspectiva administrada não deve habilitar ações incompatíveis com modo memorial ou com permissões do usuário.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### Relação com outras rotas

- Vem após `/meus-dados`.
- Encaminha para `/arquivos-historicos`.
- Participa da revisão em `/revisao-dados`.
- Afeta o perfil em `/pessoa/:id`, estatísticas em `/curiosidades` e visualizações em `/mapa-familiar`.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

### QA mínimo

- Criar ou selecionar vínculo humano.
- Criar ou selecionar pet.
- Verificar badges de cadastrado/pré-cadastrado/vivo/falecido.
- Confirmar que pessoa com vínculo real em `user_person_links` aparece como `Cadastrado`.
- Confirmar que pessoa sem vínculo real aparece como `Pré-cadastrado` quando aplicável.
- Confirmar que a migration/policy de leitura de status foi aplicada no ambiente remoto.
- Confirmar que cônjuges aparecem antes de filhos.
- Confirmar que filhos exigem contexto conjugal quando a regra estiver ativa.
- Confirmar que pets abrem modal próprio, em coluna única, e não aparecem como filhos.
- Confirmar que alterações pendentes são exibidas como `Em análise`.
- Confirmar que a seleção de filho, cônjuge, irmão ou pet não trava o mobile.

*Origem: [`docs/funcionalidades/MEUS_VINCULOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md).*

## Revisão de dados e aprovação

### Entradas esperadas

- Dados pessoais de `/meus-dados`.
- Vínculos familiares de `/meus-vinculos`.
- Fatos e arquivos de `/arquivos-historicos`.
- Preferências de `/preferencias`, quando aplicável.
- Textos de Mini Bio e Curiosidades quando fornecidos ou gerados.

*Origem: [`docs/funcionalidades/REVISAO_DADOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md).*

### Regras

- Pessoa falecida pode chegar à revisão sem passar por `/preferencias`.
- Alterações que dependem de aprovação não devem ser descritas como aplicadas definitivamente.
- Dados privados devem respeitar permissões de exibição.
- Pets devem permanecer separados de filhos humanos.
- Parentes adicionados ou removidos em `/meus-vinculos` devem aparecer com badge `Em análise` ou estado equivalente de pendência.
- Pets cadastrados ou editados no primeiro acesso devem aparecer no resumo final quando estiverem no rascunho de vínculos.
- Para pets, a badge pública pode ser `Em aprovação`, desde que o estado continue representando pendência de análise.
- A regra de pendência vale para irmãos, filhos, cônjuges, pais, pets e demais parentes quando a alteração não for definitiva.
- No mobile, o card inicial deve priorizar o nome completo do usuário e não deve exibir o botão `Editar perfil`.
- No mobile, o botão `Finalizar e acessar árvore` deve ficar no final da página, depois das seções de resumo.

*Origem: [`docs/funcionalidades/REVISAO_DADOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md).*

### Saída do fluxo

Ao concluir, o usuário deve ser direcionado para a experiência de árvore, preferencialmente `/mapa-familiar`.

Antes de carregar a árvore, se o usuário logado for responsável por outros perfis, o sistema deve exibir modal informando os perfis sob responsabilidade e perguntando se deseja editar essas páginas agora.

Texto funcional do modal:

```text
Você foi selecionado como responsável pelos perfis:

XXX
XXX

Deseja editar as páginas agora?

Sim / Depois
```

Regras do modal:

- `Sim` deve encaminhar para edição/fluxo dos perfis indicados;
- `Depois` deve seguir para a árvore sem perder o vínculo de responsabilidade;
- a ausência de perfis sob responsabilidade deve pular o modal;
- o modal não deve aparecer repetidamente sem mudança de estado.

*Origem: [`docs/funcionalidades/REVISAO_DADOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md).*

### Responsáveis por outros perfis

Quando o usuário logado for responsável por outros perfis, o modal de responsabilidade deve aparecer apenas quando houver perfis pendentes de revisão e não deve bloquear o acesso definitivo à árvore se o usuário escolher `Depois`.

*Origem: [`docs/funcionalidades/REVISAO_DADOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md).*

### QA mínimo

- Revisar fluxo de pessoa viva.
- Revisar fluxo de pessoa falecida.
- Confirmar resumo de vínculos.
- Confirmar fatos/arquivos históricos.
- Confirmar que parentes adicionados/removidos aparecem como `Em análise`.
- Confirmar que pets pendentes aparecem na revisão com `Em aprovação` ou estado equivalente.
- Confirmar no mobile que o botão `Editar perfil` não aparece no card inicial.
- Confirmar no mobile que `Finalizar e acessar árvore` fica no final da página.
- Confirmar que o botão final não perde estado ou duplica solicitações.
- Confirmar modal de responsáveis antes da árvore quando o usuário tiver perfis sob responsabilidade.
- Confirmar que o modal não aparece quando não há perfis sob responsabilidade.

*Origem: [`docs/funcionalidades/REVISAO_DADOS.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md).*

## Fronteira de identidade e conclusão do onboarding

A confirmação da conta, o vínculo usuário–pessoa e o direito de editar são operações distintas. `/revisao-dados` apresenta solicitações de vínculo pendentes como pendências de aprovação, não como mudanças definitivas; o destino preferencial depois da confirmação é `/mapa-familiar`. `Pular Tudo` leva à tela final do perfil/textos sem exigir característica, e `Voltar ao questionário` permite retomada. A falha de leitura do badge não deve bloquear a página. A regra de proteção de dados e autorização efetiva é definida em [segurança](SEGURANCA_E_PRIVACIDADE.md); qualquer revisão de minimização de IDs deve seguir [migrations](operacao/MIGRATIONS_SUPABASE.md) e QA por papel.
