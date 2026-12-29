import React from 'react';
import { NavLink } from 'react-router-dom';

export function NavigationItem({ item, collapsed }) {
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      title={collapsed ? item.label : undefined}
      aria-label={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        collapsed
          ? `w-10 h-10 mx-auto flex items-center justify-center rounded-xl transition-colors ${
              isActive ? 'bg-gray-100 text-primary-600' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`
          : `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
              isActive ? 'bg-gray-100 text-gray-950' : 'text-gray-800 hover:bg-gray-50 hover:text-gray-950'
            }`
      }
    >
      {({ isActive }) => (
        <>
          <item.icon
            size={20}
            strokeWidth={1.75}
            className={isActive ? 'text-primary-600' : 'text-gray-500'}
          />
          {!collapsed && <span className="truncate">{item.label}</span>}
        </>
      )}
    </NavLink>
  );
}