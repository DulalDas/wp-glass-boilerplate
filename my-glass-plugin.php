<?php
/**
 * Plugin Name:       My Glass Plugin
 * Description:       Starter plugin: React blocks, a React settings screen and glass UI components, built with Vite.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            Dulal Das
 * Author URI:        https://www.facebook.com/share/1CJkZsQtna/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       my-glass-plugin
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'MY_GLASS_PLUGIN_VERSION', '1.0.0' );
define( 'MY_GLASS_PLUGIN_FILE', __FILE__ );
define( 'MY_GLASS_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'MY_GLASS_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

require_once MY_GLASS_PLUGIN_DIR . 'includes/assets.php';
require_once MY_GLASS_PLUGIN_DIR . 'includes/blocks.php';
require_once MY_GLASS_PLUGIN_DIR . 'includes/settings.php';
require_once MY_GLASS_PLUGIN_DIR . 'includes/admin.php';
