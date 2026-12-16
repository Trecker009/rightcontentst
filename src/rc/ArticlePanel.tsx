import {useState, type ComponentType, type ReactNode, type SVGProps} from 'react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Selector} from '@astryxdesign/core/Selector';
import {Skeleton} from '@astryxdesign/core/Skeleton';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Token} from '@astryxdesign/core/Token';
import {VStack} from '@astryxdesign/core/VStack';
import {ARTICLE_CATEGORIES} from './data';
import {
  CheckIcon,
  EyeIcon,
  GaugeIcon,
  HistoryIcon,
  ImageIcon,
  PlagiarismIcon,
  PlusIcon,
  RefreshIcon,
  SchemaIcon,
  SettingsIcon,
  TagIcon,
} from './icons';
import {SchemaMarkup, initialSchema, type SchemaState} from './SchemaMarkup';
import {ARTICLE_VERSIONS, THUMBNAILS, type ArticleVersion, type Thumbnail} from './sample';

export type ArticleStatus = 'Draft' | 'Published';

export interface ArticlePanelProps {
  status: ArticleStatus;
  /** Settings */
  category: string | null;
  onCategoryChange: (value: string | null) => void;
  keywords: string[];
  onKeywordsChange: (value: string[]) => void;
  thumbnail: Thumbnail | null;
  onThumbnailChange: (thumbnail: Thumbnail) => void;
  onPreview: () => void;
  /** Load a saved version's title, body and meta back into the editor. */
  onRestoreVersion: (version: ArticleVersion) => void;
  /** AI images left this month. */
  imagesLeft: number;
  /** SEO */
  score: number | null;
  details?: {readability: string; headings: string};
  wordCount: number;
  metaTitle: string;
  onMetaTitleChange: (value: string) => void;
  metaDescription: string;
  onMetaDescriptionChange: (value: string) => void;
  title: string;
}

const META_TITLE_MAX = 60;
const META_DESC_MAX = 160;

/**
 * The article inspector: a Settings / SEO switch over a stack of bento tiles.
 * Shown in the side rail while editing an article, and inline on narrow screens.
 * Each tile is its own Card so the two tabs read as a small dashboard.
 */
export function ArticlePanel(props: ArticlePanelProps) {
  const [tab, setTab] = useState<'settings' | 'seo'>('settings');
  // Schema lives here so edits survive switching between the two tabs.
  const [schema, setSchema] = useState<SchemaState>(() =>
    initialSchema({
      headline: props.metaTitle || props.title,
      description: props.metaDescription,
      heroUrl: props.thumbnail?.src ?? '',
    }),
  );
  return (
    <VStack gap={4}>
      <VStack className="rc-seg">
        <SegmentedControl value={tab} onChange={(v) => setTab(v as 'settings' | 'seo')} label="Inspector view" layout="fill">
          <SegmentedControlItem value="settings" label="Settings" icon={<Icon icon={SettingsIcon} size="sm" />} />
          <SegmentedControlItem value="seo" label="SEO" icon={<Icon icon={GaugeIcon} size="sm" />} />
        </SegmentedControl>
      </VStack>
      {tab === 'settings' ? <SettingsTab {...props} /> : <SeoTab {...props} schema={schema} onSchemaChange={setSchema} />}
    </VStack>
  );
}

/** A tile header: an outline icon and a label, used atop every bento card. */
function TileHeader({icon, label, action}: {icon: ComponentType<SVGProps<SVGSVGElement>>; label: string; action?: ReactNode}) {
  return (
    <HStack gap={2} vAlign="center" hAlign="between">
      <HStack gap={2} vAlign="center">
        <Icon icon={icon} size="sm" color="secondary" />
        <Text weight="semibold">{label}</Text>
      </HStack>
      {action}
    </HStack>
  );
}

