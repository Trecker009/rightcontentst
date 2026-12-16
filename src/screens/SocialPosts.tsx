import {Button} from '@astryxdesign/core/Button';
import {IconButton} from '@astryxdesign/core/IconButton';
import {List, ListItem} from '@astryxdesign/core/List';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {CHANNELS} from '../rc/data';
import {SocialIcon} from '../rc/icons';
import {href} from '../rc/router';
import {useState} from 'react';
import {PreviewDialog} from '../rc/PreviewDialog';
import {EyeIcon} from '../rc/icons';

import {THUMBNAILS, SAMPLE_ARTICLE, SAMPLE_POSTS, formatDay, useSampleContent, type SamplePost} from '../rc/sample';

export function SocialPostsScreen() {
  const posts = useSampleContent() ? SAMPLE_POSTS : [];
  const isPhone = useMediaQuery('(max-width: 640px)');
  const [previewing, setPreviewing] = useState<SamplePost | null>(null);
  return (
    <Page>
      <PageHeader
        title="Social posts"
        description={posts.length
          ? `${posts.length} posts made from “${SAMPLE_ARTICLE.title}”.`
          : 'Posts made from your articles for LinkedIn, X, Reddit and Instagram.'}
      />
      {isPhone && posts.length > 0 ? (
        // On a phone each post is a row of a list: the channel, the post, and its Preview action all stay in view.
        <List hasDividers edge="flush">
          {posts.map((p) => {
            const c = CHANNELS.find((ch) => ch.id === p.channel)!;
            return (
              <ListItem
                key={p.id}
                itemKey={p.id}
                align="start"
                startContent={<Icon icon={c.icon} />}
                label={c.name}
                description={<Text type="supporting" color="secondary" maxLines={3}>{p.text}</Text>}
                endContent={<IconButton label="Preview" variant="ghost" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewing(p)} />}
              />
            );
          })}
        </List>
      ) : (
      <Table<SamplePost>
        data={posts}
        idKey="id"
        columns={[
          {
            key: 'channel',
            header: 'Channel',
            width: pixel(isPhone ? 48 : 160),
            renderCell: (p) => {
              const c = CHANNELS.find((ch) => ch.id === p.channel)!;
              // On a phone the logo alone names the channel, so the post and its action stay in view.
              return isPhone ? (
                <Icon icon={c.icon} aria-label={c.name} />
              ) : (
                <HStack gap={2} vAlign="center">
                  <Icon icon={c.icon} />
                  <Text>{c.name}</Text>
                </HStack>
              );
            },
          },
          {key: 'text', header: 'Post', renderCell: (p) => <Text maxLines={isPhone ? 3 : 0}>{p.text}</Text>},
          ...(isPhone ? [] : [
            {key: 'status' as const, header: 'Status', width: pixel(130)},
            {key: 'date' as const, header: 'Date', width: pixel(140), renderCell: (p: SamplePost) => <Text hasTabularNumbers>{formatDay(p.date)}</Text>},
          ]),
          {
            key: 'id' as const,
            header: 'Actions',
            width: pixel(isPhone ? 56 : 140),
            align: 'end' as const,
            renderCell: (p: SamplePost) => isPhone
              ? <IconButton label="Preview" variant="ghost" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewing(p)} />
              : <Button label="Preview" variant="ghost" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewing(p)} />,
          },
        ]}
        emptyState={
          <EmptyState
            icon={<Icon icon={SocialIcon} size="lg" color="secondary" />}
            title="No social posts yet"
            description="When you write an article, RightContent drafts a post for each channel you picked."
            actions={
              <>
                <Button label="New article" variant="primary" href={href('new-article')} />
                <Button label="Connect social accounts" href={href('settings/channels')} />
              </>
            }
          />
        }
      />
      )}
      <PreviewDialog
        isOpen={previewing !== null}
        onOpenChange={(o) => { if (!o) setPreviewing(null); }}
        article={SAMPLE_ARTICLE}
        channel={previewing?.channel}
        posts={previewing ? {[previewing.channel]: previewing.text} : {}}
        thumbnail={THUMBNAILS[2]}
      />
    </Page>
  );
}
