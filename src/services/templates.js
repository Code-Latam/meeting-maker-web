import { api } from './api';

export const templatesService = {
  // List templates (optionally filtered by channel)
  async list(channel) {
    try {
      const params = channel ? { channel } : {};
      const response = await api.get('/templates', { params });
      return { success: true, templates: response.data.templates || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch templates',
      };
    }
  },

  // Get a single template
  async get(id) {
    try {
      const response = await api.get(`/templates/${id}`);
      return { success: true, template: response.data.template };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch template',
      };
    }
  },

  // Create a template
  async create(data) {
    try {
      const response = await api.post('/templates', data);
      return { success: true, template: response.data.template };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create template',
      };
    }
  },

  // Update a template
  async update(id, data) {
    try {
      const response = await api.put(`/templates/${id}`, data);
      return { success: true, template: response.data.template };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update template',
      };
    }
  },

  // Delete a template
  async remove(id) {
    try {
      await api.delete(`/templates/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete template',
      };
    }
  },
};
