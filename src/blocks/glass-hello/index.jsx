import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { GlassStage, GlassCard } from '../../components';
import metadata from './block.json';

function Edit({ attributes, setAttributes }) {
  return (
    <div {...useBlockProps()}>
      <InspectorControls>
        <PanelBody title={__('Greeting', 'my-glass-plugin')}>
          <TextControl label={__('Name (empty = use plugin setting)', 'my-glass-plugin')} value={attributes.name} onChange={(v) => setAttributes({ name: v })} />
        </PanelBody>
      </InspectorControls>
      <GlassStage>
        <GlassCard><span className="mgp-eyebrow">{__('Rendered by PHP on the front end', 'my-glass-plugin')}</span><strong>{__('Hello,', 'my-glass-plugin')} {attributes.name || '…'}!</strong></GlassCard>
      </GlassStage>
    </div>
  );
}

registerBlockType(metadata.name, { ...metadata, edit: Edit, save: () => null });
