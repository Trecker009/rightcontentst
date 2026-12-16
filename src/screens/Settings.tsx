import {useState} from 'react';
import {AlertDialog} from '@astryxdesign/core/AlertDialog';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {Selector} from '@astryxdesign/core/Selector';
import {StackItem} from '@astryxdesign/core/Stack';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {ConnectionRow} from '../rc/ConnectionRow';
import {Page} from '../rc/Page';
import {PageHeader} from '../rc/PageHeader';
import {SettingsSection} from '../rc/SettingsSection';
import {UsageMeter} from '../rc/UsageMeter';
import {CHANNELS, NEXT_PLAN, PLAN, WORKSPACE, formatINR} from '../rc/data';
import {Divider} from '@astryxdesign/core/Divider';
import {BuildingIcon, CardIcon, GlobeIcon, KeyIcon, PlugIcon, RefreshIcon, UserIcon} from '../rc/icons';
import {href, navigate, useHashParam, type Route} from '../rc/router';

const TABS = [
  {route: 'settings/channels', label: 'Channels', icon: PlugIcon, description: 'Connect the social accounts you publish to.'},
  {route: 'settings/website', label: 'Website', icon: GlobeIcon, description: 'Send published articles to your website.'},
  {route: 'settings/workspace', label: 'Workspace', icon: BuildingIcon, description: 'Brand details and content defaults.'},
  {route: 'settings/profile', label: 'Profile', icon: UserIcon, description: 'Your personal details and sign-in.'},
  {route: 'settings/billing', label: 'Billing', icon: CardIcon, description: 'Your plan, usage and payment.'},
] as const;

export function SettingsScreen({route, onUpgrade}: {route: Route; onUpgrade: () => void}) {
  const tab = TABS.find((t) => t.route === route) ?? TABS[0];
  return (
    <Page>
      <PageHeader title={tab.label} description={tab.description} parent={{label: 'Settings', href: href('settings/channels')}} />
      <TabList value={tab.route} onChange={(v) => navigate(v as Route)} hasDivider>
        {TABS.map((t) => (
          <Tab key={t.route} value={t.route} label={t.label} href={href(t.route)} icon={<Icon icon={t.icon} size="sm" />} />
        ))}
      </TabList>
      {tab.route === 'settings/channels' && <ChannelsTab />}
      {tab.route === 'settings/website' && <WebsiteTab />}
      {tab.route === 'settings/workspace' && <WorkspaceTab />}
      {tab.route === 'settings/profile' && <ProfileTab />}
      {tab.route === 'settings/billing' && <BillingTab onUpgrade={onUpgrade} />}
    </Page>
  );
}

function ChannelsTab() {
  const social = CHANNELS.filter((c) => c.id !== 'blog' && c.id !== 'amazon');
  return (
    <SettingsSection title="Social accounts" description="Connected accounts can be picked when you publish or schedule.">
      <List hasDividers edge="flush">
        {social.map((c) => (
          <ConnectionRow
            key={c.id}
            name={c.name}
            description={c.description}
            icon={c.icon}
            state={c.connection}
            action={c.connection === 'not-connected' ? <Button label={`Connect ${c.name}`} /> : undefined}
          />
        ))}
      </List>
    </SettingsSection>
  );
}

const API_GUIDE = `curl https://api.rightcontent.ai/v1/articles \\
  -H "x-api-key: $RIGHTCONTENT_API_KEY"`;

