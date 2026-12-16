import {useState} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {List} from '@astryxdesign/core/List';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Token} from '@astryxdesign/core/Token';
import {VStack} from '@astryxdesign/core/VStack';
import {useToast} from '@astryxdesign/core/Toast';
import {ChannelPicker} from '../rc/ChannelPicker';
import {ConnectionRow} from '../rc/ConnectionRow';
import {KeywordInput} from '../rc/KeywordInput';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {href} from '../rc/router';
import {ScheduleDialog} from '../rc/ScheduleDialog';
import {SeoScorePanel} from '../rc/SeoScorePanel';
import {StatTile} from '../rc/StatTile';
import {setSampleContent, useSampleContent} from '../rc/sample';
import {UsageMeter} from '../rc/UsageMeter';
import {CHANNELS, type ChannelId} from '../rc/data';
import * as Icons from '../rc/icons';
import {BRAND_PRIMARY} from '../themes/rightcontent/rightcontentTheme';
import {ICON_STROKE} from '../themes/rightcontent/icons';

const COLOR_TOKENS = [
  {token: '--color-accent', label: 'Primary', note: `${BRAND_PRIMARY}, unchanged`},
  {token: '--color-text-primary', label: 'Text', note: 'Body and headings'},
  {token: '--color-text-secondary', label: 'Secondary text', note: 'At least 4.5:1 on every surface'},
  {token: '--color-background-surface', label: 'Surface', note: 'Cards and dialogs'},
  {token: '--color-background-page', label: 'Page', note: 'Behind content'},
  {token: '--color-border', label: 'Border', note: 'Card and divider lines'},
  {token: '--color-success', label: 'Success', note: 'Connected, done'},
  {token: '--color-warning', label: 'Warning', note: 'At a plan limit'},
  {token: '--color-error', label: 'Error', note: 'Destructive actions'},
];

const PRODUCT_ICONS: [string, keyof typeof Icons][] = [
  ['Dashboard', 'DashboardIcon'], ['Articles', 'ArticlesIcon'], ['New article', 'NewArticleIcon'],
  ['Social', 'SocialIcon'], ['Calendar', 'CalendarIcon'], ['Team', 'TeamIcon'], ['Settings', 'SettingsIcon'],
  ['Generate', 'SparklesIcon'], ['Import', 'PasteIcon'], ['Locked', 'LockIcon'], ['Channels', 'PlugIcon'],
  ['API key', 'KeyIcon'], ['Website', 'GlobeIcon'], ['Billing', 'CardIcon'], ['Profile', 'UserIcon'],
  ['Upload', 'UploadIcon'], ['SEO', 'GaugeIcon'], ['Regenerate', 'RefreshIcon'],
];

function Swatch({token, label, note}: {token: string; label: string; note: string}) {
  return (
    <VStack gap={2}>
      <VStack
        height={56}
        style={{background: `var(${token})`, borderRadius: 'var(--radius-element)', boxShadow: 'inset 0 0 0 1px var(--color-border)'}}
      />
      <VStack gap={0}>
        <Text weight="medium">{label}</Text>
        <Text type="code" color="secondary">{token}</Text>
        <Text type="supporting" color="secondary">{note}</Text>
      </VStack>
    </VStack>
  );
}

function Specimen({title, description, children}: {title: string; description: string; children: React.ReactNode}) {
  return (
    <Card>
      <VStack gap={4}>
        <VStack gap={1}>
          <Heading level={3}>{title}</Heading>
          <Text color="secondary">{description}</Text>
        </VStack>
        {children}
      </VStack>
    </Card>
  );
}

