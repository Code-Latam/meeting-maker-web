import { api } from './api';

export const meetingsService = {
  async getMeetings(personId) {
    try {
      const url = personId ? `/meetings?personId=${encodeURIComponent(personId)}` : '/meetings';
      const response = await api.get(url);
      return { success: true, meetings: response.data.meetings || [] };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to fetch meetings' };
    }
  },

  async createMeeting(data) {
    try {
      const response = await api.post('/meetings', data);
      return { success: true, meeting: response.data.meeting };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to register meeting' };
    }
  },

  async cancelMeeting(id) {
    try {
      const response = await api.patch(`/meetings/${id}/cancel`);
      return { success: true, meeting: response.data.meeting };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to cancel meeting' };
    }
  },

  async rescheduleMeeting(id, { startAt, endAt }) {
    try {
      const response = await api.patch(`/meetings/${id}/reschedule`, { startAt, endAt });
      return { success: true, meeting: response.data.meeting };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to reschedule meeting' };
    }
  },
};
