import React from 'react';
import { useNavigate } from 'react-router-dom';

export function HelpPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white min-h-screen shadow-lg">
        {/* Header */}
        <div className="bg-primary-600 text-white p-5 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Meeting Maker Guide</h1>
              <p className="text-sm opacity-90">Complete instructions for setting up and using your AI outreach assistant</p>
            </div>
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors text-sm"
            >
              ← Back
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* What is Meeting Maker? */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              What is Meeting Maker? <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Astrolab AI</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Meeting Maker (Astrolab Meeting Maker) is an AI-powered platform that leverages AI to manage all your outbound and inbound LinkedIn activity AND email outreach.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Create AI agents for multiple roles: BDR, CSR, Marketing Manager, SEO Manager, SDR, Recruiter, Researcher, and more.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Assign people or let campaigns find leads automatically with AI qualification.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Agents connect, message, follow up intelligently, and guide leads toward your goal (meeting, subscription, email capture) across both LinkedIn and email channels.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Track everything in dashboards and detailed people lists with state filters.
              </li>
            </ul>
          </section>

          {/* Getting Started */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">Getting Started</h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Create your account at <a href="https://www.meetingmaker.tech" target="_blank" className="text-primary-600 hover:underline">www.meetingmaker.tech</a> → Login → Register.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                When you first sign up on the subscription page, you are asked for a client name, email, password, your website, the goal for your agents, and the fulfilment link for that goal. Four agents are created automatically: Business Development Representative, Marketing Manager, Customer Service Representative, and SEO Manager.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                If you supplied your website URL and the goal and fulfilment link during subscription, your four agents are ready to use and the conversation mode is set to Converse Until Meeting.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                If you did not supply your website URL and/or fulfilment link during subscription, finish the configuration of your agents. Meeting Maker will continuously give notifications in the top bar about any setup task still to be completed.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Log into the Meeting Maker web app using your credentials.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The app is fully responsive and works on both desktop and mobile devices.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Navigate using the sidebar (desktop) or bottom navigation (mobile).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Make sure you are logged into LinkedIn in the same browser for LinkedIn features to work.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Verify that the LinkedIn connection indicator shows "Connected" in the app.
              </li>
            </ul>
          </section>

          {/* Company Info */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Company Info <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Base for personas & services</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                If you did not supply your website URL during subscription, or you are not sure if the system read the information on your website, make sure you give Meeting Maker a proper description of your company and services.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to your <strong>Agents</strong> dashboard and click on the <strong>"Company Info"</strong> button.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You have two options: add the information using your website data or add the information manually.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Please remember to click <strong>Confirm and Store Data</strong> to make all of this information available to your agents.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                This company information serves as the base for setting up your agents' personas and services, and is used in all of their conversations with your prospects.
              </li>
            </ul>
          </section>

          {/* Creating Your First Agent */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Creating Your First Agent <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Persona & goals</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to the <strong>Agents</strong> tab in the main navigation.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>Create Agent</strong>.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Enter a clear name for your agent (e.g., "BDR - ABC Corp"). You can keep the pre-assigned name or change it to something that better reflects your business needs.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Select a role: BDR, CSR, Marketing Manager, SEO Manager, SDR, Recruiter, Researcher, or other available roles.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Important:</strong> You can let the agent handle two types of funnels, each with their own connection and message limits — LinkedIn and Email. Configure limits separately for each channel based on your account standing and outreach strategy.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Persona (critical):</strong> Describe who you are, what your company does, the problem you solve, and how you help customers. Include pricing or value props. More detail = better AI performance. You can use the <strong>"Generate Persona"</strong> button to auto-generate this; the persona will be different for each agent type because each role has a distinct function.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Goal(s):</strong> Define primary goal (Book Meeting, Generate Subscription, Collect Email, or Custom). Add your calendar link (Calendly, etc.) or subscription link. You can also define a fallback goal (e.g., primary = meeting, fallback = newsletter signup).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Services:</strong> Add each service individually using the "+" button. Be specific: who it's for and what problem it solves. The agent uses this in conversations. You can use the <strong>"Generate Services"</strong> button to analyze your website and auto-generate these, tailored to each agent's role.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Allowed / disallowed actions:</strong> Optional — adjust later if needed.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Daily limits:</strong>
                <ul className="mt-2 ml-4 space-y-1 list-disc">
                  <li><strong>LinkedIn:</strong> New accounts → 15 connections / 60 messages. Established accounts (2000+ connections) → 20+ connections / 100+ messages.</li>
                  <li><strong>Email:</strong> Set limits between 50 and 200 messages per day. Start with 50 messages per day and increase gradually as your email infrastructure warms up.</li>
                </ul>
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Fulfilment link (critical):</strong> Without it, your agents will not know what link to share when a prospect has fulfilled the goal. For BDR and CSR agents, set a fulfilment link related to the outreach goal (e.g., scheduling calls/meetings or a subscription link). For Marketing Manager and SEO Manager agents, set a marketing-related link, such as a Follow Me link (typically your LinkedIn profile URL or your company website).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Tone & Follow-ups:</strong> Select professional (recommended) or casual. Set number of follow-ups (2-4 recommended, max 4) and the period between follow-ups.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>Save</strong> to activate the agent. Repeat this process for all four agents before they can begin working.
              </li>
            </ul>
          </section>

          {/* Types of Agents */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">Types of Agents</h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>BDR (Business Development Representative):</strong> Focuses on prospecting, lead qualification, and driving sales conversations. The BDR persona is persuasive and proactive, tailored to initiating new business relationships.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>CSR (Customer Service Representative):</strong> Handles inbound conversations end to end and works with warmer leads.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Marketing Manager:</strong> Builds brand awareness and engagement through marketing campaigns (Keyword Search, Influencer Following, Comment Reply, Message to Connections, Message to Deal Contacts).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>SEO Manager:</strong> Automatically creates blog articles on your website and publishes daily LinkedIn posts to build authority and improve search/AI visibility.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>SDR (Sales Development Representative):</strong> Starts conversations, qualifies leads, moves prospects toward goal.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Recruiter:</strong> Optimized for talent sourcing and candidate engagement.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Researcher:</strong> Gathers information, qualifies prospects based on deep criteria, and feeds intelligence back to your team.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Additional roles available depending on your subscription.
              </li>
            </ul>
          </section>

          {/* Channel Settings */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Agent Channel Settings <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">LinkedIn & Email</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Each agent has two channel settings tabs: the <strong>LinkedIn Channel</strong> tab and the <strong>Email Channel</strong> tab.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Profile Engagement:</strong> When enabled, the agent visits the prospect's profile and likes and comments with AI on their latest post when sending a connection request.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Daily Rate Limits:</strong> Set the maximum number of connections requested and messages sent per day. Stay within LinkedIn limits — if you exceed them, Meeting Maker will automatically back off for one day.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Conversation Strategy:</strong> Choose between <strong>Converse Until Meeting</strong> (the agent converses until a meeting is arranged) and <strong>Limit to First N Messages</strong> (the agent stops after the first N messages, and you take over the conversation yourself).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Human approval:</strong> Optionally set the agent to require human approval before sending any message. Approve messages in the Messages Approval tab of the Activity area.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Templated follow-ups:</strong> Use a fixed message sequence instead of AI-generated follow-ups. The first template message is the opening; the rest are sent only while the prospect doesn't answer.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The options for the Email channel are similar, but differ slightly due to the different nature of email.
              </li>
            </ul>
          </section>

          {/* Assigning People to Agents */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Assigning People to Agents <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">3 methods + Campaign AI</span>
            </h2>

            <h3 className="text-base font-semibold text-primary-700 mt-4 mb-2">1. Individually</h3>
            <ul className="space-y-2 mb-4">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to a LinkedIn profile page.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Use the "Add to Meeting Maker" option to assign the person to an agent.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Choose an agent and a group (or create a new group).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The person will appear in the agent's persons list.
              </li>
            </ul>

            <h3 className="text-base font-semibold text-primary-700 mt-4 mb-2">2. Using LinkedIn Lists (bulk export)</h3>
            <ul className="space-y-2 mb-4">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Use LinkedIn search filters (people, posts, companies) to build your target list.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to the <strong>Agents</strong> tab and select your agent.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Use the export functionality to add profiles in bulk.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                All profiles from selected pages will be added to the agent.
              </li>
            </ul>

            <h3 className="text-base font-semibold text-primary-700 mt-4 mb-2">3. Campaigns <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">AI qualification + continuous</span></h3>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Campaigns are part of the agent setup. Open your agent from the <strong>Agents</strong> tab and go to the <strong>Campaigns</strong> tab.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Define filters (location, title, keywords, etc.) and the AI confidence threshold.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The agent automatically searches, qualifies leads (beyond simple filters) based on your ideal customer profile, and assigns only qualified leads.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Campaigns run continuously until paused or deleted — they add new leads automatically without manual intervention.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                A group with the campaign name is created automatically for tracking.
              </li>
            </ul>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3 text-sm">
              🚀 Campaigns not only use filters but also evaluate if a person truly matches your target audience using AI confidence scoring.
            </div>
          </section>

          {/* Campaigns */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Campaigns <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Part of agent setup</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Your agent cannot work without campaigns, so this is an essential setup step. Each agent can have multiple campaigns running simultaneously.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Navigate to your agent from the <strong>Agents</strong> tab and click the <strong>Campaigns</strong> tab. This is where you create and manage all campaigns for that agent.
              </li>
            </ul>

            <h3 className="text-base font-semibold text-primary-700 mt-4 mb-2">Outreach Campaigns (BDR/CSR agents) — 3 types</h3>
            <ul className="space-y-2 mb-4">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>AI Campaigns:</strong> Run automatically for you unless paused, automatically finding LinkedIn leads that match your ICP. You can set its name and the number of leads it will add daily to your pool of leads (around 15 if using other campaign types). You can target them through LinkedIn messaging or email.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Search Campaigns:</strong> Proactively find prospects based on specific criteria using a people search. Set channel (LinkedIn or Email), daily lead limit, up to 5 keywords, plus locations, industries, company headcount ranges, minimum connections, connection degree, and the AI Confidence Threshold (higher values mean more selective matching).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Post Campaigns:</strong> Capture leads who are already engaging with content related to your services on LinkedIn — comments on viral posts or posts from your competitors. Paste the LinkedIn post URL (must be public) and set a daily limit. No AI filtering is applied since they've already shown engagement.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                It is best to use all three types of campaigns simultaneously for maximum results.
              </li>
            </ul>

            <h3 className="text-base font-semibold text-primary-700 mt-4 mb-2">Marketing Campaigns (Marketing Manager agent only) — 5 types</h3>
            <ul className="space-y-2 mb-4">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Keyword Search:</strong> The agent finds posts matching your keywords, filters them by age, then likes each post and adds a comment.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Influencer Following:</strong> Monitor specific influencers or individual profiles for new posts and engage with them. Use the "Find Influencers" button to discover new influencers based on keywords, minimum reactions, and follower count.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Comment Reply:</strong> The agent monitors your recent LinkedIn posts, checks for new comments, and generates thoughtful replies to each person who comments.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Message to Connections:</strong> Send targeted messages to your first-level LinkedIn connections based on keywords. Write your message template using placeholders like name, title, and company.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Message to Deal Contacts:</strong> Send targeted messages to prospects you have deals pending with, in any stage (including closed lost). Select a stage or leave it on all stages, select particular prospects or leave them all selected, and write your message template.
              </li>
            </ul>

            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                From the campaigns list, you can monitor each campaign's performance (posts found and engaged, comments replied to, messages sent, leads found/qualified/added, comments fetched). You can pause, resume, edit, or delete campaigns at any time. For Message to Connections campaigns, you can also mark them as completed, which stops the campaign permanently.
              </li>
            </ul>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3 text-sm">
              💡 Marketing campaigns build warm leads. When your CSR agent reaches out to them, they are much more receptive to having a conversation and booking a meeting — creating a seamless handoff from marketing to sales.
            </div>
          </section>

          {/* Intent Radar */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Intent Radar <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">High-intent buyers</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Intent Radar finds people who are already showing buying intent — someone hiring for the role you sell to, someone complaining about a competitor, or someone publicly asking for tool recommendations. Instead of buying a list of strangers, you start every conversation with someone who has already raised their hand.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Intent Radar is included with every Meeting Maker subscription. You can also subscribe to Intent Radar on its own — in that case you can export leads to Excel, but to send them into Meeting Maker you'll need a Meeting Maker plan.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Log in at <a href="https://intentradar.meetingmaker.tech" target="_blank" className="text-primary-600 hover:underline">intentradar.meetingmaker.tech</a> using the same email and password you use for Meeting Maker.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>New Search</strong>. The form has three sections: <strong>Services</strong> (describe what you sell — be specific; add two or three services), <strong>Ideal Customer Profile</strong> (job titles, industries, locations, optional company size ranges and extra keywords), and <strong>Search parameters</strong> (date range and max leads — fixed at twenty).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Enable <strong>Send to Meeting Maker</strong> to send any leads the search finds to Meeting Maker. You can also schedule the search to repeat on an interval.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>Start Search</strong> or create a schedule. The search runs in the background for ten to thirty minutes. You can close the page — it continues running.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Manage schedules from the <strong>Scheduled Searches</strong> section on the Searches page — pause, resume, or delete any schedule. Note: creating a schedule does not run a search right now; it sets up future runs.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>Leads</strong> in the top navigation for a unified view of every lead Intent Radar has ever found (leads appearing in multiple searches are shown only once). Filter by score, search by name or company, and select leads with checkboxes. Export to Excel/CSV or Send to Meeting Maker (pick your BDR agent, click Send).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Rules: only one search can be in progress at a time; up to ten manual searches per day (scheduled searches don't count); every search is scored by AI for intent and fit. If a search returns zero leads, it means the AI rejected everything it found — try a more specific brief.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Tips: write rich service descriptions, use the full ICP (industries, locations, headcount, not just a title), iterate on your brief, then schedule it once it works.
              </li>
            </ul>
          </section>

          {/* What Agents Do */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">What Agents Do (LinkedIn + Email Funnels)</h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>LinkedIn Funnel:</strong>
                <ul className="mt-2 ml-4 space-y-1 list-disc">
                  <li>Send connection requests (respecting daily limits).</li>
                  <li>Start conversations using your persona and services.</li>
                  <li>Follow up automatically based on your follow-up settings (2-4 times).</li>
                  <li>Guide leads toward primary or fallback goal (offering calendar link, subscription, etc.).</li>
                </ul>
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Email Funnel (in addition to LinkedIn):</strong>
                <ul className="mt-2 ml-4 space-y-1 list-disc">
                  <li>Agents can also manage email outreach sequences alongside LinkedIn messaging.</li>
                  <li>Capture emails through conversations or dedicated email capture goals.</li>
                  <li>Send automated follow-up emails to prospects who have engaged but not yet converted.</li>
                  <li>Coordinate touchpoints across both channels for a unified outreach strategy.</li>
                  <li>Track email open rates, reply rates, and conversion metrics in the dashboard.</li>
                </ul>
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>For SEO agent:</strong> auto-publish blog articles + daily LinkedIn posts with your branded image.
              </li>
            </ul>
          </section>

          {/* Agent People List */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Agent People List <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">States & conversation view</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                In the <strong>Agents</strong> tab, click the Persons icon (👥) next to any agent.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                View all assigned people with powerful filters: Group, State, Name, Date range.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>State filter options:</strong> Open, Connected, Pending Connection, In Conversation, Paused, Converted, Irrelevant, Do Not Contact, Archived, Blocked.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Switch between <strong>LinkedIn Funnel</strong> and <strong>Email Funnel</strong> views to see channel-specific states.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click any person's card → LinkedIn opens directly. From there, open the messages window to review the full conversation history between the agent and that person.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Monitor individual progress, identify hot leads, and adjust strategy per group.
              </li>
            </ul>
          </section>

          {/* Activity */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Activity <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">5 tabs</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>Activity</strong> in the left sidebar to open your Activity Feed, which shows 5 tabs: <strong>Messages, Posts, Engagement, Conversions, and Messages Approval</strong>.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Messages tab:</strong> Every message exchanged with your prospects and contacts across both LinkedIn and Email channels. Each entry shows the contact name, message content, direction, and timestamp. Search by contact name, company, or message content. Filter by Time Range (Today, Yesterday, Last 3 Days, Last 7 Days, Last 30 Days), Channel (LinkedIn/Email), and Direction (Inbound/Outbound). Activity Counts above the feed show total messaging activities per time range. The feed automatically loads more activities as you scroll.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Clicking any message card</strong> opens a detailed view of that conversation: general info about the prospect, the complete message history, any meetings arranged, deals, tasks, and funnels.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Funnel tab:</strong> The only way to stop your agent from talking to a prospect is to change the lifecycle state to <strong>"Do Not Contact."</strong> If you have gotten a meeting with this person through email, WhatsApp, or other means and the agent did not detect this, change the state to <strong>Converted</strong> to accurately reflect the status and keep the dashboard statistics accurate.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Post Activity tab:</strong> Overview of all the posts Meeting Maker has made on your behalf. Enabling posts on your behalf is done in the Content Studio section. Please check out the Content Studio tutorial to learn more.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Engagement Activity tab:</strong> All the likes and comments Meeting Maker has made on your behalf. Automatic likes and comments are activated by post or influencer campaigns of the marketing agent and also by your boost activities.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Conversion tab:</strong> Recent conversions. A conversion is a prospect for whom the agent has reached its goal as defined in the agent settings — for instance, a meeting or a subscription.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Messages Approval tab:</strong> If you have activated Messages Approval in one of the agents, Meeting Maker will wait for your approval before sending out a message. This tab shows all messages that need your approval. You can review, rewrite, approve, or reject the message.
              </li>
            </ul>
          </section>

          {/* Deals & Important Contacts */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Deals & Important Contacts <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Person types</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                By default, whenever one of your agents contacts someone, the person is registered as a <strong>Prospect</strong>. However, not everyone is just a prospect — someone may be valuable as an investor, a partner, a person of interest, or someone you want to keep on your radar.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                To change a person's type, go to the <strong>Activity</strong> tab, search for the person by name, and select a new person type for them (e.g., change from Prospect to Person of Interest). Once updated, this person will appear under the appropriate column in the CRM.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You can also go to the deals section of the tab to view or create a potential deal for the person. By default, whenever Meeting Maker puts a person's state to Converted, it will create a new deal for that person, but you may also create a deal yourself or edit an existing deal.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                In the Create Deal form, you can enter the deal name, the expected deal size, the stage the deal is in, and a host of other fields that describe the deal. Save the deal when done. You can also have more than one deal per person if you wish.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                After changing a person's type or creating/editing a deal, go to the <strong>CRM</strong> section of the platform to see all of your important contacts and deals.
              </li>
            </ul>
          </section>

          {/* CRM */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              CRM <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Contacts, deals & tasks</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The CRM is automatically populated by your agents' activities. Every person your agents contact is stored in your CRM, giving you a complete view of your outreach and relationships.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Click <strong>CRM</strong> in the left sidebar to open the main CRM view. Use the search bar to search for anyone Meeting Maker has interacted with (by first name and last name). Select a result to open a detail page with that person's details. Note that a person may or may not have a deal.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Deals section:</strong> Shows all your existing deals across all stages. Edit deal details, update their status, and move them around on the <strong>Kanban board</strong> — a visual view of your pipeline showing deals at each stage of the funnel. Drag and drop deals between stages to reflect their progress.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Editing a deal:</strong> Click <strong>Edit</strong> on the deal card. In this form, you can edit Deal Name, Description, Deal Size, Deal Type, the stage the deal is in, the probability of the deal happening, the expected close date, and the closed lost reason.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Actions and notes:</strong> Register actions that you need to take for this deal to move forward — they will be registered in the deal and in your general task list in the CRM. Register notes for the deal so you remember particular items.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Task list tab:</strong> Manage your pending tasks and mark them as completed if necessary.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Important contacts tab:</strong> See all your contacts that were marked as important.
              </li>
            </ul>
          </section>

          {/* Dashboard */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Dashboard <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Full metrics & trends</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to the <strong>Dashboard</strong> tab in the main navigation. The screen will use your BDR agent by default and will show its metrics when you first open the screen.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                At the top, use the <strong>Agent</strong> dropdown menu to select which agent's performance you want to view. The dashboard shows data only for the selected agent. Note that Marketing Manager and SEO Manager agents do not appear in this dropdown, as their metrics are focused on brand awareness rather than direct sales outreach.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Next to the agent dropdown, use the <strong>Timeframe</strong> selector to choose the date range: Last 7 Days, Last 30 Days, Last 90 Days, or Last 12 Months.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Below the filters are two tabs: <strong>LinkedIn Funnel</strong> and <strong>Email Funnel</strong>. Each channel has its own set of metrics and conversion rates.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The dashboard automatically adapts to the agent's role. For outbound BDR agents, you'll see average-per-day metrics; for inbound CSR agents, the view is streamlined to focus on warmer leads. Each KPI card shows a target value, and the number is colour-coded — green means you're on target, yellow means you're between 80% and 100% of the target, and red means you're below 80%. Hover over any card for a detailed explanation and practical advice.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Key metrics:</strong>
                <ul className="mt-2 ml-4 space-y-1 list-disc">
                  <li>📤 Avg Leads per Day — average number of new leads generated each active day, with the total shown just below.</li>
                  <li>📨 Avg Invitations per Day — average LinkedIn connection requests sent daily (BDR only; hidden for CSR agents).</li>
                  <li>✅ Avg Connections per Day — how many invitations were accepted on average.</li>
                  <li>💬 In Conversation — the absolute number of leads actively engaged right now.</li>
                  <li>📊 Conversion rates — Invitation to Connection Rate, Invitation to Conversion Rate, and Connection to Conversion Rate (BDR). For CSR agents, only Connection to Conversion Rate is shown, with a higher target of 5% to reflect the warmer nature of inbound leads.</li>
                </ul>
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Charts:</strong> Daily Connections Added (bar chart showing new LinkedIn connections gained each day) and Leads Over Time (number of new leads generated each day).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Conversion Funnel chart (BDR only):</strong> Visualizes how many leads move through each stage — from leads created, to invitations sent, to connections made, and finally to conversations. For CSR agents, this funnel is omitted because their inbound process skips the invitation step.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Email Funnel tab:</strong> Shows similar metrics for email outreach — Email Leads created, Emails Sent, Replies received, and Email In Conversation. Conversion rates include Reply Rate, Reply to Conversion Rate, and Email to Conversion Rate. Charts show Emails Sent Over Time and Reply Rate Over Time, along with an Email Funnel visualization.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Compare Group:</strong> Click the Compare Group button at the top right of the dashboard to see a list of all your campaigns, ranked from best to worst based on performance. The top campaign is the one performing best — either overall or currently.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                <strong>Groups Performance</strong> compares performance across different groups and campaigns, sorted by Connection → Conversion rate.
              </li>
            </ul>
          </section>

          {/* SEO Agent Setup */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              SEO Agent Setup <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Auto-blog + LinkedIn posts</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to <a href="https://www.meetingmaker.tech" target="_blank" className="text-primary-600 hover:underline">www.meetingmaker.tech</a> → login → dashboard.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Open the Blog tab → enable Blog feature and enable "Post on LinkedIn".
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Upload your branded image (used in LinkedIn posts). Changes save automatically.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Copy the widget script from dashboard and paste it into your website's blog page (simple developer task).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Now create an SEO Manager agent in the app:
                <ul className="mt-2 ml-4 space-y-1 list-disc">
                  <li>Role = SEO Manager, Goal = writing articles.</li>
                  <li>Persona: describe who you are and what topics to write about (reuse services from other agents).</li>
                  <li>Set connections and messages to zero.</li>
                  <li>Save agent.</li>
                </ul>
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                From that point, the agent automatically creates 1 article on your website + 1 LinkedIn post per day (per SEO agent). You can create multiple SEO agents for more content.
              </li>
            </ul>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-3 text-sm">
              📈 SEO agent builds your authority over time, improves Google ranking, and increases visibility in AI tools like ChatGPT.
            </div>
          </section>

          {/* Boost Tab */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Boost Tab <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Post boosting</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Go to the <strong>Boost</strong> tab in the main navigation.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You can use the Boost feature to boost any post of your own or to boost another person's posts. The posts will be commented on by the agents of other Meeting Maker subscribers.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You can boost a maximum of one post per day.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Enter the LinkedIn post URL (format: https://www.linkedin.com/feed/update/urn:li:activity:XXXXXXXXXX/).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Toggle "This is my own LinkedIn post" if you're submitting your own content (this prevents self-engagement).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Status will be updated by our backend process: <strong>Pending → Boosted or Failed</strong>.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You can delete pending or failed posts and submit a new one. Refresh status at any time to see the latest progress.
              </li>
            </ul>
          </section>

          {/* Meetings & Calendar */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Meetings & Calendar <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Google Calendar sync</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                If you connect your Google Calendar, Meeting Maker will keep track of your meetings, update the meeting events in your CRM, and make sure you are never double-booked.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                You can see the details of your pending meetings in the Meetings section.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                If you do not connect your Google Calendar, the system will use any calendar link you used during subscription to arrange meetings, and you will have to manage your calendar yourself.
              </li>
            </ul>
          </section>

          {/* Templates */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Templates <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">Follow-up sequences</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Create per-channel follow-up message sequence templates.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The first message is the opening; the rest are sent only while the prospect doesn't reply.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                These templates can be used by your agents if you enable templated messages in the agent configuration.
              </li>
            </ul>
          </section>

          {/* Ranking */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Ranking <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">LinkedIn profile score</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                See how your LinkedIn profile compares to peers in your role.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Get a free score and an actionable report.
              </li>
            </ul>
          </section>

          {/* Content Studio */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Content Studio <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">[To be supplied]</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                [To be supplied]
              </li>
            </ul>
          </section>

          {/* Agency Management */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">
              Agency Management <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded-full ml-2">For agencies</span>
            </h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                This is a feature reserved for agencies that want to manage their clients' Meeting Maker platforms on their behalf.
              </li>
            </ul>
          </section>

          {/* Best Practices & Important Notes */}
          <section className="border-b border-gray-200 pb-6">
            <h2 className="text-lg font-bold text-primary-600 mb-3">Best Practices & Important Notes</h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Create multiple specialized agents (different personas, services, goals, and roles like BDR, CSR, SDR, Researcher, Recruiter).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Keep personas detailed and accurate — AI performance depends on quality input. Use the <strong>Generate Persona</strong> feature to help, and edit any part of the generated persona to fine-tune it to your exact needs (e.g., additional objection handling, discovery duration, or pricing information).
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Always set booking links for BDR and CSR agents, and Follow Me links for Marketing and SEO agents. Properly configured agents are much more effective at converting prospects into customers.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Use campaigns to scale outreach with AI qualification and continuous lead addition. Use AI, Search, and Post campaigns simultaneously for maximum results.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Marketing campaigns build warm leads — when your CSR agent reaches out to them, they are much more receptive to having a conversation and booking a meeting.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Monitor the dashboard regularly to track acceptance rates, email metrics, and conversion trends.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Respect daily LinkedIn limits to keep your account safe. Start conservative (15 connections / 60 messages). Meeting Maker will automatically back off for one day if the limit is reached.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                For email outreach, start with 50 messages per day and increase gradually up to 200 as your email domain warms up.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Leverage both LinkedIn and email funnels for multi-channel outreach — this typically increases conversion rates.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Review conversation history via the People List to refine persona and allowed actions.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Set follow-ups between 2-4 messages — exceeding four is not recommended.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Always pay attention to the notifications in the top bar about any setup task still to be completed.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                The app is fully responsive — use it on desktop, tablet, or mobile with the same functionality.
              </li>
            </ul>
          </section>

          {/* Need More Help? */}
          <section className="pb-4">
            <h2 className="text-lg font-bold text-primary-600 mb-3">Need More Help?</h2>
            <ul className="space-y-2">
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Check the <strong>About</strong> section in the app for links to detailed tutorial videos.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                Each feature (account setup, agent creation, campaigns, people list, dashboards, email funnel, CRM, activity, Intent Radar, Boost) has step-by-step video guides.
              </li>
              <li className="bg-gray-50 border-l-4 border-primary-600 p-3 rounded-r-lg text-sm">
                For support or questions, contact Meeting Maker via <a href="mailto:info@meetingmaker.tech" className="text-primary-600 hover:underline">info@meetingmaker.tech</a>.
              </li>
            </ul>
          </section>

          {/* Footer */}
          <div className="text-center pt-4 border-t border-gray-200 text-xs text-gray-500">
            Meeting Maker by Saasential LLC — Updated with Astrolab AI features
          </div>
        </div>
      </div>
    </div>
  );
}