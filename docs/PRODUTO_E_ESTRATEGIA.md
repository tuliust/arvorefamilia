# Produto e estratégia

**Revisão editorial:** 29/11/2026. Árvore Família é o website genealógico da família Souza Barros, distinto do produto comercial Sua Família. O objetivo é consultar e preservar relações, perfis, arquivos e memória familiar, com colaboração e administração autorizadas. Não inventar dados nem trocar o banco real por mocks.

Os blocos técnicos foram agrupados por responsabilidade; a data das fontes é histórica. Em divergência, código e decisões aprovadas prevalecem. Consulte [auditoria](../AUDITORIA_E_MAPA.md) para rastreabilidade.

## Escopo e modelo de domínio

### Estado atual

O projeto está estruturado como uma aplicação React/Vite com persistência no Supabase.

Principais frentes consolidadas:

- árvore familiar interativa nas duas views oficiais atuais;
- **Árvore Familiar** em `/mapa-familiar`;
- **Mapa Genealógico** em `/mapa-familiar-horizontal`;
- rota raiz `/` redirecionando para `/mapa-familiar`, preservando query string;
- `/minha-arvore/editar` como rota vigente de edição do membro;
- perfis individuais de pessoas;
- painel administrativo;
- CRUD de pessoas e relacionamentos;
- relacionamentos inversos quando a regra é determinística;
- arquivos históricos por pessoa e por relacionamento quando aplicável;
- área autenticada de membros;
- vínculo entre usuário e pessoa da árvore;
- fórum familiar;
- calendário familiar;
- notificações internas/e-mail conforme configuração;
- favoritos;
- timeline e insights familiares;
- exportação da árvore por área, PNG, PDF e impressão;
- responsividade mobile/tablet validada no escopo atual.

Rotas antigas que não são views ativas:

```txt
/minha-arvore
/genealogia
/visao-completa
```

Histórico preventivo:

```txt
docs/historico/ROTAS_REMOVIDAS.md
docs/historico/SQLS_LEGADOS.md
```

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*

### Modelagem principal

Tabelas e objetos centrais:

- `pessoas`: dados cadastrais, biográficos e campos complementares;
- `relacionamentos`: arestas entre pessoas;
- `arquivos_historicos`: arquivos vinculados por `pessoa_id` ou `relacionamento_id` quando aplicável;
- `profiles`: perfis de usuários e roles;
- `user_person_links`: vínculo entre usuário autenticado e pessoa da árvore;
- `forum_*`: categorias, tópicos, respostas, comentários, reações e denúncias;
- `notifications` e tabelas correlatas: notificações e preferências;
- `user_favorites`: favoritos do usuário;
- `google_calendar_*`: conexão e metadados de integração quando habilitada.

Observações:

- `arquivos_historicos` é tabela relacional, não coluna JSON de `pessoas` para novos registros;
- relacionamentos de `conjuge` e `irmao` são simétricos;
- relacionamentos `pai`/`mae` geram inverso `filho` quando o fluxo permite;
- relacionamento `filho` só deve gerar inverso `pai` ou `mae` quando o fluxo informa o tipo correto;
- não inferir gênero/tipo parental quando o dado não estiver claro.

---

*Origem: [`README.md`](https://github.com/tuliust/arvorefamilia/blob/a21cdef8e2be06a36135fdae0686a90f54d8d0b3/README.md).*
