<?php
/**
 * Core plugin class.
 *
 * @package PlexBlocks_Advanced_Button_Group
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'admin/class-plexblocks-advanced-button-group-admin.php';
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'public/class-plexblocks-advanced-button-group-public.php';
require_once PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'includes/class-plexblocks-advanced-button-group-icons.php';

class PlexBlocks_Advanced_Button_Group {
	protected $loader;
	protected $plugin_name;
	protected $version;

	public function __construct() {
		$this->plugin_name = 'plexblocks-advanced-button-group-for-block-editor';
		$this->version     = PLEXBLOCKS_ADVANCED_BUTTON_GROUP_VERSION;
		$this->load_dependencies();
		$this->define_admin_hooks();
		$this->define_public_hooks();
		$this->define_block_hooks();
	}

	private function load_dependencies() {
		$this->loader = new PlexBlocks_Advanced_Button_Group_Loader();
	}

	private function define_admin_hooks() {
		$plugin_admin = new PlexBlocks_Advanced_Button_Group_Admin( $this->get_plugin_name(), $this->get_version() );
		$this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_styles' );
		$this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_scripts' );
	}

	private function define_public_hooks() {
		$plugin_public = new PlexBlocks_Advanced_Button_Group_Public( $this->get_plugin_name(), $this->get_version() );
		$this->loader->add_action( 'wp_enqueue_scripts', $plugin_public, 'enqueue_styles' );
		$this->loader->add_action( 'wp_enqueue_scripts', $plugin_public, 'enqueue_scripts' );
	}

	private function define_block_hooks() {
		$this->loader->add_action( 'init', $this, 'register_blocks' );
		$this->loader->add_filter( 'block_categories_all', $this, 'register_block_category', 10, 2 );
	}

	public function register_blocks() {
		register_block_type( PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'blocks/button-group' );
		register_block_type( PLEXBLOCKS_ADVANCED_BUTTON_GROUP_PATH . 'blocks/button-item' );
	}

	/**
	 * Register the PlexBlocks block category.
	 *
	 * @param array                   $categories Existing block categories.
	 * @param WP_Block_Editor_Context $editor_context Current block editor context.
	 * @return array
	 */
	public function register_block_category( $categories, $editor_context ) {
		foreach ( $categories as $category ) {
			if ( isset( $category['slug'] ) && 'plexblocks' === $category['slug'] ) {
				return $categories;
			}
		}

		$categories[] = array(
			'slug'  => 'plexblocks',
			'title' => __( 'PlexBlocks', 'plexblocks-advanced-button-group-for-block-editor' ),
			'icon'  => null,
		);

		return $categories;
	}

	/**
	 * Run the plugin loader.
	 *
	 * @return void
	 */
	public function run() {
		$this->loader->run();
	}

	/**
	 * Get the plugin slug.
	 *
	 * @return string
	 */
	public function get_plugin_name() {
		return $this->plugin_name;
	}

	/**
	 * Get the plugin version.
	 *
	 * @return string
	 */
	public function get_version() {
		return $this->version;
	}
}


