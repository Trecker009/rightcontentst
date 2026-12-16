import {useState} from 'react';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {Skeleton} from '@astryxdesign/core/Skeleton';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {CHANNELS} from './data';
import {EyeIcon, ImageIcon, RefreshIcon} from './icons';
import {THUMBNAIL_CROPS, THUMBNAILS, type Thumbnail} from './sample';

export interface ThumbnailPanelProps {
  keywords: string[];
  value: Thumbnail | null;
  onChange: (thumbnail: Thumbnail) => void;
  onPreview: () => void;
  /** AI images left this month. */
  imagesLeft: number;
}

/**
 * One cover image for every channel, made from the article's keywords.
 * Check it in each channel's crop, make another, or preview the posts with it.
 */
export function ThumbnailPanel({keywords, value, onChange, onPreview, imagesLeft}: ThumbnailPanelProps) {
  const [isMaking, setMaking] = useState(false);
  const [used, setUsed] = useState(0);
  const [crop, setCrop] = useState<string>('blog');
  const left = Math.max(0, imagesLeft - used);
  const current = THUMBNAIL_CROPS.find((c) => c.id === crop)!;

  const make = () => {
    setMaking(true);
    window.setTimeout(() => {
      const index = value ? (THUMBNAILS.indexOf(value) + 1) % THUMBNAILS.length : 0;
      onChange(THUMBNAILS[index]);
      setUsed((u) => u + 1);
      setMaking(false);
    }, 1800);
  };

  return (
    <Card padding={5}>
      <VStack gap={4}>
        <HStack gap={3} vAlign="start" hAlign="between" wrap="wrap">
          <VStack gap={1}>
            <Heading level={2}>Thumbnail</Heading>
            <Text color="secondary">One cover image for the blog and every social post.</Text>
          </VStack>
          {value && !isMaking && (
            <HStack gap={2}>
              <Button label="Preview posts" icon={<Icon icon={EyeIcon} />} onClick={onPreview} />
              <Button label="Regenerate" icon={<Icon icon={RefreshIcon} />} onClick={make} isDisabled={left === 0} />
            </HStack>
          )}
        </HStack>

        <HStack gap={2} vAlign="center" wrap="wrap">
          <Text type="supporting" color="secondary">From your keywords</Text>
          {keywords.length ? keywords.map((k) => <Badge key={k} label={k} variant="purple" />) : <Text type="supporting">none yet</Text>}
        </HStack>

        {isMaking ? (
          <VStack gap={2}>
            <AspectRatio ratio={current.ratio}><Skeleton radius={3} /></AspectRatio>
            <Text type="supporting" color="secondary">Making a thumbnail from your keywords…</Text>
          </VStack>
        ) : value ? (
          <VStack gap={3}>
            <TabList value={crop} onChange={setCrop} hasDivider>
              {THUMBNAIL_CROPS.map((c) => {
                const ch = CHANNELS.find((x) => x.id === c.id)!;
                return <Tab key={c.id} value={c.id} label={c.label} icon={<Icon icon={ch.icon} size="sm" />} />;
              })}
            </TabList>
            <VStack hAlign="center">
              <VStack width={current.ratio < 1 ? '60%' : '100%'}>
                <AspectRatio ratio={current.ratio} fit="cover">
                  <img src={value.src} alt={value.alt} style={{objectPosition: value.position ?? '50% 50%'}} />
                </AspectRatio>
              </VStack>
            </VStack>
            <HStack gap={2} hAlign="between" wrap="wrap">
              <Text type="supporting" color="secondary" hasTabularNumbers>{current.label} crop, {current.size}</Text>
              <Text type="supporting" color="secondary">
                Stand-in photo: <Link href={value.creditHref} target="_blank">{value.credit}</Link>
              </Text>
            </HStack>
          </VStack>
        ) : (
          <HStack gap={3} vAlign="center" wrap="wrap">
            <Button label="Generate thumbnail" icon={<Icon icon={ImageIcon} />} onClick={make} isDisabled={keywords.length === 0 || left === 0} />
            <Text type="supporting" color="secondary" hasTabularNumbers>Uses 1 AI image. {left} left this month.</Text>
          </HStack>
        )}
        {value && !isMaking && (
          <Text type="supporting" color="secondary" hasTabularNumbers>Regenerating uses 1 AI image. {left} left this month.</Text>
        )}
      </VStack>
    </Card>
  );
}
