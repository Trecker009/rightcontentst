import {useState} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {FirstSteps} from '../rc/FirstSteps';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {StatStrip} from '../rc/StatTile';
import {ArticlesIcon, GaugeIcon, GlobeIcon, SocialIcon} from '../rc/icons';
import {WORKSPACE} from '../rc/data';
import {href} from '../rc/router';
import {SAMPLE_ARTICLE, SAMPLE_POSTS, useSampleContent} from '../rc/sample';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function DashboardScreen() {
  const [hello] = useState(greeting);
  const firstName = WORKSPACE.owner.split(' ')[0];
  const has = useSampleContent();
  return (
    <Page>
      <PageHeader
        title={`${hello}, ${firstName}`}
        description={has ? 'Your first article is live. Schedule what comes next.' : 'Three steps to your first published article.'}
      />
      <Card padding={6}>
        <VStack gap={5}>
          <VStack gap={1}>
            <Heading level={2}>Get started</Heading>
            <Text color="secondary">{has ? 'Two of three done. Schedule a post to finish.' : 'Your numbers below fill in once your first article is published.'}</Text>
          </VStack>
          <FirstSteps
            steps={[
              {title: 'Connect your website', description: 'Add your Content API key or a deploy hook so articles go live on your site.', href: href('settings/website'), actionLabel: 'Connect', tone: 'ghost', textTone: 'green', isDone: has},
              {title: 'Write an article', description: 'Generate from keywords, or import one you already have at no credit cost.', href: href('new-article'), actionLabel: 'New article', isPrimary: true, isDone: has},
              {title: 'Schedule it', description: 'Pick a date and channel on the calendar.', href: href('calendar'), actionLabel: 'Open calendar', tone: 'ink'},
            ]}
          />
        </VStack>
      </Card>
      <VStack gap={3}>
        <Heading level={2}>Your numbers</Heading>
        <StatStrip
          stats={[
            {label: 'Articles', icon: ArticlesIcon, color: 'blue', value: has ? 1 : null, hint: 'Counts published and draft articles'},
            {label: 'Average SEO score', icon: GaugeIcon, color: 'green', value: has ? SAMPLE_ARTICLE.seo.score : null, hint: has ? 'Across your published articles' : 'Appears after your first article'},
            {label: 'Published', icon: GlobeIcon, color: 'purple', value: has ? 1 : null, hint: 'Articles live on your channels'},
            {label: 'Social posts', icon: SocialIcon, color: 'orange', value: has ? SAMPLE_POSTS.length : null, hint: 'Made from your articles'},
          ]}
        />
      </VStack>
    </Page>
  );
}
