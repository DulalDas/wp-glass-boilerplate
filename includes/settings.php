<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

function my_glass_plugin_defaults() {
	return array( 'enabled' => true, 'greeting_name' => 'world', 'accent' => 'aurora' );
}

function my_glass_plugin_get_settings() {
	return wp_parse_args( get_option( 'my_glass_plugin_settings', array() ), my_glass_plugin_defaults() );
}

function my_glass_plugin_sanitize( $in ) {
	$in = is_array( $in ) ? $in : array();
	return array(
		'enabled'       => ! empty( $in['enabled'] ),
		'greeting_name' => sanitize_text_field( isset( $in['greeting_name'] ) ? $in['greeting_name'] : 'world' ),
		'accent'        => in_array( isset( $in['accent'] ) ? $in['accent'] : '', array( 'aurora', 'sunset', 'ocean' ), true ) ? $in['accent'] : 'aurora',
	);
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'my-glass-plugin/v1', '/settings', array(
		array(
			'methods'             => 'GET',
			'callback'            => function () { return my_glass_plugin_get_settings(); },
			'permission_callback' => function () { return current_user_can( 'manage_options' ); },
		),
		array(
			'methods'             => 'POST',
			'callback'            => function ( WP_REST_Request $r ) {
				update_option( 'my_glass_plugin_settings', my_glass_plugin_sanitize( $r->get_json_params() ) );
				return my_glass_plugin_get_settings();
			},
			'permission_callback' => function () { return current_user_can( 'manage_options' ); },
		),
	) );
} );
