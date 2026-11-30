import { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';
import { Pessoa, UserPersonPermissionRole } from '../types';
import { buildActivityActorFromUser, createActivityLog } from './activityLogService';
import { notifyNewUserLinked } from './notificationTriggersService';
import { listManagedPeopleForResponsiblePerson } from './personResponsibleLinksService';
import { getResponsiblePerspective } from './responsiblePerspectiveService';
import { emitTreeDataChanged } from './treeDataCache';

export interface MemberProfile {
  id: string;
  nome_exibicao?: string | null;
  avatar_url?: string | null;
  role?: 'admin' | 'member' | null;
}

export interface UserPersonLinkRecord {
  id: string;
  user_id: string;
  pessoa_id: string;
  permission_role?: UserPersonPermissionRole | null;
  relacao_com_perfil?: string | null;
  principal?: boolean | null;
  dados_confirmados?: boolean | null;
  dados_confirmados_em?: string | null;
  managed_by_admin?: boolean | null;
  can_edit?: boolean | null;
  created_by?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface AdminLinkableProfile {
  id: string;
  email?: string | null;
  nome_exibicao?: string | null;
  avatar_url?: string | null;
  role?: 'admin' | 'member' | string | null;
}

export interface FirstAccessPersonPreview {
  pessoa_id: string;
  nome_completo: string;
  data_nascimento?: string | null;
  local_nascimento?: string | null;
  already_used: boolean;
}

const PENDING_FIRST_ACCESS_KEYS = {
  pessoaId: 'pendingPessoaId',
  signupEmail: 'pendingSignupEmail',
};

export type LinkResolutionResult =
  | {
      status: 'linked';
      data: UserPersonLinkRecord;
      created: boolean;
    }
  | {
      status: 'missing-pessoa-id';
      data: null;
      created: false;
    }
  | {
      status: 'person-not-found';
      data: null;
      created: false;
    }
  | {
      status: 'person-already-linked';
      data: null;
      created: false;
    }
  | {
      status: 'error';
      error: string;
      data: null;
      created: false;
    };

export type EditableOwnPersonPayload = Pick<
  Partial<Pessoa>,
  | 'nome_completo'
  | 'data_nascimento'
  | 'local_nascimento'
  | 'local_nascimento_exterior'
  | 'data_falecimento'
  | 'local_falecimento'
  | 'local_falecimento_exterior'
  | 'falecido'
  | 'local_atual'
  | 'local_atual_exterior'
  | 'profissao'
  | 'foto_principal_url'
  | 'minibio'
  | 'curiosidades'
  | 'telefone'
  | 'endereco'
  | 'complemento'
  | 'rede_social'
  | 'instagram_usuario'
  | 'instagram_url'
  | 'permitir_exibir_instagram'
  | 'permitir_mensagens_whatsapp'
  | 'permitir_exibir_data_nascimento'
  | 'permitir_exibir_endereco'
  | 'permitir_exibir_rede_social'
  | 'permitir_exibir_telefone'
>;

const PRIVACY_FIELDS = new Set([
  'permitir_exibir_instagram',
  'permitir_mensagens_whatsapp',
  'permitir_exibir_data_nascimento',
  'permitir_exibir_endereco',
  'permitir_exibir_rede_social',
  'permitir_exibir_telefone',
]);

const SENSITIVE_ACTIVITY_FIELDS = new Set([
  'telefone',
  'endereco',
  'complemento',
  'rede_social',
  'instagram_usuario',
  'instagram_url',
]);


function cleanOwnPersonUpdatePayload(payload: EditableOwnPersonPayload): EditableOwnPersonPayload {
  return Object.entries(payload).reduce<EditableOwnPersonPayload>((nextPayload, [field, value]) => {
    if (value !== undefined) {
      (nextPayload as Record<string, unknown>)[field] = value;
    }
    return nextPayload;
  }, {});
}

function getSafeOwnPersonChangedFields(payload: EditableOwnPersonPayload) {
  return Object.keys(payload).filter((field) => !SENSITIVE_ACTIVITY_FIELDS.has(field));
}

async function registerOwnPersonUpdateActivity(
  pessoaId: string,
  payload: EditableOwnPersonPayload,
  updatedPessoa: Pessoa
) {
  try {
    const { data: authData, error: authError } = await supabase.auth.getUser();

    if (authError) {
      console.error('[Supabase] Erro ao obter usuário para histórico de perfil:', authError.message);
    }

    const actor = buildActivityActorFromUser(authData.user, {
      id: pessoaId,
      nome_completo: updatedPessoa.nome_completo,
    });

    const changedFields = getSafeOwnPersonChangedFields(payload);

    await createActivityLog({
      ...actor,
      action: 'person.updated',
      entity_type: 'person',
      entity_id: pessoaId,
      entity_label: updatedPessoa.nome_completo,
      metadata: {
        changed_fields: changedFields,
      },
    });

    if ('foto_principal_url' in payload) {
      await createActivityLog({
        ...actor,
        action: 'person.photo_updated',
        entity_type: 'person',
        entity_id: pessoaId,
        entity_label: updatedPessoa.nome_completo,
        metadata: {
          has_photo: Boolean(updatedPessoa.foto_principal_url),
        },
      });
    }

    const privacyFields = changedFields.filter((field) => PRIVACY_FIELDS.has(field));
    if (privacyFields.length > 0) {
      await createActivityLog({
        ...actor,
        action: 'person.privacy_updated',
        entity_type: 'person',
        entity_id: pessoaId,
        entity_label: updatedPessoa.nome_completo,
        metadata: {
          changed_fields: privacyFields,
        },
      });
    }
  } catch (error) {
    console.error('[Supabase] Erro ao registrar histórico de perfil:', error);
  }
}

export async function ensureMemberProfile(userId: string, payload?: { nome_exibicao?: string | null; avatar_url?: string | null }) {
  const { data: existing, error: existingError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (existingError) {
    return { error: existingError.message, data: null as MemberProfile | null };
  }

  if (existing) {
    const updates: { nome_exibicao?: string | null; avatar_url?: string | null } = {};

    if (payload && 'nome_exibicao' in payload && payload.nome_exibicao !== existing.nome_exibicao) {
      updates.nome_exibicao = payload.nome_exibicao ?? null;
    }

    if (payload && 'avatar_url' in payload && payload.avatar_url !== existing.avatar_url) {
      updates.avatar_url = payload.avatar_url ?? null;
    }

    if (Object.keys(updates).length > 0) {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select('*')
        .single();

      return { error: error?.message, data: (data as MemberProfile) ?? null };
    }

    return { error: undefined, data: existing as MemberProfile };
  }

  const { data, error } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      nome_exibicao: payload?.nome_exibicao ?? null,
      avatar_url: payload?.avatar_url ?? null,
      role: 'member',
    })
    .select('*')
    .single();

  return { error: error?.message, data: (data as MemberProfile) ?? null };
}

export async function getMemberProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  return { error: error?.message, data: (data as MemberProfile) ?? null };
}

