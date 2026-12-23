import React from 'react';
import { activityService } from '../../services/activity';

export function ActivityEventCard({ activity }) {
  const {
    type,
    text,
    occurredAt,
    linkedin = {},
    source = {}
  } = activity;

  const icon = activityService.getEngagementIcon(type);
  const label = activityService.getEngagementLabel(type);
  const time = activityService.getRelativeTime(occurredAt);
  const sourceLabel = activityService.getEngagementSourceLabel(source.kind);
  const postTitle = linkedin.postTitle || null;

  const isConnection = type === 'connection_sent' || type === 'connection_accepted';
  const fullName = linkedin.fullName || null;

  // Body text depends on event type
  let body = null;
  if (isConnection) {
    body = fullName
      ? type === 'connection_accepted'
        ? `🤝 Connected with ${fullName}`
        : `Sent a connection request to ${fullName}`
      : null;
  } else if (text) {
    body = activityService.truncateMessage(text, 300);
  }

  const titleFor = postTitle ? activityService.truncateMessage(postTitle, 120) : null;

  const profileUrl = linkedin.profileUrl
    || (linkedin.publicId ? `https://www.linkedin.com/in/${linkedin.publicId}/` : null);

  // Build a clickable URL from postUrl / postUrn / postId (handles URNs + bare ids)
  const postLink = activityService.getPostUrl(linkedin);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-2">
      {/* Header row: icon + label + time */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-lg leading-none">{icon}</span>
          <span className="text-sm font-medium text-gray-800 truncate">{label}</span>
        </div>
        <span className="text-xs text-gray-400 whitespace-nowrap" title={activityService.formatFullDate(occurredAt)}>
          {time}
        </span>
      </div>

      {/* Post title (article title for published posts / post excerpt for engagements) */}
      {titleFor && (
        <p className="text-sm font-medium text-gray-800 leading-snug">
          {titleFor}
        </p>
      )}

      {/* Body */}
      {body && (
        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap break-words">
          {body}
        </p>
      )}

      {/* Footer row: source badge + link */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {sourceLabel && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
            {sourceLabel}
          </span>
        )}
        {postLink && (
          <a
            href={postLink}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            🔗 View post on LinkedIn →
          </a>
        )}
        {!postLink && (linkedin.postUrn || linkedin.postId) && (
          <code className="text-xs text-gray-400 truncate max-w-[220px]" title={linkedin.postUrn || linkedin.postId}>
            {linkedin.postUrn || linkedin.postId}
          </code>
        )}
        {!postLink && profileUrl && (
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            View profile →
          </a>
        )}
      </div>
    </div>
  );
}