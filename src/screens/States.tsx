import type {ComponentType, SVGProps} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {
  AlertIcon, ArticlesIcon, CalendarIcon, DashboardIcon, LogoIcon, LostIcon, OfflineIcon, SocialIcon, TeamIcon,
} from '../rc/icons';
import {href, navigate, type Route} from '../rc/router';
import {setSampleContent, useSampleContent} from '../rc/sample';

type Glyph = ComponentType<SVGProps<SVGSVGElement>>;
type Entry = {title: string; body: string; icon: Glyph; route: Route; isEmpty?: boolean};

const GROUPS: {title: string; body: string; entries: Entry[]}[] = [
  {
    title: 'Whole window',
    body: 'Shown before the app opens, or instead of it.',
    entries: [
      {title: 'Opening', body: 'The splash while the workspace loads.', icon: LogoIcon, route: 'states/splash'},
      {title: 'Something went wrong', body: 'The app failed to load. Says what is safe and offers a reload.', icon: AlertIcon, route: 'states/error'},
      {title: 'Offline', body: 'No connection. Drafts keep saving on this device.', icon: OfflineIcon, route: 'states/offline'},
    ],
  },
  {
    title: 'Inside the app',
    body: 'The menu stays, so there is always a way back.',
    entries: [
      {title: 'Page not found', body: 'An old or mistyped link. Opens for any address that isn’t a screen.', icon: LostIcon, route: 'not-found'},
      {title: 'Errors inside a screen', body: 'Generation failed, a channel refused a post, credits ran out, a payment failed, a list didn’t load.', icon: AlertIcon, route: 'states/inline-errors'},
      {title: 'Loading placeholders', body: 'Skeletons in the shape of the page while it loads.', icon: DashboardIcon, route: 'states/loading'},
    ],
  },
  {
    title: 'Empty',
    body: 'Each screen with nothing in it yet. Opening one turns sample content off.',
    entries: [
      {title: 'Dashboard, first visit', body: 'Three first steps and figures that appear later.', icon: DashboardIcon, route: 'dashboard', isEmpty: true},
      {title: 'Articles', body: 'No articles yet: generate or import.', icon: ArticlesIcon, route: 'articles', isEmpty: true},
      {title: 'Social posts', body: 'Posts come from articles.', icon: SocialIcon, route: 'social-posts', isEmpty: true},
      {title: 'Calendar', body: 'Nothing scheduled on any day.', icon: CalendarIcon, route: 'calendar', isEmpty: true},
      {title: 'Team', body: 'Only you so far.', icon: TeamIcon, route: 'team', isEmpty: true},
    ],
  },
];

/** Every state that isn't the happy path, in one place to review. */
export function StatesScreen() {
  const isSample = useSampleContent();
  const open = (e: Entry) => {
    if (e.isEmpty) setSampleContent(false);
    navigate(e.route);
  };

  return (
    <Page>
      <PageHeader
        title="Screen states"
        description="Splash, errors, 404, empty screens and loading placeholders, for review."
        parent={{label: 'Design system', href: href('design-system')}}
      />
      <Card variant="muted" padding={4}>
        <HStack gap={4} vAlign="center" hAlign="between" wrap="wrap">
          <VStack gap={1}>
            <Text weight="semibold">Sample content</Text>
            <Text type="supporting" color="secondary">Turn it back on to see the screens filled in again.</Text>
          </VStack>
          <Switch label="Show sample content" isLabelHidden value={isSample} onChange={setSampleContent} />
        </HStack>
      </Card>
      {GROUPS.map((g) => (
        <VStack key={g.title} gap={3}>
          <VStack gap={1}>
            <Heading level={2}>{g.title}</Heading>
            <Text color="secondary">{g.body}</Text>
          </VStack>
          <Grid columns={{minWidth: 260, max: 3}} gap={4}>
            {g.entries.map((e) => (
              <Card key={e.title} padding={5}>
                <VStack gap={4} height="100%">
                  <VStack gap={1}>
                    <HStack gap={2} vAlign="center">
                      <Icon icon={e.icon} size="sm" color="secondary" />
                      <Heading level={3}>{e.title}</Heading>
                    </HStack>
                    <Text type="supporting" color="secondary">{e.body}</Text>
                  </VStack>
                  <HStack>
                    <Button label="Open" onClick={() => open(e)} />
                  </HStack>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>
      ))}
    </Page>
  );
}