export async function getPrimaryLinkedPerson(userId: string) {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*')
    .eq('user_id', userId)
    .order('principal', { ascending: false })
    .limit(1)
    .maybeSingle();

  return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
}

export function storePendingFirstAccess(pessoaId: string, email: string) {
  try {
    window.localStorage.setItem(PENDING_FIRST_ACCESS_KEYS.pessoaId, pessoaId);
    window.localStorage.setItem(PENDING_FIRST_ACCESS_KEYS.signupEmail, email.trim().toLowerCase());
  } catch {
    // noop
  }
}

export function clearPendingFirstAccess() {
  try {
    window.localStorage.removeItem(PENDING_FIRST_ACCESS_KEYS.pessoaId);
    window.localStorage.removeItem(PENDING_FIRST_ACCESS_KEYS.signupEmail);
  } catch {
    // noop
  }
}

function readPendingFirstAccess(email?: string | null) {
  try {
    const pessoaId = window.localStorage.getItem(PENDING_FIRST_ACCESS_KEYS.pessoaId);
    const signupEmail = window.localStorage.getItem(PENDING_FIRST_ACCESS_KEYS.signupEmail);

    if (!pessoaId || !signupEmail || !email) return null;
    if (signupEmail !== email.trim().toLowerCase()) return null;

    return { pessoaId, signupEmail };
  } catch {
    return null;
  }
}

