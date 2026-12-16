import {Fragment} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack} from '@astryxdesign/core/HStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import type {ComponentType, SVGProps} from 'react';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';

export interface StatTileProps {
  label: string;
  /** null = no data yet: shows an em dash and the empty hint. */
  value: string | number | null;
  /** What the number means, or when it will appear. */
  hint: string;
  /** Colour-coded icon: each figure keeps its own colour everywhere it appears. */
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'teal' | 'pink';
}

/** One figure: a colour-coded icon and label, the number in tabular figures, what it means. No box of its own. */
export function StatTile({label, value, hint, icon, color = 'blue'}: StatTileProps) {
  const isEmpty = value === null;
  return (
    <VStack gap={1}>
      <HStack gap={2} vAlign="center">
        {icon && <Icon icon={icon} size="sm" color={color} />}
        <Text type="supporting" color="secondary">{label}</Text>
      </HStack>
      <Text size="2xl" weight="semibold" hasTabularNumbers color={isEmpty ? 'secondary' : 'primary'}>
        {isEmpty ? '—' : value}
      </Text>
      <Text type="supporting" color="secondary">{hint}</Text>
    </VStack>
  );
}

/**
 * Sibling figures in one strip, parted by hairlines rather than a card each.
 * Two by two on narrow screens.
 */
export function StatStrip({stats}: {stats: StatTileProps[]}) {
  const isNarrow = useMediaQuery('(max-width: 1100px)');
  return (
    <Card>
      {isNarrow ? (
        <Grid columns={2} gap={5}>
          {stats.map((s) => <StatTile key={s.label} {...s} />)}
        </Grid>
      ) : (
        <HStack gap={5} vAlign="stretch">
          {stats.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 && <VStack><Divider orientation="vertical" /></VStack>}
              <StackItem size="fill"><StatTile {...s} /></StackItem>
            </Fragment>
          ))}
        </HStack>
      )}
    </Card>
  );
}
