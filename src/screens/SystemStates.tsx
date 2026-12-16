import type {ComponentType, ReactNode, SVGProps} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {NavIcon} from '@astryxdesign/core/NavIcon';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Skeleton} from '@astryxdesign/core/Skeleton';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {AlertIcon, LogoIcon, LostIcon, OfflineIcon, RefreshIcon} from '../rc/icons';
import {href} from '../rc/router';

type Glyph = ComponentType<SVGProps<SVGSVGElement>>;

/** Full-window frame for states shown before or instead of the app. */
function FullScreen({children}: {children: ReactNode}) {
  return (
    <Layout
      height="fill"
      content={
        <LayoutContent padding={6}>
          <VStack height="100dvh" hAlign="center" vAlign="center">
            <VStack gap={6} hAlign="center" width="100%" maxWidth={440}>{children}</VStack>
            {/* Prototype only: the way back to the review gallery. */}
            <VStack paddingBlock={8}>
              <Link href={href('states')} type="supporting">Back to screen states</Link>
            </VStack>
          </VStack>
        </LayoutContent>
      }
    />
  );
}

/** Opening the app: the mark, the name, and a bar that says it is working. */
export function SplashScreen() {
  return (
    <FullScreen>
      <NavIcon icon={<Icon icon={LogoIcon} size="lg" />} />
      <VStack gap={2} hAlign="center">
        <Heading level={1}>RightContent</Heading>
        <Text color="secondary">Opening your workspace…</Text>
      </VStack>
      <VStack width={200}>
        <ProgressBar label="Opening your workspace" isIndeterminate isLabelHidden />
      </VStack>
    </FullScreen>
  );
}

function Problem({icon, title, body, actions, code}: {icon: Glyph; title: string; body: string; actions: ReactNode; code?: string}) {
  return (
    <VStack gap={5} hAlign="center">
      <Icon icon={icon} size="lg" color="secondary" />
      <VStack gap={2} hAlign="center">
        {code && <Text type="supporting" color="secondary" hasTabularNumbers>{code}</Text>}
        <Heading level={1} justify="center" textWrap="balance">{title}</Heading>
        <Text color="secondary" justify="center" textWrap="pretty">{body}</Text>
      </VStack>
      <HStack gap={2} hAlign="center" wrap="wrap">{actions}</HStack>
    </VStack>
  );
}

/** An address that isn't a screen. Shown inside the app, so the menu still works. */
export function NotFoundScreen() {
  return (
    <Page width={720}>
      <VStack paddingBlock={10}>
        <Problem
          icon={LostIcon}
          code="Error 404"
          title="This page doesn’t exist"
          body="The link may be old, or the article or post it pointed to was deleted. Everything else is where you left it."
          actions={
            <>
              <Button label="Go to dashboard" variant="primary" href={href('dashboard')} />
              <Button label="Open articles" href={href('articles')} />
            </>
          }
        />
      </VStack>
    </Page>
  );
}

/** The app failed to load or crashed. Says what is safe and offers the retry. */
export function ErrorScreen() {
  return (
    <FullScreen>
      <Problem
        icon={AlertIcon}
        code="Error 500"
        title="Something went wrong on our side"
        body="Your articles, drafts and schedule are saved. Reload to try again, or come back in a few minutes."
        actions={
          <>
            <Button label="Reload" variant="primary" icon={<Icon icon={RefreshIcon} />} onClick={() => window.location.reload()} />
            <Button label="Go to dashboard" href={href('dashboard')} />
          </>
        }
      />
    </FullScreen>
  );
}

/** No connection. Drafts keep saving on this device until it comes back. */
export function OfflineScreen() {
  return (
    <FullScreen>
      <Problem
        icon={OfflineIcon}
        title="You’re offline"
        body="We’ll reconnect as soon as your internet is back. Anything you type is kept on this device until then."
        actions={<Button label="Try again" variant="primary" icon={<Icon icon={RefreshIcon} />} onClick={() => window.location.reload()} />}
      />
    </FullScreen>
  );
}

/** Errors that happen inside a screen: one banner, at the place it happened. */
export function InlineErrorsScreen() {
  return (
    <Page width={880}>
      <PageHeader title="Errors inside a screen" parent={{label: 'Screen states', href: '#/states'}} />
      <VStack gap={4}>
        <Banner
          status="error"
          title="We couldn’t finish your article"
          description="The writer stopped at “Writing draft”. Your keywords are kept and no credit was used."
          endContent={<Button label="Try again" icon={<Icon icon={RefreshIcon} />} />}
        />
        <Banner
          status="error"
          title="LinkedIn didn’t accept the post"
          description="The connection expired on 14 Dec. Reconnect LinkedIn, then publish again; the post is saved as a draft."
          endContent={<Button label="Reconnect" href={href('settings/channels')} />}
        />
        <Banner
          status="warning"
          title="You’ve used all 3 articles this month"
          description="Imports still work and don’t use credits. New credits arrive on 1 Jan, or upgrade for more."
          endContent={<Button label="See plans" href={href('pricing')} />}
        />
        <Banner
          status="error"
          title="The payment didn’t go through"
          description="Your bank declined it. Nothing was charged; try another card or UPI."
          endContent={<Button label="Try again" href={`${href('settings/billing')}?plan=pro`} />}
        />
      </VStack>
      <Card padding={5}>
        <EmptyState
          icon={<Icon icon={AlertIcon} size="lg" color="secondary" />}
          title="This list didn’t load"
          description="We couldn’t reach the server. Nothing was lost; try again in a moment."
          actions={<Button label="Try again" icon={<Icon icon={RefreshIcon} />} />}
        />
      </Card>
    </Page>
  );
}

/** Placeholders while content loads: the shape of what is coming, nothing more. */
export function LoadingScreen() {
  return (
    <Page>
      <VStack gap={3}>
        <Skeleton width={120} height={14} />
        <Skeleton width={280} height={32} index={1} />
      </VStack>
      <Card padding={5}>
        <Grid columns={{minWidth: 180, max: 4}} gap={5}>
          {[0, 1, 2, 3].map((i) => (
            <VStack key={i} gap={2}>
              <Skeleton width="60%" height={14} index={i} />
              <Skeleton width={56} height={28} index={i} />
              <Skeleton width="80%" height={14} index={i} />
            </VStack>
          ))}
        </Grid>
      </Card>
      <Card padding={0}>
        <VStack>
          {[0, 1, 2, 3, 4].map((i) => (
            <VStack key={i}>
              {i > 0 && <Divider />}
              <HStack gap={4} padding={4} vAlign="center">
                <Skeleton width={36} height={36} radius="rounded" index={i} />
                <VStack gap={2} width="100%">
                  <Skeleton width="45%" height={14} index={i} />
                  <Skeleton width="25%" height={12} index={i} />
                </VStack>
                <Skeleton width={72} height={24} radius="rounded" index={i} />
              </HStack>
            </VStack>
          ))}
        </VStack>
      </Card>
    </Page>
  );
}
