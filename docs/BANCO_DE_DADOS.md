# Banco de dados, modelo e integridade

Revisão documental: 29/11/2026. Supabase original, PostgreSQL, Auth, Storage e Edge Functions. Não substituir registros por dados fictícios. Fontes técnicas: supabase/migrations, tipos gerados e serviços; catálogo efetivo prevalece para configuração real. A contagem histórica de 91 migrations e 43 tabelas é referência de novembro, não nova auditoria. Comparar versões e schema antes de alterações.

## Domínios e responsabilidades

| Entidade | Contrato |
|---|---|
| pessoas | Identidade genealógica, perfis, datas, fotos e estado memorial |
| relacionamentos | Vínculos entre pessoas; status conjugal inferido, sem coluna redundante |
| profiles e auth.users | Identidade da conta e papel; não confundir conta com pessoa |
| user_person_links | Vínculo usuário–pessoa; autorização depende do papel e escopo |
| person_responsible_links | Responsáveis pessoa–pessoa, inclusive perfis legados/crianças |
| Questionário, revisão e solicitações | Dados e propostas editáveis conforme permissões |
| arquivos_historicos | Metadados de fatos e anexos, referências de Storage quando houver upload |
| person_generated_insights | Conteúdos individuais, tipos astrology/historical_events |
| notificacoes_usuario, preferencias_notificacao | Entrega e preferências |
| admin_notification_configurations, admin_notification_catalogs, user_first_map_accesses | Configuração, catálogo e deduplicação |
| site_visual_settings | Configurações públicas, rascunhos e referências de mídia |

## Integridade e migrations

Preservar FKs, unicidade, vínculo principal, distinção de papel e escopo; validar registros órfãos, duplicidades e casos genealógicos sem inventar parentesco. Não criar coluna de status conjugal sem requisito aprovado. Não reexecutar migrations existentes; alterações novas requerem timestamps únicos, UTF-8, revisão de RLS/RPC, backup e teste isolado. Scripts legados em src/imports não são fonte para recriar produção. Não considerar contagem igual como diff semântico do schema.

O [contrato de migrations](operacao/MIGRATIONS_SUPABASE.md) contém as versões, SQL, tabelas e contratos JSON específicos; [árvore](ARVORE_E_RELACIONAMENTOS.md), [perfis](PERFIS_E_VINCULOS.md) e [integrações](INTEGRACOES_E_IA.md) descrevem consumo funcional. Segurança e autorização são tratadas em [segurança](SEGURANCA_E_PRIVACIDADE.md).

## Storage e conteúdo

historical-files é privado conforme migration de setembro; person-avatars e site-media possuem uso público documentado, cuja adequação deve ser revisada. logo é legado. Fato sem upload não gera storage_path. Anexo exige bucket, path, MIME e metadados; usar signed URL/download autenticado quando privado. Não excluir objetos por SQL ou por suposta orfandade; executar dry-run e revisar referências. [Runbook Storage](operacao/STORAGE_MAINTENANCE.md).

## Validação e preservação

Verificar metadados, RLS, grants, funções, views, índices, Auth, Storage e integridade sem consultar dados pessoais desnecessários. Backups Git, banco/Auth e objetos Storage são componentes diferentes. Antes de escrever, verificar recuperação isolada e autorização; após alterações, repetir a verificação e QA. As evidências vivas pertencem ao controle operacional.
