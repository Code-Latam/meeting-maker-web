// src/components/AgentCard.js

import React from 'react';
import { useNavigate } from 'react-router-dom';

export function AgentCard({ agent, onEdit, onDelete, isSelected, linkedinCount = 0, emailCount = 0, articleCount = 0, enterDelay = 0 }) {
  const navigate = useNavigate();

  const isContentManager = agent.role === 'Content Manager';
  const isCSR = agent.role === 'Customer Service Representative';
  const isMarketingManager = agent.role === 'Marketing Manager';

  // Category background image: agent.role === AgentCategory.name, so the
  // image is resolved from the category alone. Missing files simply don't
  // render (CSS background fallback) — the card keeps its current look.
  const slugify = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  const bgImage = agent.cardImage || (agent.role ? `images/agents/${slugify(agent.role)}.png` : '');

  const getStatusColor = (isActive) => {
    return isActive
      ? 'bg-green-500/20 text-green-300 border border-green-400/30 backdrop-blur-sm'
      : 'bg-white/10 text-gray-300 border border-white/20 backdrop-blur-sm';
  };

  const handleViewPersons = (e) => {
    e.stopPropagation();
    navigate(`/agents/${agent._id}/persons`);
  };

  const handleBlogSettings = (e) => {
    e.stopPropagation();
    navigate('/blog');
  };

  const showPersonsBtn = !isContentManager;
  const showBlogBtn = isContentManager;

  // Render badges (LinkedIn/Email or Article) - hidden for Marketing Manager and CSR
  const renderBadges = () => {
    // Exclude Marketing Manager and Customer Service Representative
    if (isMarketingManager || isCSR) {
      return null;
    }

    if (isContentManager) {
      const isLow = articleCount < 5;
      return (
        <div className="mt-2 flex gap-1">
          <span className={`inline-block px-2 py-0.5 text-xs rounded-full border border-white/10 backdrop-blur-sm ${isLow ? 'bg-yellow-500/20 text-yellow-300' : 'bg-green-500/20 text-green-300'}`}>
            {isLow ? `⚠️ Low Articles (${articleCount})` : `✅ ${articleCount} articles published`}
          </span>
        </div>
      );
    }

    const linkedinLow = linkedinCount < 50;
    const emailLow = emailCount < 50;
    return (
      <div className="mt-2 flex flex-wrap gap-1">
        <span className={`inline-block px-2 py-0.5 text-xs rounded-full border border-white/10 backdrop-blur-sm ${linkedinLow ? 'bg-yellow-500/20 text-yellow-300' : 'bg-green-500/20 text-green-300'}`}>
          {linkedinLow ? `⚠️ Low LinkedIn (${linkedinCount})` : `✅ LinkedIn: ${linkedinCount}`}
        </span>
        <span className={`inline-block px-2 py-0.5 text-xs rounded-full border border-white/10 backdrop-blur-sm ${emailLow ? 'bg-yellow-500/20 text-yellow-300' : 'bg-green-500/20 text-green-300'}`}>
          {emailLow ? `⚠️ Low Email (${emailCount})` : `✅ Email: ${emailCount}`}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-xl h-56 bg-gray-900 cursor-pointer shadow-lg shadow-black/20 transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5 ${
        isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : ''
      }`}
      style={{
        animation: `cardFlyIn 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${enterDelay}ms both`,
      }}
      onClick={() => onEdit(agent)}
    >
      <style>{`
        @keyframes cardFlyIn {
          from { opacity: 0; transform: translateY(64px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      {bgImage && (
        <div
          className="absolute inset-0 pointer-events-none transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url(/${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-base lg:text-lg font-bold text-white drop-shadow truncate">
            {agent.name || 'Unnamed Agent'}
          </h3>
          {agent.role && (
            <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-white/15 text-white/90 border border-white/20 backdrop-blur-sm rounded-full">
              {agent.role}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 ml-2">
          <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(agent.isActive)}`}>
            {agent.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      {renderBadges()}

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-gray-300/80">
          {agent.createdAt && (
            <span>Created: {new Date(agent.createdAt).toLocaleDateString()}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {showBlogBtn && (
            <button
              onClick={handleBlogSettings}
              className="p-1.5 text-white/70 hover:text-purple-300 hover:bg-white/10 transition-colors rounded-lg"
              title="Blog Settings"
            >
              📝
            </button>
          )}
          {showPersonsBtn && (
            <button
              onClick={handleViewPersons}
              className="p-1.5 text-white/70 hover:text-blue-300 hover:bg-white/10 transition-colors rounded-lg"
              title="View assigned persons"
            >
              👥
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(agent);
            }}
            className="p-1.5 text-white/70 hover:text-red-300 hover:bg-white/10 transition-colors rounded-lg"
            aria-label="Delete agent"
          >
            🗑️
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}