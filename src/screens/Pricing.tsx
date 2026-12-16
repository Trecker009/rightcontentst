import type {ReactNode} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {NEXT_PLAN, PLAN, formatINR} from '../rc/data';
import {CheckIcon} from '../rc/icons';
import {href} from '../rc/router';

const [articles, social, images] = PLAN.usage;
const FREE_FEATURES = [
  `${articles.limit} articles a month`,
  `${social.limit} social posts a month`,
  `${images.limit} AI images a month`,
  'Blog and 1 social channel',
  '1 team member',
];

/** Pick a plan. Choosing one moves to Billing, where the details and payment are entered. */
export function PricingScreen() {
  return (
    <Page>
      <PageHeader
        title="Plans"
        description="Pick the plan that fits how much you publish. Prices are monthly, before GST."
        parent={{label: 'Billing', href: href('settings/billing')}}
      />
      <Grid columns={{minWidth: 300, max: 2}} gap={6} align="stretch">
        <PlanCard
          name={PLAN.name}
          price={formatINR(0)}
          note="Free forever"
          features={FREE_FEATURES}
          action={<Button label="Your current plan" isDisabled width="100%" />}
          badge={<Badge label="Current" variant="neutral" />}
        />
        <PlanCard
          name={NEXT_PLAN.name}
          price={formatINR(NEXT_PLAN.basePrice)}
          note="a month, plus 18% GST"
          features={NEXT_PLAN.unlocks}
          action={<Button label={`Choose ${NEXT_PLAN.name}`} variant="primary" width="100%" href={`${href('settings/billing')}?plan=${NEXT_PLAN.name.toLowerCase()}`} />}
          isFeatured
        />
      </Grid>
      <Text type="supporting" color="secondary">Change or cancel any time from Billing. Unused credits don’t carry over.</Text>
    </Page>
  );
}

function PlanCard({name, price, note, features, action, badge, isFeatured}: {
  name: string; price: string; note: string; features: string[];
  action: ReactNode; badge?: ReactNode; isFeatured?: boolean;
}) {
  return (
    <Card padding={6} variant={isFeatured ? 'default' : 'muted'}>
      <VStack gap={5}>
        <HStack gap={2} vAlign="center" hAlign="between">
          <Heading level={2}>{name}</Heading>
          {badge}
        </HStack>
        <VStack gap={1}>
          <Text type="display-2" hasTabularNumbers>{price}</Text>
          <Text color="secondary">{note}</Text>
        </VStack>
        {action}
        <Divider />
        <List density="compact">
          {features.map((f) => (
            <ListItem key={f} label={f} startContent={<Icon icon={CheckIcon} color={isFeatured ? 'accent' : 'secondary'} />} />
          ))}
        </List>
      </VStack>
    </Card>
  );
}