export async function getPrimaryLinkedPersonWithPessoa(userId: string) {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*, pessoa:pessoas(*)')
    .eq('user_id', userId)
    .order('principal', { ascending: false })
    .limit(1)
    .maybeSingle();

  return {
    error: error?.message,
    data: data
      ? ({
          ...(data as UserPersonLinkRecord),
          pessoa: (data as any).pessoa as Pessoa | null,
        } as UserPersonLinkRecord & { pessoa: Pessoa | null })
      : null,
  };
}

export async function listUserPersonLinksWithPessoa(userId: string) {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*, pessoa:pessoas(*)')
    .eq('user_id', userId)
    .order('principal', { ascending: false })
    .order('created_at', { ascending: true });

  return {
    error: error?.message,
    data: ((data || []) as Array<UserPersonLinkRecord & { pessoa: Pessoa | null }>).map((link) => ({
      ...link,
      pessoa: (link as any).pessoa as Pessoa | null,
    })),
  };
}

export async function getLinkedPersonWithPessoa(userId: string, pessoaId: string) {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*, pessoa:pessoas(*)')
    .eq('user_id', userId)
    .eq('pessoa_id', pessoaId)
    .maybeSingle();

  return {
    error: error?.message,
    data: data
      ? ({
          ...(data as UserPersonLinkRecord),
          pessoa: (data as any).pessoa as Pessoa | null,
        } as UserPersonLinkRecord & { pessoa: Pessoa | null })
      : null,
  };
}

export async function getCurrentUserLinkedPeople() {
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user?.id) {
    return { error: authError?.message || 'Usuário não autenticado.', data: [] as Array<UserPersonLinkRecord & { pessoa: Pessoa | null }> };
  }

  return listUserPersonLinksWithPessoa(authData.user.id);
}

export async function getCurrentUserEditablePeopleWithPessoa() {
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user?.id) {
    return { error: authError?.message || 'Usuário não autenticado.', data: [] as Array<UserPersonLinkRecord & { pessoa: Pessoa | null }> };
  }

  const directLinksResult = await listUserPersonLinksWithPessoa(authData.user.id);

  if (directLinksResult.error) {
    return directLinksResult;
  }

  const directLinks = directLinksResult.data;
  const directPessoaIds = new Set(directLinks.map((link) => link.pessoa_id));
  const primaryLink = directLinks.find((link) => link.principal) || directLinks[0] || null;

  if (!primaryLink?.pessoa_id) {
    return { error: undefined, data: directLinks };
  }

  const managedLinksResult = await listManagedPeopleForResponsiblePerson(primaryLink.pessoa_id);

  if (managedLinksResult.error) {
    return { error: managedLinksResult.error, data: directLinks };
  }

  const managedLinks = managedLinksResult.data
    .filter((managedLink) => !directPessoaIds.has(managedLink.managed_pessoa_id))
    .map((managedLink) => ({
      id: `managed:${managedLink.managed_pessoa_id}`,
      user_id: authData.user.id,
      pessoa_id: managedLink.managed_pessoa_id,
      relacao_com_perfil: managedLink.responsibility_role || 'Responsável',
      principal: false,
      can_edit: true,
      permission_role: 'guardian' as UserPersonPermissionRole,
      pessoa: managedLink.managed_pessoa ?? null,
    } as UserPersonLinkRecord & { pessoa: Pessoa | null }));

  return {
    error: undefined,
    data: [...directLinks, ...managedLinks],
  };
}

export async function getCurrentActiveEditablePersonWithPessoa() {
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user?.id) {
    return {
      error: authError?.message || 'Usuário não autenticado.',
      data: null as (UserPersonLinkRecord & { pessoa: Pessoa | null }) | null,
      people: [] as Array<UserPersonLinkRecord & { pessoa: Pessoa | null }>,
    };
  }

  const editablePeopleResult = await getCurrentUserEditablePeopleWithPessoa();

  if (editablePeopleResult.error) {
    return {
      error: editablePeopleResult.error,
      data: null as (UserPersonLinkRecord & { pessoa: Pessoa | null }) | null,
      people: editablePeopleResult.data,
    };
  }

  const editablePeople = editablePeopleResult.data;
  const activePerspective = getResponsiblePerspective();
  const activeLink = (
    activePerspective?.pessoaId
      ? editablePeople.find((link) => link.pessoa_id === activePerspective.pessoaId)
      : null
  ) || editablePeople.find((link) => link.principal) || editablePeople[0] || null;

  return {
    error: undefined,
    data: activeLink,
    people: editablePeople,
  };
}