function SettingsTab({
  status,
  category,
  onCategoryChange,
  keywords,
  onKeywordsChange,
  thumbnail,
  onThumbnailChange,
  onPreview,
  onRestoreVersion,
  imagesLeft,
}: ArticlePanelProps) {
  const [draft, setDraft] = useState('');
  const [isMaking, setMaking] = useState(false);
  const [used, setUsed] = useState(0);
  const left = Math.max(0, imagesLeft - used);

  const addKeyword = () => {
    const parts = draft.split(',').map((p) => p.trim()).filter(Boolean);
    const seen = new Set(keywords.map((k) => k.toLowerCase()));
    const next = [...keywords];
    for (const p of parts) {
      if (!seen.has(p.toLowerCase())) { next.push(p); seen.add(p.toLowerCase()); }
    }
    onKeywordsChange(next);
    setDraft('');
  };

  const makeThumbnail = () => {
    setMaking(true);
    window.setTimeout(() => {
      const index = thumbnail ? (THUMBNAILS.indexOf(thumbnail) + 1) % THUMBNAILS.length : 0;
      onThumbnailChange(THUMBNAILS[index]);
      setUsed((u) => u + 1);
      setMaking(false);
    }, 1500);
  };

  return (
    <VStack gap={4}>
      <Card>
        <HStack gap={3} vAlign="center" hAlign="between">
          <HStack gap={2} vAlign="center">
            <Icon icon={SettingsIcon} size="sm" color="secondary" />
            <Text weight="semibold">Status</Text>
          </HStack>
          <HStack gap={2} vAlign="center">
            <StatusDot variant={status === 'Published' ? 'success' : 'neutral'} label={status} />
            <Text color="secondary">{status}</Text>
          </HStack>
        </HStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader icon={TagIcon} label="Category" />
          <Selector
            label="Category"
            isLabelHidden
            placeholder="Select category"
            options={ARTICLE_CATEGORIES}
            value={category}
            hasClear
            onChange={onCategoryChange}
            width="100%"
          />
        </VStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader icon={TagIcon} label="Keywords & tags" action={<Text type="supporting" color="secondary" hasTabularNumbers>{keywords.length}</Text>} />
          {keywords.length > 0 && (
            <HStack gap={2} wrap="wrap">
              {keywords.map((k) => (
                <Token key={k} label={k} color="purple" onRemove={() => onKeywordsChange(keywords.filter((x) => x !== k))} />
              ))}
            </HStack>
          )}
          <HStack gap={2} vAlign="end">
            <TextInput label="Add a keyword" isLabelHidden placeholder="Add a keyword…" value={draft} onChange={setDraft} onEnter={addKeyword} width="100%" />
            <Button label="Add keyword" isIconOnly icon={<Icon icon={PlusIcon} />} tooltip="Add keyword" onClick={addKeyword} isDisabled={!draft.trim()} />
          </HStack>
        </VStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader
            icon={ImageIcon}
            label="Hero image"
            action={thumbnail && !isMaking ? <Button label="Preview" variant="ghost" size="sm" icon={<Icon icon={EyeIcon} />} onClick={onPreview} /> : undefined}
          />
          {isMaking ? (
            <AspectRatio ratio={1200 / 630}><Skeleton radius={3} /></AspectRatio>
          ) : thumbnail ? (
            <VStack gap={3}>
              <AspectRatio ratio={1200 / 630} fit="cover">
                <img src={thumbnail.src} alt={thumbnail.alt} style={{objectPosition: thumbnail.position ?? '50% 50%'}} />
              </AspectRatio>
              <HStack gap={2} wrap="wrap">
                <Button label="Generate new" icon={<Icon icon={RefreshIcon} />} size="sm" onClick={makeThumbnail} isDisabled={left === 0} />
              </HStack>
              <Text type="supporting" color="secondary">
                Stand-in photo: <Link href={thumbnail.creditHref} target="_blank">{thumbnail.credit}</Link>
              </Text>
            </VStack>
          ) : (
            <VStack gap={3}>
              <Text type="supporting" color="secondary">No hero image yet. One cover image is made for the blog and every social post.</Text>
              <Button label="Generate hero image" icon={<Icon icon={ImageIcon} />} size="sm" onClick={makeThumbnail} isDisabled={keywords.length === 0 || left === 0} />
            </VStack>
          )}
          {!isMaking && (
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {thumbnail ? 'Generating' : 'Generating'} uses 1 AI image. {left} left this month.
            </Text>
          )}
        </VStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader icon={HistoryIcon} label="Version history" />
          <List density="compact" hasDividers>
            {ARTICLE_VERSIONS.map((v) => (
              <ListItem
                key={v.id}
                label={v.label}
                description={<Text type="supporting" color="secondary">{v.at} · {v.author}</Text>}
                endContent={
                  v.current ? (
                    <Badge variant="green" label="Current" />
                  ) : (
                    <Button label="Restore" variant="ghost" size="sm" icon={<Icon icon={RefreshIcon} />} tooltip={`Restore ${v.label}`} onClick={() => onRestoreVersion(v)} />
                  )
                }
              />
            ))}
          </List>
        </VStack>
      </Card>
    </VStack>
  );
}

