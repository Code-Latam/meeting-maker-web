import { api } from './api';

export const calendarService = {
  async getConnections() {
    try {
      const response = await api.get('/calendar/connections');
      return { success: true, connections: response.data.connections || [] };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to fetch calendar connections' };
    }
  },

  async startOAuth(provider) {
    try {
      const response = await api.get(`/calendar/oauth/${provider}`);
      return { success: true, url: response.data.url };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to start calendar connection' };
    }
  },

  async disconnect(id) {
    try {
      await api.delete(`/calendar/connections/${id}`);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to disconnect' };
    }
  },

  async updateCalendars(id, selectedCalendarIds) {
    try {
      const response = await api.put(`/calendar/connections/${id}/calendars`, { selectedCalendarIds });
      return { success: true, connection: response.data.connection };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to update calendars' };
    }
  },

  async refreshCalendars(id) {
    try {
      const response = await api.post(`/calendar/connections/${id}/calendars/refresh`);
      return { success: true, connection: response.data.connection };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to refresh calendars' };
    }
  },

  async getBookingProfile() {
    try {
      const response = await api.get('/calendar/booking-profile');
      return { success: true, scheduling: response.data.scheduling };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to load booking profile' };
    }
  },

  async updateBookingProfile(data) {
    try {
      const response = await api.put('/calendar/booking-profile', data);
      return { success: true, scheduling: response.data.scheduling };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to save booking profile' };
    }
  },

  async regenerateToken() {
    try {
      const response = await api.post('/calendar/booking-profile/token');
      return { success: true, scheduling: response.data.scheduling };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to regenerate booking link' };
    }
  },
};