function WebsiteTab() {
  const [hook, setHook] = useState('');
  const [isRegenOpen, setRegenOpen] = useState(false);
  return (
    <VStack gap={6}>
      <SettingsSection title="Content API key" description="Your site uses this key to fetch published articles.">
        <VStack gap={3}>
          <HStack gap={2} vAlign="end" wrap="wrap">
            <StackItem size="fill">
              <TextInput label="API key" value="rc_0e3••••••••••••••••••••" onChange={() => {}} isReadOnly startIcon={KeyIcon} width="100%" />
            </StackItem>
            <Button label="Copy key" icon={<Icon icon="copy" />} />
          </HStack>
          <HStack gap={2} vAlign="center" wrap="wrap">
            <Badge label="Active" variant="success" />
            <Text type="supporting" color="secondary">Send it as the x-api-key header from your server, never from browser code.</Text>
          </HStack>
        </VStack>
      </SettingsSection>

      <SettingsSection title="Vercel deploy hook" description="Rebuilds your site each time you publish." action={<Badge label="Not set up" variant="neutral" />}>
        <HStack gap={2} vAlign="end" wrap="wrap">
          <StackItem size="fill">
            <TextInput
              label="Deploy hook URL"
              description="In Vercel: Project › Settings › Git › Deploy Hooks."
              type="url"
              placeholder="https://api.vercel.com/v1/integrations/deploy/…"
              value={hook}
              onChange={setHook}
              width="100%"
            />
          </StackItem>
          <Button label="Save hook" variant="primary" isDisabled={!hook.trim()} />
        </HStack>
      </SettingsSection>

      <SettingsSection title="API guide" description="For developers wiring RightContent into a site.">
        <Collapsible trigger={<Text weight="medium">Fetch your published articles</Text>} defaultIsOpen={false}>
          <CodeBlock code={API_GUIDE} language="bash" width="100%" isWrapped hasLanguageLabel={false} />
        </Collapsible>
      </SettingsSection>

      <SettingsSection title="Regenerate API key" description="Makes a new key and stops the current one at once. Your site stops loading content until you update it.">
        <HStack>
          <Button label="Regenerate key" variant="destructive" icon={<Icon icon={RefreshIcon} />} onClick={() => setRegenOpen(true)} />
        </HStack>
      </SettingsSection>

      <AlertDialog
        isOpen={isRegenOpen}
        onOpenChange={setRegenOpen}
        title="Regenerate the API key?"
        description="The current key stops working now. Your site can’t load articles until you replace the key in its settings."
        actionLabel="Regenerate key"
        onAction={() => setRegenOpen(false)}
      />
    </VStack>
  );
}

function WorkspaceTab() {
  const [name, setName] = useState(WORKSPACE.name);
  const [url, setUrl] = useState('');
  const [tone, setTone] = useState<string | undefined>('professional');
  return (
    <VStack gap={6}>
      <SettingsSection title="Brand" description="Used when RightContent writes and publishes for you.">
        <FormLayout>
          <TextInput label="Workspace name" value={name} onChange={setName} width="100%" />
          <TextInput label="Brand website" type="url" placeholder="https://" value={url} onChange={setUrl} isOptional width="100%" />
          <Selector
            label="Default tone"
            description="New articles start in this tone. You can change it per article."
            options={[
              {value: 'professional', label: 'Professional yet conversational'},
              {value: 'casual', label: 'Casual and friendly'},
              {value: 'bold', label: 'Bold and assertive'},
              {value: 'warm', label: 'Warm and approachable'},
            ]}
            value={tone}
            onChange={(v) => setTone(v ?? undefined)}
            width="100%"
          />
        </FormLayout>
      </SettingsSection>
      <Text color="secondary">
        Members and roles are on the <Link href={href('team')}>Team page</Link>.
      </Text>
      <HStack gap={2} hAlign="end">
        <Button label="Save changes" variant="primary" />
      </HStack>
    </VStack>
  );
}

function ProfileTab() {
  const [fullName, setFullName] = useState(WORKSPACE.owner);
  const [email, setEmail] = useState('owner@yourcompany.com');
  const [job, setJob] = useState('');
  const [tz, setTz] = useState<string | undefined>('Asia/Kolkata');
  return (
    <VStack gap={6}>
      <SettingsSection title="Personal details">
        <VStack gap={5}>
          <HStack gap={4} vAlign="center">
            <Avatar name={fullName} size="lg" />
            <VStack gap={1}>
              <Button label="Change photo" />
              <Text type="supporting" color="secondary">JPG or PNG, up to 2 MB</Text>
            </VStack>
          </HStack>
          <FormLayout>
            <TextInput label="Full name" value={fullName} onChange={setFullName} width="100%" autoComplete="name" />
            <TextInput label="Email" type="email" value={email} onChange={setEmail} width="100%" autoComplete="email" />
            <TextInput label="Job title" isOptional value={job} onChange={setJob} width="100%" />
            <Selector
              label="Time zone"
              description="Schedules and the calendar use this zone."
              options={[{value: 'Asia/Kolkata', label: 'India (IST, UTC+5:30)'}, {value: 'Europe/London', label: 'London (GMT/BST)'}, {value: 'America/New_York', label: 'New York (ET)'}]}
              value={tz}
              onChange={(v) => setTz(v ?? undefined)}
              hasSearch
              width="100%"
            />
          </FormLayout>
        </VStack>
      </SettingsSection>
      <SettingsSection title="Password" description="Last changed 30 days ago." action={<Button label="Change password" />} />
      <HStack gap={2} hAlign="end">
        <Button label="Cancel" variant="ghost" />
        <Button label="Save changes" variant="primary" />
      </HStack>
    </VStack>
  );
}

