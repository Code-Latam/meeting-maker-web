import { api } from './api';

/**
 * Pending-message approval API (Activity → Messages Approval).
 * Mirrors the { success, ... } defensive pattern of the other services.
 */
export const pendingMessagesService = {
  async list({ channel, status = 'pending' } = {}) {
    try {
      const params = new URLSearchParams();
      if (channel) params.set('channel', channel);
      if (status) params.set('status', status);
      const res = await api.get(`/api/pending-messages?${params.toString()}`);
      return { success: true, ...res.data };
    } catch (err) {
      console.error('listPendingMessages error:', err);
      return {
        success: false,
        error: err.response?.data?.error || 'Failed to load pending messages',
      };
    }
  },

  async approve(id, text) {
    try {
      const body = text !== undefined && text !== null ? { text } : {};
      const res = await api.post(`/api/pending-messages/${id}/approve`, body);
      return { success: true, ...res.data };
    } catch (err) {
      console.error('approvePendingMessage error:', err);
      return {
        success: false,
        error: err.response?.data?.error || 'Failed to approve message',
        status: err.response?.status,
      };
    }
  },

  async reject(id) {
    try {
      const res = await api.post(`/api/pending-messages/${id}/reject`);
      return { success: true, ...res.data };
    } catch (err) {
      console.error('rejectPendingMessage error:', err);
      return {
        success: false,
        error: err.response?.data?.error || 'Failed to reject message',
        status: err.response?.status,
      };
    }
  },

  async getConversation(personId, channel) {
    try {
      const params = channel ? `?channel=${encodeURIComponent(channel)}` : '';
      const res = await api.get(`/api/people/${personId}/conversation${params}`);
      return { success: true, ...res.data };
    } catch (err) {
      console.error('getPersonConversation error:', err);
      return {
        success: false,
        error: err.response?.data?.error || 'Failed to load conversation',
      };
    }
  },
};

export default pendingMessagesService;