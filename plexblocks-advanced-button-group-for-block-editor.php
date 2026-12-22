<?php
/**
 * Plugin Name: PlexBlocks - Advanced Button Group for Block Editor
 * Plugin URI:  https://plexblocks.com/plugins/advanced-button-group
 * Description: Flexible button group block with icons, variants, link options, and advanced styling controls.
 * Version:     1.0.0
 * Author:      ConicPlex
 * Author URI:  https://conicplex.com
 * License:     GPL-2.0+
 * License URI: http://www.gnu.org/licenses/gpl-2.0.txt
 * Text Domain: plexblocks-advanced-button-group-for-block-editor
 *
 * @package PlexBlocks_Advanced_Button_Group
 */

if ( ! defined( 'WPINC' ) ) {
	exit;
}

define( 'PLEXBLOCKS_ADVANCED_BUTTON_GROUP_VERSION', '1.0.0' );
define( 'PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH', plugin_dir_path( __FILE__ ) );
define( 'PLEXBLOCKS_ADVANCED_BUTTON_GROUP_URL', plugin_dir_url( __FILE__ ) );

require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-plexblocks-advanced-button-group-loader.php';
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-plexblocks-advanced-button-group-activator.php';
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-plexblocks-advanced-button-group-deactivator.php';
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-plexblocks-advanced-button-group.php';

function plexblocks_advanced_button_group_activate() {
	PlexBlocks_Advanced_Button_Group_Activator::activate();
}

function plexblocks_advanced_button_group_deactivate() {
	PlexBlocks_Advanced_Button_Group_Deactivator::deactivate();
}

// Optional deactivation feedback modal (only sends feedback if user explicitly submits).
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-conicplex-tracker.php';
ConicPlex_Tracker::init(
	array(
		'server_url'  => 'https://conicplex.com/',
		'plugin_file' => __FILE__,
	)
);

register_activation_hook( __FILE__, 'plexblocks_advanced_button_group_activate' );
register_deactivation_hook( __FILE__, 'plexblocks_advanced_button_group_deactivate' );

function plexblocks_advanced_button_group_run() {
	$plugin = new PlexBlocks_Advanced_Button_Group();
	$plugin->run();
}

plexblocks_advanced_button_group_run();

