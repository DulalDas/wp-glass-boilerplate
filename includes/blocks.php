<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'init', function () {
	// Each folder in build/blocks has a block.json (copied from src/blocks by the build).
	foreach ( glob( MY_GLASS_PLUGIN_DIR . 'build/blocks/*', GLOB_ONLYDIR ) ?: array() as $dir ) {
		$args = array();
		if ( 'glass-hello' === basename( $dir ) ) { $args['render_callback'] = 'my_glass_plugin_render_hello'; }
		register_block_type( $dir, $args );
	}
} );

/** Example of a dynamic (server-rendered) block. */
function my_glass_plugin_render_hello( $attrs ) {
	$s    = my_glass_plugin_get_settings();
	$name = ! empty( $attrs['name'] ) ? $attrs['name'] : $s['greeting_name'];
	return sprintf(
		'<div %s><div class="mgp mgp-auto mgp-stage"><div class="mgp-card mgp-hello"><span class="mgp-eyebrow">%s</span><strong>%s</strong></div></div></div>',
		get_block_wrapper_attributes( array( 'class' => 'mgp mgp-wrap' ) ),
		esc_html__( 'Rendered by PHP', 'my-glass-plugin' ),
		/* translators: %s: name */
		esc_html( sprintf( __( 'Hello, %s!', 'my-glass-plugin' ), $name ) )
	);
}
