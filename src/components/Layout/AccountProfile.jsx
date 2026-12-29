import React from 'react';
import { useAuthStore, useUIStore } from '../../store';
import { LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export function AccountProfile({ collapsed }) {
  const { user, client, logout } = useAuthStore();
  const { isSidebarOpen, toggleSidebar, openUserMenu } = useUIStore();

  const displayName =
    client?.name ||
    client?.client?.name ||
    user?.client?.name ||
    user?.email ||
    'User';

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative border-t border-gray-200 p-3 bg-white">
      <div className={collapsed ? 'flex flex-col items-center gap-1' : 'flex items-center gap-1'}>
        {!collapsed && (
          <button
            onClick={toggleSidebar}
            className="flex-1 flex items-center gap-2 px-2 py-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors text-xs"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
            aria-expanded={isSidebarOpen}
            aria-controls="sidebar-nav"
          >
            <PanelLeftClose size={16} />
            <span>Collapse</span>
          </button>
        )}
        {collapsed && (
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            title="Expand sidebar"
            aria-label="Expand sidebar"
            aria-expanded={isSidebarOpen}
            aria-controls="sidebar-nav"
          >
            <PanelLeftOpen size={16} />
          </button>
        )}
      </div>

      <div className={collapsed ? 'flex flex-col items-center gap-2 mt-2' : 'flex items-center gap-3 mt-2'}>
        <button
          onClick={openUserMenu}
          className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold grid place-items-center flex-shrink-0 hover:bg-primary-200 transition-colors"
          title="Account"
          aria-label="Open account menu"
        >
          {initials}
        </button>
        {!collapsed && (
          <span className="text-sm text-gray-700 truncate flex-1" title={displayName}>
            {displayName}
          </span>
        )}
        <button
          onClick={logout}
          className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </div>
  );
}