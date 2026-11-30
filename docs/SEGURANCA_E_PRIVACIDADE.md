# Segurança e privacidade

Revisão documental: 29/11/2026. O site usa dados familiares reais. Esta referência define controles e critérios; não certifica ausência de vulnerabilidades. Evidências específicas de auditoria, dados pessoais e candidatos sensíveis devem permanecer em registros privados; o repositório é público.

## Identidade, vínculo e autorização

Auth confirma a identidade da conta. A existência de profiles e user_person_links é distinta da autorização para agir em uma pessoa. Guard de frontend não substitui RLS, RPC ou checagens do servidor. Verificar papel, escopo e vínculo para cada operação. Não aceitar metadados editáveis ou rascunhos locais como prova de titularidade; confirmar requisitos de primeiro acesso e convite antes de alterar regra de negócio. Preservar responsáveis, vínculos existentes e fluxos legítimos; não ampliar edição a viewers por fallback.

## Banco e funções privilegiadas

Auditar policies SELECT/INSERT/UPDATE/DELETE, USING/WITH CHECK, grants, views e schemas; revisar SECURITY DEFINER, search_path, EXECUTE e autorização interna. Permissão de executar função não comprova exploração nem segurança. Evitar revogação em massa e alteração de RLS para resolver falha visual. Testar positivos e negativos por papel em sandbox com fixtures. Revisar senhas vazadas, sessão e cadastro conforme configuração. [Banco](BANCO_DE_DADOS.md) e [migrations](operacao/MIGRATIONS_SUPABASE.md).

## Privacidade de arquivos e perfis

historical-files privado: confirmar escopo de leitura, signed URL, download autenticado, expiração, CORS e comportamento sem permissão. Bucket público não garante consentimento para foto ou mídia individual; revisar visibilidade e política de negócio. Minimizar retorno de IDs/status para badges; não expor dados de familiares não autorizados. Não incluir nomes reais, tokens, dumps, screenshots privadas ou backups em documentação pública. [Storage](operacao/STORAGE_MAINTENANCE.md).

## Operações de alto impacto

Não habilitar VITE_ENABLE_DESTRUCTIVE_ADMIN_TOOLS=true na base real nem executar /admin/migrar-dados. Sem reset, seed, reimportação, alterações de migrations, RLS, permissões, credenciais, domínios ou disparos sem revisão, backup, autorização e rollback. Não chamar IA/Google/notificações reais como teste documental. Backup restaurável e testes autenticados são distintos de inspeção de código ou HTTP 200. [Guia de desenvolvimento](GUIA_DESENVOLVIMENTO.md) e [roadmap](ROADMAP.md).
