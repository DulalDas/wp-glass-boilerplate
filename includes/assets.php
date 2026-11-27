<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

/** Register a built script with the dependencies and version Vite wrote to build/<name>.asset.php. */
function my_glass_plugin_register_script( $name ) {
	$file  = MY_GLASS_PLUGIN_DIR . "build/{$name}.js";
	$asset = MY_GLASS_PLUGIN_DIR . "build/{$name}.asset.php";
	if ( ! file_exists( $file ) ) { return false; }
	$meta = file_exists( $asset ) ? require $asset : array( 'dependencies' => array(), 'version' => MY_GLASS_PLUGIN_VERSION );
	wp_register_script( "my-glass-plugin-{$name}", MY_GLASS_PLUGIN_URL . "build/{$name}.js", $meta['dependencies'], $meta['version'], true );
	if ( file_exists( MY_GLASS_PLUGIN_DIR . "build/{$name}.css" ) ) {
		wp_register_style( "my-glass-plugin-{$name}", MY_GLASS_PLUGIN_URL . "build/{$name}.css", array(), $meta['version'] );
	}
	return true;
}

add_action( 'init', function () {
	foreach ( array( 'editor', 'admin', 'view' ) as $n ) { my_glass_plugin_register_script( $n ); }
	wp_set_script_translations( 'my-glass-plugin-editor', 'my-glass-plugin' );
	wp_set_script_translations( 'my-glass-plugin-admin', 'my-glass-plugin' );
} );
