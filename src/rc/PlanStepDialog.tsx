import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {Divider} from '@astryxdesign/core/Divider';
import {FormLayout} from '@astryxdesign/core/FormLayout';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent, LayoutFooter} from '@astryxdesign/core/Layout';
import {List, ListItem} from '@astryxdesign/core/List';
import {Selector} from '@astryxdesign/core/Selector';
import {Stepper, Step} from '@astryxdesign/core/Stepper';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {CheckIcon} from './icons';
import {NEXT_PLAN, PLAN, formatINR} from './data';
import {UsageMeter} from './UsageMeter';

const STATES = [
  'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Maharashtra',
  'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal',
];

export interface PlanStepDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

/**
 * Upgrade, in two steps: first what changes (current usage, what unlocks,
 * the price with tax), then the existing billing-details form.
 * "Not now" is always available.
 */
export function PlanStepDialog({isOpen, onOpenChange}: PlanStepDialogProps) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<string | undefined>();
  const [address, setAddress] = useState('');
  const [gst, setGst] = useState('');
  const tax = Math.round(NEXT_PLAN.basePrice * 0.09 * 100) / 100;
  const total = NEXT_PLAN.basePrice + tax * 2;

  const close = () => { onOpenChange(false); setStep(0); };

  return (
    <Dialog isOpen={isOpen} onOpenChange={(o) => (o ? onOpenChange(o) : close())} purpose="form" width={560}>
      <Layout
        height="auto"
        header={
          <DialogHeader
            title={`Upgrade to ${NEXT_PLAN.name}`}
            subtitle={`${formatINR(total)} a month, including GST`}
            onOpenChange={() => close()}
          />
        }
        content={
          <LayoutContent>
            <VStack gap={5}>
              <Stepper activeStep={step} label="Upgrade steps">
                <Step step={0} label="Review plan" />
                <Step step={1} label="Billing details" />
              </Stepper>
              {step === 0 ? (
                <VStack gap={5}>
                  <VStack gap={3}>
                    <Heading level={3}>Your {PLAN.name} plan this month</Heading>
                    {PLAN.usage.map((u) => <UsageMeter key={u.label} {...u} />)}
                  </VStack>
                  <VStack gap={2}>
                    <Heading level={3}>{NEXT_PLAN.name} adds</Heading>
                    <List density="compact">
                      {NEXT_PLAN.unlocks.map((u) => (
                        <ListItem key={u} label={u} startContent={<Icon icon={CheckIcon} color="success" />} />
                      ))}
                    </List>
                  </VStack>
                </VStack>
              ) : (
                <FormLayout defaultOptionality="required">
                  <TextInput label="Country" value="India" onChange={() => {}} isReadOnly width="100%" />
                  <Selector label="State" options={STATES} value={state} onChange={(v) => setState(v ?? undefined)} hasSearch placeholder="Select state" width="100%" />
                  <TextInput label="Billing address" value={address} onChange={setAddress} width="100%" autoComplete="street-address" />
                  <TextInput label="GST number" isOptional value={gst} onChange={setGst} width="100%" />
                </FormLayout>
              )}
              <Divider />
              <VStack gap={1}>
                <HStack hAlign="between"><Text color="secondary">Base price</Text><Text hasTabularNumbers>{formatINR(NEXT_PLAN.basePrice)}</Text></HStack>
                <HStack hAlign="between"><Text color="secondary">CGST (9%)</Text><Text hasTabularNumbers>{formatINR(tax)}</Text></HStack>
                <HStack hAlign="between"><Text color="secondary">SGST (9%)</Text><Text hasTabularNumbers>{formatINR(tax)}</Text></HStack>
                <HStack hAlign="between"><Text weight="semibold">Total per month</Text><Text weight="semibold" hasTabularNumbers>{formatINR(total)}</Text></HStack>
              </VStack>
            </VStack>
          </LayoutContent>
        }
        footer={
          <LayoutFooter>
            <HStack gap={2} hAlign="end" wrap="wrap">
              <Button label="Not now" variant="ghost" onClick={close} />
              {step === 0 ? (
                <Button label="Continue" variant="primary" onClick={() => setStep(1)} />
              ) : (
                <>
                  <Button label="Back" onClick={() => setStep(0)} />
                  <Button label="Continue to payment" variant="primary" isDisabled={!state || !address.trim()} />
                </>
              )}
            </HStack>
          </LayoutFooter>
        }
      />
    </Dialog>
  );
}
