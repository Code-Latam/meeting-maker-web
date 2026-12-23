import React from 'react';
import { useAuthStore, useUIStore } from '../../store';
import { filterNavGroups } from './navItems';
import { NavigationGroup } from './NavigationGroup';
import { AccountProfile } from './AccountProfile';

export function DesktopSidebar() {
  const { user, client, agencyClient, isChildClient } = useAuthStore();
  const { isSidebarOpen } = useUIStore();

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
      className={`${isSidebarOpen ? 'w-64' : 'w-[68px]'} bg-white border-r border-gray-200 flex flex-col flex-shrink-0 transition-[width] duration-200 ease-in-out`}
    >
      {/* Workspace identity */}
      <div
        className={`flex items-center border-b border-gray-200 ${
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

      <nav id="sidebar-nav" aria-label="Main" className="flex-1 px-3 py-4 overflow-y-auto">
        {groups.map((g) => (
          <NavigationGroup key={g.id} group={g} collapsed={collapsed} />
        ))}
      </nav>

      <AccountProfile collapsed={collapsed} />
    </aside>
  );
}