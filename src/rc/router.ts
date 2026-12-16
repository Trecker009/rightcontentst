import {useSyncExternalStore} from 'react';

/** Every screen has its own address, so Back, refresh and shared links work. */
export type Route =
  | 'dashboard'
  | 'articles'
  | 'new-article'
  | 'social-posts'
  | 'calendar'
  | 'team'
  | 'settings/channels'
  | 'settings/website'
  | 'settings/workspace'
  | 'settings/profile'
  | 'settings/billing'
  | 'design-system'
  | 'pricing'
  | 'states'
  | 'states/splash'
  | 'states/error'
  | 'states/offline'
  | 'states/inline-errors'
  | 'states/loading'
  | 'not-found';

const ROUTES: readonly Route[] = [
  'dashboard', 'articles', 'new-article', 'social-posts', 'calendar', 'team',
  'settings/channels', 'settings/website', 'settings/workspace',
  'settings/profile', 'settings/billing', 'design-system', 'pricing',
  'states', 'states/splash', 'states/error', 'states/offline', 'states/inline-errors', 'states/loading',
];

/** States that replace the whole window, menu included. */
export const FULL_SCREEN: readonly Route[] = ['states/splash', 'states/error', 'states/offline'];

function read(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (raw === 'settings') return 'settings/channels';
  if (raw === '') return 'dashboard';
  return (ROUTES as readonly string[]).includes(raw) ? (raw as Route) : 'not-found';
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useRoute(): Route {
  return useSyncExternalStore(subscribe, read, () => 'dashboard');
}

export const href = (route: Route) => `#/${route}`;

export function navigate(route: Route) {
  window.location.hash = `/${route}`;
}

export const TITLES: Record<Route, string> = {
  dashboard: 'Dashboard',
  articles: 'Articles',
  'new-article': 'New article',
  'social-posts': 'Social posts',
  calendar: 'Calendar',
  team: 'Team',
  'settings/channels': 'Channels · Settings',
  'settings/website': 'Website · Settings',
  'settings/workspace': 'Workspace · Settings',
  'settings/profile': 'Profile · Settings',
  'settings/billing': 'Billing · Settings',
  'design-system': 'Design system',
  pricing: 'Plans',
  states: 'Screen states',
  'states/splash': 'Opening',
  'states/error': 'Something went wrong',
  'states/offline': 'Offline',
  'states/inline-errors': 'Errors inside a screen',
  'states/loading': 'Loading',
  'not-found': 'Page not found',
};

/** Reads a query value from the hash, e.g. #/new-article?mode=import. */
export function hashParam(name: string): string | null {
  const q = window.location.hash.split('?')[1];
  return q ? new URLSearchParams(q).get(name) : null;
}

/** Live query value: re-renders when only the query part of the hash changes. */
export function useHashParam(name: string): string | null {
  return useSyncExternalStore(subscribe, () => hashParam(name), () => null);
}
