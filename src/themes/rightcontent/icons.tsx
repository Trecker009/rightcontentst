/**
 * RightContent icon registry.
 *
 * Every built-in Astryx icon meaning is mapped to a Lucide outline icon with
 * one stroke weight, so components (selectors, dialogs, banners, tables) draw
 * the same outline set the app uses. No filled glyphs, no emoji.
 */
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Calendar,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheck,
  CircleX,
  Clock,
  Columns3,
  Copy,
  Ellipsis,
  ExternalLink,
  EyeOff,
  Funnel,
  GripVertical,
  Info,
  Menu,
  Mic,
  Search,
  Square,
  TriangleAlert,
  Upload,
  Wrench,
  X,
} from 'lucide-react';

/** One stroke weight for the whole product (Lucide's 24px grid). */
export const ICON_STROKE = 1.75;

const s = {strokeWidth: ICON_STROKE} as const;

export const rightcontentIcons = {
  close: <X {...s} />,
  chevronDown: <ChevronDown {...s} />,
  chevronLeft: <ChevronLeft {...s} />,
  chevronRight: <ChevronRight {...s} />,
  chevronsLeft: <ChevronsLeft {...s} />,
  chevronsRight: <ChevronsRight {...s} />,
  check: <Check {...s} />,
  success: <CircleCheck {...s} />,
  error: <CircleX {...s} />,
  warning: <TriangleAlert {...s} />,
  info: <Info {...s} />,
  calendar: <Calendar {...s} />,
  clock: <Clock {...s} />,
  externalLink: <ExternalLink {...s} />,
  menu: <Menu {...s} />,
  moreHorizontal: <Ellipsis {...s} />,
  search: <Search {...s} />,
  upload: <Upload {...s} />,
  arrowUp: <ArrowUp {...s} />,
  arrowDown: <ArrowDown {...s} />,
  arrowsUpDown: <ArrowUpDown {...s} />,
  funnel: <Funnel {...s} />,
  eyeSlash: <EyeOff {...s} />,
  viewColumns: <Columns3 {...s} />,
  copy: <Copy {...s} />,
  checkDouble: <CheckCheck {...s} />,
  wrench: <Wrench {...s} />,
  stop: <Square {...s} />,
  microphone: <Mic {...s} />,
  drag: <GripVertical {...s} />,
};
