import {Avatar} from '@astryxdesign/core/Avatar';
import {Badge} from '@astryxdesign/core/Badge';
import {DropdownMenu} from '@astryxdesign/core/DropdownMenu';
import {IconButton} from '@astryxdesign/core/IconButton';
import {VStack} from '@astryxdesign/core/VStack';
import {useSideNavCollapse} from '@astryxdesign/core/SideNav';
import {PLAN, WORKSPACE} from './data';
import {href} from './router';
import {BuildingIcon, CardIcon, ComponentsIcon, GlobeIcon, LogOutIcon, PlugIcon, RocketIcon, StatesIcon, UserIcon} from './icons';
import {Icon} from '@astryxdesign/core/Icon';

/** Account menu: the owner and their tier, with every account page inside. */
export function ProfileMenu({onUpgrade}: {onUpgrade: () => void}) {
  const {isCollapsed} = useSideNavCollapse();
  const items = [
    {type: 'section' as const, title: 'owner@yourcompany.com', items: [
      {label: 'Profile', icon: <Icon icon={UserIcon} />, href: href('settings/profile')},
      {label: 'Workspace', icon: <Icon icon={BuildingIcon} />, href: href('settings/workspace')},
      {label: 'Channels', icon: <Icon icon={PlugIcon} />, href: href('settings/channels')},
      {label: 'Website', icon: <Icon icon={GlobeIcon} />, href: href('settings/website')},
      {label: 'Billing', icon: <Icon icon={CardIcon} />, href: href('settings/billing')},
    ]},
    {type: 'divider' as const},
    {label: 'Upgrade plan', icon: <Icon icon={RocketIcon} color="accent" />, onClick: onUpgrade},
    {label: 'Design system', icon: <Icon icon={ComponentsIcon} />, href: href('design-system')},
    {label: 'Screen states', icon: <Icon icon={StatesIcon} />, href: href('states')},
    {type: 'divider' as const},
    {label: 'Log out', icon: <Icon icon={LogOutIcon} />, variant: 'destructive' as const},
  ];
  // Larger avatar (32px) with tinted initials so the owner reads at a glance.
  const avatar = <Avatar name={WORKSPACE.owner} size={isCollapsed ? 24 : 32} />;
  return (
    <VStack hAlign={isCollapsed ? 'center' : 'stretch'} className="rc-profile">
      {isCollapsed ? (
        <DropdownMenu
          items={items}
          placement="end"
          menuMaxHeight={520}
          alignment="end"
          renderTrigger={(p) => <IconButton {...(p as object)} label={`${WORKSPACE.owner}, ${PLAN.name} plan`} tooltip={`${WORKSPACE.owner}, ${PLAN.name} plan`} variant="ghost" icon={avatar} />}
        />
      ) : (
        <DropdownMenu
          items={items}
          placement="above"
          menuWidth={240}
          menuMaxHeight={520}
          hasChevron={false}
          button={{label: WORKSPACE.owner, variant: 'ghost', size: 'lg', width: '100%', icon: avatar, endContent: <Badge label={PLAN.name} variant="neutral" />}}
        />
      )}
    </VStack>
  );
}