const STATES = [
  'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra',
  'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
];

/** Reached from Plans: the chosen plan, billing details and the total, then payment. */
function Checkout() {
  const [state, setState] = useState<string | undefined>();
  const [address, setAddress] = useState('');
  const [gst, setGst] = useState('');
  const tax = Math.round(NEXT_PLAN.basePrice * 0.09 * 100) / 100;
  const total = NEXT_PLAN.basePrice + tax * 2;
  return (
    <SettingsSection
      title={`Upgrade to ${NEXT_PLAN.name}`}
      description="Add your billing details. You’ll confirm payment on the next screen."
      action={<Button label="Change plan" variant="ghost" href={href('pricing')} />}>
      <VStack gap={5}>
        <FormLayout defaultOptionality="required">
          <TextInput label="Country" value="India" onChange={() => {}} isReadOnly width="100%" />
          <Selector label="State" options={STATES} value={state} onChange={(v) => setState(v ?? undefined)} hasSearch placeholder="Select state" width="100%" />
          <TextInput label="Billing address" value={address} onChange={setAddress} width="100%" autoComplete="street-address" />
          <TextInput label="GST number" isOptional value={gst} onChange={setGst} width="100%" />
        </FormLayout>
        <Divider />
        <VStack gap={1}>
          <HStack hAlign="between"><Text color="secondary">{NEXT_PLAN.name} plan, monthly</Text><Text hasTabularNumbers>{formatINR(NEXT_PLAN.basePrice)}</Text></HStack>
          <HStack hAlign="between"><Text color="secondary">CGST (9%)</Text><Text hasTabularNumbers>{formatINR(tax)}</Text></HStack>
          <HStack hAlign="between"><Text color="secondary">SGST (9%)</Text><Text hasTabularNumbers>{formatINR(tax)}</Text></HStack>
          <HStack hAlign="between"><Text weight="semibold">Total per month</Text><Text weight="semibold" hasTabularNumbers>{formatINR(total)}</Text></HStack>
        </VStack>
        <HStack gap={2} hAlign="end" wrap="wrap">
          <Button label="Cancel" variant="ghost" href={href('settings/billing')} />
          <Button label="Continue to payment" variant="primary" isDisabled={!state || !address.trim()} />
        </HStack>
      </VStack>
    </SettingsSection>
  );
}

function BillingTab({onUpgrade}: {onUpgrade: () => void}) {
  const isCheckout = useHashParam('plan') === NEXT_PLAN.name.toLowerCase();
  return (
    <VStack gap={6}>
      {isCheckout && <Checkout />}
      <SettingsSection
        title={`${PLAN.name} plan`}
        description="Free, with monthly limits that reset on the 18th."
        action={<Button label="Upgrade plan" variant="primary" onClick={onUpgrade} />}>
        <VStack gap={4}>
          <Heading level={3}>This month’s usage</Heading>
          {PLAN.usage.map((u) => <UsageMeter key={u.label} {...u} />)}
        </VStack>
      </SettingsSection>
      <SettingsSection title="Payment method">
        <List edge="flush">
          <ListItem label="None needed on the Free plan" description="You’ll add one when you upgrade." startContent={<Icon icon={CardIcon} color="secondary" />} />
        </List>
      </SettingsSection>
    </VStack>
  );
}
