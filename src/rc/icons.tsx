/**
 * Product icons: Lucide outline glyphs at one stroke weight.
 * Use these everywhere instead of importing lucide-react directly, so the
 * whole product keeps a single border-weighted icon style.
 */
import {useId, type ComponentType, type SVGProps} from 'react';
import {
  ArrowBigUp,
  ArrowRight,
  Bold,
  Bookmark,
  Braces,
  Code,
  FileSearch,
  Heading1,
  Heading2,
  Heading3,
  History,
  Italic,
  List as ListGlyph,
  ListOrdered,
  Minus,
  Quote,
  Strikethrough,
  Tag,
  Underline,
  Circle,
  CircleDot,
  Heart,
  MessageCircle,
  Repeat2,
  ThumbsUp,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  ClipboardPaste,
  Clock3,
  Coins,
  Component,
  Copy,
  CreditCard,
  Eye,
  FileText,
  Gauge,
  Globe,
  ImagePlus,
  Info,
  KeyRound,
  LayoutDashboard,
  Link2,
  Lock,
  LogOut,
  Mail,
  Newspaper,
  PenTool,
  Plug,
  Plus,
  RefreshCw,
  WifiOff,
  TriangleAlert,
  Compass,
  LayoutTemplate,
  Rocket,
  Search,
  Send,
  Settings,
  Share2,
  ShieldAlert,
  Sparkles,
  SquarePen,
  Trash2,
  Upload,
  UserRound,
  Users,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';
import {faAmazon, faInstagram, faLinkedin, faReddit, faXTwitter} from '@fortawesome/free-brands-svg-icons';
import type {IconDefinition} from '@fortawesome/fontawesome-common-types';
import {ICON_STROKE} from '../themes/rightcontent/icons';

type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;

function outline(Glyph: LucideIcon): SvgIcon {
  const Outline = (props: SVGProps<SVGSVGElement>) => (
    <Glyph strokeWidth={ICON_STROKE} {...(props as LucideProps)} />
  );
  Outline.displayName = `Outline(${Glyph.displayName ?? 'Icon'})`;
  return Outline;
}

/**
 * Channel logos in their own colours: Font Awesome brand marks (CC BY 4.0),
 * filled with the brand colour tokens in tokens.css. Each sits in the same
 * square as a product icon. Logos are the one place colour is not ours.
 */
function brand(def: IconDefinition, fill: string, isGradient = false): SvgIcon {
  const [w, h, , , path] = def.icon;
  const d = Array.isArray(path) ? path.join(' ') : path;
  const Brand = ({width, height, className, style, ...rest}: SVGProps<SVGSVGElement>) => {
    // A per-instance id, so a hidden copy of the logo never takes the gradient with it.
    const gradientId = `rc-brand-${useId().replace(/:/g, '')}`;
    return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      width={width ?? 24}
      height={height ?? 24}
      className={className}
      style={style}
      aria-hidden={rest['aria-hidden'] ?? true}
      role={rest.role}
      aria-label={rest['aria-label']}>
      {isGradient && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-brand-instagram-1)" />
            <stop offset="0.5" stopColor="var(--color-brand-instagram-2)" />
            <stop offset="1" stopColor="var(--color-brand-instagram-3)" />
          </linearGradient>
        </defs>
      )}
      <path d={d} fill={isGradient ? `url(#${gradientId})` : fill} />
    </svg>
    );
  };
  Brand.displayName = `Brand(${def.iconName})`;
  return Brand;
}

export const DashboardIcon = outline(LayoutDashboard);
export const ArticlesIcon = outline(FileText);
export const NewArticleIcon = outline(SquarePen);
export const SocialIcon = outline(Share2);
export const CalendarIcon = outline(CalendarDays);
export const TeamIcon = outline(Users);
export const SettingsIcon = outline(Settings);
export const ComponentsIcon = outline(Component);
export const SparklesIcon = outline(Sparkles);
export const PasteIcon = outline(ClipboardPaste);
export const LockIcon = outline(Lock);
export const PlugIcon = outline(Plug);
export const KeyIcon = outline(KeyRound);
export const RefreshIcon = outline(RefreshCw);
export const EyeIcon = outline(Eye);
export const GlobeIcon = outline(Globe);
export const CardIcon = outline(CreditCard);
export const UserIcon = outline(UserRound);
export const BuildingIcon = outline(Building2);
export const SendIcon = outline(Send);
export const UploadIcon = outline(Upload);
export const ClockIcon = outline(Clock3);
export const CoinsIcon = outline(Coins);
export const PlusIcon = outline(Plus);
export const ArrowRightIcon = outline(ArrowRight);
export const ChevronLeftIcon = outline(ChevronLeft);
export const ChevronRightIcon = outline(ChevronRight);
export const SearchIcon = outline(Search);
export const GaugeIcon = outline(Gauge);
export const MailIcon = outline(Mail);
export const LinkIcon = outline(Link2);
export const CopyIcon = outline(Copy);
export const LogoIcon = outline(PenTool);
export const BlogIcon = outline(Newspaper);
export const RedditIcon = brand(faReddit, 'var(--color-brand-reddit)');
export const LinkedInIcon = brand(faLinkedin, 'var(--color-brand-linkedin)');
export const InstagramIcon = brand(faInstagram, '', true);
export const XIcon = brand(faXTwitter, 'var(--color-brand-x)');
export const AmazonIcon = brand(faAmazon, 'var(--color-brand-amazon)');
export const RocketIcon = outline(Rocket);
export const TrashIcon = outline(Trash2);
export const ShieldIcon = outline(ShieldAlert);
export const InfoIcon = outline(Info);
export const CheckIcon = outline(CircleCheck);
export const ImageIcon = outline(ImagePlus);
export const SchemaIcon = outline(Braces);
export const PlagiarismIcon = outline(FileSearch);
export const TagIcon = outline(Tag);
export const HistoryIcon = outline(History);

/* Rich-text editor toolbar marks. */
export const BoldIcon = outline(Bold);
export const ItalicIcon = outline(Italic);
export const UnderlineIcon = outline(Underline);
export const StrikethroughIcon = outline(Strikethrough);
export const Heading1Icon = outline(Heading1);
export const Heading2Icon = outline(Heading2);
export const Heading3Icon = outline(Heading3);
export const BulletListIcon = outline(ListGlyph);
export const OrderedListIcon = outline(ListOrdered);
export const QuoteIcon = outline(Quote);
export const CodeIcon = outline(Code);
export const RuleIcon = outline(Minus);

/* Engagement marks for the platform previews. */
export const LikeIcon = outline(ThumbsUp);
export const CommentIcon = outline(MessageCircle);
export const RepostIcon = outline(Repeat2);
export const UpvoteIcon = outline(ArrowBigUp);
export const HeartIcon = outline(Heart);
export const SaveIcon = outline(Bookmark);
export const StepPendingIcon = outline(Circle);
export const StepCurrentIcon = outline(CircleDot);
export const LogOutIcon = outline(LogOut);
export const OfflineIcon = outline(WifiOff);
export const AlertIcon = outline(TriangleAlert);
export const LostIcon = outline(Compass);
export const StatesIcon = outline(LayoutTemplate);
