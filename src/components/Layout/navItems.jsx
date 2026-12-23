import {
  Bot,
  Activity,
  LayoutDashboard,
  LayoutTemplate,
  Building2,
  Newspaper,
  Rocket,
  TrendingUp,
  Calendar,
  Info,
  Landmark,
  CalendarCheck,
} from 'lucide-react';

export const navGroups = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { id: 'agents', icon: Bot, label: 'AI Agents', path: '/' },
      { id: 'activity', icon: Activity, label: 'Activity', path: '/activity' },
      { id: 'meetings', icon: CalendarCheck, label: 'Meetings', path: '/meetings' },
      { id: 'crm', icon: Building2, label: 'CRM', path: '/crm' },
    ],
  },
  {
    id: 'growth',
    label: 'Growth Engine',
    items: [
      { id: 'boost', icon: Rocket, label: 'Boost', path: '/boost' },
      { id: 'ranking', icon: TrendingUp, label: 'Ranking', path: '/ranking' },
      { id: 'blog', icon: Newspaper, label: 'Content Studio', path: '/blog' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    items: [{ id: 'templates', icon: LayoutTemplate, label: 'Templates', path: '/templates' }],
  },
  {
    id: 'management',
    label: 'Management',
    agencyOnly: true,
    items: [{ id: 'agency', icon: Landmark, label: 'Agency Management', path: '/agency' }],
  },
];

// Palette-only destinations (kept here so titles live in one place)
export const secondaryNavItems = [
  { id: 'calendar', icon: Calendar, label: 'Calendar', path: '/calendar', childBlocked: true },
  { id: 'about', icon: Info, label: 'About', path: '/about', childBlocked: true },
];

const CHILD_BLOCKED_IDS = ['agents', 'ranking', 'templates'];

export function filterNavGroups({ isChildClient = false, isAgency = false } = {}) {
  return navGroups
    .filter((g) => !g.agencyOnly || isAgency)
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => !(isChildClient && CHILD_BLOCKED_IDS.includes(i.id))),
    }))
    .filter((g) => g.items.length > 0);
}

// Flat contract — MobileNav and CommandPalette consume this; signature unchanged
export function filterNavItems(opts = {}) {
  return filterNavGroups(opts).flatMap((g) => g.items);
}