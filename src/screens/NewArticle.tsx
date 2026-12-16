import {useEffect, useRef, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {LayoutFooter} from '@astryxdesign/core/Layout';
import {GenerationProgress} from '../rc/GenerationProgress';
import {PreviewDialog} from '../rc/PreviewDialog';
import {PublishedDialog} from '../rc/PublishedDialog';
import {useToast} from '@astryxdesign/core/Toast';
import {AlertDialog} from '@astryxdesign/core/AlertDialog';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Layout, LayoutContent, LayoutPanel} from '@astryxdesign/core/Layout';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {SelectableCardGroup} from '@astryxdesign/core/SelectableCardGroup';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {VStack} from '@astryxdesign/core/VStack';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {ChannelPicker} from '../rc/ChannelPicker';
import {KeywordInput} from '../rc/KeywordInput';
import {PageHeader} from '../rc/PageHeader';
import {SeoScorePanel} from '../rc/SeoScorePanel';
import {ArticlePanel} from '../rc/ArticlePanel';
import {EditorToolbar} from '../rc/EditorToolbar';
import {CHANNELS, PLAN, type ChannelId} from '../rc/data';
import {EyeIcon, PasteIcon, SparklesIcon, UploadIcon} from '../rc/icons';
import {hashParam, href, navigate} from '../rc/router';
import {GENERATED_ARTICLE, GENERATION_STEPS, metaExcerpt, SAMPLE_ARTICLE, THUMBNAILS, useSampleContent, type ArticleVersion, type Thumbnail} from '../rc/sample';

type Mode = 'generate' | 'import';

