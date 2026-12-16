import {useEffect} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {Icon} from '@astryxdesign/core/Icon';
import {NavIcon} from '@astryxdesign/core/NavIcon';
import {SideNav, SideNavHeading, SideNavItem, SideNavSection} from '@astryxdesign/core/SideNav';
import {VStack} from '@astryxdesign/core/VStack';
import {CreditsIndicator} from './rc/CreditsIndicator';
import {NewArticleNavButton} from './rc/NewArticleNavButton';
import {ProfileMenu} from './rc/ProfileMenu';
import {WORKSPACE} from './rc/data';
import {
  ArticlesIcon, CalendarIcon, DashboardIcon, LogoIcon, SocialIcon, TeamIcon,
} from './rc/icons';
import {FULL_SCREEN, TITLES, href, navigate, useRoute, type Route} from './rc/router';
import {PricingScreen} from './screens/Pricing';
import {StatesScreen} from './screens/States';
import {
  ErrorScreen, InlineErrorsScreen, LoadingScreen, NotFoundScreen, OfflineScreen, SplashScreen,
} from './screens/SystemStates';
import {DashboardScreen} from './screens/Dashboard';
import {ArticlesScreen} from './screens/Articles';
import {NewArticleScreen} from './screens/NewArticle';
import {SocialPostsScreen} from './screens/SocialPosts';
import {CalendarScreen} from './screens/Calendar';
import {TeamScreen} from './screens/Team';
import {SettingsScreen} from './screens/Settings';
import {DesignSystemScreen} from './screens/DesignSystem';

const NAV: {route: Route; label: string; icon: typeof DashboardIcon}[] = [
  {route: 'dashboard', label: 'Dashboard', icon: DashboardIcon},
  {route: 'articles', label: 'Articles', icon: ArticlesIcon},
  {route: 'social-posts', label: 'Social posts', icon: SocialIcon},
  {route: 'calendar', label: 'Calendar', icon: CalendarIcon},
  {route: 'team', label: 'Team', icon: TeamIcon},
];

export function App() {
  const route = useRoute();
  const upgrade = () => navigate('pricing');

  useEffect(() => {
    document.title = `${TITLES[route]} · RightContent`;
  }, [route]);

  // Splash, crash and offline replace the whole window.
  if (FULL_SCREEN.includes(route)) {
    return route === 'states/splash' ? <SplashScreen /> : route === 'states/error' ? <ErrorScreen /> : <OfflineScreen />;
  }

  return (
    <AppShell
      contentPadding={0}
      sideNav={
        <SideNav
          collapsible
          header={
            <SideNavHeading
              heading="RightContent"
              subheading={WORKSPACE.name}
              icon={<NavIcon icon={<Icon icon={LogoIcon} size="sm" />} />}
              headingHref={href('dashboard')}
            />
          }
          topContent={<NewArticleNavButton />}
          footer={
            <VStack gap={2}>
              <CreditsIndicator onUpgrade={upgrade} />
              <ProfileMenu onUpgrade={upgrade} />
            </VStack>
          }>
          <SideNavSection title="Menu" isHeaderHidden>
            {NAV.map((item) => (
              <SideNavItem
                key={item.route}
                size="lg"
                label={item.label}
                icon={item.icon}
                href={href(item.route)}
                isSelected={route === item.route || (item.route === 'articles' && route === 'new-article')}
              />
            ))}
          </SideNavSection>
        </SideNav>
      }>
      <Screen route={route} onUpgrade={upgrade} />
    </AppShell>
  );
}

function Screen({route, onUpgrade}: {route: Route; onUpgrade: () => void}) {
  switch (route) {
    case 'dashboard': return <DashboardScreen />;
    case 'articles': return <ArticlesScreen />;
    case 'new-article': return <NewArticleScreen onUpgrade={onUpgrade} />;
    case 'social-posts': return <SocialPostsScreen />;
    case 'calendar': return <CalendarScreen />;
    case 'team': return <TeamScreen onUpgrade={onUpgrade} />;
    case 'design-system': return <DesignSystemScreen />;
    case 'pricing': return <PricingScreen />;
    case 'states': return <StatesScreen />;
    case 'states/inline-errors': return <InlineErrorsScreen />;
    case 'states/loading': return <LoadingScreen />;
    case 'not-found': return <NotFoundScreen />;
    default: return <SettingsScreen route={route} onUpgrade={onUpgrade} />;
  }
}
