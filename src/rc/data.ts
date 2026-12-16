/** Product data for the screens: mirrors what the live app shows today. */
import type {ComponentType, SVGProps} from 'react';
import {AmazonIcon, BlogIcon, InstagramIcon, LinkedInIcon, RedditIcon, XIcon} from './icons';

export type ChannelId = 'blog' | 'reddit' | 'linkedin' | 'instagram' | 'x' | 'amazon';

/**
 * One status model for a channel, used on every screen:
 * - included: always on (Blog)
 * - available: on this plan, can be picked
 * - locked: needs a higher plan
 * - soon: not built yet
 */
export type ChannelAvailability = 'included' | 'available' | 'locked' | 'soon';
export type ConnectionState = 'connected' | 'not-connected' | 'soon';

export interface Channel {
  id: ChannelId;
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  description: string;
  availability: ChannelAvailability;
  connection: ConnectionState;
}

export const CHANNELS: Channel[] = [
  {id: 'blog', name: 'Blog', icon: BlogIcon, description: 'Your website, through the Content API', availability: 'included', connection: 'connected'},
  {id: 'linkedin', name: 'LinkedIn', icon: LinkedInIcon, description: 'Personal and company page posts', availability: 'available', connection: 'not-connected'},
  {id: 'x', name: 'X', icon: XIcon, description: 'Posts, threads and scheduled replies', availability: 'locked', connection: 'not-connected'},
  {id: 'reddit', name: 'Reddit', icon: RedditIcon, description: 'Subreddits, communities and feeds', availability: 'locked', connection: 'soon'},
  {id: 'instagram', name: 'Instagram', icon: InstagramIcon, description: 'Feed posts, captions, stories and reels', availability: 'locked', connection: 'soon'},
  {id: 'amazon', name: 'Amazon A+', icon: AmazonIcon, description: 'A+ product content', availability: 'locked', connection: 'soon'},
];

export const PLAN = {
  name: 'Free',
  renews: 'Jun 18, 2026',
  socialChannelLimit: 1,
  usage: [
    {label: 'Articles generated', used: 0, limit: 3},
    {label: 'Social posts', used: 0, limit: 3},
    {label: 'AI image generations', used: 0, limit: 6},
    {label: 'Team members', used: 1, limit: 1},
  ],
  creditsPerArticle: 1,
};

/**
 * PLACEHOLDER: the live app shows only the base price (₹1,899) on its billing
 * form. Plan name and the unlock list below are sample copy; replace them with
 * the real plan limits before handoff.
 */
export const NEXT_PLAN = {
  name: 'Pro',
  basePrice: 1899,
  unlocks: ['30 articles a month', 'All social channels', 'Up to 5 team members', 'Scheduled publishing'],
};

export const WORKSPACE = {name: 'Right Content', owner: 'Akshay Dhawan', role: 'Admin', joined: '19 May 2026'};

/** Categories an article can be filed under, for the Settings inspector. */
export const ARTICLE_CATEGORIES = [
  'Design',
  'Marketing',
  'Product',
  'Engineering',
  'Business',
  'Guides & tutorials',
  'Company news',
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 2}).format(n);
