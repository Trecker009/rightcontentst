/**
 * PROTOTYPE ONLY: one sample article and what the app makes from it, so the
 * full states of every screen can be reviewed. The article was imported (no
 * credit used), which keeps the plan usage figures true. Turn it off on the
 * Design system page to see the empty states the live app shows today.
 */
import {useSyncExternalStore} from 'react';
import {WORKSPACE, type ChannelId} from './data';

const KEY = 'rc-sample-content';
const EVENT = 'rc-sample-change';

function read() {
  return sessionStorage.getItem(KEY) !== 'off';
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
export function useSampleContent(): boolean {
  return useSyncExternalStore(subscribe, read, () => true);
}
export function setSampleContent(isOn: boolean) {
  sessionStorage.setItem(KEY, isOn ? 'on' : 'off');
  window.dispatchEvent(new Event(EVENT));
}

const iso = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const formatDay = (isoDate: string) =>
  new Date(`${isoDate}T00:00`).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});

export const SAMPLE_ARTICLE = {
  id: 'invisible-design-systems',
  title: 'Why the best design systems feel invisible',
  status: 'Published' as const,
  source: 'Imported',
  publishedOn: iso(-3),
  keywords: ['design systems', 'UI consistency', 'product design'],
  seo: {score: 84, readability: 'Easy to read', headings: '5 headings, meta set'},
  channels: ['blog', 'linkedin'] as ChannelId[],
  body: `Why the best design systems feel invisible

Nobody opens a product and admires its button component. They notice when something is off: a date written two ways, a save button that moves between screens, a grey that is almost the same grey. A design system earns its keep by removing those moments, and the better it works, the less anyone sees it.

Start from decisions, not components

A library of components is the visible part. The useful part is the decisions behind it: how dense a table is, when a dialog is allowed, which colour means "act now". Write those down first. Components that encode a decision stay consistent on their own; components that only encode a look drift the moment a deadline arrives.

Make the right thing the easy thing

Teams follow the path with the least friction. If the documented pattern takes longer to use than a one-off, the one-off wins. Ship tokens that autocomplete, templates that start a page in the right shape, and lint rules that catch a raw colour before review does.

Measure adoption, not coverage

A system with two hundred components and three teams using it is a museum. Track how many screens are built from it, how often people detach or override, and which requests come up every sprint. Those numbers say what to build next.

Keep one voice

Consistency is also words. One term for one thing, one way to write a date, one tone for errors. Put the copy rules beside the components, so writing a screen and building it use the same source.

Design systems are infrastructure. Like good plumbing, you judge them by what does not happen: no leaks, no surprises, no second guessing. When a new teammate ships a screen in their first week and it looks like it was always there, the system is doing its job.`,
};

export const sampleWordCount = SAMPLE_ARTICLE.body.trim().split(/\s+/).length;

/**
 * A meta description drawn from an article body: the first paragraph after the
 * title line, softly trimmed near 160 characters at a word boundary. Used to
 * prefill the SEO meta description so its character counter means something.
 */
