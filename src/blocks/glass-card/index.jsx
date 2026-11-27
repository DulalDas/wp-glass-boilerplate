import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { GlassStage, GlassCard } from '../../components';
import metadata from './block.json';

const ACCENTS = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Sunset', value: 'sunset' },
  { label: 'Ocean', value: 'ocean' },
];

function Edit({ attributes, setAttributes }) {
  const { title, text, buttonText, buttonUrl, accent } = attributes;
  return (
    <div {...useBlockProps()}>
      <InspectorControls>
        <PanelBody title={__('Glass card', 'my-glass-plugin')}>
          <SelectControl label={__('Background', 'my-glass-plugin')} value={accent} options={ACCENTS} onChange={(v) => setAttributes({ accent: v })} />
          <TextControl label={__('Button text', 'my-glass-plugin')} value={buttonText} onChange={(v) => setAttributes({ buttonText: v })} />
          <TextControl label={__('Button link', 'my-glass-plugin')} value={buttonUrl} onChange={(v) => setAttributes({ buttonUrl: v })} help={__('Leave empty to hide the button.', 'my-glass-plugin')} />
        </PanelBody>
      </InspectorControls>
      <GlassStage accent={accent}>
        <GlassCard>
          <RichText tagName="h3" value={title} onChange={(v) => setAttributes({ title: v })} placeholder={__('Title', 'my-glass-plugin')} />
          <RichText tagName="p" value={text} onChange={(v) => setAttributes({ text: v })} placeholder={__('Text', 'my-glass-plugin')} />
          {buttonUrl && <span className="mgp-btn is-primary">{buttonText}</span>}
        </GlassCard>
      </GlassStage>
    </div>
  );
}

function Save({ attributes }) {
  const { title, text, buttonText, buttonUrl, accent } = attributes;
  return (
    <div {...useBlockProps.save()}>
      <div className="mgp mgp-auto mgp-stage" data-accent={accent}>
        <div className="mgp-card mgp-tilt">
          <RichText.Content tagName="h3" value={title} />
          <RichText.Content tagName="p" value={text} />
          {buttonUrl && <a className="mgp-btn is-primary" href={buttonUrl}>{buttonText}</a>}
        </div>
      </div>
    </div>
  );
}

registerBlockType(metadata.name, { ...metadata, edit: Edit, save: Save });
