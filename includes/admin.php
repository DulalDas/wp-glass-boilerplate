<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'admin_menu', function () {
	$hook = add_menu_page( 'My Glass Plugin', 'My Glass Plugin', 'manage_options', 'my-glass-plugin', function () {
		echo '<div class="wrap"><div id="my-glass-plugin-root"></div></div>';
	}, 'dashicons-art', 58 );
	add_action( "admin_print_scripts-{$hook}", function () {
		wp_enqueue_script( 'my-glass-plugin-admin' );
		wp_enqueue_style( 'my-glass-plugin-admin' );
	} );
} );