export function DesignSystemScreen() {
  const [keywords, setKeywords] = useState<string[]>(['content marketing', 'SEO for SaaS']);
  const [channels, setChannels] = useState<ChannelId[]>(['blog', 'linkedin']);
  const [seg, setSeg] = useState('generate');
  const [on, setOn] = useState(true);
  const [text, setText] = useState('');
  const [isScheduleOpen, setScheduleOpen] = useState(false);
  const showToast = useToast();
  const isSample = useSampleContent();

  return (
    <Page>
      <PageHeader
        title="Design system"
        description="RightContent on Astryx: neutral base, the existing #6C3CFF primary, Geist type, one outline icon set."
        actions={<Button label="Screen states" href={href('states')} />}
      />
      <Switch
        label="Show sample content"
        description="Prototype only. On: one imported design article, its social posts and schedule fill every screen. Off: the empty states the live app shows today."
        value={isSample}
        onChange={setSampleContent}
      />

      <VStack gap={4}>
        <Heading level={2}>Color</Heading>
        <Grid columns={{minWidth: 180, max: 5}} gap={4}>
          {COLOR_TOKENS.map((c) => <Swatch key={c.token} {...c} />)}
        </Grid>
      </VStack>

      <VStack gap={4}>
        <Heading level={2}>Type</Heading>
        <Card>
          <VStack gap={3}>
            <Heading level={1}>Heading 1, page title</Heading>
            <Heading level={2}>Heading 2, section</Heading>
            <Heading level={3}>Heading 3, group</Heading>
            <Text>Body, Geist. Plain text with no props is the default for paragraphs.</Text>
            <Text color="secondary">Secondary, descriptions and helper lines.</Text>
            <Text type="supporting" color="secondary">Supporting, metadata, counts, hints.</Text>
            <Text type="code">Code, Geist Mono, rc_0e3…</Text>
          </VStack>
        </Card>
      </VStack>

      <VStack gap={4}>
        <Heading level={2}>Icons</Heading>
        <Card>
          <VStack gap={4}>
            <Text color="secondary">Lucide outline only, stroke {ICON_STROKE} on a 24px grid. No filled glyphs, no emoji in the interface.</Text>
            <Grid columns={{minWidth: 110, max: 9}} gap={4}>
              {PRODUCT_ICONS.map(([label, key]) => (
                <VStack key={key} gap={2} hAlign="center">
                  <Icon icon={Icons[key] as typeof Icons.DashboardIcon} size="lg" />
                  <Text type="supporting" color="secondary">{label}</Text>
                </VStack>
              ))}
            </Grid>
          </VStack>
        </Card>
      </VStack>

      <VStack gap={4}>
        <Heading level={2}>Core components</Heading>
        <Grid columns={{minWidth: 340, max: 2}} gap={4}>
          <Specimen title="Button" description="One primary per page. Destructive only for irreversible actions.">
            <HStack gap={2} wrap="wrap">
              <Button label="New article" variant="primary" icon={<Icon icon={Icons.PlusIcon} />} />
              <Button label="Import" icon={<Icon icon={Icons.UploadIcon} />} />
              <Button label="Cancel" variant="ghost" />
              <Button label="Regenerate key" variant="destructive" />
              <Button label="Saving" variant="primary" isLoading />
              <IconButton label="Copy" icon={<Icon icon="copy" />} tooltip="Copy" />
            </HStack>
          </Specimen>
          <Specimen title="Badge and token" description="Badges for status, tokens for removable values.">
            <HStack gap={2} wrap="wrap">
              <Badge label="Published" variant="success" />
              <Badge label="Draft" variant="neutral" />
              <Badge label="Scheduled" variant="info" />
              <Badge label="Higher plan" variant="purple" icon={<Icon icon={Icons.LockIcon} size="xsm" />} />
              <Badge label="Coming soon" variant="neutral" />
              <Token label="SEO for SaaS" color="purple" onRemove={() => {}} />
            </HStack>
          </Specimen>
          <Specimen title="Inputs" description="Every field has a visible label. Helper text sits between label and field.">
            <VStack gap={3}>
              <TextInput label="Article title" description="Used for the page title and URL." value={text} onChange={setText} width="100%" />
              <Switch label="Publish immediately" description="Off: saved as a draft." value={on} onChange={setOn} />
              <SegmentedControl label="Mode" value={seg} onChange={setSeg}>
                <SegmentedControlItem value="generate" label="Generate" icon={<Icon icon={Icons.SparklesIcon} />} />
                <SegmentedControlItem value="import" label="Import" icon={<Icon icon={Icons.PasteIcon} />} />
              </SegmentedControl>
            </VStack>
          </Specimen>
          <Specimen title="Feedback" description="Banners for page-level notes, toasts for confirmations.">
            <VStack gap={3}>
              <Banner status="info" title="Your plan includes one member" description="Upgrade to invite your team." />
              <Banner status="warning" title="You've used 3 of 3 articles this month" />
              <HStack gap={2}>
                <Button label="Show toast" onClick={() => showToast({body: 'Draft saved'})} />
                <Button label="Open schedule dialog" onClick={() => setScheduleOpen(true)} />
              </HStack>
            </VStack>
          </Specimen>
        </Grid>
      </VStack>

      <VStack gap={4}>
        <Heading level={2}>RightContent components</Heading>
        <Grid columns={{minWidth: 240, max: 4}} gap={4}>
          <StatTile label="Articles" value={12} hint="4 this month" />
          <StatTile label="Average SEO score" value={null} hint="Appears after your first article" />
          <StatTile label="Published" value={8} hint="On 2 channels" />
          <StatTile label="Social posts" value={0} hint="Made from your articles" />
        </Grid>
        <Grid columns={{minWidth: 340, max: 2}} gap={4}>
          <Specimen title="KeywordInput" description="Comma lists split, duplicates dropped regardless of case, guidance for 2–3 keywords.">
            <KeywordInput value={keywords} onChange={setKeywords} />
          </Specimen>
          <SeoScorePanel score={null} keywords={keywords} />
          <Specimen title="UsageMeter" description="Turns amber at the limit.">
            <VStack gap={3}>
              <UsageMeter label="Articles generated" used={1} limit={3} />
              <UsageMeter label="Team members" used={1} limit={1} />
            </VStack>
          </Specimen>
          <SeoScorePanel score={78} keywords={keywords} />
        </Grid>
        <Specimen title="ChannelPicker" description="One status vocabulary everywhere: Always included, Higher plan, Coming soon.">
          <ChannelPicker channels={CHANNELS} value={channels} onChange={setChannels} limit={1} onUpgrade={() => {}} />
        </Specimen>
        <Specimen title="ConnectionRow" description="Status is a dot plus words, with one action that matches it.">
          <List hasDividers edge="flush">
            <ConnectionRow name="LinkedIn" description="Personal and company page posts" icon={Icons.LinkedInIcon} state="connected" action={<Button label="Manage" size="sm" variant="ghost" />} />
            <ConnectionRow name="X" description="Posts, threads and scheduled replies" icon={Icons.XIcon} state="not-connected" action={<Button label="Connect X" size="sm" />} />
            <ConnectionRow name="Reddit" description="Subreddits, communities and feeds" icon={Icons.RedditIcon} state="soon" />
          </List>
        </Specimen>
        <Specimen title="EmptyState" description="Says what's missing, why, and the one next step.">
          <EmptyState
            icon={<Icon icon={Icons.ArticlesIcon} size="lg" color="secondary" />}
            title="No articles yet"
            description="Generate one from keywords, or import an article you already wrote."
            actions={<Button label="New article" variant="primary" />}
          />
        </Specimen>
      </VStack>

      <Divider />
      <Text type="supporting" color="secondary">Themes: rightcontent (extends neutral). Radius 10px controls, 12px containers.</Text>
      <ScheduleDialog isOpen={isScheduleOpen} onOpenChange={setScheduleOpen} articles={[{value: 'a1', label: 'How to plan a SaaS content calendar'}]} />
    </Page>
  );
}