export async function setPrimaryLinkedPerson(userId: string, pessoaId: string) {
  const { data, error } = await supabase
    .rpc('set_user_primary_person_link', {
      target_user_id: userId,
      target_pessoa_id: pessoaId,
    })
    .maybeSingle();

  return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
}

export async function adminListProfilesForLinking() {
  const { data, error } = await supabase.rpc('admin_list_profiles_for_linking');

  if (error) {
    return {
      error: `Não foi possível carregar usuários disponíveis para vínculo: ${error.message}`,
      data: [] as AdminLinkableProfile[],
    };
  }

  const profiles = Array.isArray(data) ? (data as AdminLinkableProfile[]) : [];

  return {
    error: undefined,
    data: profiles.map((profile) => ({
      ...profile,
      role: profile.role ?? 'member',
    })),
  };
}

export async function adminListLinksForPerson(pessoaId: string) {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*, pessoa:pessoas(*)')
    .eq('pessoa_id', pessoaId)
    .order('created_at', { ascending: true });

  return {
    error: error?.message,
    data: ((data || []) as Array<UserPersonLinkRecord & { pessoa?: Pessoa | null }>).map((link) => ({
      ...link,
      pessoa: (link as any).pessoa ?? null,
    })),
  };
}

export async function adminListAllUserPersonLinks() {
  const { data, error } = await supabase
    .from('user_person_links')
    .select('*, pessoa:pessoas(*)')
    .order('created_at', { ascending: false });

  return {
    error: error?.message,
    data: ((data || []) as Array<UserPersonLinkRecord & { pessoa?: Pessoa | null }>).map((link) => ({
      ...link,
      pessoa: (link as any).pessoa ?? null,
    })),
  };
}

async function getPessoaLabel(pessoaId: string) {
  const { data } = await supabase
    .from('pessoas')
    .select('nome_completo')
    .eq('id', pessoaId)
    .maybeSingle();

  return (data as Pick<Pessoa, 'nome_completo'> | null)?.nome_completo ?? 'Pessoa vinculada';
}

async function registerUserPersonLinkActivity(
  action: 'user_person_link.created' | 'user_person_link.updated' | 'user_person_link.deleted',
  link: UserPersonLinkRecord
) {
  const pessoaLabel = await getPessoaLabel(link.pessoa_id);

  await createActivityLog({
    action,
    entity_type: 'user_person_link',
    entity_id: link.id,
    entity_label: pessoaLabel,
    metadata: {
      pessoa_id: link.pessoa_id,
      target_user_id: link.user_id,
      relacao_com_perfil: link.relacao_com_perfil,
      principal: link.principal,
      can_edit: link.can_edit,
    },
  });
}

export async function adminCreateUserPersonLink(params: {
  userId: string;
  pessoaId: string;
  relacaoComPerfil?: string | null;
  principal?: boolean;
  canEdit?: boolean;
  permissionRole?: UserPersonPermissionRole | null;
}) {
  const { data, error } = await supabase
    .rpc('admin_create_user_person_link', {
      target_user_id: params.userId,
      target_pessoa_id: params.pessoaId,
      target_relacao_com_perfil: params.relacaoComPerfil ?? null,
      target_principal: params.principal ?? false,
      target_can_edit: params.canEdit ?? true,
    })
    .maybeSingle();

  let normalizedData = (data as UserPersonLinkRecord) ?? null;
  let normalizedError = error?.message;

  if (!error && data && params.permissionRole) {
    const roleUpdate = await supabase
      .from('user_person_links')
      .update({ permission_role: params.permissionRole })
      .eq('id', normalizedData.id)
      .select('*')
      .single();

    if (roleUpdate.error) {
      normalizedError = roleUpdate.error.message;
    } else {
      normalizedData = roleUpdate.data as UserPersonLinkRecord;
    }
  }

  if (!normalizedError && normalizedData) {
    await registerUserPersonLinkActivity('user_person_link.created', normalizedData);
  }

  return { error: normalizedError, data: normalizedData };
}