function SeoTab({
  score,
  details,
  keywords,
  wordCount,
  thumbnail,
  metaTitle,
  onMetaTitleChange,
  metaDescription,
  onMetaDescriptionChange,
  title,
  schema,
  onSchemaChange,
}: ArticlePanelProps & {schema: SchemaState; onSchemaChange: (next: SchemaState) => void}) {
  const titleLen = metaTitle.length;
  const titleOver = titleLen > META_TITLE_MAX;

  return (
    <VStack gap={4}>
      <Card>
        <VStack gap={4}>
          <TileHeader icon={GaugeIcon} label="SEO score" />
          {score === null ? (
            <Text color="secondary">Your score appears after the article is generated. Aim for 70 or higher.</Text>
          ) : (
            <ProgressBar
              label="SEO score"
              value={score}
              hasValueLabel
              formatValueLabel={(v) => `${v} / 100`}
              variant={score >= 70 ? 'success' : score >= 40 ? 'warning' : 'error'}
              marks={[{value: 70, label: 'Target'}]}
            />
          )}
          <List density="compact" hasDividers>
            <ListItem label="Keywords" endContent={<Text color="secondary" hasTabularNumbers>{keywords.length} added</Text>} />
            <ListItem label="Readability" endContent={<Text color="secondary">{details?.readability ?? 'After generation'}</Text>} />
            <ListItem label="Headings" endContent={<Text color="secondary">{details?.headings ?? 'After generation'}</Text>} />
            <ListItem label="Hero image" endContent={<Text color="secondary">{thumbnail ? 'Attached' : 'None yet'}</Text>} />
            <ListItem label="Length" endContent={<Text color="secondary" hasTabularNumbers>{wordCount} words</Text>} />
          </List>
        </VStack>
      </Card>

      <Card>
        <VStack gap={4}>
          <TileHeader icon={SchemaIcon} label="Meta tags" />
          <VStack gap={2}>
            <TextInput label="Meta title" value={metaTitle} onChange={onMetaTitleChange} placeholder={title} width="100%" />
            <HStack hAlign="end">
              {titleOver ? (
                <Badge variant="warning" label={`${titleLen} / ${META_TITLE_MAX}`} />
              ) : (
                <Text type="supporting" color="secondary" hasTabularNumbers>{titleLen} / {META_TITLE_MAX}</Text>
              )}
            </HStack>
          </VStack>
          <TextArea
            label="Meta description"
            value={metaDescription}
            onChange={onMetaDescriptionChange}
            rows={4}
            maxLength={META_DESC_MAX}
            placeholder="A one- or two-sentence summary for search results."
            width="100%"
          />
        </VStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader icon={PlagiarismIcon} label="Originality" />
          <Text type="supporting" color="secondary">Scan the article for duplicate passages and check that cited claims link to a source.</Text>
          <Button label="Check plagiarism & citations" icon={<Icon icon={PlagiarismIcon} />} width="100%" />
        </VStack>
      </Card>

      <Card>
        <VStack gap={3}>
          <TileHeader icon={SchemaIcon} label="Schema markup" />
          <Text type="supporting" color="secondary">Structured data search engines read to show rich results.</Text>
          <SchemaMarkup value={schema} onChange={onSchemaChange} />
          <HStack gap={2} vAlign="center">
            <Icon icon={CheckIcon} size="sm" color="success" />
            <Text type="supporting" color="secondary">Added to the page head on publish.</Text>
          </HStack>
        </VStack>
      </Card>
    </VStack>
  );
}
