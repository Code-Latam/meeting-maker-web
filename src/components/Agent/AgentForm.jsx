import React, { useState, useEffect } from 'react';
import { useAgentStore } from '../../store/agentStore';
import { useUIStore } from '../../store';
import { api } from '../../services/api';
import { templatesService } from '../../services/templates';
import { AgentCampaignsPanel } from './AgentCampaignsPanel';

// Roles that keep the original flat form (no LinkedIn/Email tabs).
const EXCLUDED_ROLES = ['Customer Service Representative', 'Content Manager'];

const TABS = [
  { id: 'general', label: 'General' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'email', label: 'Email' },
  { id: 'campaigns', label: 'Campaigns' },
];

export function AgentForm({ agent, onClose, onSuccess }) {
  const { createAgent, updateAgent, categories, fetchCategories } = useAgentStore();
  const { showToast } = useUIStore();

  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingPersona, setIsGeneratingPersona] = useState(false);
  const [isGeneratingServices, setIsGeneratingServices] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [templates, setTemplates] = useState([]);

  const defaultChannelLimit = {
    channel: 'linkedIn',
    maxConnectionsPerDay: 0,
    maxMessagesPerDay: 0,
    maxConnectionsPerHour: 5,
    maxMessagesPerHour: 15,
    conversationMode: 'until_meeting',
    maxOutboundMessages: 0,
    useFollowUpTemplate: false,
    followUpTemplateId: '',
    requireMessageApproval: false,
  };

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    persona: '',
    isActive: true,
    tone: 'professional',
    maxFollowUps: 3,
    followUpDays: 2,
    emailSignature: '',
    profileEngagementEnabled: false,
    primaryGoal: {
      type: '',
      label: '',
      fulfillmentLink: '',
    },
    services: [],
    dos: [],
    donts: [],
    fallbackGoals: [],
    channelLimits: [{ ...defaultChannelLimit }],
  });

  const normalizeChannelLimits = (limits) => {
    const arr = (
      limits && limits.length > 0 ? limits : [{ ...defaultChannelLimit }]
    ).map((cl) => ({
      ...cl,
      conversationMode: cl.conversationMode || 'until_meeting',
      maxOutboundMessages:
        typeof cl.maxOutboundMessages === 'number' ? cl.maxOutboundMessages : 0,
      maxConnectionsPerHour:
        typeof cl.maxConnectionsPerHour === 'number' ? cl.maxConnectionsPerHour : 5,
      maxMessagesPerHour:
        typeof cl.maxMessagesPerHour === 'number' ? cl.maxMessagesPerHour : 15,
      useFollowUpTemplate: !!cl.useFollowUpTemplate,
      followUpTemplateId: cl.followUpTemplateId || '',
      requireMessageApproval: !!cl.requireMessageApproval,
    }));

    // Ensure a LinkedIn and an Email entry always exist (for the tabs).
    if (!arr.some((cl) => cl.channel === 'linkedIn')) {
      arr.push({ ...defaultChannelLimit, channel: 'linkedIn' });
    }
    if (!arr.some((cl) => cl.channel === 'email')) {
      arr.push({ ...defaultChannelLimit, channel: 'email' });
    }
    return arr;
  };

  useEffect(() => {
    fetchCategories();
    if (agent) {
      setFormData({
        name: agent.name || '',
        role: agent.role || '',
        persona: agent.persona || '',
        isActive: agent.isActive !== undefined ? agent.isActive : true,
        tone: agent.tone || 'professional',
        maxFollowUps: agent.maxFollowUps || 3,
        followUpDays: agent.followUpDays || 2,
        emailSignature: agent.emailSignature || '',
        profileEngagementEnabled: !!agent.profileEngagementEnabled,
        primaryGoal:
          agent.primaryGoal || { type: '', label: '', fulfillmentLink: '' },
        services: agent.services || [],
        dos: agent.dos || [],
        donts: agent.donts || [],
        fallbackGoals: agent.fallbackGoals || [],
        channelLimits: normalizeChannelLimits(agent.channelLimits),
      });
    }
  }, [agent]);

  useEffect(() => {
    templatesService.list().then((res) => {
      if (res.success) setTemplates(res.templates);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Never submit the agent form from the Campaigns tab — campaign actions
    // are self-contained. Guards against implicit submissions bubbling up.
    if (activeTab === 'campaigns') {
      return;
    }

    if (!formData.name.trim()) {
      showToast('Agent name is required', 'error');
      return;
    }
    if (!formData.role) {
      showToast('Please select a role', 'error');
      return;
    }
    if (!formData.persona.trim()) {
      showToast('Persona is required', 'error');
      return;
    }

    for (const [index, limit] of formData.channelLimits.entries()) {
      if (limit.conversationMode === 'limited') {
        const n = Number(limit.maxOutboundMessages);
        if (!Number.isFinite(n) || n < 1) {
          showToast(
            `Channel "${limit.channel}" (row ${index + 1}): Max Outbound Messages must be at least 1`,
            'error'
          );
          return;
        }
      }
      if (limit.useFollowUpTemplate && !limit.followUpTemplateId) {
        showToast(
          `Channel "${limit.channel}": select a template when "Use templated follow-ups" is enabled`,
          'error'
        );
        return;
      }
    }

    setIsLoading(true);
    const result = agent
      ? await updateAgent(agent._id, formData)
      : await createAgent(formData);

    if (result.success) {
      showToast(agent ? 'Agent updated successfully' : 'Agent created successfully', 'success');
      onSuccess?.();
      onClose();
    } else {
      showToast(result.error || 'Failed to save agent', 'error');
    }
    setIsLoading(false);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePrimaryGoalChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      primaryGoal: { ...prev.primaryGoal, [field]: value },
    }));
  };

  const addStringField = (field, value = '') => {
    setFormData((prev) => ({ ...prev, [field]: [...prev[field], value] }));
  };

  const removeStringField = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const addChannelLimit = () => {
    setFormData((prev) => ({
      ...prev,
      channelLimits: [...prev.channelLimits, { ...defaultChannelLimit }],
    }));
  };

  const removeChannelLimit = (index) => {
    setFormData((prev) => ({
      ...prev,
      channelLimits: prev.channelLimits.filter((_, i) => i !== index),
    }));
  };

  const updateChannelLimit = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      channelLimits: prev.channelLimits.map((cl, i) =>
        i === index ? { ...cl, [field]: value } : cl
      ),
    }));
  };

  // Fixed per-channel helpers for the tabbed (LinkedIn / Email) layout.
  const getChannelLimit = (channel) =>
    formData.channelLimits.find((cl) => cl.channel === channel) ||
    { ...defaultChannelLimit, channel };

  const setChannelLimit = (channel, field, value) => {
    setFormData((prev) => {
      const idx = prev.channelLimits.findIndex((cl) => cl.channel === channel);
      if (idx === -1) {
        return {
          ...prev,
          channelLimits: [
            ...prev.channelLimits,
            { ...defaultChannelLimit, channel, [field]: value },
          ],
        };
      }
      return {
        ...prev,
        channelLimits: prev.channelLimits.map((cl, i) =>
          i === idx ? { ...cl, [field]: value } : cl
        ),
      };
    });
  };

  // Generate Persona — server reads company profile from DB
  const handleGeneratePersona = async () => {
    if (!formData.role) {
      showToast('Please select a role first', 'error');
      return;
    }

    setIsGeneratingPersona(true);
    try {
      const res = await api.post('/agents/generate-persona', { role: formData.role });

      if (res.data?.success && res.data?.persona) {
        handleChange('persona', res.data.persona);
        showToast('✅ Persona generated successfully!', 'success');
      } else {
        throw new Error(res.data?.message || 'Failed to generate persona');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to generate persona';
      showToast(msg, 'error');
    } finally {
      setIsGeneratingPersona(false);
    }
  };

  // Generate Services — server reads company profile from DB, returns array
  const handleGenerateServices = async () => {
    setIsGeneratingServices(true);
    try {
      const res = await api.post('/agents/generate-services', {});

      if (res.data?.success && Array.isArray(res.data?.services)) {
        handleChange('services', res.data.services);
        showToast('✅ Services generated successfully!', 'success');
      } else {
        throw new Error(res.data?.message || 'Failed to generate services');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to generate services';
      showToast(msg, 'error');
    } finally {
      setIsGeneratingServices(false);
    }
  };

  const renderGeneralFields = () => (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Agent Name *</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="input"
          placeholder="e.g., John's SDR Agent"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
        <select
          value={formData.role}
          onChange={(e) => handleChange('role', e.target.value)}
          className="input"
          required
        >
          <option value="">Select a role</option>
          {categories.map((cat) => (
            <option key={cat.name} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleGeneratePersona}
            disabled={isGeneratingPersona}
            className="flex-1 bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isGeneratingPersona ? '⏳ Generating...' : '🤖 Generate Persona'}
          </button>
          <button
            type="button"
            onClick={handleGenerateServices}
            disabled={isGeneratingServices}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isGeneratingServices ? '⏳ Generating...' : '📋 Generate Services'}
          </button>
        </div>
        <small className="block text-gray-500 text-xs">
          Generate content using your company information. Click "Add Company Info" on the main Agents page if you haven't added it yet.
        </small>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Persona *</label>
        <textarea
          value={formData.persona}
          onChange={(e) => handleChange('persona', e.target.value)}
          rows={6}
          className="input resize-y"
          placeholder="Describe the agent's persona, expertise, and approach..."
          required
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">Services</label>
          <button
            type="button"
            onClick={() => addStringField('services', '')}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            + Add Service
          </button>
        </div>
        {formData.services.map((service, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <textarea
              value={service}
              onChange={(e) => {
                const newServices = [...formData.services];
                newServices[index] = e.target.value;
                handleChange('services', newServices);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-y"
              rows={2}
              placeholder="Describe a service..."
            />
            <button
              type="button"
              onClick={() => removeStringField('services', index)}
              className="px-3 text-gray-400 hover:text-red-500"
            >
              ✕
            </button>
          </div>
        ))}
        {formData.services.length === 0 && (
          <p className="text-sm text-gray-400">
            No services added yet. Click "+ Add Service" or use "Generate Services".
          </p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => handleChange('isActive', e.target.checked)}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          Active
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
        <select
          value={formData.tone}
          onChange={(e) => handleChange('tone', e.target.value)}
          className="input"
        >
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="direct">Direct</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Primary Goal Type *
        </label>
        <select
          value={formData.primaryGoal.type}
          onChange={(e) => handlePrimaryGoalChange('type', e.target.value)}
          className="input"
          required
        >
          <option value="">Select goal type</option>
          <option value="book_meeting">Book Meeting</option>
          <option value="schedule_demo">Schedule Demo</option>
          <option value="email_reply">Email Reply</option>
          <option value="subscription">Subscription</option>
          <option value="download_resource">Download Resource</option>
          <option value="referral_request">Referral Request</option>
          <option value="write_article">Write Article</option>
          <option value="send_dm">Send DM</option>
          <option value="follow_me">Follow Me</option>
          <option value="custom">Custom</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Primary Goal Label *
        </label>
        <input
          type="text"
          value={formData.primaryGoal.label}
          onChange={(e) => handlePrimaryGoalChange('label', e.target.value)}
          className="input"
          placeholder="e.g., Schedule a discovery call"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Fulfillment Link
        </label>
        <input
          type="url"
          value={formData.primaryGoal.fulfillmentLink}
          onChange={(e) => handlePrimaryGoalChange('fulfillmentLink', e.target.value)}
          className="input"
          placeholder="https://calendly.com/..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Max Follow-Ups
        </label>
        <input
          type="number"
          value={formData.maxFollowUps}
          onChange={(e) => handleChange('maxFollowUps', parseInt(e.target.value) || 0)}
          min="0"
          className="input"
        />
        <p className="text-xs text-gray-500 mt-1">
          Number of follow-up messages after the initial contact.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Follow-Up Delay (Days)
        </label>
        <input
          type="number"
          value={formData.followUpDays}
          onChange={(e) => handleChange('followUpDays', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.5"
          className="input"
        />
        <p className="text-xs text-gray-500 mt-1">
          Days to wait before sending a follow-up when no reply.
        </p>
      </div>
    </>
  );

  const renderEmailSettings = () => (
    <>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Signature
        </label>
        <textarea
          value={formData.emailSignature}
          onChange={(e) => handleChange('emailSignature', e.target.value)}
          rows={4}
          className="input resize-y"
          placeholder="Best regards,&#10;John Doe&#10;Founder, Company Name&#10;https://www.yourdomain.com"
        />
        <p className="text-xs text-gray-500 mt-1">
          This signature will be appended to all emails sent by this agent.
        </p>
      </div>
    </>
  );

  // Single-channel rate/strategy card used by the LinkedIn and Email tabs.
  const renderChannelLimitCard = (channel, showConnections) => {
    const limit = getChannelLimit(channel);
    const set = (field, value) => setChannelLimit(channel, field, value);
    const channelTemplates = templates.filter((t) => t.channel === channel);

    return (
      <div className="border border-gray-200 rounded-lg p-4 space-y-4 bg-gray-50">
        <div>
          <div className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            Daily Rate Limits
          </div>
          <div className={`grid gap-3 ${showConnections ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {showConnections && (
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Max Connections / Day
                </label>
                <input
                  type="number"
                  value={limit.maxConnectionsPerDay}
                  onChange={(e) => set('maxConnectionsPerDay', parseInt(e.target.value) || 0)}
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                />
                <p className="text-[11px] text-gray-400 mt-0.5">Invites sent per day</p>
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Max Messages / Day
              </label>
              <input
                type="number"
                value={limit.maxMessagesPerDay}
                onChange={(e) => set('maxMessagesPerDay', parseInt(e.target.value) || 0)}
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
              />
              <p className="text-[11px] text-gray-400 mt-0.5">Messages sent per day</p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <div className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
            Conversation Strategy
          </div>

          <label className="block text-xs font-medium text-gray-600 mb-1">
            How far should the agent take each conversation?
          </label>
          <select
            value={limit.conversationMode || 'until_meeting'}
            onChange={(e) => {
              const mode = e.target.value;
              set('conversationMode', mode);
              if (mode === 'limited' && (!limit.maxOutboundMessages || limit.maxOutboundMessages < 1)) {
                set('maxOutboundMessages', 1);
              }
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
          >
            <option value="until_meeting">
              Converse until meeting / goal — agent keeps replying
            </option>
            <option value="limited">
              Limit to first N messages — agent pauses after N sends
            </option>
          </select>

          {limit.conversationMode === 'until_meeting' && (
            <p className="text-[11px] text-gray-500 mt-1">
              The agent will keep the conversation going end-to-end until it books a
              meeting, gets marked converted, or the person becomes unresponsive.
            </p>
          )}

          {limit.conversationMode === 'limited' && (
            <div className="mt-3">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Max Outbound Messages{' '}
                <span className="text-gray-400">(per thread)</span>
              </label>
              <input
                type="number"
                value={limit.maxOutboundMessages || 0}
                onChange={(e) => set('maxOutboundMessages', parseInt(e.target.value) || 0)}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                placeholder="e.g., 3"
              />
              <p className="text-[11px] text-gray-500 mt-1">
                After sending this many messages on a single thread, the agent will set
                the thread to <span className="font-mono">paused</span> with reason{' '}
                <span className="font-mono">max_messages_reached</span> and stop — unless
                you manually set it to{' '}
                <span className="font-mono">"In Conversation (Ignore Limits)"</span>.
              </p>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-gray-200">
          <label className="flex items-center gap-2 text-xs font-medium text-gray-700 mb-2">
            <input
              type="checkbox"
              checked={!!limit.requireMessageApproval}
              onChange={(e) => set('requireMessageApproval', e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            Require approval before sending
          </label>
          <p className="text-[11px] text-gray-500">
            AI-generated and templated {channel === 'linkedIn' ? 'messages' : 'emails'} wait for
            your approval in <strong>Activity → Messages Approval</strong> before being sent.
            Turning this off discards anything still pending and the agent resumes automatic
            sending.
          </p>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <label className="flex items-center gap-2 text-xs font-medium text-gray-700 mb-2">
            <input
              type="checkbox"
              checked={!!limit.useFollowUpTemplate}
              onChange={(e) => set('useFollowUpTemplate', e.target.checked)}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            Use templated follow-ups
          </label>
          <p className="text-[11px] text-gray-500 mb-2">
            Send a fixed message sequence instead of AI-generated follow-ups. The first template
            message is the opening; the rest are sent only while the prospect doesn't reply.
          </p>
          {limit.useFollowUpTemplate && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Template</label>
              <select
                value={limit.followUpTemplateId || ''}
                onChange={(e) => set('followUpTemplateId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
              >
                <option value="">Select a template…</option>
                {channelTemplates.map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
              {channelTemplates.length === 0 && (
                <p className="text-[11px] text-gray-400 mt-1">
                  No {channel === 'linkedIn' ? 'LinkedIn' : 'email'} templates yet — create one in the Templates page.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Original free-form channel limits (kept only for the excluded flat roles).
  const renderAllChannelLimits = () => (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">Channel Limits</label>
        <button
          type="button"
          onClick={addChannelLimit}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          + Add
        </button>
      </div>

      <p className="text-xs text-gray-500 mb-3">
        Rate limits protect your account from being flagged. The{' '}
        <strong>conversation strategy</strong> controls how far the agent carries each
        conversation.
      </p>

      {formData.channelLimits.map((limit, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg p-4 mb-3 space-y-4 bg-gray-50"
        >
          <div className="flex gap-2 items-center">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Channel
              </label>
              <select
                value={limit.channel}
                onChange={(e) => updateChannelLimit(index, 'channel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
              >
                <option value="linkedIn">LinkedIn</option>
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="sms">SMS</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() => removeChannelLimit(index)}
              className="mt-5 px-3 py-2 text-gray-400 hover:text-red-500"
              title="Remove this channel"
            >
              ✕
            </button>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
              Daily Rate Limits
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Max Connections / Day
                </label>
                <input
                  type="number"
                  value={limit.maxConnectionsPerDay}
                  onChange={(e) =>
                    updateChannelLimit(
                      index,
                      'maxConnectionsPerDay',
                      parseInt(e.target.value) || 0
                    )
                  }
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                />
                <p className="text-[11px] text-gray-400 mt-0.5">Invites sent per day</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Max Messages / Day
                </label>
                <input
                  type="number"
                  value={limit.maxMessagesPerDay}
                  onChange={(e) =>
                    updateChannelLimit(
                      index,
                      'maxMessagesPerDay',
                      parseInt(e.target.value) || 0
                    )
                  }
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                />
                <p className="text-[11px] text-gray-400 mt-0.5">Messages sent per day</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-gray-200">
            <div className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
              Conversation Strategy
            </div>

            <label className="block text-xs font-medium text-gray-600 mb-1">
              How far should the agent take each conversation?
            </label>
            <select
              value={limit.conversationMode || 'until_meeting'}
              onChange={(e) => {
                const mode = e.target.value;
                updateChannelLimit(index, 'conversationMode', mode);
                if (
                  mode === 'limited' &&
                  (!limit.maxOutboundMessages || limit.maxOutboundMessages < 1)
                ) {
                  updateChannelLimit(index, 'maxOutboundMessages', 1);
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
            >
              <option value="until_meeting">
                Converse until meeting / goal — agent keeps replying
              </option>
              <option value="limited">
                Limit to first N messages — agent pauses after N sends
              </option>
            </select>

            {limit.conversationMode === 'until_meeting' && (
              <p className="text-[11px] text-gray-500 mt-1">
                The agent will keep the conversation going end-to-end until it books a
                meeting, gets marked converted, or the person becomes unresponsive.
              </p>
            )}

            {limit.conversationMode === 'limited' && (
              <div className="mt-3">
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Max Outbound Messages{' '}
                  <span className="text-gray-400">(per thread)</span>
                </label>
                <input
                  type="number"
                  value={limit.maxOutboundMessages || 0}
                  onChange={(e) =>
                    updateChannelLimit(
                      index,
                      'maxOutboundMessages',
                      parseInt(e.target.value) || 0
                    )
                  }
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white"
                  placeholder="e.g., 3"
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  After sending this many messages on a single thread, the agent will set
                  the thread to <span className="font-mono">paused</span> with reason{' '}
                  <span className="font-mono">max_messages_reached</span> and stop — unless
                  you manually set it to{' '}
                  <span className="font-mono">"In Conversation (Ignore Limits)"</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderTabBar = () => (
    <div className="border-b border-gray-200 overflow-x-auto">
      <div className="flex gap-0 min-w-max">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );

  const renderFooter = () => (
    <div className="flex gap-3 pt-4">
      <button type="submit" disabled={isLoading} className="flex-1 btn-primary">
        {isLoading ? 'Saving...' : agent ? 'Update Agent' : 'Create Agent'}
      </button>
      <button type="button" onClick={onClose} className="btn-secondary">
        Cancel
      </button>
    </div>
  );

  const isExcluded = EXCLUDED_ROLES.includes(formData.role);

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
      {isExcluded ? (
        <>
          {renderGeneralFields()}
          {renderEmailSettings()}
          {renderAllChannelLimits()}
        </>
      ) : (
        <>
          {renderTabBar()}

          {activeTab === 'general' && renderGeneralFields()}

          {activeTab === 'linkedin' && (
            <div>
              <p className="text-xs text-gray-500 mb-3">
                Rate limits protect your account from being flagged on LinkedIn. The{' '}
                <strong>conversation strategy</strong> controls how far the agent carries
                each conversation.
              </p>

              <div className="border border-gray-200 rounded-lg p-4 mb-3 bg-gray-50">
                <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={!!formData.profileEngagementEnabled}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        profileEngagementEnabled: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  Profile engagement (visit, like &amp; comment)
                </label>
                <p className="text-[11px] text-gray-500 mt-1">
                  When the agent sends a connection request, it also visits the
                  prospect's profile and likes + comments with AI on their latest
                  post. If the engagement fails, the connection request still goes
                  out.
                </p>
              </div>

              {renderChannelLimitCard('linkedIn', true)}
            </div>
          )}

          {activeTab === 'email' && (
            <div>
              {renderEmailSettings()}
              <p className="text-xs text-gray-500 mb-3">
                Rate limits protect your sending reputation. The{' '}
                <strong>conversation strategy</strong> controls how far the agent carries
                each email thread.
              </p>
              {renderChannelLimitCard('email', false)}
            </div>
          )}

          {activeTab === 'campaigns' && (
            <div className="min-h-[60vh]">
              <AgentCampaignsPanel agent={agent} agentId={agent?._id} />
            </div>
          )}
        </>
      )}

      {activeTab !== 'campaigns' && renderFooter()}
    </form>
  );
}
