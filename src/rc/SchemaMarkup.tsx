import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {WORKSPACE} from './data';
import {PlusIcon, TrashIcon} from './icons';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface SchemaState {
  org: {name: string; websiteUrl: string; logoUrl: string; description: string; social: string};
  blog: {
    headline: string;
    description: string;
    author: string;
    heroImageUrl: string;
    publisherName: string;
    publisherLogoUrl: string;
    datePublished: string;
  };
  faqs: FaqEntry[];
}

/** First-run schema values, seeded from what the article already knows. */
export function initialSchema(seed: {headline: string; description: string; heroUrl: string}): SchemaState {
  return {
    org: {name: WORKSPACE.name, websiteUrl: '', logoUrl: '', description: '', social: ''},
    blog: {
      headline: seed.headline,
      description: seed.description,
      author: WORKSPACE.owner,
      heroImageUrl: seed.heroUrl,
      publisherName: WORKSPACE.name,
      publisherLogoUrl: '',
      datePublished: new Date().toISOString(),
    },
    faqs: [],
  };
}

const newFaq = (): FaqEntry => ({id: `faq-${Date.now()}-${Math.round(Math.random() * 1e6)}`, question: '', answer: ''});

export interface SchemaMarkupProps {
  value: SchemaState;
  onChange: (next: SchemaState) => void;
}

/**
 * The three schema types as editable forms. Expanding a type reveals its fields;
 * FAQ edits both question and answer per entry and can add or remove rows.
 */
export function SchemaMarkup({value, onChange}: SchemaMarkupProps) {
  const setOrg = (patch: Partial<SchemaState['org']>) => onChange({...value, org: {...value.org, ...patch}});
  const setBlog = (patch: Partial<SchemaState['blog']>) => onChange({...value, blog: {...value.blog, ...patch}});
  const setFaqs = (faqs: FaqEntry[]) => onChange({...value, faqs});
  const faqCount = value.faqs.length;

  return (
    <VStack gap={4}>
      <VStack className="rc-schema-group">
        <Collapsible
          defaultIsOpen={false}
          trigger={<HStack gap={2} vAlign="center"><Text weight="medium">Organization</Text><Badge variant="green" label="Active" /></HStack>}
        >
          <VStack gap={3}>
            <TextInput label="Name" value={value.org.name} onChange={(v) => setOrg({name: v})} width="100%" />
            <TextInput label="Website URL" value={value.org.websiteUrl} onChange={(v) => setOrg({websiteUrl: v})} placeholder="https://yoursite.com" width="100%" />
            <TextInput label="Logo URL" value={value.org.logoUrl} onChange={(v) => setOrg({logoUrl: v})} placeholder="https://yoursite.com/logo.png" width="100%" />
            <TextArea label="Description" value={value.org.description} onChange={(v) => setOrg({description: v})} rows={2} placeholder="Brief description of your organisation" width="100%" />
            <TextArea label="Social profiles" description="One URL per line." value={value.org.social} onChange={(v) => setOrg({social: v})} rows={2} placeholder="https://linkedin.com/company/…" width="100%" />
          </VStack>
        </Collapsible>
      </VStack>

      <VStack className="rc-schema-group">
        <Collapsible
          defaultIsOpen={false}
          trigger={<HStack gap={2} vAlign="center"><Text weight="medium">BlogPosting</Text><Badge variant="green" label="Active" /></HStack>}
        >
          <VStack gap={3}>
            <TextInput label="Headline" value={value.blog.headline} onChange={(v) => setBlog({headline: v})} width="100%" />
            <TextArea label="Description" value={value.blog.description} onChange={(v) => setBlog({description: v})} rows={2} width="100%" />
            <TextInput label="Author name" value={value.blog.author} onChange={(v) => setBlog({author: v})} width="100%" />
            <TextInput label="Hero image URL" value={value.blog.heroImageUrl} onChange={(v) => setBlog({heroImageUrl: v})} placeholder="https://…" width="100%" />
            <TextInput label="Publisher name" value={value.blog.publisherName} onChange={(v) => setBlog({publisherName: v})} width="100%" />
            <TextInput label="Publisher logo URL" value={value.blog.publisherLogoUrl} onChange={(v) => setBlog({publisherLogoUrl: v})} placeholder="https://yoursite.com/logo.png" width="100%" />
            <TextInput label="Date published" value={value.blog.datePublished} onChange={(v) => setBlog({datePublished: v})} width="100%" />
          </VStack>
        </Collapsible>
      </VStack>

      <VStack className="rc-schema-group">
        <Collapsible
          defaultIsOpen={false}
          trigger={
            <HStack gap={2} vAlign="center">
              <Text weight="medium">FAQ</Text>
              {faqCount > 0 ? <Badge variant="green" label={`${faqCount} Q&A`} /> : <Badge variant="neutral" label="Not set" />}
            </HStack>
          }
        >
          <VStack gap={3}>
          {faqCount === 0 && (
            <Text type="supporting" color="secondary">Add question-and-answer pairs to be eligible for the FAQ rich result.</Text>
          )}
          {value.faqs.map((faq, i) => (
            <VStack key={faq.id} gap={3}>
              {i > 0 && <Divider />}
              <HStack gap={2} vAlign="center" hAlign="between">
                <Text type="supporting" color="secondary" hasTabularNumbers>Question {i + 1}</Text>
                <Button
                  label="Remove FAQ"
                  isIconOnly
                  variant="ghost"
                  size="sm"
                  icon={<Icon icon={TrashIcon} />}
                  tooltip="Remove"
                  onClick={() => setFaqs(value.faqs.filter((f) => f.id !== faq.id))}
                />
              </HStack>
              <TextInput
                label="Question"
                value={faq.question}
                onChange={(v) => setFaqs(value.faqs.map((f) => (f.id === faq.id ? {...f, question: v} : f)))}
                placeholder="What does this cover?"
                width="100%"
              />
              <TextArea
                label="Answer"
                value={faq.answer}
                onChange={(v) => setFaqs(value.faqs.map((f) => (f.id === faq.id ? {...f, answer: v} : f)))}
                rows={2}
                placeholder="A short, direct answer."
                width="100%"
              />
            </VStack>
          ))}
            <HStack>
              <Button label="Add FAQ" variant="ghost" size="sm" icon={<Icon icon={PlusIcon} />} onClick={() => setFaqs([...value.faqs, newFaq()])} />
            </HStack>
          </VStack>
        </Collapsible>
      </VStack>
    </VStack>
  );
}
