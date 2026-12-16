import {useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {DateInput} from '@astryxdesign/core/DateInput';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent, LayoutFooter} from '@astryxdesign/core/Layout';
import {List, ListItem} from '@astryxdesign/core/List';
import {Selector} from '@astryxdesign/core/Selector';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TimeInput} from '@astryxdesign/core/TimeInput';
import {VStack} from '@astryxdesign/core/VStack';
import type {ISODateString} from '@astryxdesign/core/Calendar';
import type {ISOTimeString} from '@astryxdesign/core/TimeInput';
import {CHANNELS, type ChannelId} from './data';
import {ArticlesIcon} from './icons';
import {href} from './router';
import {formatDay, removeScheduled, saveScheduled, type ScheduleItem} from './sample';

export interface ScheduleDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** Articles that can be scheduled. Empty shows a way to write one. */
  articles: {value: string; label: string}[];
  defaultDate?: ISODateString;
  /** A scheduled item to change. Unset: a new one. */
  item?: ScheduleItem;
  /** After saving: show this item on the calendar. */
  onViewDay?: (date: string) => void;
}

const REPEAT = [
  {value: 'none', label: 'Does not repeat'},
  {value: 'daily', label: 'Daily'},
  {value: 'weekly', label: 'Weekly'},
  {value: 'monthly', label: 'Monthly'},
];
const CHANNEL_OPTIONS = [{value: 'blog', label: 'Blog'}, {value: 'linkedin', label: 'LinkedIn'}];
const channelName = (id: string) => CHANNELS.find((c) => c.id === id)?.name ?? id;
const timeLabel = (t?: string) => (t ? t.slice(0, 5) : '');

/**
 * Schedule a post, or change one already scheduled.
 * Saving shows what was scheduled, where and when, with a way to see it on the
 * calendar or schedule another. A scheduled item can be moved or unscheduled.
 */
export function ScheduleDialog(props: ScheduleDialogProps) {
  return (
    <Dialog isOpen={props.isOpen} onOpenChange={props.onOpenChange} purpose="form" width={480}>
      {/* Keyed so every opening starts from the item being changed or the picked day. */}
      <ScheduleBody key={`${props.isOpen}-${props.item?.id ?? 'new'}-${props.defaultDate}`} {...props} />
    </Dialog>
  );
}

function ScheduleBody({onOpenChange, articles, defaultDate, item, onViewDay}: ScheduleDialogProps) {
  const [content, setContent] = useState<string | undefined>(item ? 'existing' : articles[0]?.value);
  const [channel, setChannel] = useState<string | undefined>(item?.channel ?? 'blog');
  const [date, setDate] = useState<ISODateString | undefined>((item?.date ?? defaultDate) as ISODateString | undefined);
  const [time, setTime] = useState<ISOTimeString | undefined>(item?.time as ISOTimeString | undefined);
  const [repeat, setRepeat] = useState<string>(item?.repeat ?? 'none');
  const [note, setNote] = useState(item?.note ?? '');
  const [saved, setSaved] = useState<ScheduleItem | null>(null);
  const isEdit = Boolean(item);
  const hasContent = articles.length > 0 || isEdit;

  const close = () => onOpenChange(false);
  const save = () => {
    const title = item?.title ?? articles.find((a) => a.value === content)?.label ?? 'Post';
    const next: ScheduleItem = {
      id: item?.id ?? `s${Date.now()}`,
      date: date!, time: time ?? undefined, channel: channel as ChannelId, title,
      status: 'Scheduled', repeat, note,
    };
    saveScheduled(next);
    setSaved(next);
  };
  const unschedule = () => { if (item) removeScheduled(item.id); close(); };

  const title = saved ? (isEdit ? 'Schedule updated' : 'Post scheduled') : isEdit ? 'Edit scheduled post' : 'Schedule a post';
  const subtitle = saved ? undefined : isEdit ? item!.title : 'Pick an article, a channel and a time.';

  return (
      <Layout
        height="auto"
        header={<DialogHeader title={title} subtitle={subtitle} onOpenChange={onOpenChange} />}
        content={
          <LayoutContent>
            {saved ? (
              <Summary item={saved} />
            ) : hasContent ? (
              <FormLayout defaultOptionality="required">
                {!isEdit && (
                  <Selector label="Article" options={articles} value={content} onChange={(v) => setContent(v ?? undefined)} placeholder="Choose an article" width="100%" />
                )}
                <Selector label="Channel" options={CHANNEL_OPTIONS} value={channel} onChange={(v) => setChannel(v ?? undefined)} width="100%" />
                <HStack gap={3} wrap="wrap">
                  <DateInput label="Date" value={date} onChange={setDate} width={200} />
                  <TimeInput label="Time (IST, UTC+5:30)" value={time} onChange={setTime} width={200} />
                </HStack>
                <Selector label="Repeat" options={REPEAT} value={repeat} onChange={(v) => setRepeat(v ?? 'none')} width="100%" />
                <TextArea label="Note" isOptional value={note} onChange={setNote} rows={2} />
              </FormLayout>
            ) : (
              <EmptyState
                isCompact
                icon={<Icon icon={ArticlesIcon} size="lg" color="secondary" />}
                title="Nothing to schedule yet"
                description="Write or import an article first, then come back to schedule it."
                actions={<Button label="New article" variant="primary" href={href('new-article')} />}
              />
            )}
          </LayoutContent>
        }
        footer={
          saved ? (
            <LayoutFooter>
              <HStack gap={2} hAlign="end" wrap="wrap">
                {!isEdit && <Button label="Schedule another" variant="ghost" onClick={() => { setSaved(null); setTime(undefined); setNote(''); }} />}
                {onViewDay && <Button label="View on calendar" onClick={() => { onViewDay(saved.date); close(); }} />}
                <Button label="Done" variant="primary" onClick={close} />
              </HStack>
            </LayoutFooter>
          ) : hasContent ? (
            <LayoutFooter>
              <HStack gap={2} hAlign={isEdit ? 'between' : 'end'} wrap="wrap">
                {isEdit && <Button label="Unschedule" variant="destructive" onClick={unschedule} />}
                <HStack gap={2}>
                  <Button label="Cancel" variant="ghost" onClick={close} />
                  <Button label={isEdit ? 'Save changes' : 'Schedule'} variant="primary" isDisabled={!content || !channel || !date || !time} onClick={save} />
                </HStack>
              </HStack>
            </LayoutFooter>
          ) : undefined
        }
      />
  );
}

function Summary({item}: {item: ScheduleItem}) {
  const repeat = REPEAT.find((r) => r.value === item.repeat);
  return (
    <VStack gap={4}>
      <Banner
        status="success"
        title={`Goes out on ${channelName(item.channel)}, ${formatDay(item.date)} at ${timeLabel(item.time)} IST`}
        description="You’ll find it on the calendar. You can move or unschedule it until it’s published."
      />
      <List hasDividers edge="flush" density="compact">
        <ListItem label="Article" endContent={item.title} />
        <ListItem label="Channel" endContent={channelName(item.channel)} />
        <ListItem label="When" endContent={`${formatDay(item.date)}, ${timeLabel(item.time)}`} />
        <ListItem label="Repeat" endContent={repeat?.label ?? 'Does not repeat'} />
        {item.note ? <ListItem label="Note" endContent={item.note} /> : null}
      </List>
    </VStack>
  );
}
