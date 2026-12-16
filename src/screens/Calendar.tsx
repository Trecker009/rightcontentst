import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Calendar} from '@astryxdesign/core/Calendar';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import type {ISODateString} from '@astryxdesign/core/Calendar';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {ScheduleDialog} from '../rc/ScheduleDialog';
import {CalendarIcon, PlusIcon} from '../rc/icons';
import {CHANNELS} from '../rc/data';
import {HStack} from '@astryxdesign/core/HStack';
import {List, ListItem} from '@astryxdesign/core/List';
import {Badge} from '@astryxdesign/core/Badge';
import {SAMPLE_ARTICLE, formatDay, useSampleContent, useSchedule, type ScheduleItem} from '../rc/sample';

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` as ISODateString;

const SCHEDULABLE = [{value: SAMPLE_ARTICLE.id, label: SAMPLE_ARTICLE.title}];

export function CalendarScreen() {
  const [today] = useState(() => toISO(new Date()));
  const [day, setDay] = useState<ISODateString>(today);
  const [focus, setFocus] = useState<ISODateString>(today);
  const [isScheduleOpen, setScheduleOpen] = useState(false);
  const schedule = useSchedule();
  const hasArticle = useSampleContent();
  const [editing, setEditing] = useState<ScheduleItem | undefined>();
  const openNew = () => { setEditing(undefined); setScheduleOpen(true); };
  const openItem = (s: ScheduleItem) => { if (s.status === 'Published') return; setEditing(s); setScheduleOpen(true); };
  // Days with posts are tinted on the calendar grid: scheduled in purple, published in green.
  const marks = schedule
    .map((s) => `.astryx-calendar-day[data-date="${s.date}"]:not([aria-selected="true"]){background:var(--color-background-${s.status === 'Published' ? 'green' : 'purple'});color:var(--color-text-${s.status === 'Published' ? 'green' : 'purple'});font-weight:600}`)
    .join('');
  const marksKey = schedule.map((s) => `${s.date}${s.status[0]}`).join('-') || 'none';
  const status = (s: ScheduleItem) => (
    <Badge label={s.status} variant={s.status === 'Published' ? 'green' : 'purple'} />
  );
  const at = (s: ScheduleItem) => (s.time ? `, ${s.time.slice(0, 5)}` : '');
  const onDay = schedule.filter((s) => s.date === day);
  const pick = (d: string) => { setDay(d as ISODateString); setFocus(d as ISODateString); };
  const iconFor = (id: string) => CHANNELS.find((c) => c.id === id)!.icon;
  const dayLabel = new Date(`${day}T00:00`).toLocaleDateString('en-IN', {weekday: 'long', day: 'numeric', month: 'long'});

  return (
    <Page>
      <PageHeader
        title="Calendar"
        description={schedule.length ? `${schedule.length} items on the calendar.` : 'Nothing is scheduled this month.'}
        actions={
          <>
            <Button label="Today" onClick={() => { setDay(today); setFocus(today); }} />
            <Button label="Schedule post" variant="primary" icon={<Icon icon={PlusIcon} />} onClick={openNew} />
          </>
        }
      />
      <Grid columns={{minWidth: 320, max: 2}} gap={6} align="start">
        <VStack gap={3}>
        <style href={`rc-calendar-marks-${marksKey}`} precedence="default">{marks}</style>
        <Calendar
            value={day}
            onChange={(v: ISODateString) => setDay(v)}
            focusDate={focus}
            onFocusDateChange={setFocus}
            weekStartsOn="mon"
          />
          <HStack gap={3} vAlign="center" wrap="wrap">
            <Text type="supporting" color="secondary">On the grid</Text>
            <Badge label="Scheduled" variant="purple" />
            <Badge label="Published" variant="green" />
          </HStack>
        </VStack>
        <VStack gap={3}>
            <Heading level={2}>{dayLabel}</Heading>
            {onDay.length > 0 ? (
              <List hasDividers edge="flush">
                {onDay.map((s) => (
                  <ListItem
                    key={s.id}
                    label={s.title}
                    description={s.time ? `${s.time.slice(0, 5)} IST` : undefined}
                    startContent={<Icon icon={iconFor(s.channel)} color="secondary" />}
                    endContent={
                      <HStack gap={2} vAlign="center">
                        {status(s)}
                        {s.status === 'Scheduled' && <Button label="Edit" variant="ghost" onClick={() => openItem(s)} />}
                      </HStack>
                    }
                  />
                ))}
              </List>
            ) : (
            <EmptyState
              isCompact
              icon={<Icon icon={CalendarIcon} size="lg" color="secondary" />}
              title="Nothing scheduled"
              description="Schedule an article or social post for this day."
              actions={<Button label="Schedule post" onClick={openNew} />}
            />
            )}
            {schedule.length > 0 && (
              <VStack gap={2} paddingBlock={2}>
                <Heading level={3}>On the calendar</Heading>
                <List hasDividers edge="flush">
                  {schedule.map((s) => (
                    <ListItem
                      key={s.id}
                      label={<Text weight="medium" maxLines={2}>{s.title}</Text>}
                      description={
                        <HStack gap={2} vAlign="center" wrap="wrap">
                          {status(s)}
                          <Text type="supporting" color="secondary">{`${formatDay(s.date)}${at(s)}`}</Text>
                        </HStack>
                      }
                      startContent={<Icon icon={iconFor(s.channel)} color="secondary" />}
                      endContent={
                        <HStack gap={1} vAlign="center">
                          <Button label="View day" variant="ghost" onClick={() => pick(s.date)} />
                          {s.status === 'Scheduled' && <Button label="Edit" variant="ghost" onClick={() => openItem(s)} />}
                        </HStack>
                      }
                    />
                  ))}
                </List>
              </VStack>
            )}
            <Text type="supporting" color="secondary">Times are in IST (UTC+5:30).</Text>
        </VStack>
      </Grid>
      <ScheduleDialog isOpen={isScheduleOpen} onOpenChange={setScheduleOpen} articles={hasArticle ? SCHEDULABLE : []}
        defaultDate={day}
        item={editing}
        onViewDay={pick}
      />
    </Page>
  );
}