export async function adminUpdateUserPersonLink(params: {
  linkId: string;
  relacaoComPerfil?: string | null;
  principal?: boolean;
  canEdit?: boolean;
  permissionRole?: UserPersonPermissionRole | null;
}) {
  const { data, error } = await supabase
    .rpc('admin_update_user_person_link', {
      target_link_id: params.linkId,
      target_relacao_com_perfil: params.relacaoComPerfil ?? null,
      target_principal: params.principal ?? false,
      target_can_edit: params.canEdit ?? true,
    })
    .maybeSingle();

  let normalizedData = (data as UserPersonLinkRecord) ?? null;
  let normalizedError = error?.message;

  if (!error && data && params.permissionRole) {
    const roleUpdate = await supabase
      .from('user_person_links')
      .update({ permission_role: params.permissionRole })
      .eq('id', normalizedData.id)
      .select('*')
      .single();

    if (roleUpdate.error) {
      normalizedError = roleUpdate.error.message;
    } else {
      normalizedData = roleUpdate.data as UserPersonLinkRecord;
    }
  }

  if (!normalizedError && normalizedData) {
    await registerUserPersonLinkActivity('user_person_link.updated', normalizedData);
  }

  return { error: normalizedError, data: normalizedData };
}

export async function adminDeleteUserPersonLink(linkId: string) {
  const { data, error } = await supabase
    .rpc('admin_delete_user_person_link', { target_link_id: linkId })
    .maybeSingle();

  if (!error && data) {
    await registerUserPersonLinkActivity('user_person_link.deleted', data as UserPersonLinkRecord);
  }

  return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
}

export async function validateFirstAccessCode(accessCode: string) {
  const normalizedCode = accessCode.trim();

  if (!normalizedCode) {
    return { error: 'Informe o código de primeiro acesso.', data: null as FirstAccessPersonPreview | null };
  }

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(normalizedCode)) {
    return { error: undefined, data: null as FirstAccessPersonPreview | null };
  }

  const { data, error } = await supabase
    .rpc('validate_first_access_code', { access_code: normalizedCode })
    .maybeSingle();

  if (error) {
    return { error: error.message, data: null as FirstAccessPersonPreview | null };
  }

  if (!data) {
    return { error: undefined, data: null as FirstAccessPersonPreview | null };
  }

  return { error: undefined, data: data as FirstAccessPersonPreview };
}

export async function isPersonAlreadyLinked(pessoaId: string) {
  const { data, error } = await supabase
    .rpc('validate_first_access_code', { access_code: pessoaId })
    .maybeSingle();

  if (error) {
    return { error: error.message, alreadyLinked: false };
  }

  return { error: undefined, alreadyLinked: Boolean((data as FirstAccessPersonPreview | null)?.already_used) };
}

async function ensureOwnFirstAccessLink(pessoaId: string) {
  const { data, error } = await supabase
    .rpc('ensure_first_access_person_link', { target_pessoa_id: pessoaId })
    .maybeSingle();

  if (!error && data) {
    return { error: undefined, data: data as UserPersonLinkRecord };
  }

  if (error) {
    const message = error.message || '';

    if (message.includes('person_not_found')) {
      return { error: 'person_not_found', data: null as UserPersonLinkRecord | null };
    }

    if (message.includes('person_already_linked')) {
      return { error: 'person_already_linked', data: null as UserPersonLinkRecord | null };
    }

    if (!message.includes('ensure_first_access_person_link')) {
      return { error: message, data: null as UserPersonLinkRecord | null };
    }
  }

  // Do not bypass the server-side authorization path when the RPC fails.
  return {
    error: 'Não foi possível confirmar o vínculo pelo serviço autorizado.',
    data: null as UserPersonLinkRecord | null,
  };
}

function getMetadataPessoaId(user: User) {
  const metadataPessoaId = user.user_metadata?.pessoa_id;
  const appMetadataPessoaId = user.app_metadata?.pessoa_id;

  if (typeof metadataPessoaId === 'string' && metadataPessoaId.trim()) {
    return metadataPessoaId.trim();
  }

  if (typeof appMetadataPessoaId === 'string' && appMetadataPessoaId.trim()) {
    return appMetadataPessoaId.trim();
  }

  return undefined;
}

