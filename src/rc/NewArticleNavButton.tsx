import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {useSideNavCollapse} from '@astryxdesign/core/SideNav';
import {VStack} from '@astryxdesign/core/VStack';
import {PlusIcon} from './icons';
import {href} from './router';

/** The sidebar's New article action, the app's primary action (brand purple): a full-width button, or one icon when the nav is collapsed. */
export function NewArticleNavButton() {
  const {isCollapsed} = useSideNavCollapse();
  if (isCollapsed) {
    return (
      <VStack hAlign="center">
        <IconButton label="New article" tooltip="New article" variant="primary" icon={<Icon icon={PlusIcon} />} href={href('new-article')} />
      </VStack>
    );
  }
  return (
    <VStack paddingInline={2}>
      <Button label="New article" variant="primary" icon={<Icon icon={PlusIcon} />} href={href('new-article')} width="100%" />
    </VStack>
  );
}
