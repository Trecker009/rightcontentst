import {Avatar} from '@astryxdesign/core/Avatar';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {List, ListItem} from '@astryxdesign/core/List';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {StackItem} from '@astryxdesign/core/Stack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {PLAN, WORKSPACE} from '../rc/data';

type Member = {id: string; name: string; email: string; role: string; joined: string};

export function TeamScreen({onUpgrade}: {onUpgrade: () => void}) {
  const seats = PLAN.usage[3];
  const isPhone = useMediaQuery('(max-width: 640px)');
  const members: Member[] = [
    {id: '1', name: WORKSPACE.owner, email: 'owner@yourcompany.com', role: WORKSPACE.role, joined: WORKSPACE.joined},
  ];
  return (
    <Page>
      <PageHeader
        title="Team"
        description={`${seats.used} of ${seats.limit} member on the ${PLAN.name} plan`}
        actions={<Button label="Invite member" variant="primary" isDisabled={seats.used >= seats.limit} tooltip="Your plan’s seats are full" />}
      />
      {seats.used >= seats.limit && (
        <HStack gap={4} vAlign="center" wrap="wrap" paddingBlock={1}>
          <StackItem size="fill">
            <VStack gap={0.5}>
              <Text weight="semibold">Your plan includes one member</Text>
              <Text type="supporting" color="secondary">Upgrade to invite your team. Members can write, schedule and publish.</Text>
            </VStack>
          </StackItem>
          <Button label="Compare plans" onClick={onUpgrade} />
        </HStack>
      )}
      {isPhone ? (
        // On a phone each member is a list row, so the email gets the full width and stays whole.
        <List hasDividers edge="flush">
          {members.map((m) => (
            <ListItem
              key={m.id}
              itemKey={m.id}
              startContent={<Avatar name={m.name} size="sm" />}
              label={m.name}
              description={m.email}
              endContent={<Badge label={m.role} variant="neutral" />}
            />
          ))}
        </List>
      ) : (
      <Table<Member>
        data={members}
        idKey="id"
        columns={[
          {
            key: 'name',
            header: 'Member',
            renderCell: (m) => (
              <HStack gap={3} vAlign="center">
                <Avatar name={m.name} size="sm" />
                <VStack gap={0}>
                  <Text weight="medium">{m.name}</Text>
                  <Text type="supporting" color="secondary">{m.email}</Text>
                </VStack>
              </HStack>
            ),
          },
          {key: 'role', header: 'Role', width: pixel(140), renderCell: (m) => <Badge label={m.role} variant="neutral" />},
          {key: 'joined', header: 'Joined', width: pixel(160)},
        ]}
      />
      )}
    </Page>
  );
}
