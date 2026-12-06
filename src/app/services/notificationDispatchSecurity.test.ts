import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ rpc: vi.fn(), from: vi.fn() }));
vi.mock('../lib/supabaseClient', () => ({ supabase: mocks }));
vi.mock('./activityLogService', () => ({ createActivityLog: vi.fn() }));

import { createInternalNotification, logNotificationDispatch } from './notificationDispatchService';
import type { NotificationIntent, NotificationDispatchResult } from '../types';

const intent = {
  userId: 'synthetic-user',
  titulo: 'Teste',
  mensagem: 'Fixture sintética',
  type: 'notificacao',
} satisfies NotificationIntent;

describe('notification dispatch authorization', () => {
  beforeEach(() => { vi.resetAllMocks(); });

  it('rejects a denied or unavailable RPC without a direct insert', async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: 'create_internal_notification_for_user denied' } });
    await expect(createInternalNotification(intent)).rejects.toThrow('Notificação não autorizada ou indisponível.');
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it('rejects a missing confirmation without a direct insert', async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: null });
    await expect(createInternalNotification(intent)).rejects.toThrow('Serviço de notificações não retornou confirmação.');
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it('returns the successful RPC confirmation', async () => {
    mocks.rpc.mockResolvedValueOnce({ data: 'synthetic-notification', error: null });
    await expect(createInternalNotification(intent)).resolves.toMatchObject({ id: 'synthetic-notification', user_id: intent.userId });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it('does not bypass a denied logging RPC', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      mocks.rpc.mockResolvedValueOnce({ error: { message: 'denied' } });
      const result = {
        notificationId: null,
        userId: intent.userId,
        type: intent.type,
        channel: 'interna',
        status: 'failed',
        provider: null,
        errorMessage: null,
        metadata: {},
      } satisfies NotificationDispatchResult;
      await logNotificationDispatch(result);
      expect(mocks.rpc).toHaveBeenCalledWith('insert_notification_dispatch_log_for_user', expect.any(Object));
      expect(mocks.from).not.toHaveBeenCalled();
      expect(warning).toHaveBeenCalled();
    } finally {
      warning.mockRestore();
    }
  });
});