export function metaExcerpt(body: string): string {
  const paras = body.trim().split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const first = paras[1] ?? paras[0] ?? '';
  if (first.length <= 160) return first;
  const cut = first.slice(0, 160);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : 160)}…`;
}

/**
 * Saved versions of the sample article, newest first. Each carries a real
 * content snapshot so Restore loads that version's title, body and meta back
 * into the editor. The story: a short AI draft, expanded, a meta edit, then
 * publish — so restoring an older one visibly changes the editor.
 */
export interface ArticleVersion {
  id: string;
  label: string;
  at: string;
  author: string;
  current?: boolean;
  title: string;
  body: string;
  metaTitle: string;
  metaDescription: string;
}

const FULL_BODY = SAMPLE_ARTICLE.body;
const EARLY_DRAFT = FULL_BODY.slice(0, FULL_BODY.indexOf('Make the right thing')).trim();

export const ARTICLE_VERSIONS: ArticleVersion[] = [
  {
    id: 'v4',
    label: 'Published',
    at: 'Today · 2:14 PM',
    author: WORKSPACE.owner,
    current: true,
    title: SAMPLE_ARTICLE.title,
    body: FULL_BODY,
    metaTitle: SAMPLE_ARTICLE.title,
    metaDescription: metaExcerpt(FULL_BODY),
  },
  {
    id: 'v3',
    label: 'Edited meta description',
    at: 'Today · 1:58 PM',
    author: WORKSPACE.owner,
    title: SAMPLE_ARTICLE.title,
    body: FULL_BODY,
    metaTitle: SAMPLE_ARTICLE.title,
    metaDescription: 'A practical guide to building design systems people actually adopt: decisions over components, the easy path, and measuring real usage.',
  },
  {
    id: 'v2',
    label: 'Expanded the body',
    at: 'Today · 1:40 PM',
    author: WORKSPACE.owner,
    title: SAMPLE_ARTICLE.title,
    body: FULL_BODY,
    metaTitle: SAMPLE_ARTICLE.title,
    metaDescription: metaExcerpt(FULL_BODY),
  },
  {
    id: 'v1',
    label: 'Draft created from AI',
    at: 'Yesterday · 6:22 PM',
    author: WORKSPACE.owner,
    title: SAMPLE_ARTICLE.title,
    body: EARLY_DRAFT,
    metaTitle: SAMPLE_ARTICLE.title,
    metaDescription: metaExcerpt(EARLY_DRAFT),
  },
];

export type SamplePost = {
  id: string;
  channel: ChannelId;
  text: string;
  status: 'Published' | 'Scheduled' | 'Draft';
  date: string;
};

export const SAMPLE_POSTS: SamplePost[] = [
  {
    id: 'p1',
    channel: 'linkedin',
    text: 'The best design systems are the ones nobody talks about. Four habits that keep a system invisible: decisions before components, the easy path is the right path, measure adoption, keep one voice.',
    status: 'Scheduled',
    date: iso(2),
  },
  {
    id: 'p2',
    channel: 'linkedin',
    text: 'A design system with 200 components and 3 teams using it is a museum. Track adoption, not coverage.',
    status: 'Draft',
    date: iso(6),
  },
];

export type ScheduleItem = {
  id: string;
  date: string;
  time?: string;
  channel: ChannelId;
  title: string;
  status: 'Published' | 'Scheduled';
  repeat?: string;
  note?: string;
};

/** What sits on the calendar: the published article and the scheduled post. */
export const SAMPLE_SCHEDULE: ScheduleItem[] = [
  {id: 's1', date: SAMPLE_ARTICLE.publishedOn, time: '09:00', channel: 'blog', title: SAMPLE_ARTICLE.title, status: 'Published'},
  {id: 's2', date: SAMPLE_POSTS[0].date, time: '10:30', channel: 'linkedin', title: 'LinkedIn post from the article', status: 'Scheduled'},
];

/* Prototype store: what the person schedules in this session joins the sample items. */
const SCHEDULE_EVENT = 'rc-schedule-change';
let scheduled: ScheduleItem[] = [...SAMPLE_SCHEDULE];
function subscribeSchedule(cb: () => void) {
  window.addEventListener(SCHEDULE_EVENT, cb);
  return () => window.removeEventListener(SCHEDULE_EVENT, cb);
}
export function useSchedule(): ScheduleItem[] {
  const items = useSyncExternalStore(subscribeSchedule, () => scheduled, () => scheduled);
  return useSampleContent() ? items : items.filter((i) => !SAMPLE_SCHEDULE.some((s) => s.id === i.id));
}
export function saveScheduled(item: ScheduleItem) {
  scheduled = [...scheduled.filter((i) => i.id !== item.id), item].sort((a, b) => a.date.localeCompare(b.date));
  window.dispatchEvent(new Event(SCHEDULE_EVENT));
}
export function removeScheduled(id: string) {
  scheduled = scheduled.filter((i) => i.id !== id);
  window.dispatchEvent(new Event(SCHEDULE_EVENT));
}

/**
 * What "Generate article" returns in the prototype. Placeholder copy, not
 * generated: an excerpt from William Morris, "The Lesser Arts" (1877), public
 * domain, from Project Gutenberg eBook 3773 (Hopes and Fears for Art). The
 * section headings are ours.
 */
export const GENERATED_ARTICLE = {
  title: 'The lesser arts: why everyday things deserve design',
  source: 'Sample text: William Morris, “The Lesser Arts” (1877), public domain, via Project Gutenberg.',
  seo: {score: 78, readability: 'Fairly hard', headings: '3 headings, meta set'},
  body: `The lesser arts: why everyday things deserve design

