import { api } from './api';

export const activityService = {
  /**
   * Fetch activity feed
   * @param {Object} params - Query parameters
   * @param {string} params.channel - 'linkedin' | 'email' | 'all' (default: 'all')
   * @param {string} params.direction - 'inbound' | 'outbound' | 'all' (default: 'all')
   * @param {string} params.timeRange - 'today' | 'yesterday' | 'last_3_days' | 'last_7_days' | 'last_30_days' (default: 'last_7_days')
   * @param {number} params.limit - Number of activities (default: 20, max: 100)
   * @param {string} params.cursor - ISO date string for pagination
   * @param {string} params.search - Search query for person name (optional)
   * @returns {Promise<Object>} Activity data with pagination
   */
  async fetchActivity(params = {}) {
    try {
      const {
        channel = 'all',
        direction = 'all',
        timeRange = 'last_7_days',
        limit = 20,
        cursor = null,
        search = ''
      } = params;

      const queryParams = new URLSearchParams();
      queryParams.append('channel', channel);
      queryParams.append('direction', direction);
      queryParams.append('timeRange', timeRange);
      queryParams.append('limit', limit.toString());
      if (cursor) {
        queryParams.append('cursor', cursor);
      }
      if (search && search.trim()) {
        queryParams.append('search', search.trim());
      }

      const response = await api.get(`/api/activity?${queryParams.toString()}`);
      
      return {
        success: true,
        data: response.data.data,
        error: null
      };
    } catch (error) {
      console.error('Error fetching activity:', error);
      return {
        success: false,
        data: null,
        error: error.response?.data?.error || 'Failed to fetch activity'
      };
    }
  },

  /**
   * Fetch activity counts by time range
   * @param {Object} params - Query parameters
   * @param {string} params.channel - 'linkedin' | 'email' | 'all' (default: 'all')
   * @param {string} params.direction - 'inbound' | 'outbound' | 'all' (default: 'all')
   * @returns {Promise<Object>} Activity counts
   */
  async fetchActivityCounts(params = {}) {
    try {
      const {
        channel = 'all',
        direction = 'all'
      } = params;

      const queryParams = new URLSearchParams();
      queryParams.append('channel', channel);
      queryParams.append('direction', direction);

      const response = await api.get(`/api/activity/counts?${queryParams.toString()}`);
      
      return {
        success: true,
        data: response.data.data,
        error: null
      };
    } catch (error) {
      console.error('Error fetching activity counts:', error);
      return {
        success: false,
        data: null,
        error: error.response?.data?.error || 'Failed to fetch activity counts'
      };
    }
  },

  /**
   * Fetch published LinkedIn posts (article engine, auto + manual)
   * @param {Object} params - Query parameters
   * @param {string} params.timeRange - Time range preset (default: 'last_7_days')
   * @param {number} params.limit - Number of activities (default: 20, max: 100)
   * @param {string} params.cursor - Keyset cursor for pagination
   * @returns {Promise<Object>} Activity data with pagination
   */
  async fetchPublishedPosts(params = {}) {
    try {
      const { timeRange = 'last_7_days', limit = 20, cursor = null } = params;

      const queryParams = new URLSearchParams();
      queryParams.append('timeRange', timeRange);
      queryParams.append('limit', limit.toString());
      if (cursor) {
        queryParams.append('cursor', cursor);
      }

      const response = await api.get(`/api/activity/posts?${queryParams.toString()}`);

      return {
        success: true,
        data: response.data.data,
        error: null
      };
    } catch (error) {
      console.error('Error fetching published posts:', error);
      return {
        success: false,
        data: null,
        error: error.response?.data?.error || 'Failed to fetch published posts'
      };
    }
  },

  /**
   * Fetch engagement activities (likes, comments, replies, connections)
   * @param {Object} params - Query parameters
   * @param {string} params.type - 'all' | 'like' | 'comment' | 'comment_reply' | 'connection_sent' | 'connection_accepted'
   * @param {string} params.timeRange - Time range preset (default: 'last_7_days')
   * @param {number} params.limit - Number of activities (default: 20, max: 100)
   * @param {string} params.cursor - Keyset cursor for pagination
   * @returns {Promise<Object>} Activity data with pagination
   */
  async fetchEngagement(params = {}) {
    try {
      const { type = 'all', timeRange = 'last_7_days', limit = 20, cursor = null } = params;

      const queryParams = new URLSearchParams();
      queryParams.append('type', type);
      queryParams.append('timeRange', timeRange);
      queryParams.append('limit', limit.toString());
      if (cursor) {
        queryParams.append('cursor', cursor);
      }

      const response = await api.get(`/api/activity/engagement?${queryParams.toString()}`);

      return {
        success: true,
        data: response.data.data,
        error: null
      };
    } catch (error) {
      console.error('Error fetching engagement activity:', error);
      return {
        success: false,
        data: null,
        error: error.response?.data?.error || 'Failed to fetch engagement activity'
      };
    }
  },

  /**
   * Build a clickable LinkedIn URL from a post identifier.
   * Handles: full https URLs, URNs (urn:li:activity:..., urn:li:share:...),
   * and bare numeric activity IDs (Unipile formats vary).
   * @param {Object} linkedin - The event's linkedin object
   * @returns {string|null} URL, or null if no identifier is present
   */
  getPostUrl(linkedin = {}) {
    const candidates = [linkedin.postUrl, linkedin.postUrn, linkedin.postId];

    for (const candidate of candidates) {
      if (!candidate || typeof candidate !== 'string') continue;
      const value = candidate.trim();
      if (!value) continue;

      // Already a full URL (share_url from Unipile)
      if (/^https?:\/\//i.test(value)) return value;

      // urn:li:share:<id> → feed/update form
      const shareMatch = value.match(/^urn:li:share:(.+)$/i);
      if (shareMatch) return `https://www.linkedin.com/feed/update/${shareMatch[1]}/`;

      // urn:li:activity:<id> → use the numeric id directly
      const activityMatch = value.match(/^urn:li:activity:(.+)$/i);
      if (activityMatch) return `https://www.linkedin.com/feed/update/${activityMatch[1]}/`;

      // Bare numeric activity id
      if (/^\d{5,}$/.test(value)) return `https://www.linkedin.com/feed/update/${value}/`;
    }

    return null;
  },

  /**
   * Get icon for an engagement activity type
   * @param {string} type - Engagement activity type
   * @returns {string} Icon emoji
   */
  getEngagementIcon(type) {
    return {
      published_post: '📝',
      like: '👍',
      comment: '💬',
      comment_reply: '↩️',
      connection_sent: '📤',
      connection_accepted: '🤝'
    }[type] || '📌';
  },

  /**
   * Get human label for an engagement activity type
   * @param {string} type - Engagement activity type
   * @returns {string} Label
   */
  getEngagementLabel(type) {
    return {
      published_post: 'Published a post',
      like: 'Liked a post',
      comment: 'Commented on a post',
      comment_reply: 'Replied to a comment',
      connection_sent: 'Sent a connection request',
      connection_accepted: 'Connection accepted'
    }[type] || type;
  },

  /**
   * Get human label for an engagement activity source
   * @param {string} kind - source.kind value
   * @returns {string} Label
   */
  getEngagementSourceLabel(kind) {
    return {
      auto_publish: 'Auto-published',
      manual_publish: 'Manual publish',
      keyword_campaign: 'Keyword Campaign',
      influencer_campaign: 'Influencer Campaign',
      comment_reply_campaign: 'Comment Reply',
      boost: 'Boost',
      invite_sent: 'Connection',
      invite_accepted: 'Connection',
      inbound_accepted: 'Inbound request'
    }[kind] || null;
  },

  /**
   * Get relative time string (e.g., "2 min ago", "3 hours ago", "Yesterday")
   * @param {Date} date - The date to format
   * @returns {string} Relative time string
   */
  getRelativeTime(date) {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffDay === 0) {
      if (diffHour === 0) {
        if (diffMin === 0) {
          return 'Just now';
        }
        return `${diffMin} min ago`;
      }
      return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    } else if (diffDay === 1) {
      return 'Yesterday';
    } else if (diffDay < 7) {
      return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    } else {
      return new Date(date).toLocaleDateString();
    }
  },

  /**
   * Format date for display (full date + time)
   * @param {Date} date - The date to format
   * @returns {string} Formatted date string
   */
  formatFullDate(date) {
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  },

  /**
   * Truncate message for preview
   * @param {string} message - The message to truncate
   * @param {number} maxLength - Maximum length (default: 120)
   * @returns {string} Truncated message
   */
  truncateMessage(message, maxLength = 120) {
    if (!message) return '';
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  },

  /**
   * Get message direction icon
   * @param {string} direction - 'inbound' | 'outbound'
   * @returns {string} Icon emoji
   */
  getDirectionIcon(direction) {
    return direction === 'inbound' ? '📥' : '📤';
  },

  /**
   * Get message direction color
   * @param {string} direction - 'inbound' | 'outbound'
   * @returns {string} Color class
   */
  getDirectionColor(direction) {
    return direction === 'inbound' ? 'text-green-600 bg-green-50 border-green-200' : 'text-blue-600 bg-blue-50 border-blue-200';
  },

  /**
   * Get channel icon
   * @param {string} channel - 'linkedin' | 'email'
   * @returns {string} Icon emoji
   */
  getChannelIcon(channel) {
    return channel === 'linkedin' ? '🔗' : '📧';
  },

  /**
   * Get channel label
   * @param {string} channel - 'linkedin' | 'email'
   * @returns {string} Channel label
   */
  getChannelLabel(channel) {
    return channel === 'linkedin' ? 'LinkedIn' : 'Email';
  },

  /**
   * Group activities by date
   * @param {Array} activities - Array of activity objects
   * @returns {Object} Grouped activities by date key
   */
  groupActivitiesByDate(activities) {
    const groups = {};

    activities.forEach(activity => {
      const dateKey = activity.dateKey || new Date(activity.sentAt).toISOString().split('T')[0];

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(activity);
    });

    // Sort groups by date (newest first)
    const sortedKeys = Object.keys(groups).sort((a, b) => b.localeCompare(a));
    const sortedGroups = {};
    sortedKeys.forEach(key => {
      sortedGroups[key] = groups[key];
    });

    return sortedGroups;
  },

  /**
   * Get label for a date group
   * @param {string} dateKey - Date string (YYYY-MM-DD)
   * @returns {string} Group label
   */
  getGroupLabel(dateKey) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString().split('T')[0];

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (dateKey === todayStr) {
      return 'Today';
    } else if (dateKey === yesterdayStr) {
      return 'Yesterday';
    } else {
      const date = new Date(dateKey);
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
    }
  }
};