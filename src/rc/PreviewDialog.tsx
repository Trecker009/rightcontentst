import {useState} from 'react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Card} from '@astryxdesign/core/Card';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {CHANNELS, WORKSPACE, type ChannelId} from './data';
import type {Thumbnail} from './sample';
import {CommentIcon, HeartIcon, LikeIcon, RepostIcon, SaveIcon, SendIcon, UpvoteIcon} from './icons';

export interface PreviewArticle {
  title: string;
  body: string;
  publishedOn?: string;
}

export interface PreviewDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  article: PreviewArticle;
  /** Post text per channel. A channel without one shows a draft made from the article. */
  posts?: Partial<Record<ChannelId, string>>;
  /** Tab to open on. */
  channel?: ChannelId;
  /** Cover image used on every channel. */
  thumbnail?: Thumbnail | null;
}

type PreviewTab = 'blog' | 'linkedin' | 'x' | 'reddit' | 'instagram';
const TABS: PreviewTab[] = ['blog', 'linkedin', 'x', 'reddit', 'instagram'];
const BRAND = WORKSPACE.name;
const HANDLE = BRAND.toLowerCase().replace(/\s+/g, '');

/** Splits plain text into the title line, headings and paragraphs. */
function blocks(body: string, title: string) {
  return body
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter((b) => b && b !== title)
    .map((b) => ({text: b, isHeading: b.length < 70 && !/[.!?:”"]$/.test(b)}));
}
const firstParagraph = (a: PreviewArticle) => blocks(a.body, a.title).find((b) => !b.isHeading)?.text ?? '';
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const readMinutes = (body: string) => Math.max(1, Math.round(body.trim().split(/\s+/).length / 220));
const day = (iso?: string) =>
  (iso ? new Date(`${iso}T00:00`) : new Date()).toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});

/**
 * How the article and its posts look once live, one tab per channel.
 * Prototype only: the layouts follow each platform's post structure in the
 * product's own type and colour; the platforms render their own chrome.
 */
export function PreviewDialog(props: PreviewDialogProps) {
  return (
    <Dialog isOpen={props.isOpen} onOpenChange={props.onOpenChange} width={880} maxHeight="92dvh">
      <PreviewBody key={`${props.isOpen}-${props.channel ?? 'blog'}`} {...props} />
    </Dialog>
  );
}

function PreviewBody({onOpenChange, article, posts = {}, channel = 'blog', thumbnail = null}: PreviewDialogProps) {
  const [tab, setTab] = useState<PreviewTab>((TABS as string[]).includes(channel) ? (channel as PreviewTab) : 'blog');
  const text = (id: ChannelId, n: number) => posts[id] ?? clip(firstParagraph(article), n);

  return (
      <Layout
        height="fill"
        header={
          <VStack gap={2}>
            <DialogHeader title="Preview" subtitle={article.title} onOpenChange={onOpenChange} />
            {/* Tabs stay put; only the post scrolls. */}
            <VStack paddingInline={4}>
              <TabList value={tab} onChange={(v) => setTab(v as PreviewTab)} hasDivider>
                {TABS.map((id) => {
                  const c = CHANNELS.find((ch) => ch.id === id)!;
                  return <Tab key={id} value={id} label={c.name} icon={<Icon icon={c.icon} size="sm" />} />;
                })}
              </TabList>
            </VStack>
          </VStack>
        }
        content={
          <LayoutContent isScrollable>
            <VStack gap={5} paddingBlock={4}>
              <VStack hAlign="center">
                {tab === 'blog' && <BlogPreview article={article} image={thumbnail} />}
                {tab === 'linkedin' && <LinkedInPreview article={article} image={thumbnail} text={text('linkedin', 280)} />}
                {tab === 'x' && <XPreview article={article} image={thumbnail} text={text('x', 200)} />}
                {tab === 'reddit' && <RedditPreview article={article} image={thumbnail} text={text('reddit', 360)} />}
                {tab === 'instagram' && <InstagramPreview article={article} image={thumbnail} text={text('instagram', 220)} />}
              </VStack>
              <Text type="supporting" color="secondary">
                A close guide, not a pixel match: each platform adds its own frame, fonts and link card.
              </Text>
            </VStack>
          </LayoutContent>
        }
      />
  );
}

function Author({line, size = 'md'}: {line: string; size?: 'sm' | 'md'}) {
  return (
    <HStack gap={3} vAlign="center">
      <Avatar name={BRAND} size={size} />
      <VStack gap={0}>
        <Text weight="semibold">{BRAND}</Text>
        <Text type="supporting" color="secondary">{line}</Text>
      </VStack>
    </HStack>
  );
}

function Actions({items}: {items: {icon: typeof LikeIcon; label: string}[]}) {
  return (
    <HStack gap={5} vAlign="center" wrap="wrap">
      {items.map((a) => (
        <HStack key={a.label} gap={1.5} vAlign="center">
          <Icon icon={a.icon} size="sm" color="secondary" />
          <Text type="supporting" color="secondary">{a.label}</Text>
        </HStack>
      ))}
    </HStack>
  );
}

function Cover({image, ratio}: {image: Thumbnail; ratio: number}) {
  return (
    <AspectRatio ratio={ratio} fit="cover">
      <img src={image.src} alt={image.alt} style={{objectPosition: image.position ?? '50% 50%'}} />
    </AspectRatio>
  );
}

function LinkCard({article, image, ratio = 1200 / 627}: {article: PreviewArticle; image: Thumbnail | null; ratio?: number}) {
  return (
    <Card variant="muted" padding={image ? 0 : 4}>
      {image && <Cover image={image} ratio={ratio} />}
      <VStack gap={1} padding={image ? 4 : 0}>
        <Text weight="semibold">{article.title}</Text>
        <Text type="supporting" color="secondary">Your blog, {readMinutes(article.body)} min read</Text>
      </VStack>
    </Card>
  );
}

function Frame({children}: {children: React.ReactNode}) {
  return (
    <Card padding={5} width="100%" maxWidth={540}>
      <VStack gap={4}>{children}</VStack>
    </Card>
  );
}

function BlogPreview({article, image}: {article: PreviewArticle; image: Thumbnail | null}) {
  return (
    <Card padding={8} width="100%">
      <VStack gap={4} maxWidth={620}>
        <Text type="supporting" color="secondary">Blog</Text>
        <Heading level={1}>{article.title}</Heading>
        <Text color="secondary">
          By {WORKSPACE.owner}, {day(article.publishedOn)}, {readMinutes(article.body)} min read
        </Text>
        {image ? <Cover image={image} ratio={1200 / 630} /> : <Divider />}
        {blocks(article.body, article.title).map((b, i) =>
          b.isHeading ? <Heading key={i} level={2}>{b.text}</Heading> : <Text key={i}>{b.text}</Text>,
        )}
      </VStack>
    </Card>
  );
}

function LinkedInPreview({article, image, text}: {article: PreviewArticle; image: Thumbnail | null; text: string}) {
  return (
    <Frame>
      <Author line="Company page, now" />
      <Text>{text}</Text>
      <LinkCard article={article} image={image} />
      <Divider />
      <Actions items={[{icon: LikeIcon, label: 'Like'}, {icon: CommentIcon, label: 'Comment'}, {icon: RepostIcon, label: 'Repost'}, {icon: SendIcon, label: 'Send'}]} />
    </Frame>
  );
}

function XPreview({article, image, text}: {article: PreviewArticle; image: Thumbnail | null; text: string}) {
  return (
    <Frame>
      <Author line={`@${HANDLE}`} />
      <Text>{text}</Text>
      <LinkCard article={article} image={image} ratio={16 / 9} />
      <HStack gap={2} hAlign="between">
        <Text type="supporting" color="secondary" hasTabularNumbers>{text.length + 24} of 280 characters, with the link</Text>
      </HStack>
      <Actions items={[{icon: CommentIcon, label: 'Reply'}, {icon: RepostIcon, label: 'Repost'}, {icon: HeartIcon, label: 'Like'}, {icon: SaveIcon, label: 'Bookmark'}]} />
    </Frame>
  );
}

function RedditPreview({article, image, text}: {article: PreviewArticle; image: Thumbnail | null; text: string}) {
  return (
    <Frame>
      <Author line={`r/design, posted by u/${HANDLE}`} size="sm" />
      <Heading level={2}>{article.title}</Heading>
      {image && <Cover image={image} ratio={4 / 3} />}
      <Text>{text}</Text>
      <Actions items={[{icon: UpvoteIcon, label: 'Vote'}, {icon: CommentIcon, label: 'Comments'}, {icon: SendIcon, label: 'Share'}]} />
    </Frame>
  );
}

function InstagramPreview({article, image, text}: {article: PreviewArticle; image: Thumbnail | null; text: string}) {
  return (
    <Frame>
      <Author line={HANDLE} size="sm" />
      {image ? <Cover image={image} ratio={4 / 5} /> : (
      <Card variant="purple" padding={8} width="100%" minHeight={260}>
        <VStack gap={3} vAlign="end" height="100%">
          <Text type="supporting">Cover image goes here</Text>
          <Text type="display-3">{article.title}</Text>
        </VStack>
      </Card>
      )}
      <Actions items={[{icon: HeartIcon, label: 'Like'}, {icon: CommentIcon, label: 'Comment'}, {icon: SendIcon, label: 'Share'}, {icon: SaveIcon, label: 'Save'}]} />
      <Text><Text weight="semibold">{HANDLE}</Text> {text}</Text>
    </Frame>
  );
}
