import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {useSideNavCollapse} from '@astryxdesign/core/SideNav';
import {PLAN} from './data';
import {RocketIcon} from './icons';

/**
 * Sidebar footer: plan, article credits left, one way to upgrade.
 * Collapsed, it folds to one icon button in the nav's icon column; the plan
 * and credits move into its tooltip so nothing is lost.
 */
export function CreditsIndicator({onUpgrade}: {onUpgrade: () => void}) {
  const {isCollapsed} = useSideNavCollapse();
  const articles = PLAN.usage[0];
  const left = articles.limit - articles.used;
  const summary = `${PLAN.name} plan, ${left} of ${articles.limit} article credits left`;

  if (isCollapsed) {
    return (
      <VStack hAlign="center" paddingBlock={1} className="rc-upgrade">
        <IconButton
          label="Upgrade plan"
          tooltip={`Upgrade plan. ${summary}.`}
          variant="primary"
          icon={<Icon icon={RocketIcon} />}
          onClick={onUpgrade}
        />
      </VStack>
    );
  }

  return (
    <VStack gap={2} paddingInline={3} paddingBlock={2}>
      <HStack hAlign="between" vAlign="center">
        <Text type="supporting" weight="medium">{PLAN.name} plan</Text>
        <Text type="supporting" color="secondary" hasTabularNumbers>{left} of {articles.limit} left</Text>
      </HStack>
      <ProgressBar label="Article credits used this month" isLabelHidden value={articles.used} max={articles.limit} />
      {/* Highlighted in the theme's amber, not the brand purple of New article (see .rc-upgrade). */}
      <VStack className="rc-upgrade">
        <Button label="Upgrade plan" variant="primary" icon={<Icon icon={RocketIcon} />} width="100%" onClick={onUpgrade} />
      </VStack>
    </VStack>
  );
}
