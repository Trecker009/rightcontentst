import type {ReactNode} from 'react';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {StackItem} from '@astryxdesign/core/Stack';

export interface PageHeaderProps {
  title: string;
  /** One line under the title. Secondary text token, never below 4.5:1. */
  description?: ReactNode;
  /** Only for nested pages (Settings › Billing). Top-level pages have none. */
  parent?: {label: string; href: string};
  /** Right-aligned actions. At most one primary button per page. */
  actions?: ReactNode;
}

/** The single page header pattern used by every screen. */
export function PageHeader({title, description, parent, actions}: PageHeaderProps) {
  return (
    <VStack gap={2}>
      {parent && (
        <Breadcrumbs variant="supporting" separator="›">
          <BreadcrumbItem href={parent.href}>{parent.label}</BreadcrumbItem>
          <BreadcrumbItem>{title}</BreadcrumbItem>
        </Breadcrumbs>
      )}
      <HStack gap={4} vAlign="center" wrap="wrap">
        <StackItem size="fill">
          <VStack gap={1}>
            <Heading level={1}>{title}</Heading>
            {description && <Text color="secondary">{description}</Text>}
          </VStack>
        </StackItem>
        {actions && <HStack gap={2} wrap="wrap">{actions}</HStack>}
      </HStack>
    </VStack>
  );
}
