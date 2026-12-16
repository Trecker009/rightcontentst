import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {HStack} from '@astryxdesign/core/HStack';
import {IconButton} from '@astryxdesign/core/IconButton';
import {List, ListItem} from '@astryxdesign/core/List';
import {Icon} from '@astryxdesign/core/Icon';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {ArticlesIcon, PlusIcon, UploadIcon} from '../rc/icons';
import {hashParam, href} from '../rc/router';
import {Link} from '@astryxdesign/core/Link';
import {PreviewDialog} from '../rc/PreviewDialog';
import {EyeIcon} from '../rc/icons';

import {THUMBNAILS, SAMPLE_ARTICLE, SAMPLE_POSTS, formatDay, useSampleContent} from '../rc/sample';

const TABS = ['all', 'published', 'draft', 'scheduled'] as const;
const readTab = () => {
  const t = hashParam('tab');
  return t && (TABS as readonly string[]).includes(t) ? t : 'all';
};

type ArticleRow = {id: string; title: string; status: string; seo: number | null; updated: string};

const SAMPLE_ROWS: ArticleRow[] = [
  {id: SAMPLE_ARTICLE.id, title: SAMPLE_ARTICLE.title, status: SAMPLE_ARTICLE.status, seo: SAMPLE_ARTICLE.seo.score, updated: formatDay(SAMPLE_ARTICLE.publishedOn)},
];
const TAB_STATUS: Record<string, string> = {published: 'Published', draft: 'Draft', scheduled: 'Scheduled'};

export function ArticlesScreen() {
  const [tab, setTabState] = useState(readTab);
  const setTab = (next: string) => {
    setTabState(next);
    window.history.replaceState(null, '', next === 'all' ? href('articles') : `${href('articles')}?tab=${next}`);
  };
  const [query, setQuery] = useState('');
  const [isPreviewOpen, setPreviewOpen] = useState(false);
  const isPhone = useMediaQuery('(max-width: 640px)');
  const all = useSampleContent() ? SAMPLE_ROWS : [];
  const count = (status: string) => all.filter((a) => a.status === status).length;
  const counts = {all: all.length, published: count('Published'), draft: count('Draft'), scheduled: count('Scheduled')};
  const rows = all.filter((a) => (tab === 'all' || a.status === TAB_STATUS[tab]) && a.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Page>
      <PageHeader
        title="Articles"
        description={counts.all === 1 ? '1 article' : `${counts.all} articles`}
        actions={counts.all === 0 ? undefined : (
          <>
            <Button label="Import article" icon={<Icon icon={UploadIcon} />} href={`${href('new-article')}?mode=import`} />
            <Button label="New article" variant="primary" icon={<Icon icon={PlusIcon} />} href={href('new-article')} />
          </>
        )}
      />
      <VStack gap={4}>
        <HStack gap={4} vAlign="center" hAlign="between" wrap="wrap">
          <TabList value={tab} onChange={setTab} hasDivider={false} overflow="scroll" edge={isPhone ? "bleed" : "padded"}>
            <Tab value="all" label="All" endContent={<Text type="supporting" color="secondary" hasTabularNumbers>{counts.all}</Text>} />
            <Tab value="published" label="Published" endContent={<Text type="supporting" color="secondary" hasTabularNumbers>{counts.published}</Text>} />
            <Tab value="draft" label="Drafts" endContent={<Text type="supporting" color="secondary" hasTabularNumbers>{counts.draft}</Text>} />
            <Tab value="scheduled" label="Scheduled" endContent={<Text type="supporting" color="secondary" hasTabularNumbers>{counts.scheduled}</Text>} />
          </TabList>
          <TextInput label="Search articles" isLabelHidden placeholder="Search articles" startIcon="search" value={query} onChange={setQuery} hasClear width={isPhone ? "100%" : 260} />
        </HStack>
        {isPhone && rows.length > 0 ? (
          // On a phone each article is a row of a list, so the title wraps in full and Preview stays in view.
          <List hasDividers edge="flush">
            {rows.map((a) => (
              <ListItem
                key={a.id}
                itemKey={a.id}
                align="start"
                label={<Link href={`${href('new-article')}?article=${a.id}`}>{a.title}</Link>}
                description={<Text type="supporting" color="secondary">{a.status}, updated {a.updated}</Text>}
                endContent={<IconButton label="Preview" variant="ghost" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewOpen(true)} />}
              />
            ))}
          </List>
        ) : (
        <Table<ArticleRow>
          data={rows}
          idKey="id"
          hasHover
          columns={[
            {key: 'title', header: 'Title', renderCell: (a) => <Link href={`${href('new-article')}?article=${a.id}`}>{a.title}</Link>},
            {key: 'status', header: 'Status', width: pixel(130)},
            ...(isPhone ? [] : [
              {key: 'seo' as const, header: 'SEO score', width: pixel(120), align: 'end' as const, renderCell: (a: ArticleRow) => <Text hasTabularNumbers>{a.seo ?? '—'}</Text>},
              {key: 'updated' as const, header: 'Updated', width: pixel(150)},
            ]),
            {
              key: 'id' as const,
              header: 'Actions',
              width: pixel(140),
              align: 'end' as const,
              renderCell: () => <Button label="Preview" variant="ghost" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewOpen(true)} />,
            },
          ]}
          emptyState={
            <EmptyState
              icon={<Icon icon={ArticlesIcon} size="lg" color="secondary" />}
              title="No articles yet"
              description="Generate one from keywords, or import an article you already wrote. Imports don’t use credits."
              actions={
                <>
                  <Button label="New article" variant="primary" href={href('new-article')} />
                  <Button label="Import article" href={`${href('new-article')}?mode=import`} />
                </>
              }
            />
          }
        />
        )}
      </VStack>
      <PreviewDialog isOpen={isPreviewOpen} onOpenChange={setPreviewOpen} article={SAMPLE_ARTICLE} posts={{linkedin: SAMPLE_POSTS[0].text}} thumbnail={THUMBNAILS[2]} />
    </Page>
  );
}
