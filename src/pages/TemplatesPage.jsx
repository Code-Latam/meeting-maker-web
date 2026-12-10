// src/pages/TemplatesPage.jsx

import React, { useState, useEffect } from 'react';
import { useUIStore } from '../store';
import { templatesService } from '../services/templates';
import { LoadingSpinner } from '../components/Common/LoadingSpinner';
import { Modal } from '../components/Common/Modal';

const CHANNEL_LABELS = { linkedIn: 'LinkedIn', email: 'Email' };

const CHANNEL_BADGE = {
  linkedIn: 'bg-blue-100 text-blue-700',
  email: 'bg-amber-100 text-amber-700',
};

export function TemplatesPage() {
  const { showToast } = useUIStore();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    channel: 'linkedIn',
    messages: [''],
  });

  const loadTemplates = async () => {
    setLoading(true);
    const result = await templatesService.list();
    if (result.success) {
      setTemplates(result.templates);
    } else {
      showToast(result.error, 'error');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  const resetForm = () => {
    setFormData({ name: '', channel: 'linkedIn', messages: [''] });
    setEditingTemplate(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (template) => {
    setEditingTemplate(template);
    setFormData({
      name: template.name || '',
      channel: template.channel || 'linkedIn',
      messages: template.messages?.length ? [...template.messages] : [''],
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = (formData.name || '').trim();
    const messages = formData.messages
      .map((m) => (m || '').trim())
      .filter((m) => m.length > 0);

    if (!name) {
      showToast('Template name is required', 'error');
      return;
    }
    if (messages.length === 0) {
      showToast('Add at least one message', 'error');
      return;
    }

    setSaving(true);
    const payload = { name, channel: formData.channel, messages };
    const result = editingTemplate
      ? await templatesService.update(editingTemplate._id, payload)
      : await templatesService.create(payload);

    if (result.success) {
      showToast(editingTemplate ? 'Template updated successfully' : 'Template created successfully', 'success');
      setIsModalOpen(false);
      resetForm();
      await loadTemplates();
    } else {
      showToast(result.error, 'error');
    }
    setSaving(false);
  };

  const handleDelete = async (template) => {
    if (!window.confirm(`Delete template "${template.name}"? This cannot be undone.`)) return;
    const result = await templatesService.remove(template._id);
    if (result.success) {
      showToast('Template deleted', 'success');
      await loadTemplates();
    } else {
      showToast(result.error, 'error');
    }
  };

  const updateMessage = (index, value) => {
    setFormData((prev) => {
      const messages = [...prev.messages];
      messages[index] = value;
      return { ...prev, messages };
    });
  };

  const addMessage = () =>
    setFormData((prev) => ({ ...prev, messages: [...prev.messages, ''] }));

  const removeMessage = (index) =>
    setFormData((prev) => ({
      ...prev,
      messages: prev.messages.filter((_, i) => i !== index),
    }));

  const moveMessage = (index, dir) => {
    setFormData((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.messages.length) return prev;
      const messages = [...prev.messages];
      [messages[index], messages[target]] = [messages[target], messages[index]];
      return { ...prev, messages };
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">📝 Templates</h1>
          <p className="text-sm text-gray-500">
            Create per-channel follow-up message sequences. The first message is the opening; the
            rest are sent only while the prospect doesn't reply.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          + New Template
        </button>
      </div>

      {/* Templates List */}
      {templates.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-3">📝</div>
          <p className="text-gray-500">No templates yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Create a follow-up sequence for LinkedIn or Email, then enable it in an agent's channel tab.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {templates.map((template) => (
            <div
              key={template._id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900">{template.name}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        CHANNEL_BADGE[template.channel] || 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {CHANNEL_LABELS[template.channel] || template.channel}
                    </span>
                    {!template.isActive && (
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                        Inactive
                      </span>
                    )}
                  </div>

                  <div className="mt-2 space-y-1">
                    {(template.messages || []).map((msg, i) => (
                      <div key={i} className="flex gap-2 text-sm">
                        <span className="text-gray-400 shrink-0 w-20">
                          {i === 0 ? 'Opening' : `Follow-up ${i}`}
                        </span>
                        <span className="text-gray-700 whitespace-pre-wrap break-words">
                          {msg}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 text-xs text-gray-400">
                    Created: {new Date(template.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => openEditModal(template)}
                    className="px-3 py-1 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(template)}
                    className="px-3 py-1 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingTemplate ? 'Edit Template' : 'Create Template'}
        maxWidth="lg"
        closeOnOutsideClick={false}
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Template Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input"
                placeholder="e.g., Cold Outreach"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Channel *</label>
              <select
                value={formData.channel}
                onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                className="input"
              >
                <option value="linkedIn">LinkedIn</option>
                <option value="email">Email</option>
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">Message sequence</label>
              <button
                type="button"
                onClick={addMessage}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                + Add Message
              </button>
            </div>
            <p className="text-xs text-gray-500 mb-3">
              Message #1 is the opening message. Each following message is sent only if the
              prospect doesn't reply to the previous one. Use{' '}
              <code className="bg-gray-100 px-1 rounded">{'{firstName}'}</code> to personalize
              with the prospect's first name.
            </p>

            {formData.messages.map((message, index) => (
              <div key={index} className="flex gap-2 mb-2 items-start">
                <div className="flex flex-col gap-1 mt-1">
                  <button
                    type="button"
                    onClick={() => moveMessage(index, -1)}
                    disabled={index === 0}
                    className="text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs leading-none"
                    title="Move up"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMessage(index, 1)}
                    disabled={index === formData.messages.length - 1}
                    className="text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed text-xs leading-none"
                    title="Move down"
                  >
                    ▼
                  </button>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-gray-500 mb-1">
                    {index === 0 ? 'Opening message' : `Follow-up ${index}`}
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => updateMessage(index, e.target.value)}
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-y"
                    placeholder="Write your message..."
                  />
                  <div className="mt-1">
                    <button
                      type="button"
                      onClick={() => updateMessage(index, `${message ? message + ' ' : ''}{firstName}`)}
                      className="text-[11px] text-primary-600 hover:text-primary-700"
                    >
                      Insert {'{firstName}'}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeMessage(index)}
                  disabled={formData.messages.length === 1}
                  className="mt-6 px-2 py-1 text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 font-medium"
            >
              {saving ? 'Saving...' : editingTemplate ? 'Update Template' : 'Create Template'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
              className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
