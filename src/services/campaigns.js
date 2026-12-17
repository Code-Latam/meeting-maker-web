import { api } from './api';

export const campaignsService = {
  // =====================================================
  // SEARCH CAMPAIGNS (Lead Generation)
  // =====================================================

  async getSearchCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/campaigns/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch campaigns'
      };
    }
  },

  async createSearchCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/campaigns', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create campaign'
      };
    }
  },

  async updateSearchCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/campaigns/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update campaign'
      };
    }
  },

  async deleteSearchCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/campaigns/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete campaign'
      };
    }
  },

  // =====================================================
  // POST CAMPAIGNS
  // =====================================================

  async getPostCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/post-campaigns/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch post campaigns'
      };
    }
  },

  async createPostCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/post-campaigns', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create post campaign'
      };
    }
  },

  async updatePostCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/post-campaigns/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update post campaign'
      };
    }
  },

  async deletePostCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/post-campaigns/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete post campaign'
      };
    }
  },

  // =====================================================
  // AI CAMPAIGNS (one per agent — cannot be deleted)
  // =====================================================

  async getAiCampaign(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/ai-campaigns/agent/${agentId}`);
      // Backend returns { campaigns: [...] } (one per channel) plus legacy { campaign }
      const campaigns = Array.isArray(response.data.campaigns)
        ? response.data.campaigns
        : (response.data.campaign ? [response.data.campaign] : []);
      return { success: true, campaigns };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch AI campaign'
      };
    }
  },

  async createAiCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/ai-campaigns', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create AI campaign'
      };
    }
  },

  async updateAiCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/ai-campaigns/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update AI campaign'
      };
    }
  },

  // NOTE: No deleteAiCampaign — AI campaigns cannot be deleted by design.

  // =====================================================
  // KEYWORD ENGAGEMENT CAMPAIGNS (Marketing)
  // =====================================================

  async getKeywordCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/keyword-engagement/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch keyword campaigns'
      };
    }
  },

  async createKeywordCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/keyword-engagement', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create keyword campaign'
      };
    }
  },

  async updateKeywordCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/keyword-engagement/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update keyword campaign'
      };
    }
  },

  async deleteKeywordCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/keyword-engagement/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete keyword campaign'
      };
    }
  },

  // =====================================================
  // INFLUENCER ENGAGEMENT CAMPAIGNS (Marketing)
  // =====================================================

  async getInfluencerCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/influencer-engagement/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch influencer campaigns'
      };
    }
  },

  async createInfluencerCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/influencer-engagement', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create influencer campaign'
      };
    }
  },

  async updateInfluencerCampaign(id, data) {
    try {
      const response = await api.put(`/lead-campaigns/influencer-engagement/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update influencer campaign'
      };
    }
  },

  async deleteInfluencerCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/influencer-engagement/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete influencer campaign'
      };
    }
  },

  // =====================================================
  // COMMENT REPLY CAMPAIGNS (Marketing)
  // =====================================================

  async getCommentReplyCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/comment-reply/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch comment reply campaigns'
      };
    }
  },

  async createCommentReplyCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/comment-reply', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create comment reply campaign'
      };
    }
  },

  async updateCommentReplyCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/comment-reply/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update comment reply campaign'
      };
    }
  },

  async deleteCommentReplyCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/comment-reply/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete comment reply campaign'
      };
    }
  },

  // =====================================================
  // MARKET CONNECTIONS CAMPAIGNS (Message to First Connections)
  // =====================================================

  async getMarketConnectionsCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/market-connections/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch market connections campaigns'
      };
    }
  },

  async createMarketConnectionsCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/market-connections', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create market connections campaign'
      };
    }
  },

  async updateMarketConnectionsCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/market-connections/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update market connections campaign'
      };
    }
  },

  async deleteMarketConnectionsCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/market-connections/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete market connections campaign'
      };
    }
  },

  // =====================================================
  // MARKET EMAIL CAMPAIGNS (Message to People with Emails — cross-client)
  // =====================================================

  async getMarketEmailCampaigns(agentId) {
    try {
      const response = await api.get(`/lead-campaigns/market-email/agent/${agentId}`);
      return { success: true, campaigns: response.data.campaigns || [] };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch market email campaigns'
      };
    }
  },

  async createMarketEmailCampaign(data) {
    try {
      const response = await api.post('/lead-campaigns/market-email', data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to create market email campaign'
      };
    }
  },

  async updateMarketEmailCampaign(id, data) {
    try {
      const response = await api.patch(`/lead-campaigns/market-email/${id}`, data);
      return { success: true, campaign: response.data.campaign };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update market email campaign'
      };
    }
  },

  async deleteMarketEmailCampaign(id) {
    try {
      await api.delete(`/lead-campaigns/market-email/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete market email campaign'
      };
    }
  },

  // Send a message to selected deal contacts (LinkedIn or Email)
  async sendToDealContacts(data) {
    try {
      const response = await api.post('/lead-campaigns/send-to-deal-contacts', data);
      return { success: true, ...response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to send messages'
      };
    }
  },

  // =====================================================
  // FIND INFLUENCERS (Marketing)
  // =====================================================

  async findInfluencers(data) {
    try {
      console.log('🔍 Finding influencers with data:', data);

      const response = await api.post('/lead-campaigns/marketing/find-influencers', data, {
        timeout: 120000 // 120 seconds (2 minutes)
      });

      console.log('📥 Response status:', response.status);
      console.log('📥 Response data:', response.data);

      let influencers = [];
      if (response.data.influencers && Array.isArray(response.data.influencers)) {
        influencers = response.data.influencers;
      } else if (response.data.data && Array.isArray(response.data.data)) {
        influencers = response.data.data;
      } else if (Array.isArray(response.data)) {
        influencers = response.data;
      } else if (response.data.success && response.data.influencers) {
        influencers = response.data.influencers;
      }

      console.log('📊 Extracted influencers:', influencers.length);

      return {
        success: true,
        influencers: influencers
      };
    } catch (error) {
      console.error('❌ Error finding influencers:', error);

      let errorMessage = 'Failed to find influencers';
      if (error.code === 'ECONNABORTED') {
        errorMessage = 'Request timed out. The search is taking longer than expected. Please try again.';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      return {
        success: false,
        error: errorMessage
      };
    }
  },

  // =====================================================
  // SEARCH PARAMETERS (Locations, Industries)
  // =====================================================

  async getSearchParameters() {
    try {
      const response = await api.get('/lead-campaigns/search-parameters');
      return {
        success: true,
        locations: response.data.locations || [],
        industries: response.data.industries || []
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch search parameters'
      };
    }
  }
};