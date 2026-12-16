/**
 * RightContent theme.
 *
 * Extends Astryx neutral. The accent is the product's existing primary,
 * #6C3CFF, pinned in light and dark so the brand fill never shifts.
 * Body and headings use Geist (loaded in main.tsx).
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {themePalette} from '@astryxdesign/core/palette';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {rightcontentIcons} from './icons';

export const BRAND_PRIMARY = '#6C3CFF';

export const rightcontentTheme = defineTheme({
  name: 'rightcontent',
  extends: neutralTheme,
  palette: themePalette({accent: BRAND_PRIMARY, recipe: 'astryx-oklch-v2'}),
  typography: {
    // Readability for an older audience: base 16px instead of Astryx's 14px.
    // Every size and line height recomputes from it (body 16,
    // headings 19 to 28).
    scale: {base: 16, ratio: 1.2},
    body: {
      family: 'Geist Variable',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Geist Variable',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    code: {
      family: 'Geist Mono Variable',
      fallbacks: '"SF Mono", Monaco, Consolas, monospace',
    },
  },
  icons: rightcontentIcons,
  tokens: {
    // The current RightContent primary, unchanged, in both modes.
    '--color-accent': [BRAND_PRIMARY, BRAND_PRIMARY],
    '--color-on-accent': ['#FFFFFF', '#FFFFFF'],
    // Matches the live product: 10px controls, 12px cards.
    '--radius-element': '10px',
    '--radius-container': '12px',
    // Captions and helper text at 14px (Astryx default 12px).
    '--text-supporting-size': '0.875rem',
    // Controls grow 4px with the larger text: 32 / 36 / 40.
    '--size-element-sm': '32px',
    '--size-element-md': '36px',
    '--size-element-lg': '40px',
  },
  components: {
    // Icons one step larger to match the text: 14 / 18 / 22 / 26px.
    icon: {
      'size:xsm': {width: '0.875rem', height: '0.875rem'},
      'size:sm': {width: '1.125rem', height: '1.125rem'},
      'size:md': {width: '1.375rem', height: '1.375rem'},
      'size:lg': {width: '1.625rem', height: '1.625rem'},
    },
  },
});