export function NewArticleScreen({onUpgrade}: {onUpgrade: () => void}) {
  const isSampleOn = useSampleContent();
  const [isSample] = useState(() => isSampleOn && hashParam('article') === SAMPLE_ARTICLE.id);
  const [mode, setMode] = useState<Mode>(isSample || hashParam('mode') === 'import' ? 'import' : 'generate');
  const [keywords, setKeywords] = useState<string[]>(isSample ? SAMPLE_ARTICLE.keywords : []);
  const [channels, setChannels] = useState<ChannelId[]>(['blog']);
  const [title, setTitle] = useState(isSample ? SAMPLE_ARTICLE.title : '');
  const [body, setBody] = useState(isSample ? SAMPLE_ARTICLE.body : '');
  const [publishNow, setPublishNow] = useState(false);
  const [isDiscardOpen, setDiscardOpen] = useState(false);
  const [isPreviewOpen, setPreviewOpen] = useState(false);
  const [isPublishedOpen, setPublishedOpen] = useState(false);
  const showToast = useToast();
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  // Generation: null before it starts, a step index while it runs.
  const [genStep, setGenStep] = useState<number | null>(null);
  const [isGenerated, setGenerated] = useState(false);
  const [thumbnail, setThumbnail] = useState<Thumbnail | null>(isSample ? THUMBNAILS[2] : null);
  const [category, setCategory] = useState<string | null>(isSample ? 'Design' : null);
  const [metaTitle, setMetaTitle] = useState(isSample ? SAMPLE_ARTICLE.title : '');
  const [metaDescription, setMetaDescription] = useState(isSample ? metaExcerpt(SAMPLE_ARTICLE.body) : '');

  useEffect(() => {
    if (genStep === null) return;
    if (genStep >= GENERATION_STEPS.length) {
      const done = window.setTimeout(() => {
        setTitle(GENERATED_ARTICLE.title);
        setBody(GENERATED_ARTICLE.body);
        setMetaTitle(GENERATED_ARTICLE.title);
        setMetaDescription(metaExcerpt(GENERATED_ARTICLE.body));
        setGenerated(true);
        setGenStep(null);
      }, 700);
      return () => window.clearTimeout(done);
    }
    const next = window.setTimeout(() => setGenStep(genStep + 1), 1400);
    return () => window.clearTimeout(next);
  }, [genStep]);

  const generate = () => setGenStep(0);
  const isGenerating = genStep !== null;
  const isEditing = isSample || isGenerated;
  const isWide = useMediaQuery('(min-width: 900px)', true);
  const isPhone = useMediaQuery('(max-width: 640px)');
  const isRoomy = useMediaQuery('(min-width: 1280px)', true);

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const isDirty = keywords.length > 0 || channels.length > 1 || title.trim() !== '' || body.trim() !== '';
  const cancel = () => (isDirty ? setDiscardOpen(true) : navigate('articles'));
  const publish = () => setPublishedOpen(true);
  // A saved draft goes back to the list of all articles, with a confirmation.
  const saveDraft = () => {
    showToast({body: 'Draft saved'});
    navigate('articles');
  };

  // Load a saved version's snapshot back into the editor, replacing current text.
  const restoreVersion = (version: ArticleVersion) => {
    setTitle(version.title);
    setBody(version.body);
    setMetaTitle(version.metaTitle);
    setMetaDescription(version.metaDescription);
    showToast({body: `Restored “${version.label}”`});
  };

  const seo = (isBare: boolean) => (
    <SeoScorePanel
      score={isSample ? SAMPLE_ARTICLE.seo.score : isGenerated ? GENERATED_ARTICLE.seo.score : null}
      details={isSample ? SAMPLE_ARTICLE.seo : isGenerated ? GENERATED_ARTICLE.seo : undefined}
      keywords={keywords}
      isBare={isBare}
    />
  );

  const inspector = (
    <ArticlePanel
      status={isSample ? 'Published' : 'Draft'}
      category={category}
      onCategoryChange={setCategory}
      keywords={keywords}
      onKeywordsChange={setKeywords}
      thumbnail={thumbnail}
      onThumbnailChange={setThumbnail}
      onPreview={() => setPreviewOpen(true)}
      onRestoreVersion={restoreVersion}
      imagesLeft={PLAN.usage[2].limit - PLAN.usage[2].used}
      score={isSample ? SAMPLE_ARTICLE.seo.score : isGenerated ? GENERATED_ARTICLE.seo.score : null}
      details={isSample ? SAMPLE_ARTICLE.seo : isGenerated ? GENERATED_ARTICLE.seo : undefined}
      wordCount={words}
      metaTitle={metaTitle}
      onMetaTitleChange={setMetaTitle}
      metaDescription={metaDescription}
      onMetaDescriptionChange={setMetaDescription}
      title={title}
    />
  );

  const form = (
    <VStack gap={6}>
      <PageHeader
        title={isSample ? 'Edit article' : isGenerated ? 'Review your article' : 'New article'}
        parent={{label: 'Articles', href: href('articles')}}
        actions={
          <>
            <Button label="Cancel" variant="ghost" onClick={cancel} />
            {body.trim() !== '' && <Button label="Preview" icon={<Icon icon={EyeIcon} />} onClick={() => setPreviewOpen(true)} />}
            {!isEditing && <Button label="Save draft" isDisabled={!isDirty} onClick={saveDraft} />}
          </>
        }
      />

      {isGenerated && (
        <Banner
          status="success"
          title="Your article is ready"
          description={`Read it through, check the SEO score, then publish or save a draft. ${GENERATED_ARTICLE.source}`}
        />
      )}

      {!isEditing && <SelectableCardGroup label="How do you want to start?" isLabelHidden value={mode} onChange={(v: string) => setMode(v as Mode)}>
        <SelectableCard value="generate" label="Generate with AI" width={300}>
          <HStack gap={3} vAlign="start">
            <Icon icon={SparklesIcon} size="md" color={mode === 'generate' ? 'accent' : 'secondary'} />
            <VStack gap={0.5}>
              <Text weight="semibold">Generate with AI</Text>
              <Text type="supporting" color="secondary">Research and write from your keywords. Uses {PLAN.creditsPerArticle} credit.</Text>
            </VStack>
          </HStack>
        </SelectableCard>
        <SelectableCard value="import" label="Import an article" width={300}>
          <HStack gap={3} vAlign="start">
            <Icon icon={PasteIcon} size="md" color={mode === 'import' ? 'accent' : 'secondary'} />
            <VStack gap={0.5}>
              <Text weight="semibold">Import an article</Text>
              <Text type="supporting" color="secondary">Paste or upload one you wrote. No credits used.</Text>
            </VStack>
          </HStack>
        </SelectableCard>
      </SelectableCardGroup>}

      {!isEditing && <Divider />}

      {mode === 'generate' && !isEditing ? (
        <VStack gap={6}>
            <Heading level={2}>Keywords and channels</Heading>
            <KeywordInput value={keywords} onChange={setKeywords} />
            <ChannelPicker channels={CHANNELS} value={channels} onChange={setChannels} limit={PLAN.socialChannelLimit} onUpgrade={onUpgrade} />
        </VStack>
      ) : (
        <VStack gap={5}>
            {!isEditing && <Heading level={2}>Your article</Heading>}
            <TextInput label="Article title" description="Used for the page title, the URL and the SEO meta title." value={title} onChange={setTitle} width="100%" />
            <VStack gap={2}>
              <VStack gap={0.5}>
                <Text weight="medium">Article</Text>
                <Text type="supporting" color="secondary">Formatting from Google Docs, Word, Notion or Markdown is kept.</Text>
              </VStack>
              <EditorToolbar textareaRef={bodyRef} value={body} onChange={setBody} />
              <TextArea
                ref={bodyRef}
                label="Article"
                isLabelHidden
                value={body}
                onChange={setBody}
                rows={12}
              />
            </VStack>
            <HStack gap={3} vAlign="center" hAlign="between" wrap="wrap">
              <Text type="supporting" color="secondary" hasTabularNumbers>{words} words</Text>
              {!isEditing && <Button label="Upload file" icon={<Icon icon={UploadIcon} />} />}
            </HStack>
            {!isEditing && (
              <Switch label="Publish immediately" description="Off: it’s saved as a draft you can review first." value={publishNow} onChange={setPublishNow} />
            )}
        </VStack>
      )}
      {!isWide && (isEditing ? inspector : seo(false))}
    </VStack>
  );

  return (
    <>
      <Layout
        height="fill"
        content={
          <LayoutContent padding={isPhone ? 4 : 6}>
            {isGenerating ? (
              <GenerationProgress step={genStep} keywords={keywords} channels={channels} onCancel={() => setGenStep(null)} />
            ) : form}
          </LayoutContent>
        }
        footer={isGenerating ? undefined : (
          <LayoutFooter hasDivider padding={isPhone ? 3 : 4}>
            <HStack gap={3} vAlign="center" wrap="wrap">
              {isEditing ? (
                <>
                  <Button label="Publish" variant="primary" size="lg" isDisabled={!title.trim() || words === 0} onClick={publish} />
                  <Button label="Save draft" size="lg" onClick={saveDraft} />
                </>
              ) : mode === 'generate' ? (
                <>
                  <Button
                    label="Generate article"
                    variant="primary"
                    size="lg"
                    icon={<Icon icon={SparklesIcon} />}
                    isDisabled={keywords.length === 0}
                    tooltip={keywords.length === 0 ? 'Add at least one keyword first' : undefined}
                    onClick={generate}
                  />
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    {keywords.length === 0
                      ? 'Add a keyword to start.'
                      : `Uses ${PLAN.creditsPerArticle} credit. ${PLAN.usage[0].limit - PLAN.usage[0].used} left this month.`}
                  </Text>
                </>
              ) : (
                <>
                  <Button
                    label={publishNow ? 'Import and publish' : 'Import as draft'}
                    variant="primary"
                    size="lg"
                    isDisabled={!title.trim() || words === 0}
                    onClick={publishNow ? publish : saveDraft}
                  />
                  <Text type="supporting" color="secondary">Imports don’t use your monthly credits.</Text>
                </>
              )}
            </HStack>
          </LayoutFooter>
        )}
        end={isWide ? (
          isEditing ? (
            <LayoutPanel width={isRoomy ? 360 : 320} padding={isRoomy ? 5 : 4} label="Article inspector" hasDivider>
              {inspector}
            </LayoutPanel>
          ) : (
            <LayoutPanel width={isRoomy ? 340 : 300} padding={isRoomy ? 6 : 4} label="SEO score" hasDivider>
              {seo(true)}
            </LayoutPanel>
          )
        ) : undefined}
      />
      <PreviewDialog isOpen={isPreviewOpen} onOpenChange={setPreviewOpen} article={{title: title || 'Untitled', body}} thumbnail={thumbnail} />
      <PublishedDialog
        isOpen={isPublishedOpen}
        onOpenChange={setPublishedOpen}
        title={title}
        channels={channels}
        onGoToArticles={() => navigate('articles')}
      />
      <AlertDialog
        isOpen={isDiscardOpen}
        onOpenChange={setDiscardOpen}
        title="Discard this article?"
        description="Your keywords, channels and text will be lost. Save a draft to keep them."
        actionLabel="Discard"
        cancelLabel="Keep editing"
        onAction={() => navigate('articles')}
      />
    </>
  );
}
