import React, { useEffect, useRef } from 'react';
import { useAuthStore, useUIStore } from '../../store';
import { filterNavGroups } from './navItems';
import { NavigationGroup } from './NavigationGroup';
import { AccountProfile } from './AccountProfile';

export function DesktopSidebar() {
  const { user, client, agencyClient, isChildClient } = useAuthStore();
  const { isSidebarOpen } = useUIStore();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 0.8;
  }, []);

  const displayName =
    client?.name ||
    client?.client?.name ||
    user?.client?.name ||
    user?.email ||
    'User';
  const isAgency = agencyClient?.isAgency || false;

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const groups = filterNavGroups({ isChildClient, isAgency });
  const collapsed = !isSidebarOpen;

  return (
    <aside
      aria-label="Sidebar"
      className={`${isSidebarOpen ? 'w-64' : 'w-[68px]'} bg-white border-r border-gray-200 flex flex-col flex-shrink-0 relative overflow-hidden transition-[width] duration-200 ease-in-out`}
    >
      {/* Robot video background (same asset as the marketing hero) */}
      <video
        ref={videoRef}
        src="/robots.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.22] pointer-events-none"
      />
      {/* Workspace identity */}
      <div
        className={`relative flex items-center border-b border-gray-200 ${
          isSidebarOpen ? 'px-5 py-4 gap-3' : 'px-3 py-4 justify-center'
        }`}
      >
        {isSidebarOpen ? (
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate" title={displayName}>
              {displayName}
            </p>
            <p className="mt-0.5 text-xs text-gray-500">
              {isAgency ? 'Agency' : isChildClient ? 'Client' : 'Account'}
            </p>
          </div>
        ) : (
          <span
            className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold grid place-items-center flex-shrink-0"
            title={displayName}
          >
            {initials}
          </span>
        )}
      </div>

      <nav id="sidebar-nav" aria-label="Main" className="relative flex-1 px-3 py-4 overflow-y-auto">
        {groups.map((g) => (
          <NavigationGroup key={g.id} group={g} collapsed={collapsed} />
        ))}
      </nav>

      <AccountProfile collapsed={collapsed} />
    </aside>
  );
}