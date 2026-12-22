<?php
/**
 * Uninstall handler.
 *
 * @package PlexBlocks_Advanced_Button_Group
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Clean up any stored plugin options without making external requests.
delete_option( 'conicplex_trk_ver_plexblocks-advanced-button-group-for-block-editor' );
delete_option( 'conicplex_trk_server_plexblocks-advanced-button-group-for-block-editor' );
