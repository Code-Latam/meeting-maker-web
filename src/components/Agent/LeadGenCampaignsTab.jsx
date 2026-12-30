import React, { useState, useEffect } from 'react';
import { campaignsService } from '../../services/campaigns';
import { useUIStore } from '../../store';
import { LoadingSpinner } from '../Common/LoadingSpinner';
import { Modal } from '../Common/Modal';

export function LeadGenCampaignsTab({ agentId }) {
  const { showToast } = useUIStore();

  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ai'); // 'ai' | 'search' | 'post'

  // AI Campaign (one per agent PER CHANNEL — LinkedIn and Email can coexist)
  const [aiCampaigns, setAiCampaigns] = useState([]);
  const [aiLoading, setAiLoading] = useState(true);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isAiEditModalOpen, setIsAiEditModalOpen] = useState(false);
  const [editingAiCampaign, setEditingAiCampaign] = useState(null);
  const [aiFormData, setAiFormData] = useState({
    name: '',
    dailyLimit: 10,
    channel: 'linkedin',
    targetLocations: []
  });
  const [aiEditFormData, setAiEditFormData] = useState({
    name: '',
    dailyLimit: 10,
    channel: 'linkedin',
    targetLocations: []
  });

  // Search + Post campaigns
  const [searchCampaigns, setSearchCampaigns] = useState([]);
  const [postCampaigns, setPostCampaigns] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('search'); // 'search' | 'post'
  const [editingCampaign, setEditingCampaign] = useState(null);

  // Search Parameters (locations, industries)
  const [locations, setLocations] = useState([]);
  const [industries, setIndustries] = useState([]);

  // Search Campaign Form Data
  const [searchFormData, setSearchFormData] = useState({
    name: '',
    channel: 'linkedin',
    dailyLimit: 30,
    keywords: '',
    titles: '',
    connectionDegree: '2',
    activeStart: 8,
    activeEnd: 18,
    minConfidence: 0.6,
    openToWork: false,
    hiring: false,
    openToWorkOptions: [],
    locations: [],
    industries: [],
    headcount: [],
    minConnections: 0
  });

  // Post Campaign Form Data
  const [postFormData, setPostFormData] = useState({
    name: '',
    channelPreference: 'linkedin',
    postUrl: '',
    dailyLimit: 50
  });

  // =====================================================
  // LOADERS
  // =====================================================

  const loadSearchParameters = async () => {
    const result = await campaignsService.getSearchParameters();
    if (result.success) {
      setLocations(result.locations);
      setIndustries(result.industries);
    }
  };

  const loadSearchCampaigns = async () => {
    const result = await campaignsService.getSearchCampaigns(agentId);
    if (result.success) {
      setSearchCampaigns(result.campaigns);
    }
  };

  const loadPostCampaigns = async () => {
    const result = await campaignsService.getPostCampaigns(agentId);
    if (result.success) {
      setPostCampaigns(result.campaigns);
    }
  };

  const loadAiCampaign = async () => {
    setAiLoading(true);
    const result = await campaignsService.getAiCampaign(agentId);
    if (result.success) {
      setAiCampaigns(result.campaigns);
    }
    setAiLoading(false);
  };

  useEffect(() => {
    if (!agentId) {
      setLoading(false);
      return;
    }
    const loadAll = async () => {
      setLoading(true);
      await Promise.all([
        loadSearchParameters(),
        loadSearchCampaigns(),
        loadPostCampaigns(),
        loadAiCampaign()
      ]);
      setLoading(false);
    };
    loadAll();
  }, [agentId]);

  // =====================================================
  // SEARCH CAMPAIGN HANDLERS
  // =====================================================

  const handleSearchFormChange = (field, value) => {
    setSearchFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationToggle = (locationId) => {
    setSearchFormData(prev => {
      const current = prev.locations;
      const index = current.indexOf(locationId);
      if (index > -1) {
        return { ...prev, locations: current.filter(id => id !== locationId) };
      }
      return { ...prev, locations: [...current, locationId] };
    });
  };

  const handleIndustryToggle = (industryId) => {
    setSearchFormData(prev => {
      const current = prev.industries;
      const index = current.indexOf(industryId);
      if (index > -1) {
        return { ...prev, industries: current.filter(id => id !== industryId) };
      }
      return { ...prev, industries: [...current, industryId] };
    });
  };

  const handleHeadcountToggle = (rangeId) => {
    setSearchFormData(prev => {
      const current = prev.headcount;
      const index = current.indexOf(rangeId);
      if (index > -1) {
        return { ...prev, headcount: current.filter(id => id !== rangeId) };
      }
      return { ...prev, headcount: [...current, rangeId] };
    });
  };

  const handleOpenToWorkOptionToggle = (option) => {
    setSearchFormData(prev => {
      const current = prev.openToWorkOptions;
      const index = current.indexOf(option);
      if (index > -1) {
        return { ...prev, openToWorkOptions: current.filter(o => o !== option) };
      }
      return { ...prev, openToWorkOptions: [...current, option] };
    });
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();

    const keywordsRaw = searchFormData.keywords.trim();
    const titlesRaw = searchFormData.titles.trim();

    if (!keywordsRaw) {
      showToast('Please enter at least one keyword', 'error');
      return;
    }

    if (keywordsRaw && !keywordsRaw.includes(',')) {
      const words = keywordsRaw.split(/\s+/);
      if (words.length > 1) {
        const shouldContinue = window.confirm(
          `⚠️ Keywords appear to be space-separated.\n\n` +
          `You entered: "${keywordsRaw}"\n` +
          `This will be treated as ONE keyword: "${keywordsRaw}"\n\n` +
          `Suggested format: "${words.join(', ')}"\n\n` +
          `"OK" to continue anyway\n"Cancel" to fix manually`
        );
        if (!shouldContinue) return;
      }
    }

    const keywords = keywordsRaw ? keywordsRaw.split(',').map(k => k.trim()).filter(Boolean) : [];

    if (keywords.length === 0) {
      showToast('Please enter at least one keyword', 'error');
      return;
    }

    if (keywords.length > 5) {
      showToast(`Maximum 5 keywords allowed. You entered ${keywords.length}.`, 'error');
      return;
    }

    if (titlesRaw && titlesRaw.includes(',')) {
      const titleCount = titlesRaw.split(',').filter(t => t.trim()).length;
      showToast(`⚠️ Only ONE title is allowed. You entered ${titleCount} titles. Please enter a single title.`, 'error');
      return;
    }

    if (titlesRaw && titlesRaw.includes(' ')) {
      const wordCount = titlesRaw.split(/\s+/).length;
      const shouldContinue = window.confirm(
        `⚠️ "${titlesRaw}" contains ${wordCount} words with spaces.\n\n` +
        `Only ONE title is allowed.\n` +
        `If you meant to enter multiple titles, only one title is allowed\n\n` +
        `"OK" to continue with "${titlesRaw}" as a single title\n` +
        `"Cancel" to fix manually`
      );
      if (!shouldContinue) return;
    }

    const titles = titlesRaw ? [titlesRaw.trim()] : [];

    if (!searchFormData.name) {
      showToast('Campaign name is required', 'error');
      return;
    }

    const maxLimit = searchFormData.channel === 'email' ? 200 : 30;
    if (searchFormData.dailyLimit > maxLimit) {
      showToast(`Daily limit for ${searchFormData.channel} cannot exceed ${maxLimit}`, 'error');
      return;
    }

    const data = {
      name: searchFormData.name,
      channel: searchFormData.channel,
      dailyLimit: searchFormData.dailyLimit,
      agentId,
      schedule: {
        activeHours: {
          start: searchFormData.activeStart,
          end: searchFormData.activeEnd
        }
      },
      searchCriteria: {
        keywords,
        titles,
        locations: searchFormData.locations,
        industries: searchFormData.industries,
        headcount: searchFormData.headcount,
        minConnections: searchFormData.minConnections,
        connectionDegree: parseInt(searchFormData.connectionDegree),
        openToWork: searchFormData.openToWork,
        hiring: searchFormData.hiring,
        openToWorkOptions: searchFormData.openToWorkOptions
      },
      icpCriteria: {
        minConfidence: searchFormData.minConfidence
      }
    };

    const isEditing = Boolean(editingCampaign);
    const result = isEditing
      ? await campaignsService.updateSearchCampaign(editingCampaign._id, {
          name: data.name,
          channel: data.channel,
          dailyLimit: data.dailyLimit,
          schedule: data.schedule,
          searchCriteria: data.searchCriteria,
          icpCriteria: data.icpCriteria
        })
      : await campaignsService.createSearchCampaign(data);

    if (result.success) {
      showToast(isEditing ? 'Campaign updated successfully' : 'Campaign created successfully', 'success');
      setIsModalOpen(false);
      resetSearchForm();
      setEditingCampaign(null);
      await loadSearchCampaigns();
    } else {
      showToast(result.error || 'Failed to save campaign', 'error');
    }
  };

  const resetSearchForm = () => {
    setSearchFormData({
      name: '',
      channel: 'linkedin',
      dailyLimit: 30,
      keywords: '',
      titles: '',
      connectionDegree: '2',
      activeStart: 8,
      activeEnd: 18,
      minConfidence: 0.6,
      openToWork: false,
      hiring: false,
      openToWorkOptions: [],
      locations: [],
      industries: [],
      headcount: [],
      minConnections: 0
    });
  };

  const handleSearchEdit = (campaign) => {
    const criteria = campaign.searchCriteria || {};
    const activeHours = campaign.schedule?.activeHours || {};
    setEditingCampaign(campaign);
    setModalType('search');
    setSearchFormData({
      name: campaign.name || '',
      channel: campaign.channel || 'linkedin',
      dailyLimit: campaign.dailyLimit || 30,
      keywords: (criteria.keywords || []).join(', '),
      titles: (criteria.titles || []).join(', '),
      connectionDegree: String(criteria.connectionDegree || 2),
      activeStart: activeHours.start ?? 8,
      activeEnd: activeHours.end ?? 18,
      minConfidence: campaign.icpCriteria?.minConfidence ?? 0.6,
      openToWork: Boolean(criteria.openToWork),
      hiring: Boolean(criteria.hiring),
      openToWorkOptions: criteria.openToWorkOptions || [],
      locations: criteria.locations || [],
      industries: criteria.industries || [],
      headcount: criteria.headcount || [],
      minConnections: criteria.minConnections || 0
    });
    setIsModalOpen(true);
  };

  // =====================================================
  // POST CAMPAIGN HANDLERS
  // =====================================================

  const handlePostSubmit = async (e) => {
    e.preventDefault();

    if (!postFormData.name) {
      showToast('Campaign name is required', 'error');
      return;
    }

    if (!postFormData.postUrl) {
      showToast('Post URL is required', 'error');
      return;
    }

    if (!postFormData.postUrl.includes('linkedin.com')) {
      showToast('Please enter a valid LinkedIn post URL', 'error');
      return;
    }

    if (postFormData.dailyLimit < 1 || postFormData.dailyLimit > 500) {
      showToast('Daily limit must be between 1 and 500', 'error');
      return;
    }

    const data = {
      name: postFormData.name,
      channelPreference: postFormData.channelPreference,
      postUrl: postFormData.postUrl,
      dailyLimit: postFormData.dailyLimit,
      agentId
    };

    const result = await campaignsService.createPostCampaign(data);
    if (result.success) {
      showToast('Post campaign created successfully', 'success');
      setIsModalOpen(false);
      resetPostForm();
      await loadPostCampaigns();
    } else {
      showToast(result.error || 'Failed to create post campaign', 'error');
    }
  };

  const resetPostForm = () => {
    setPostFormData({
      name: '',
      channelPreference: 'linkedin',
      postUrl: '',
      dailyLimit: 50
    });
  };

  // =====================================================
  // AI CAMPAIGN HANDLERS
  // =====================================================

  const handleAiFormChange = (field, value) => {
    setAiFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAiEditFormChange = (field, value) => {
    setAiEditFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAiLocationToggle = (title) => {
    setAiFormData(prev => {
      const current = prev.targetLocations || [];
      return current.includes(title)
        ? { ...prev, targetLocations: current.filter(t => t !== title) }
        : { ...prev, targetLocations: [...current, title] };
    });
  };

  // Edit-modal location toggles operate on editingAiCampaign's locations
  const handleAiEditLocationToggle = (title) => {
    setAiEditFormData(prev => {
      const current = prev.targetLocations || [];
      return current.includes(title)
        ? { ...prev, targetLocations: current.filter(t => t !== title) }
        : { ...prev, targetLocations: [...current, title] };
    });
  };

  const resetAiForm = () => {
    setAiFormData({ name: '', dailyLimit: 10, channel: 'linkedin', targetLocations: [] });
  };

  const handleAiCreate = async (e) => {
    e.preventDefault();

    if (!aiFormData.name?.trim()) {
      showToast('Campaign name is required', 'error');
      return;
    }

    const limit = parseInt(aiFormData.dailyLimit, 10);
    const maxLimit = aiFormData.channel === 'email' ? 100 : 30;
    if (isNaN(limit) || limit < 1 || limit > maxLimit) {
      showToast(`Daily limit must be between 1 and ${maxLimit} for ${aiFormData.channel} campaigns`, 'error');
      return;
    }

    const result = await campaignsService.createAiCampaign({
      agentId,
      name: aiFormData.name.trim(),
      dailyLimit: limit,
      channel: aiFormData.channel,
      targetLocations: aiFormData.targetLocations || []
    });

    if (result.success) {
      showToast('AI campaign created', 'success');
      setIsAiModalOpen(false);
      resetAiForm();
      await loadAiCampaign();
    } else {
      showToast(result.error || 'Failed to create AI campaign', 'error');
    }
  };

  const handleAiEditOpen = (campaign) => {
    if (!campaign) return;
    setEditingAiCampaign(campaign);
    setAiEditFormData({
      name: campaign.name,
      dailyLimit: campaign.dailyLimit,
      channel: campaign.channel || 'linkedin',
      targetLocations: campaign.targetLocations || []
    });
    setIsAiEditModalOpen(true);
  };

  const handleAiEditSubmit = async (e) => {
    e.preventDefault();

    if (!editingAiCampaign) return;

    const trimmedName = aiEditFormData.name?.trim();
    if (!trimmedName) {
      showToast('Campaign name is required', 'error');
      return;
    }

    const limit = parseInt(aiEditFormData.dailyLimit, 10);
    const maxLimit = (aiEditFormData.channel || 'linkedin') === 'email' ? 100 : 30;
    if (isNaN(limit) || limit < 1 || limit > maxLimit) {
      showToast(`Daily limit must be between 1 and ${maxLimit} for ${(aiEditFormData.channel || 'linkedin')} campaigns`, 'error');
      return;
    }

    const selectedChannel = aiEditFormData.channel || 'linkedin';
    const selectedLocations = aiEditFormData.targetLocations || [];

    // If nothing changed, just close the modal
    if (
      trimmedName === editingAiCampaign.name &&
      limit === editingAiCampaign.dailyLimit &&
      selectedChannel === (editingAiCampaign.channel || 'linkedin') &&
      JSON.stringify(selectedLocations) === JSON.stringify(editingAiCampaign.targetLocations || [])
    ) {
      setIsAiEditModalOpen(false);
      return;
    }

    const result = await campaignsService.updateAiCampaign(editingAiCampaign._id, {
      name: trimmedName,
      dailyLimit: limit,
      channel: selectedChannel,
      targetLocations: selectedLocations
    });

    if (result.success) {
      showToast('AI campaign updated', 'success');
      setIsAiEditModalOpen(false);
      setEditingAiCampaign(null);
      await loadAiCampaign();
    } else {
      showToast(result.error || 'Failed to update AI campaign', 'error');
    }
  };

  const handleAiToggle = async (campaign) => {
    if (!campaign) return;

    const newStatus = campaign.status === 'active' ? 'paused' : 'active';
    const result = await campaignsService.updateAiCampaign(campaign._id, {
      status: newStatus
    });

    if (result.success) {
      showToast(`AI campaign ${newStatus === 'active' ? 'resumed' : 'paused'}`, 'success');
      await loadAiCampaign();
    } else {
      showToast(result.error || 'Failed to update AI campaign', 'error');
    }
  };

  // =====================================================
  // SEARCH + POST TOGGLE / DELETE
  // =====================================================

  const handleToggle = async (campaignId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    const result = await campaignsService.updateSearchCampaign(campaignId, { status: newStatus });
    if (result.success) {
      const label = newStatus === 'active'
        ? (currentStatus === 'completed' || currentStatus === 'archived' ? 're-run' : 'resumed')
        : 'paused';
      showToast(`Campaign ${label}`, 'success');
      await loadSearchCampaigns();
    } else {
      showToast(result.error || 'Failed to update campaign', 'error');
    }
  };

  const handleDelete = async (campaignId) => {
    if (!confirm('Are you sure you want to delete this campaign?')) return;
    const result = await campaignsService.deleteSearchCampaign(campaignId);
    if (result.success) {
      showToast('Campaign deleted', 'success');
      await loadSearchCampaigns();
    } else {
      showToast(result.error || 'Failed to delete campaign', 'error');
    }
  };

  const handlePostToggle = async (campaignId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    const result = await campaignsService.updatePostCampaign(campaignId, { status: newStatus });
    if (result.success) {
      showToast(`Campaign ${newStatus === 'active' ? 'resumed' : 'paused'}`, 'success');
      await loadPostCampaigns();
    } else {
      showToast(result.error || 'Failed to update campaign', 'error');
    }
  };

  const handlePostDelete = async (campaignId) => {
    if (!confirm('Are you sure you want to delete this post campaign?')) return;
    const result = await campaignsService.deletePostCampaign(campaignId);
    if (result.success) {
      showToast('Post campaign deleted', 'success');
      await loadPostCampaigns();
    } else {
      showToast(result.error || 'Failed to delete campaign', 'error');
    }
  };

  const getStatusClass = (status) => {
    const classes = {
      'active': 'bg-green-100 text-green-700',
      'paused': 'bg-yellow-100 text-yellow-700',
      'completed': 'bg-gray-100 text-gray-500',
      'archived': 'bg-gray-100 text-gray-500'
    };
    return classes[status] || 'bg-gray-100 text-gray-700';
  };

  const formatCompletedReason = (reason) => {
    const streakMatch = /^empty_page_streak_(\d+)$/.exec(reason || '');
    if (streakMatch) {
      return `Search ended after ${streakMatch[1]} consecutive empty pages — no people matched in the account's network. Use Re-run to try again.`;
    }
    return `Completed: ${reason || 'reason unknown'}`;
  };

  // =====================================================
  // RENDER: AI CAMPAIGN TAB
  // =====================================================

  const renderAiCampaign = () => {
    if (aiLoading) {
      return (
        <div className="text-center py-12">
          <LoadingSpinner />
        </div>
      );
    }

    // Empty state — no AI campaign yet
    if (aiCampaigns.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-3">🤖</div>
          <p className="text-gray-600 font-medium mb-1">No AI campaign yet</p>
          <p className="text-gray-500 text-sm mb-4">
            AI campaigns run autonomously with a daily lead target. One per channel (LinkedIn + Email).
          </p>
          <button type="button"
            onClick={() => {
              setAiFormData({ name: 'AI Campaign', dailyLimit: 10, channel: 'linkedin', targetLocations: [] });
              setIsAiModalOpen(true);
            }}
            className="btn-primary text-sm"
          >
            + Create AI Campaign
          </button>
        </div>
      );
    }

    // Populated state — one card per campaign (LinkedIn and Email can coexist)
    return (
      <div className="space-y-4">
        {aiCampaigns.map((aiCampaign) => {
          const stats = aiCampaign.stats || {};
          const dailyProcessed = aiCampaign.dailyProcessed || 0;
          const dailyLimit = aiCampaign.dailyLimit || 30;
          const channel = aiCampaign.channel || 'linkedin';

          return (
            <div key={aiCampaign._id} className="bg-white rounded-lg border-2 border-primary-100 p-5 hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    🤖 {aiCampaign.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`inline-block px-2 py-0.5 text-xs rounded-full ${getStatusClass(aiCampaign.status)}`}>
                      {aiCampaign.status.charAt(0).toUpperCase() + aiCampaign.status.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {channel === 'email' ? '📧 Email' : '🔗 LinkedIn'}
                    </span>
                    <span className="text-xs text-gray-400">· AI-driven campaign</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    🌎 {(aiCampaign.targetLocations || []).length > 0
                      ? aiCampaign.targetLocations.join(', ')
                      : 'All countries'}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-500 mb-0.5">Daily Lead Target</p>
                  <p className="text-lg font-semibold text-gray-800">{dailyLimit}</p>
                  <p className="text-xs text-gray-400">leads / day</p>
                </div>
              </div>

              {/* Stats Row */}
              <div className="mt-4 border-t border-gray-100 pt-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-600">
                  <span title="Raw profiles returned by search (cumulative)">
                    📊 Found <strong className="text-gray-800">{stats.leadsFound || 0}</strong>
                  </span>
                  <span className="text-gray-300">→</span>
                  <span title="Passed AI confidence threshold (cumulative)">
                    ✅ Qualified <strong className="text-gray-800">{stats.leadsQualified || 0}</strong>
                  </span>
                  <span className="text-gray-300">→</span>
                  <span title="Net-new contacts added to Meeting Maker (cumulative)">
                    ➕ Added <strong className="text-gray-800">{stats.leadsAdded || 0}</strong>
                  </span>
                  <span className="ml-auto text-gray-500" title="Leads added today / daily target">
                    📅 {dailyProcessed} / {dailyLimit} today
                  </span>
                </div>
              </div>

              {/* Actions — no delete, by design */}
              <div className="mt-4 flex gap-2 justify-end">
                <button type="button"
                  onClick={() => handleAiEditOpen(aiCampaign)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ✏️ Edit
                </button>
                <button type="button"
                  onClick={() => handleAiToggle(aiCampaign)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {aiCampaign.status === 'active' ? '⏸️ Pause' : '▶️ Resume'}
                </button>
              </div>

              <p className="mt-3 text-xs text-gray-400 italic">
                This campaign cannot be deleted. Pause it instead.
              </p>
            </div>
          );
        })}
      </div>
    );
  };

  // =====================================================
  // RENDER: SEARCH CAMPAIGN TAB
  // =====================================================

  const renderSearchCampaigns = () => {
    if (searchCampaigns.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-3">🔍</div>
          <p className="text-gray-500">No search campaigns yet</p>
          <button type="button"
            onClick={() => { setModalType('search'); setIsModalOpen(true); }}
            className="mt-3 btn-primary text-sm"
          >
            + Create Campaign
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {searchCampaigns.map((campaign) => {
          const keywords = campaign.searchCriteria?.keywords?.join(', ') || 'Any';
          const titles = campaign.searchCriteria?.titles?.join(', ') || 'Any';

          const locationsDisplay = campaign.searchCriteria?.locations?.length > 0
            ? campaign.searchCriteria.locations.map(locId => {
                const location = locations.find(l => l.id === locId);
                return location ? (location.title || location.name || locId) : locId;
              }).join(', ')
            : 'Any';

          const industriesDisplay = campaign.searchCriteria?.industries?.length > 0
            ? campaign.searchCriteria.industries.map(indId => {
                const industry = industries.find(i => i.id === indId);
                return industry ? (industry.title || industry.name || indId) : indId;
              }).join(', ')
            : 'Any';

          const headcountLabels = {
            '1': 'Self-employed',
            '1-10': '1-10',
            '11-50': '11-50',
            '51-200': '51-200',
            '201-500': '201-500',
            '501-1000': '501-1,000',
            '1001-5000': '1,001-5,000',
            '5001-10000': '5,001-10,000',
            '10001+': '10,001+'
          };
          const headcount = campaign.searchCriteria?.headcount?.length > 0
            ? campaign.searchCriteria.headcount.map(h => headcountLabels[h] || h).join(', ')
            : 'Any';

          const minConnections = campaign.searchCriteria?.minConnections || 0;
          const connectionDegree = campaign.searchCriteria?.connectionDegree || 2;
          const minConfidence = Math.round((campaign.icpCriteria?.minConfidence || 0.6) * 100);
          const openToWork = campaign.searchCriteria?.openToWork ? '✅ Yes' : '❌ No';
          const hiring = campaign.searchCriteria?.hiring ? '✅ Yes' : '❌ No';
          const openToWorkOptions = campaign.searchCriteria?.openToWorkOptions?.length > 0
            ? campaign.searchCriteria.openToWorkOptions.join(', ')
            : 'None';

          return (
            <div key={campaign._id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                  <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${getStatusClass(campaign.status)}`}>
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                  <span className="ml-2 text-xs text-gray-500">
                    {campaign.channel === 'email' ? '📧 Email' : '🔗 LinkedIn'}
                  </span>
                  {campaign.completedReason && (
                    <div className="mt-1 text-xs text-amber-600" title={campaign.completedReason}>
                      ⚠️ {formatCompletedReason(campaign.completedReason)}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                <div>
                  <span className="text-gray-500">🔑 Keywords:</span>
                  <span className="ml-1 text-gray-700 font-medium">{keywords}</span>
                </div>
                <div>
                  <span className="text-gray-500">📍 Location:</span>
                  <span className="ml-1 text-gray-700 font-medium">{locationsDisplay}</span>
                </div>
                <div>
                  <span className="text-gray-500">🏢 Industry:</span>
                  <span className="ml-1 text-gray-700 font-medium">{industriesDisplay}</span>
                </div>
                <div>
                  <span className="text-gray-500">👥 Headcount:</span>
                  <span className="ml-1 text-gray-700 font-medium">{headcount}</span>
                </div>
                <div>
                  <span className="text-gray-500">🔗 Min Connections:</span>
                  <span className="ml-1 text-gray-700 font-medium">
                    {minConnections > 0 ? minConnections : 'None'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">🔗 Connection:</span>
                  <span className="ml-1 text-gray-700 font-medium">{connectionDegree}°</span>
                </div>
                <div>
                  <span className="text-gray-500">🎯 AI Confidence:</span>
                  <span className="ml-1 text-gray-700 font-medium">{minConfidence}%</span>
                </div>
                <div>
                  <span className="text-gray-500">📊 Open to Work:</span>
                  <span className="ml-1 text-gray-700 font-medium">{openToWork}</span>
                </div>
                <div>
                  <span className="text-gray-500">🏢 Hiring:</span>
                  <span className="ml-1 text-gray-700 font-medium">{hiring}</span>
                </div>
              </div>

              {campaign.searchCriteria?.openToWork && campaign.searchCriteria?.openToWorkOptions?.length > 0 && (
                <div className="mt-1 text-xs text-gray-500">
                  <span className="text-gray-400">Open to Work Options:</span>
                  <span className="ml-1 text-gray-600">{openToWorkOptions}</span>
                </div>
              )}

              <div className="mt-3 border-t border-gray-100 pt-3 text-sm">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-gray-600">
                  <span title="Raw LinkedIn profiles returned by search (cumulative)">
                    📊 Found <strong className="text-gray-800">{campaign.stats?.leadsFound || 0}</strong>
                  </span>
                  <span className="text-gray-300">→</span>
                  <span
                    className="cursor-help"
                    title="Already existed in Meeting Maker — skipped before AI scoring (cumulative)"
                  >
                    🔁 In DB <strong className="text-gray-800">{campaign.stats?.leadsAlreadyInDb || 0}</strong>
                  </span>
                  <span className="text-gray-300">→</span>
                  <span title="Passed all filters + AI confidence threshold (cumulative)">
                    ✅ Qualified <strong className="text-gray-800">{campaign.stats?.leadsQualified || 0}</strong>
                  </span>
                  <span className="text-gray-300">→</span>
                  <span title="Net-new contacts written to Meeting Maker (cumulative)">
                    ➕ Added <strong className="text-gray-800">{campaign.stats?.leadsAdded || 0}</strong>
                  </span>
                  <span className="ml-auto text-gray-500" title="New contacts added today / daily cap">
                    📅 {campaign.dailyProcessed || 0} / {campaign.dailyLimit} today
                  </span>
                </div>
              </div>

              <div className="mt-3 flex gap-2 justify-end">
                <button type="button"
                  onClick={() => handleSearchEdit(campaign)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  ✏️ Edit
                </button>
                <button type="button"
                  onClick={() => handleToggle(campaign._id, campaign.status)}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {campaign.status === 'active' ? '⏸️ Pause' : campaign.status === 'paused' ? '▶️ Resume' : campaign.status === 'completed' ? '🔄 Re-run' : '✅ Activate'}
                </button>
                <button type="button"
                  onClick={() => handleDelete(campaign._id)}
                  className="px-3 py-1 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // =====================================================
  // RENDER: POST CAMPAIGN TAB
  // =====================================================

  const renderPostCampaigns = () => {
    if (postCampaigns.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-3">📝</div>
          <p className="text-gray-500">No post campaigns yet</p>
          <button type="button"
            onClick={() => { setModalType('post'); setIsModalOpen(true); }}
            className="mt-3 btn-primary text-sm"
          >
            + Create Post Campaign
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {postCampaigns.map((campaign) => (
          <div key={campaign._id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">📝 {campaign.name}</h3>
                <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full ${getStatusClass(campaign.status)}`}>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
                <span className="ml-2 text-xs text-gray-500">
                  {campaign.channelPreference === 'email' ? '📧 Email' : '🔗 LinkedIn'}
                </span>
              </div>
            </div>

            <div className="mt-2 text-sm">
              <span className="text-gray-500">Post:</span>
              <span className="ml-1 text-gray-700 truncate block">{campaign.postUrl}</span>
            </div>

            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div>
                <span className="text-gray-500">Comments:</span>
                <span className="ml-1 text-gray-700">{campaign.stats?.commentsFetched || 0}</span>
              </div>
              <div>
                <span className="text-gray-500">Unique:</span>
                <span className="ml-1 text-gray-700">{campaign.stats?.uniqueCommenters || 0}</span>
              </div>
              <div>
                <span className="text-gray-500">Added:</span>
                <span className="ml-1 text-gray-700">{campaign.stats?.leadsAdded || 0}</span>
              </div>
              <div>
                <span className="text-gray-500">Daily Limit:</span>
                <span className="ml-1 text-gray-700">{campaign.dailyLimit}</span>
              </div>
            </div>

            <div className="mt-3 flex gap-2 justify-end">
              <button type="button"
                onClick={() => handlePostToggle(campaign._id, campaign.status)}
                className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {campaign.status === 'active' ? '⏸️ Pause' : campaign.status === 'paused' ? '▶️ Resume' : '✅ Activate'}
              </button>
              <button type="button"
                onClick={() => handlePostDelete(campaign._id)}
                className="px-3 py-1 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  // AI tab: show the create button while at least one channel slot is free
  // (one AI campaign per agent per channel — LinkedIn + Email)
  const hasFreeAiChannel =
    !aiCampaigns.some(c => (c.channel || 'linkedin') === 'linkedin') ||
    !aiCampaigns.some(c => (c.channel || 'linkedin') === 'email');

  // Show the header button only when it makes sense
  const showHeaderButton =
    activeTab === 'search' ||
    activeTab === 'post' ||
    (activeTab === 'ai' && hasFreeAiChannel);

  const openAiCreateModal = () => {
    const hasLinkedIn = aiCampaigns.some(c => (c.channel || 'linkedin') === 'linkedin');
    const firstFreeChannel = hasLinkedIn ? 'email' : 'linkedin';
    setAiFormData({ name: 'AI Campaign', dailyLimit: 10, channel: firstFreeChannel, targetLocations: [] });
    setIsAiModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Header row — create button only (no back button inside the agent form) */}
      <div className="flex items-center justify-end">
        {showHeaderButton && (
          <button
            type="button"
            onClick={() => {
              if (activeTab === 'ai') {
                openAiCreateModal();
              } else {
                setModalType(activeTab === 'search' ? 'search' : 'post');
                setIsModalOpen(true);
              }
            }}
            className="btn-primary text-sm"
          >
            {activeTab === 'ai'
              ? '+ New AI Campaign'
              : activeTab === 'search'
                ? '+ New Search Campaign'
                : '+ New Post Campaign'}
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-0">
          <button type="button"
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'ai'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            🤖 AI Campaign
          </button>
          <button type="button"
            onClick={() => setActiveTab('search')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'search'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            🔍 Search Campaigns
          </button>
          <button type="button"
            onClick={() => setActiveTab('post')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'post'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            📝 Post Campaigns
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'ai' && renderAiCampaign()}
      {activeTab === 'search' && renderSearchCampaigns()}
      {activeTab === 'post' && renderPostCampaigns()}

      {/* ===================================================== */}
      {/* AI CAMPAIGN — CREATE MODAL */}
      {/* ===================================================== */}
      <Modal usePortal
        isOpen={isAiModalOpen}
        onClose={() => { setIsAiModalOpen(false); resetAiForm(); }}
        title="Create AI Campaign"
        maxWidth="md"
      >
        {/* noValidate: the agent edit form wraps this component, and a stray
            implicit submission would bubble up and save/close the agent */}
        <form onSubmit={handleAiCreate} noValidate className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
            🤖 An AI campaign runs autonomously. It generates leads on its own using the
            agent's configuration. One per channel per agent (LinkedIn + Email), and it cannot be deleted.
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={aiFormData.name}
              onChange={(e) => handleAiFormChange('name', e.target.value)}
              className="input"
              placeholder="e.g., AI Outreach Campaign"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Channel *
            </label>
            <select
              value={aiFormData.channel}
              onChange={(e) => handleAiFormChange('channel', e.target.value)}
              className="input"
            >
              <option value="linkedin">🔗 LinkedIn</option>
              <option value="email">📧 Email</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              The channel the AI campaign uses to reach leads.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily Lead Target (1 – {aiFormData.channel === 'email' ? 100 : 30})
            </label>
            <input
              type="number"
              value={aiFormData.dailyLimit}
              onChange={(e) => handleAiFormChange('dailyLimit', e.target.value)}
              min="1"
              max={aiFormData.channel === 'email' ? 100 : 30}
              className="input"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Maximum leads the AI campaign can add to Meeting Maker per day.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target Countries
            </label>
            <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto">
              {locations.length === 0 ? (
                <p className="text-sm text-gray-500">Loading locations...</p>
              ) : (
                locations.map((loc) => {
                  const title = loc.title || loc.name;
                  return (
                    <label key={loc.id} className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(aiFormData.targetLocations || []).includes(title)}
                        onChange={() => handleAiLocationToggle(title)}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">{title}</span>
                    </label>
                  );
                })
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Leave empty to include people from all countries.
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button type="submit" className="flex-1 btn-primary">
              Create AI Campaign
            </button>
            <button
              type="button"
              onClick={() => { setIsAiModalOpen(false); resetAiForm(); }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* ===================================================== */}
      {/* AI CAMPAIGN — EDIT MODAL */}
      {/* ===================================================== */}
      <Modal usePortal
        isOpen={isAiEditModalOpen}
        onClose={() => { setIsAiEditModalOpen(false); setEditingAiCampaign(null); }}
        title="Edit AI Campaign"
        maxWidth="md"
      >
        <form onSubmit={handleAiEditSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={aiEditFormData.name}
              onChange={(e) => handleAiEditFormChange('name', e.target.value)}
              className="input"
              placeholder="e.g., AI Outreach Campaign"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Channel *
            </label>
            <select
              value={aiEditFormData.channel}
              onChange={(e) => handleAiEditFormChange('channel', e.target.value)}
              className="input"
            >
              <option value="linkedin">🔗 LinkedIn</option>
              <option value="email">📧 Email</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              The channel the AI campaign uses to reach leads.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily Lead Target (1 – {(aiEditFormData.channel || 'linkedin') === 'email' ? 100 : 30})
            </label>
            <input
              type="number"
              value={aiEditFormData.dailyLimit}
              onChange={(e) => handleAiEditFormChange('dailyLimit', e.target.value)}
              min="1"
              max={(aiEditFormData.channel || 'linkedin') === 'email' ? 100 : 30}
              className="input"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Maximum leads the AI campaign can add to Meeting Maker per day.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target Countries
            </label>
            <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto">
              {locations.length === 0 ? (
                <p className="text-sm text-gray-500">Loading locations...</p>
              ) : (
                locations.map((loc) => {
                  const title = loc.title || loc.name;
                  return (
                    <label key={loc.id} className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={(aiEditFormData.targetLocations || []).includes(title)}
                        onChange={() => handleAiEditLocationToggle(title)}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">{title}</span>
                    </label>
                  );
                })
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Leave empty to include people from all countries.
            </p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button type="submit" className="flex-1 btn-primary">
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setIsAiEditModalOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* ===================================================== */}
      {/* SEARCH CAMPAIGN MODAL */}
      {/* ===================================================== */}
      <Modal usePortal
        isOpen={isModalOpen && modalType === 'search'}
        onClose={() => { setIsModalOpen(false); resetSearchForm(); setEditingCampaign(null); }}
        title={editingCampaign ? 'Edit Search Campaign' : 'Create Search Campaign'}
        maxWidth="lg"
      >
        <form onSubmit={handleSearchSubmit} noValidate className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={searchFormData.name}
              onChange={(e) => handleSearchFormChange('name', e.target.value)}
              className="input"
              placeholder="e.g., SaaS Sales Leaders Q2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Channel *
            </label>
            <select
              value={searchFormData.channel}
              onChange={(e) => {
                const channel = e.target.value;
                handleSearchFormChange('channel', channel);
                handleSearchFormChange('dailyLimit', channel === 'email' ? 200 : 30);
              }}
              className="input"
            >
              <option value="linkedin">🔗 LinkedIn</option>
              <option value="email">📧 Email</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily Lead Limit
            </label>
            <input
              type="number"
              value={searchFormData.dailyLimit}
              onChange={(e) => handleSearchFormChange('dailyLimit', parseInt(e.target.value) || 0)}
              min="1"
              max={searchFormData.channel === 'email' ? 200 : 30}
              className="input"
            />
            <p className="text-xs text-gray-500 mt-1">
              {searchFormData.channel === 'email' ? 'Max 200 leads/day' : 'Max 30 leads/day'}
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Keywords (max 5)
            </label>
            <input
              type="text"
              value={searchFormData.keywords}
              onChange={(e) => handleSearchFormChange('keywords', e.target.value)}
              className="input"
              placeholder="e.g., sales director, VP of sales, head of growth"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate keywords with commas. Keywords are combined with <strong>OR</strong> —
              leads matching <em>any</em> of the keywords will be considered.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Locations
            </label>
            <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto">
              {locations.length === 0 ? (
                <p className="text-sm text-gray-500">Loading locations...</p>
              ) : (
                locations.map((loc) => (
                  <label key={loc.id} className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchFormData.locations.includes(loc.id)}
                      onChange={() => handleLocationToggle(loc.id)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{loc.title || loc.name}</span>
                  </label>
                ))
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">Select locations to target</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Industries
            </label>
            <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto">
              {industries.length === 0 ? (
                <p className="text-sm text-gray-500">Loading industries...</p>
              ) : (
                industries.map((ind) => (
                  <label key={ind.id} className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchFormData.industries.includes(ind.id)}
                      onChange={() => handleIndustryToggle(ind.id)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{ind.title || ind.name}</span>
                  </label>
                ))
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">Select industries to target</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Headcount
            </label>
            <div className="border border-gray-300 rounded-lg p-2 max-h-32 overflow-y-auto">
              {[
                { id: '1', label: 'Self-employed' },
                { id: '1-10', label: '1-10' },
                { id: '11-50', label: '11-50' },
                { id: '51-200', label: '51-200' },
                { id: '201-500', label: '201-500' },
                { id: '501-1000', label: '501-1,000' },
                { id: '1001-5000', label: '1,001-5,000' },
                { id: '5001-10000', label: '5,001-10,000' },
                { id: '10001+', label: '10,001+' }
              ].map((range) => (
                <label key={range.id} className="flex items-center gap-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={searchFormData.headcount.includes(range.id)}
                    onChange={() => handleHeadcountToggle(range.id)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{range.label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">Select headcount ranges to target. Leave empty for any size.</p>
            <p className="text-xs text-yellow-600 mt-1">
              ⚠️ Note: Headcount data may not be available for all companies. Leads without headcount data will still be added.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Connections
            </label>
            <input
              type="number"
              value={searchFormData.minConnections}
              onChange={(e) => handleSearchFormChange('minConnections', parseInt(e.target.value) || 0)}
              min="0"
              className="input"
              placeholder="e.g., 500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Only include leads with at least this many connections. Leave 0 for no filter.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Connection Degree
            </label>
            <select
              value={searchFormData.connectionDegree}
              onChange={(e) => handleSearchFormChange('connectionDegree', e.target.value)}
              className="input"
            >
              <option value="1">1st Degree (Already connected)</option>
              <option value="2">2nd Degree (Mutual connections)</option>
              <option value="3">3rd+ Degree</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              AI Confidence Threshold
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={searchFormData.minConfidence}
                onChange={(e) => handleSearchFormChange('minConfidence', parseFloat(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <span className="text-sm font-medium text-gray-700 min-w-[40px]">
                {searchFormData.minConfidence.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0 (Loose)</span>
              <span>1 (Strict)</span>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={searchFormData.openToWork}
                onChange={(e) => handleSearchFormChange('openToWork', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700">🎯 Filter by "Open to Work"</span>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">PREMIUM</span>
            </label>

            {searchFormData.openToWork && (
              <div className="mt-3 grid grid-cols-2 gap-2 ml-6 p-3 bg-gray-50 rounded-lg border border-gray-200">
                {['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote', 'Hybrid', 'On-site'].map((option) => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-100 rounded">
                    <input
                      type="checkbox"
                      checked={searchFormData.openToWorkOptions.includes(option)}
                      onChange={() => handleOpenToWorkOptionToggle(option)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
            <p className="text-xs text-gray-500 mt-1">Find candidates actively looking for opportunities</p>
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={searchFormData.hiring}
                onChange={(e) => handleSearchFormChange('hiring', e.target.checked)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-gray-700">🏢 Filter by "Hiring"</span>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">PREMIUM</span>
            </label>
            <p className="text-xs text-gray-500 mt-1">Find companies that are actively hiring</p>
          </div>

          {editingCampaign && (
            <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg p-2">
              ⚠️ Saving new search criteria restarts the search from the beginning — the
              pagination cursor and the empty-results counter are reset.
            </p>
          )}

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button type="submit" className="flex-1 btn-primary">
              {editingCampaign ? 'Save Changes' : 'Create Campaign'}
            </button>
            <button
              type="button"
              onClick={() => { setIsModalOpen(false); resetSearchForm(); setEditingCampaign(null); }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* ===================================================== */}
      {/* POST CAMPAIGN MODAL */}
      {/* ===================================================== */}
      <Modal usePortal
        isOpen={isModalOpen && modalType === 'post'}
        onClose={() => { setIsModalOpen(false); resetPostForm(); }}
        title="Create Post Campaign"
        maxWidth="lg"
      >
        <form onSubmit={handlePostSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name *
            </label>
            <input
              type="text"
              value={postFormData.name}
              onChange={(e) => setPostFormData({ ...postFormData, name: e.target.value })}
              className="input"
              placeholder="e.g., Viral AI Post - March 2025"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Channel Preference *
            </label>
            <select
              value={postFormData.channelPreference}
              onChange={(e) => setPostFormData({ ...postFormData, channelPreference: e.target.value })}
              className="input"
            >
              <option value="linkedin">🔗 LinkedIn</option>
              <option value="email">📧 Email</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">Select which channel to use for leads from this post campaign</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              LinkedIn Post URL *
            </label>
            <input
              type="url"
              value={postFormData.postUrl}
              onChange={(e) => setPostFormData({ ...postFormData, postUrl: e.target.value })}
              className="input"
              placeholder="https://www.linkedin.com/feed/update/urn:li:activity:123456789/"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Only public posts. We'll extract all unique commenters.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Daily Lead Limit
            </label>
            <input
              type="number"
              value={postFormData.dailyLimit}
              onChange={(e) => setPostFormData({ ...postFormData, dailyLimit: parseInt(e.target.value) || 0 })}
              min="1"
              max="500"
              className="input"
            />
            <p className="text-xs text-gray-500 mt-1">Maximum leads to add per day (1-500)</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-blue-800">💡 How Post Campaigns Work:</p>
            <ul className="mt-2 text-sm text-blue-700 list-disc list-inside space-y-1">
              <li>We fetch all comments from the LinkedIn post</li>
              <li>Extract unique commenters (no duplicates)</li>
              <li>Fetch their LinkedIn profiles</li>
              <li>Add them as leads (no AI filtering - they're already engaged!)</li>
            </ul>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button type="submit" className="flex-1 btn-primary">
              Create Post Campaign
            </button>
            <button
              type="button"
              onClick={() => { setIsModalOpen(false); resetPostForm(); }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}