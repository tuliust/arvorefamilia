# Auditoria e mapa de consolidação — ARV-014

29/11/2026. Main de referência a21cdef8e2be06a36135fdae0686a90f54d8d0b3; origem da branch documental 3dd6e40c38216e19807de4c6158daee4f8034f97. Esta alteração organiza a documentação no próprio repositório. A composição por assunto usa seções das fontes e elimina blocos integralmente repetidos quando identificados; o documento da árvore foi reescrito com confronto de rotas e status conjugal. Não constitui certificação semântica linha a linha, revisão de todos os contratos de branches externas ou nova homologação de banco/aplicativo. Revisão integral de sobreposições, links internos e conflitos permanece necessária antes do aceite final.

## Mapa de origem e destino

| Origem preservada (Git) | Destino ativo |
|---|---|
| [README.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md) | [README.md](README.md); [docs/PRODUTO_E_ESTRATEGIA.md](docs/PRODUTO_E_ESTRATEGIA.md); [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/GUIA_COMPONENTES.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_COMPONENTES.md) | [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) |
| [docs/GUIA_CORRECAO_ERROS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_CORRECAO_ERROS.md) | [docs/operacao/GUIA_CORRECAO_ERROS.md](docs/operacao/GUIA_CORRECAO_ERROS.md) |
| [docs/GUIA_IMPLEMENTACOES.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_IMPLEMENTACOES.md) | [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/GUIA_UX_LAYOUT.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/GUIA_UX_LAYOUT.md) | [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) |
| [docs/INVENTARIO_TECNICO.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/INVENTARIO_TECNICO.md) | [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/PLANO_PROXIMOS_PASSOS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/PLANO_PROXIMOS_PASSOS.md) | [docs/ROADMAP.md](docs/ROADMAP.md) |
| [docs/QA_MANUAL.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/QA_MANUAL.md) | [docs/operacao/QA_MANUAL.md](docs/operacao/QA_MANUAL.md) |
| [docs/README.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/README.md) | [docs/README.md](docs/README.md); [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/REGRAS_DE_NAO_REGRESSAO.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/REGRAS_DE_NAO_REGRESSAO.md) | [docs/operacao/REGRAS_DE_NAO_REGRESSAO.md](docs/operacao/REGRAS_DE_NAO_REGRESSAO.md) |
| [docs/admin-home-configuracoes-publicas.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/admin-home-configuracoes-publicas.md) | [docs/PAINEL_ADMINISTRATIVO.md](docs/PAINEL_ADMINISTRATIVO.md) |
| [docs/arquitetura/DECISOES_ARQUITETURAIS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/DECISOES_ARQUITETURAIS.md) | [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/arquitetura/ROTAS_E_GUARDS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/arquitetura/ROTAS_E_GUARDS.md) | [docs/ARQUITETURA_TECNICA.md](docs/ARQUITETURA_TECNICA.md) |
| [docs/consolidacao/README.md](https://github.com/tuliust/arvorefamilia/blob/3dd6e40c38216e19807de4c6158daee4f8034f97/docs/consolidacao/README.md) | [docs/README.md](docs/README.md) |
| [docs/funcionalidades/ARQUIVOS_HISTORICOS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARQUIVOS_HISTORICOS.md) | [docs/FUNCIONALIDADES_E_MODULOS.md](docs/FUNCIONALIDADES_E_MODULOS.md) |
| [docs/funcionalidades/ARVORE_LEGENDAS_CONECTORES_PAINEL.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/ARVORE_LEGENDAS_CONECTORES_PAINEL.md) | [docs/ARVORE_E_RELACIONAMENTOS.md](docs/ARVORE_E_RELACIONAMENTOS.md) |
| [docs/funcionalidades/CURIOSIDADES.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/CURIOSIDADES.md) | [docs/FUNCIONALIDADES_E_MODULOS.md](docs/FUNCIONALIDADES_E_MODULOS.md); [docs/INTEGRACOES_E_IA.md](docs/INTEGRACOES_E_IA.md) |
| [docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/FUNCIONALIDADES_COMPLEMENTARES.md) | [docs/FUNCIONALIDADES_E_MODULOS.md](docs/FUNCIONALIDADES_E_MODULOS.md); [docs/PERFIS_E_VINCULOS.md](docs/PERFIS_E_VINCULOS.md); [docs/PAINEL_ADMINISTRATIVO.md](docs/PAINEL_ADMINISTRATIVO.md); [docs/INTEGRACOES_E_IA.md](docs/INTEGRACOES_E_IA.md) |
| [docs/funcionalidades/MAPA_FAMILIAR_VIEW.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MAPA_FAMILIAR_VIEW.md) | [docs/ARVORE_E_RELACIONAMENTOS.md](docs/ARVORE_E_RELACIONAMENTOS.md) |
| [docs/funcionalidades/MEUS_VINCULOS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MEUS_VINCULOS.md) | [docs/PERFIS_E_VINCULOS.md](docs/PERFIS_E_VINCULOS.md) |
| [docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/MINI_BIO_CURIOSIDADES_IA.md) | [docs/PERFIS_E_VINCULOS.md](docs/PERFIS_E_VINCULOS.md); [docs/INTEGRACOES_E_IA.md](docs/INTEGRACOES_E_IA.md) |
| [docs/funcionalidades/NOTIFICACOES_ADMIN.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/NOTIFICACOES_ADMIN.md) | [docs/INTEGRACOES_E_IA.md](docs/INTEGRACOES_E_IA.md) |
| [docs/funcionalidades/REVISAO_DADOS.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/REVISAO_DADOS.md) | [docs/PERFIS_E_VINCULOS.md](docs/PERFIS_E_VINCULOS.md) |
| [docs/funcionalidades/STATUS_CONJUGAL.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/funcionalidades/STATUS_CONJUGAL.md) | [docs/ARVORE_E_RELACIONAMENTOS.md](docs/ARVORE_E_RELACIONAMENTOS.md) |
| [docs/operacao/DEPLOY.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/DEPLOY.md) | [docs/operacao/DEPLOY.md](docs/operacao/DEPLOY.md); [docs/GUIA_DESENVOLVIMENTO.md](docs/GUIA_DESENVOLVIMENTO.md) |
| [docs/operacao/MIGRATIONS_SUPABASE.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/MIGRATIONS_SUPABASE.md) | [docs/operacao/MIGRATIONS_SUPABASE.md](docs/operacao/MIGRATIONS_SUPABASE.md); [docs/BANCO_DE_DADOS.md](docs/BANCO_DE_DADOS.md) |
| [docs/operacao/OAUTH_GOOGLE.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/OAUTH_GOOGLE.md) | [docs/INTEGRACOES_E_IA.md](docs/INTEGRACOES_E_IA.md) |
| [docs/operacao/STORAGE_MAINTENANCE.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/docs/operacao/STORAGE_MAINTENANCE.md) | [docs/operacao/STORAGE_MAINTENANCE.md](docs/operacao/STORAGE_MAINTENANCE.md); [docs/SEGURANCA_E_PRIVACIDADE.md](docs/SEGURANCA_E_PRIVACIDADE.md) |
| [guidelines/Guidelines.md](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/guidelines/Guidelines.md) | [guidelines/Guidelines.md](guidelines/Guidelines.md) |

## Preservação e escopo

57 versões originais copiadas por referência de blob, sem alteração de bytes. [Manifesto](docs/historico/MANIFESTO_GIT_BLOBS.tsv). SHA é hash do objeto Git, não SHA-256 do arquivo. Relatórios históricos e atribuições já existentes permanecem no local; fontes de importação em src e templates/workflows não foram movidos para evitar afetar implementação. As 28 versões adicionais identificadas nas branches históricas foram preservadas também em fontes_originais/branches por blob; [histórico](docs/historico/README.md). Nenhum dado real ou segredo novo foi incluído de fontes privadas. Arquivos do GitHub não constituem backup de banco/Auth/Storage.

## Decisões editoriais

- Manter runbooks especializados para QA, migrations, Storage, deploy e troubleshooting; organizar na pasta operacao.
- Separar requisitos genealógicos, autorização, design, perfis, integrações e administração. Substituir índices concorrentes por um índice principal.
- Não tratar a configuração histórica como verificação atual. Não executar deploy, migrations, testes de escrita ou exclusão de branches para reorganizar docs.
- Antes de adoção: conferir cobertura semântica e fontes adicionais no Drive, vínculos com código, referências, CI e gatilhos Vercel. Main permanece intocada nesta etapa.

## Ampliação do inventário histórico e validação estrutural

Foram confrontadas as árvores Markdown das 11 branches remotas distintas da main e da branch de reorganização. Identificaram-se 28 blobs exclusivos de versões anteriores, além dos 36 documentos da main de referência. Os 28 foram copiados integralmente ao acervo por hash de blob (sem reescrever conteúdo); as cinco refs de origem abaixo cobrem essas versões. Não se deduz vigência por existência em branch anterior. A comparação semântica das versões antigas e a análise de fontes internas do Drive permanecem pendentes. Em particular, as versões de manutenção de Storage documentam estados históricos que não devem substituir a configuração atual.

| Fonte | Versões exclusivas preservadas |
|---|---|
| [chore/fase-1-estabilizacao-seguranca](https://github.com/tuliust/arvorefamilia/tree/5e981bbdb5c6cd64155f37a2c8e2bfcfdcb40683) | 4 |
| [chore/operational-consistency-20260927](https://github.com/tuliust/arvorefamilia/tree/4cadff01db749eb48147105a9b0054a57867385c) | 1 |
| [chore/qa-backlog-20260927](https://github.com/tuliust/arvorefamilia/tree/21a05f61effb8f590638626832a560e9eb508475) | 1 |
| [docs/continuidade-2026](https://github.com/tuliust/arvorefamilia/tree/35f856e33c6b18430a37099e30cfb5b533625d40) | 2 |
| [fix/meus-dados-ai-profile-finish](https://github.com/tuliust/arvorefamilia/tree/71a4c7c2f91d237c28e11346a92f6753519880aa) | 20 |

Verificação estrutural do primeiro commit: 125 links relativos nos 25 Markdown ativos/índices novos e mantidos, nenhum destino ausente (não valida âncoras ou URLs externas). Diff da main limitado a documentação, sem alteração funcional. Pasta de backup no Drive inventariada no nível raiz; contém backups e evidências, sem novos guias soltos identificados nesse nível; conteúdo de compactados não revisado. Main e produção permanecem no SHA de referência; não confundir branch documental com adoção definitiva.

## Revisão de encerramento documental — 29/11/2026

- Manifesto SHA-256 em [MANIFESTO_SHA256.txt](docs/historico/MANIFESTO_SHA256.txt): 56 de 57 originais arquivados calculados dos bytes base64 retornados, com tamanho e identificador Git conferidos contra a árvore. A exceção é docs/operacao/OAUTH_GOOGLE.md: leitura do original e da cópia retornou os mesmos 5.906 bytes, SHA-256 a1f4f5772a050b0877ffc5bc1fbb0ca3a8b88954d843ecf16d00f2d3a02fd0bd, enquanto a árvore declara 5.781 bytes para o mesmo blob 18e276ba54833bf1f70a8f6997c4b0198cfac73d. Não certificar essa entrada até leitura binária independente; manter ambas as referências intactas. Manifesto Git anterior permanece completo (57).
- Correções editoriais: retirado apêndice redundante do README antigo da arquitetura, corrigida classificação de rota de compatibilidade, referências obsoletas, separação de execução/deploy e regras de agendamento; atualização do guia de continuidade com a fotografia de 23/11. Fontes originais preservadas integralmente pelo mesmo blob.
- Revisão das versões de continuidade e do checklist histórico efetuada; fotografia atual da planilha e governança prevalecem sobre os estados antigos. A consolidação não certifica equivalência semântica de todas as versões e não inspeciona o conteúdo dos backups compactados com dados familiares.
- Adoção na main condicionada à retomada autorizada de CI e execução, revisão e gates ARV-010/011/012/013/014/015. Nenhuma modificação em código, schema, dados, workflows ou configuração de infraestrutura. A atividade não é homologação nem encerramento técnico do aplicativo.