export async function resolveFirstAccessLinkForUser(user: User): Promise<LinkResolutionResult> {
  const existingLink = await getPrimaryLinkedPerson(user.id);

  if (existingLink.error) {
    return { status: 'error', error: existingLink.error, data: null, created: false };
  }

  if (existingLink.data) {
    const profile = await ensureMemberProfile(user.id, {
      nome_exibicao:
        (user.user_metadata?.nome_exibicao as string | undefined)
        || user.email
        || null,
    });

    if (profile.error) {
      return { status: 'error', error: profile.error, data: null, created: false };
    }

    return { status: 'linked', data: existingLink.data, created: false };
  }

  const pending = readPendingFirstAccess(user.email);
  const pessoaId = getMetadataPessoaId(user) || pending?.pessoaId;

  if (!pessoaId) {
    return { status: 'missing-pessoa-id', data: null, created: false };
  }

  const validation = await validateFirstAccessCode(pessoaId);

  if (validation.error) {
    return { status: 'error', error: validation.error, data: null, created: false };
  }

  if (!validation.data) {
    return { status: 'person-not-found', data: null, created: false };
  }

  if (validation.data.already_used) {
    return { status: 'person-already-linked', data: null, created: false };
  }

  const profile = await ensureMemberProfile(user.id, {
    nome_exibicao:
      (user.user_metadata?.nome_exibicao as string | undefined) ||
      validation.data.nome_completo ||
      user.email ||
      null,
  });

  if (profile.error) {
    return { status: 'error', error: profile.error, data: null, created: false };
  }

  const link = await ensureOwnFirstAccessLink(pessoaId);

  if (link.error === 'person_not_found') {
    return { status: 'person-not-found', data: null, created: false };
  }

  if (link.error === 'person_already_linked') {
    return { status: 'person-already-linked', data: null, created: false };
  }

  if (link.error || !link.data) {
    return {
      status: 'error',
      error: link.error || 'Não foi possível criar o vínculo com a pessoa da árvore.',
      data: null,
      created: false,
    };
  }

  clearPendingFirstAccess();
  return { status: 'linked', data: link.data, created: true };
}

export async function linkUserToPerson(params: {
  userId: string;
  pessoaId: string;
  relacaoComPerfil?: string;
  principal?: boolean;
  dadosConfirmados?: boolean;
}) {
  const { userId, pessoaId, relacaoComPerfil, principal = true, dadosConfirmados = false } = params;

  if (principal) {
    await supabase
      .from('user_person_links')
      .update({ principal: false })
      .eq('user_id', userId);
  }

  const { data: existing, error: existingError } = await supabase
    .from('user_person_links')
    .select('*')
    .eq('user_id', userId)
    .eq('pessoa_id', pessoaId)
    .maybeSingle();

  if (existingError) {
    return { error: existingError.message, data: null as UserPersonLinkRecord | null };
  }

  if (existing) {
    const { data, error } = await supabase
      .from('user_person_links')
      .update({
        principal,
        relacao_com_perfil: relacaoComPerfil ?? existing.relacao_com_perfil ?? null,
        dados_confirmados: existing.dados_confirmados ?? dadosConfirmados,
      })
      .eq('id', existing.id)
      .select('*')
      .single();

    return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
  }

  const { data, error } = await supabase
    .from('user_person_links')
    .insert({
      user_id: userId,
      pessoa_id: pessoaId,
      relacao_com_perfil: relacaoComPerfil ?? null,
      principal,
      dados_confirmados: dadosConfirmados,
    })
    .select('*')
    .single();

  return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
}

export async function updateOwnLinkedPerson(pessoaId: string, payload: EditableOwnPersonPayload) {
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user?.id) {
    return { error: authError?.message || 'Usuário não autenticado.', data: null as Pessoa | null };
  }

  const directLink = await getLinkedPersonWithPessoa(authData.user.id, pessoaId);

  if (directLink.error) {
    return { error: directLink.error, data: null as Pessoa | null };
  }

  let editableLink = directLink.data;

  if (!editableLink) {
    const editableLinks = await getCurrentUserEditablePeopleWithPessoa();

    if (editableLinks.error) {
      return { error: editableLinks.error, data: null as Pessoa | null };
    }

    editableLink = editableLinks.data.find((link) => link.pessoa_id === pessoaId) ?? null;
  }

  if (!editableLink) {
    return { error: 'Sua conta não está vinculada a esta pessoa.', data: null as Pessoa | null };
  }

  if (editableLink.can_edit === false || editableLink.permission_role === 'viewer') {
    return { error: 'Você não tem permissão para editar este perfil.', data: null as Pessoa | null };
  }

  const updatePayload = cleanOwnPersonUpdatePayload(payload);

  const { data, error } = await supabase
    .from('pessoas')
    .update(updatePayload)
    .eq('id', pessoaId)
    .select('*')
    .single();

  if (!error && data) {
    await registerOwnPersonUpdateActivity(pessoaId, updatePayload, data as Pessoa);
    emitTreeDataChanged();
  }

  return { error: error?.message, data: (data as Pessoa) ?? null };
}