Our subject is that great body of art, by means of which men have at all times more or less striven to beautify the familiar matters of everyday life: a wide subject, a great industry; both a great part of the history of the world, and a most helpful instrument to the study of that history.

A body of art for everyday life

A very great industry indeed, comprising the crafts of house-building, painting, joinery and carpentry, smiths’ work, pottery and glass-making, weaving, and many others: a body of art most important to the public in general, but still more so to us handicraftsmen; since there is scarce anything that they use, and that we fashion, but it has always been thought to be unfinished till it has had some touch or other of decoration about it.

Everything made has a form

True it is that in many or most cases we have got so used to this ornament, that we look upon it as if it had grown of itself, and note it no more than the mosses on the dry sticks with which we light our fires. So much the worse! for there is the decoration, or some pretence of it, and it has, or ought to have, a use and a meaning. For, and this is at the root of the whole matter, everything made by man’s hands has a form, which must be either beautiful or ugly; beautiful if it is in accord with Nature, and helps her; ugly if it is discordant with Nature, and thwarts her; it cannot be indifferent.

Pleasure in use, pleasure in making

To give people pleasure in the things they must perforce use, that is one great office of decoration; to give people pleasure in the things they must perforce make, that is the other use of it.

Does not our subject look important enough now? I say that without these arts, our rest would be vacant and uninteresting, our labour mere endurance, mere wearing away of body and mind.`,
};

export const GENERATION_STEPS = [
  {label: 'Analyzing keywords', detail: 'Mapping what searchers mean by each term'},
  {label: 'Researching topic', detail: 'Reading the pages that rank today'},
  {label: 'Building outline', detail: 'Ordering sections and headings'},
  {label: 'Writing draft', detail: 'Writing the article from the outline'},
  {label: 'Optimizing for channels', detail: 'Drafting a post for each channel you picked'},
  {label: 'Final polish', detail: 'Checking readability, links and the meta title'},
];

export type Thumbnail = {src: string; alt: string; credit: string; creditHref: string; position?: string};

/**
 * What "Generate thumbnail" returns in the prototype: stand-in photographs
 * (Wikimedia Commons, credited) in place of AI images. Each regenerate moves
 * to the next one.
 */
export const THUMBNAILS: Thumbnail[] = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Stacking_kiln_for_bulk_firing_of_one_pattern.jpg/1280px-Stacking_kiln_for_bulk_firing_of_one_pattern.jpg',
    alt: 'Open kiln stacked with blue and terracotta patterned tiles',
    credit: 'Dschag, CC BY-SA 3.0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Stacking_kiln_for_bulk_firing_of_one_pattern.jpg',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/0_Le_ma%C3%AEtre_verrier_Werner_Garcia_%281%29.JPG/1280px-0_Le_ma%C3%AEtre_verrier_Werner_Garcia_%281%29.JPG',
    alt: 'Glassblower at his bench rolling a long blowpipe, black and white',
    credit: 'Jean-Pol Grandmont, CC BY 3.0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:0_Le_ma%C3%AEtre_verrier_Werner_Garcia_(1).JPG',
    position: '55% 45%',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Wooden_chairs_in_workshop_awaiting_restoration_and_repair_in_a_rustic_setting.jpg/1280px-Wooden_chairs_in_workshop_awaiting_restoration_and_repair_in_a_rustic_setting.jpg',
    alt: 'Wooden chairs mid restoration stacked on benches in a furniture workshop',
    credit: 'Shixart1985, CC BY 2.0',
    creditHref: 'https://commons.wikimedia.org/wiki/File:Wooden_chairs_in_workshop_awaiting_restoration_and_repair_in_a_rustic_setting.jpg',
    position: '50% 40%',
  },
];

/** Each channel's cover size, so one image can be checked in every crop. */
export const THUMBNAIL_CROPS = [
  {id: 'blog', label: 'Blog', ratio: 1200 / 630, size: '1200 × 630'},
  {id: 'linkedin', label: 'LinkedIn', ratio: 1200 / 627, size: '1200 × 627'},
  {id: 'x', label: 'X', ratio: 16 / 9, size: '1600 × 900'},
  {id: 'reddit', label: 'Reddit', ratio: 4 / 3, size: '1200 × 900'},
  {id: 'instagram', label: 'Instagram', ratio: 4 / 5, size: '1080 × 1350'},
] as const;
