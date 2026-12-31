import React from 'react';
import { useAuthStore } from '../../store';
import { LeadGenCampaignsTab } from './LeadGenCampaignsTab';
import { MarketingCampaignsTab } from './MarketingCampaignsTab';

// Roles that never get campaigns (same rule as AgentCard / ManageCampaignsPage).
const CAMPAIGN_EXCLUDED_ROLES = ['Content Manager', 'Customer Service Representative'];

// Campaign management embedded inside the agent edit form. Picks the campaign
// screen by agent role, mirroring the gating used by the standalone pages.
export function AgentCampaignsPanel({ agent, agentId }) {
  const { client } = useAuthStore();
  const isPremium = client?.plan === 'premium';

  if (!agentId) {
    return (
      <p className="text-sm text-gray-500">
        Create the agent first (General tab), then reopen it to manage campaigns.
      </p>
    );
  }

  if (!isPremium || CAMPAIGN_EXCLUDED_ROLES.includes(agent?.role)) {
    return (
      <p className="text-sm text-gray-500">
        Campaigns are not available for this agent.
      </p>
    );
  }

  return agent?.role === 'Marketing Manager' ? (
    <MarketingCampaignsTab agentId={agentId} />
  ) : (
    <LeadGenCampaignsTab agentId={agentId} />
  );
}