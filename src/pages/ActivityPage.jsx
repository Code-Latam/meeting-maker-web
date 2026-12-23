import React, { useState } from 'react';
import { ActivityTab } from '../components/Activity/ActivityTab';
import { PostsTab } from '../components/Activity/PostsTab';
import { EngagementTab } from '../components/Activity/EngagementTab';
import { ConversionsTab } from '../components/Tabs/ConversionsTab';
import { MessagesApprovalTab } from '../components/Activity/MessagesApprovalTab';

export function ActivityPage() {
  const [tab, setTab] = useState('activity');

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-0">
          <button
            onClick={() => setTab('activity')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'activity'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Activity
          </button>
          <button
            onClick={() => setTab('posts')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'posts'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Posts
          </button>
          <button
            onClick={() => setTab('engagement')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'engagement'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Engagement
          </button>
          <button
            onClick={() => setTab('conversions')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'conversions'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Conversions
          </button>
          <button
            onClick={() => setTab('approvals')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              tab === 'approvals'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Messages Approval
          </button>
        </div>
      </div>

      {/* Content */}
      {tab === 'activity' && <ActivityTab />}
      {tab === 'posts' && <PostsTab />}
      {tab === 'engagement' && <EngagementTab />}
      {tab === 'conversions' && <ConversionsTab />}
      {tab === 'approvals' && <MessagesApprovalTab />}
    </div>
  );
}
