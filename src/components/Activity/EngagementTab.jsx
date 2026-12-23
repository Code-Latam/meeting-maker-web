import React, { useState, useEffect, useCallback, useRef } from 'react';
import { activityService } from '../../services/activity';
import { useUIStore } from '../../store';
import { ActivityFilters } from './ActivityFilters';
import { ActivitySkeleton } from './ActivitySkeleton';
import { ActivityEventCard } from './ActivityEventCard';

const TYPE_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'like', label: '👍 Likes' },
  { value: 'comment', label: '💬 Comments' },
  { value: 'comment_reply', label: '↩️ Replies' },
  { value: 'connections', label: '🤝 Connections' }
];

// 'connections' is a UI-only group — the backend accepts comma-separated types
const TYPE_PARAM = {
  connections: 'connection_sent,connection_accepted'
};

export function EngagementTab() {
  const { showToast } = useUIStore();
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activities, setActivities] = useState([]);
  const [groupedActivities, setGroupedActivities] = useState({});
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);

  // Filters
  const [timeRange, setTimeRange] = useState('last_7_days');
  const [type, setType] = useState('all');

  const initialLoadDone = useRef(false);

  // ============================================================
  // LOAD ENGAGEMENT
  // ============================================================

  const loadEngagement = useCallback(async (cursor = null, append = false) => {
    if (append && cursor) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    try {
      const result = await activityService.fetchEngagement({
        type: TYPE_PARAM[type] || type,
        timeRange,
        limit: 40,
        cursor: cursor || null
      });

      if (result.success && result.data) {
        const newEvents = result.data.activities || [];
        const hasMoreData = result.data.pagination?.hasMore || false;
        const nextCursorData = result.data.pagination?.nextCursor || null;

        if (append) {
          setActivities(prev => [...prev, ...newEvents]);
        } else {
          setActivities(newEvents);
        }

        setHasMore(hasMoreData);
        setNextCursor(nextCursorData);
      } else {
        showToast(result.error || 'Failed to load engagement activity', 'error');
      }
    } catch (error) {
      console.error('Error loading engagement activity:', error);
      showToast('Failed to load engagement activity', 'error');
    } finally {
      if (append && cursor) {
        setLoadingMore(false);
      } else {
        setLoading(false);
      }
    }
  }, [type, timeRange, showToast]);

  // ============================================================
  // INITIAL LOAD + FILTER CHANGES
  // ============================================================

  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      loadEngagement();
      return;
    }
    setActivities([]);
    setHasMore(false);
    setNextCursor(null);
    loadEngagement();
  }, [type, timeRange]);

  // ============================================================
  // GROUP BY DATE
  // ============================================================

  useEffect(() => {
    if (activities.length > 0) {
      setGroupedActivities(activityService.groupActivitiesByDate(activities));
    } else {
      setGroupedActivities({});
    }
  }, [activities]);

  // ============================================================
  // RENDER
  // ============================================================

  const handleLoadMore = () => {
    if (hasMore && nextCursor && !loadingMore) {
      loadEngagement(nextCursor, true);
    }
  };

  const hasEvents = Object.keys(groupedActivities).length > 0;

  if (loading && !initialLoadDone.current) {
    return (
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800">💬 Engagement</h2>
          <p className="text-sm text-gray-500 mt-1">
            Likes, comments and connections on LinkedIn
          </p>
        </div>
        <ActivitySkeleton count={4} />
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">💬 Engagement</h2>
        <p className="text-sm text-gray-500 mt-1">
          Likes, comments, replies and connections from your campaigns and Boost
        </p>
      </div>

      {/* Type segmented filter */}
      <div className="flex flex-wrap gap-1.5">
        {TYPE_FILTERS.map((t) => (
          <button
            key={t.value}
            onClick={() => setType(t.value)}
            className={`px-3 py-1.5 text-xs sm:text-sm rounded-full transition-colors min-h-[36px] ${
              type === t.value
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Time range filters */}
      <ActivityFilters
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        showDirection={false}
        showChannel={false}
        showSearch={false}
      />

      {/* Results count */}
      {!loading && (
        <div className="text-xs text-gray-400">
          {activities.length} engagement event{activities.length !== 1 ? 's' : ''} found
        </div>
      )}

      {/* Feed */}
      {loading ? (
        <ActivitySkeleton count={3} />
      ) : hasEvents ? (
        <div className="space-y-4">
          {Object.entries(groupedActivities).map(([dateKey, group]) => (
            <div key={dateKey} className="space-y-2">
              <div className="px-3 py-2 bg-gray-50 rounded-lg">
                <span className="text-sm font-semibold text-gray-700">
                  {group[0]?.dateLabel || activityService.getGroupLabel(dateKey)}
                </span>
                <span className="text-xs text-gray-400 ml-2">({group.length})</span>
              </div>
              <div className="space-y-3 pl-1">
                {group.map((event) => (
                  <ActivityEventCard key={event.id} activity={event} />
                ))}
              </div>
            </div>
          ))}

          {/* Load More */}
          {hasMore && (
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="w-full py-3 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loadingMore ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block w-4 h-4 border-2 border-gray-300 border-t-primary-600 rounded-full animate-spin"></span>
                  Loading...
                </span>
              ) : (
                'Load More Events →'
              )}
            </button>
          )}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-gray-500 font-medium">No Engagement Found</p>
          <p className="text-sm text-gray-400 mt-1">
            No likes, comments or connections in this time period
          </p>
        </div>
      )}
    </div>
  );
}