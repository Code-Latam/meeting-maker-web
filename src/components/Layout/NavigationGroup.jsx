import React from 'react';
import { NavigationItem } from './NavigationItem';

export function NavigationGroup({ group, collapsed }) {
  return (
    <div className="mb-4">
      {collapsed ? (
        <div className="mx-auto mb-2 h-px w-6 bg-gray-200" />
      ) : (
        <p className="px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
          {group.label}
        </p>
      )}
      <div className="space-y-1">
        {group.items.map((item) => (
          <NavigationItem key={item.id} item={item} collapsed={collapsed} />
        ))}
      </div>
    </div>
  );
}