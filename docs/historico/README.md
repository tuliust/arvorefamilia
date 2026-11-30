# Histórico e fontes originais

Acervo de referência, não instrução vigente. Os arquivos anteriores são preservados com o mesmo blob Git em fontes_originais, mantendo seu caminho relativo de origem dentro da pasta. Links relativos e instruções antigas são conservados como parte do documento original; quando necessário, abrir o arquivo no commit original indicado no [mapa de auditoria](../../AUDITORIA_E_MAPA.md). Não executar comandos históricos sem revisar o guia vigente.

- [Histórico consolidado](HISTORICO_DO_PROJETO.md)
- [Manifesto de blobs Git](MANIFESTO_GIT_BLOBS.tsv)
- [Auditoria de junho](AUDITORIA_DOCUMENTACAO_FINAL_20260623.md)
- [Baseline mobile](BASELINE_MAPA_FAMILIAR_MOBILE_2026_06_20_1631.md)
- [Legado técnico](LEGADO_TECNICO.md)
- [Limpeza documental de junho](LIMPEZA_DOCUMENTACAO_FINAL_20260623.md)
- [Revisão mobile de julho](REVISAO_DOCUMENTACAO_MAPA_MOBILE_20260701.md)

Referências adicionais preservadas por commit: [continuidade de novembro](https://github.com/tuliust/arvorefamilia/blob/35f856e33c6b18430a37099e30cfb5b533625d40/docs/STATUS_E_CONTINUIDADE.md) e [checklist histórico](https://github.com/tuliust/arvorefamilia/blob/35f856e33c6b18430a37099e30cfb5b533625d40/docs/CHECKLIST_PROJETOS_2027_2026-11-24.md).


## Versões de branches anteriores

O manifesto registra também as 28 versões exclusivas adicionais copiadas em fontes_originais/branches/<sha-curto>/, preservando o blob original. Consultar as refs e caminhos no manifesto e no mapa de auditoria. São fontes históricas, não instruções vigentes.

## Integridade SHA-256

[Manifesto SHA-256](MANIFESTO_SHA256.txt) contém as 57 versões originais arquivadas. Todos os tamanhos conferidos com a árvore Git. O arquivo histórico OAUTH_GOOGLE.md é codificado em bytes compatíveis com Latin-1; o conector retornou sua representação UTF-8. A reconstrução dos 5.781 bytes originais reproduziu o SHA-1 do objeto Git (cabeçalho blob + bytes) e o mesmo SHA-256 no original e na cópia. Não converter a codificação de originais históricos. O manifesto Git cobre as mesmas 57 cópias. Verificação local futura, a partir de docs/historico, com sha256sum -c MANIFESTO_SHA256.txt (ou Get-FileHash no PowerShell).
