import React from 'react';
import { useAuthStore } from '../../store';

// Free-plan users get an upgrade wall instead of the app.
// Agency users themselves are exempt; agency children are gated by their
// own plan (same as standalone free users).
export function UpgradeWall() {
  const { client, logout } = useAuthStore();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="text-5xl mb-4">🔒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Upgrade required
        </h1>
        <p className="text-gray-600 mb-6">
          Your account is on the <strong>Free</strong> plan. Meeting Maker is a
          paid product — upgrade to unlock agents, campaigns, CRM, and more.
        </p>

        <a
          href="https://www.meetingmaker.tech/dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition mb-3"
        >
          View plans & upgrade
        </a>

        <p className="text-sm text-gray-500 mb-6">
          Already upgraded? Log out and log back in to refresh your access.
        </p>

        <button
          onClick={logout}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Log out
        </button>

        {client?.email && (
          <p className="text-xs text-gray-400 mt-4">Signed in as {client.email}</p>
        )}
      </div>
    </div>
  );
}