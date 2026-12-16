import type {ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {List, ListItem} from '@astryxdesign/core/List';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {GaugeIcon} from './icons';

export interface SeoScorePanelProps {
  /** null until an article has been generated or imported. */
  score: number | null;
  keywords: string[];
  /** Checks shown once there is a score. */
  details?: {readability: string; headings: string};
  /** In the side panel the panel edge is the frame, so no card of its own. */
  isBare?: boolean;
}

/** SEO score. Before an article exists it explains what will appear. */
export function SeoScorePanel({score, keywords, details, isBare}: SeoScorePanelProps) {
  const rows = (
    <List density="compact" hasDividers>
      <ListItem label="Keywords" endContent={<Text color="secondary" hasTabularNumbers>{keywords.length} added</Text>} />
      <ListItem label="Readability" endContent={<Text color="secondary">{details?.readability ?? 'After generation'}</Text>} />
      <ListItem label="Headings and meta" description={details?.headings ?? 'After generation'} />
    </List>
  );
  const body = (
    <VStack gap={4}>
      <HStack gap={2} vAlign="center">
        <Icon icon={GaugeIcon} color="secondary" />
        <Heading level={2}>SEO score</Heading>
      </HStack>
      {score === null ? (
        <VStack gap={3}>
          <Text color="secondary">Your score appears after the article is generated. Aim for 70 or higher.</Text>
          {rows}
        </VStack>
      ) : (
        <VStack gap={4}>
          <ProgressBar
            label="SEO score"
            value={score}
            hasValueLabel
            formatValueLabel={(v) => `${v} / 100`}
            variant={score >= 70 ? 'success' : score >= 40 ? 'warning' : 'error'}
            marks={[{value: 70, label: 'Target'}]}
          />
          {rows}
        </VStack>
      )}
    </VStack>
  );
  return isBare ? (body as ReactNode) : <Card>{body}</Card>;
}