export async function confirmOwnLinkedPersonData(linkId: string) {
  const { data, error } = await supabase
    .rpc('confirm_own_user_person_link_data', { target_link_id: linkId })
    .maybeSingle();

  if (!error && data) {
    const link = data as UserPersonLinkRecord;
    await createActivityLog({
      action: 'first_access.confirmed',
      entity_type: 'first_access',
      entity_id: linkId,
      entity_label: 'Confirmação de primeiro acesso',
      metadata: {
        pessoa_id: link.pessoa_id,
      },
    });

    try {
      await notifyNewUserLinked({
        linkedUserId: link.user_id,
        pessoaId: link.pessoa_id,
        linkId: link.id,
      });
    } catch (notificationError) {
      console.warn('[Notificações] Falha ao notificar novo vínculo confirmado:', notificationError);
    }
  }

  return { error: error?.message, data: (data as UserPersonLinkRecord) ?? null };
}

export async function listLinkablePeople() {
  const { data, error } = await supabase
    .from('pessoas')
    .select('*')
    .order('nome_completo', { ascending: true });

  return { error: error?.message, data: (data as Pessoa[]) ?? [] };
}

export async function getLinkedPersonIds(pessoaIds: string[]) {
  const uniqueIds = Array.from(new Set(pessoaIds.filter((id) => Boolean(String(id).trim()))));

  if (uniqueIds.length === 0) {
    return { error: undefined, data: new Set<string>() };
  }

  // A contagem de “Cadastrados” deve refletir vínculos reais acessíveis em user_person_links.
  // Se RLS limitar a leitura ao usuário atual, não aplicar fallback silencioso para 1.
  const { data, error } = await supabase
    .from('user_person_links')
    .select('pessoa_id')
    .in('pessoa_id', uniqueIds);

  if (error) {
    return { error: error.message, data: new Set<string>() };
  }

  return {
    error: undefined,
    data: new Set((data || []).map((row) => String((row as { pessoa_id?: string | null }).pessoa_id ?? '').trim()).filter(Boolean)),
  };
}

type RelationshipSearchPersonRow = Pick<
  Pessoa,
  | 'id'
  | 'nome_completo'
  | 'data_nascimento'
  | 'local_nascimento'
  | 'local_atual'
  | 'local_nascimento_exterior'
  | 'local_atual_exterior'
  | 'falecido'
  | 'foto_principal_url'
  | 'humano_ou_pet'
>;

export async function searchPeopleForRelationship(query: string) {
  const normalizedQuery = query.trim();

  if (normalizedQuery.length < 2) {
    return {
      error: undefined,
      data: [] as Pessoa[],
    };
  }

  const escapedQuery = normalizedQuery.replace(/[%_]/g, '\\$&');
  const { data, error } = await supabase
    .from('pessoas')
    .select('id, nome_completo, data_nascimento, local_nascimento, local_atual, local_nascimento_exterior, local_atual_exterior, falecido, foto_principal_url, humano_ou_pet')
    .ilike('nome_completo', `%${escapedQuery}%`)
    .order('nome_completo', { ascending: true })
    .limit(10);

  if (error) {
    return { error: error.message || 'Não foi possível buscar pessoas agora.', data: [] as Pessoa[] };
  }

  const people = (data || []).map((row) => {
    const person = row as RelationshipSearchPersonRow;
    return {
      id: person.id,
      nome_completo: person.nome_completo,
      data_nascimento: person.data_nascimento,
      local_nascimento: person.local_nascimento ?? undefined,
      local_atual: person.local_atual ?? undefined,
      local_nascimento_exterior: person.local_nascimento_exterior ?? false,
      local_atual_exterior: person.local_atual_exterior ?? false,
      falecido: person.falecido ?? false,
      foto_principal_url: person.foto_principal_url ?? undefined,
      humano_ou_pet: person.humano_ou_pet ?? 'Humano',
    } as Pessoa;
  });

  return { error: undefined, data: people };
}
