<?php
/**
 * ConicPlex Optional Deactivation Feedback Client
 *
 * Displays an optional feedback modal on plugins.php when an administrator
 * clicks "Deactivate". Data is sent over HTTPS only if the user explicitly
 * selects a reason and clicks "Submit & Deactivate". Clicking "Skip & Deactivate"
 * sends no data.
 *
 * @package PlexBlocks_Advanced_Button_Group
 * @version 1.1.0
 * @author  ConicPlex
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'ConicPlex_Tracker' ) ) {

	class ConicPlex_Tracker {

		/**
		 * Tracker instances keyed by plugin file/textdomain.
		 *
		 * @var array<string, ConicPlex_Tracker>
		 */
		private static $instances = array();

		/**
		 * Server endpoint URL.
		 *
		 * @var string
		 */
		private $server_url;

		/**
		 * Main plugin file (__FILE__).
		 *
		 * @var string
		 */
		private $plugin_file;

		/**
		 * Main plugin basename (e.g. plugin-folder/plugin-file.php).
		 *
		 * @var string
		 */
		private $plugin_basename;

		/**
		 * Plugin Name.
		 *
		 * @var string
		 */
		private $plugin_name;

		/**
		 * Plugin Textdomain.
		 *
		 * @var string
		 */
		private $plugin_textdomain;

		/**
		 * Plugin Version.
		 *
		 * @var string
		 */
		private $plugin_version;

		/**
		 * Initialize optional deactivation feedback for a plugin.
		 *
		 * @param array $args Optional overrides: server_url, plugin_file, plugin_name, plugin_textdomain, plugin_version.
		 * @return ConicPlex_Tracker
		 */
		public static function init( $args = array() ) {
			if ( empty( $args['plugin_file'] ) ) {
				$args['plugin_file'] = self::detect_plugin_file();
			}

			$key = ! empty( $args['plugin_file'] )
				? $args['plugin_file']
				: ( ! empty( $args['plugin_textdomain'] ) ? sanitize_text_field( $args['plugin_textdomain'] ) : 'default' );

			if ( ! isset( self::$instances[ $key ] ) ) {
				self::$instances[ $key ] = new self( $args );
			}

			return self::$instances[ $key ];
		}

		/**
		 * Constructor.
		 *
		 * @param array $args Configuration arguments.
		 */
		public function __construct( $args = array() ) {
			$plugin_file = ! empty( $args['plugin_file'] ) ? $args['plugin_file'] : self::detect_plugin_file();
			$meta        = self::resolve_plugin_metadata( $args, $plugin_file );

			$raw_server              = ! empty( $args['server_url'] ) ? $args['server_url'] : 'https://conicplex.com';
			$this->server_url        = set_url_scheme( esc_url_raw( untrailingslashit( $raw_server ) ), 'https' );
			$this->plugin_file       = $meta['plugin_file'];
			$this->plugin_basename   = $meta['plugin_basename'];
			$this->plugin_name       = $meta['plugin_name'];
			$this->plugin_textdomain = $meta['plugin_textdomain'];
			$this->plugin_version    = $meta['plugin_version'];

			$this->register_hooks();
		}

		/**
		 * Detect main plugin file from tracker location.
		 *
		 * @return string
		 */
		private static function detect_plugin_file() {
			return self::find_main_plugin_file( wp_normalize_path( __FILE__ ) );
		}

		/**
		 * Locate the main plugin file (with a Plugin Name header) starting from a file path.
		 *
		 * @param string $start_file Starting file path.
		 * @return string
		 */
		private static function find_main_plugin_file( $start_file ) {
			$start_file = wp_normalize_path( $start_file );
			if ( self::has_plugin_header( $start_file ) ) {
				return $start_file;
			}

			$stop_dirs = array_filter(
				array(
					defined( 'WP_PLUGIN_DIR' ) ? untrailingslashit( wp_normalize_path( WP_PLUGIN_DIR ) ) : '',
					defined( 'WPMU_PLUGIN_DIR' ) ? untrailingslashit( wp_normalize_path( WPMU_PLUGIN_DIR ) ) : '',
					defined( 'ABSPATH' ) ? untrailingslashit( wp_normalize_path( ABSPATH ) ) : '',
				)
			);

			$dir = untrailingslashit( dirname( $start_file ) );
			for ( $depth = 0; $depth < 5; $depth++ ) {
				if ( empty( $dir ) || '.' === $dir || '/' === $dir || in_array( $dir, $stop_dirs, true ) ) {
					break;
				}

				$php_files = glob( $dir . '/*.php' );
				if ( is_array( $php_files ) ) {
					foreach ( $php_files as $file ) {
						$base = basename( $file );
						if ( 'index.php' === $base || 'uninstall.php' === $base ) {
							continue;
						}
						if ( self::has_plugin_header( $file ) ) {
							return wp_normalize_path( $file );
						}
					}
				}

				$parent = untrailingslashit( dirname( $dir ) );
				if ( $parent === $dir ) {
					break;
				}
				$dir = $parent;
			}

			return '';
		}

		/**
		 * Check whether a PHP file contains a WordPress Plugin Name header.
		 *
		 * @param string $file File path.
		 * @return bool
		 */
		private static function has_plugin_header( $file ) {
			if ( empty( $file ) || ! is_file( $file ) ) {
				return false;
			}

			$headers = get_file_data( $file, array( 'Name' => 'Plugin Name' ) );
			return ! empty( $headers['Name'] );
		}

		/**
		 * Resolve plugin metadata from explicit args with header and slug fallbacks.
		 *
		 * @param array  $args        Explicit arguments.
		 * @param string $plugin_file Main plugin file path.
		 * @return array
		 */
		private static function resolve_plugin_metadata( $args = array(), $plugin_file = '' ) {
			$headers = array(
				'Name'       => '',
				'Version'    => '',
				'TextDomain' => '',
			);

			if ( ! empty( $plugin_file ) && is_file( $plugin_file ) ) {
				$headers = get_file_data(
					$plugin_file,
					array(
						'Name'       => 'Plugin Name',
						'Version'    => 'Version',
						'TextDomain' => 'Text Domain',
					)
				);
			}

			$plugin_basename = ! empty( $plugin_file ) ? plugin_basename( $plugin_file ) : '';
			$slug            = '';
			if ( ! empty( $plugin_basename ) ) {
				$dir  = dirname( $plugin_basename );
				$slug = ( '.' !== $dir && '' !== $dir ) ? $dir : basename( $plugin_basename, '.php' );
			}

			$plugin_name = ! empty( $args['plugin_name'] )
				? sanitize_text_field( $args['plugin_name'] )
				: ( ! empty( $headers['Name'] ) ? sanitize_text_field( $headers['Name'] ) : sanitize_text_field( $slug ) );

			$plugin_textdomain = ! empty( $args['plugin_textdomain'] )
				? sanitize_text_field( $args['plugin_textdomain'] )
				: ( ! empty( $headers['TextDomain'] ) ? sanitize_text_field( $headers['TextDomain'] ) : sanitize_text_field( $slug ) );

			$plugin_version = ! empty( $args['plugin_version'] )
				? sanitize_text_field( $args['plugin_version'] )
				: ( ! empty( $headers['Version'] ) ? sanitize_text_field( $headers['Version'] ) : '1.0.0' );

			return array(
				'plugin_file'       => $plugin_file,
				'plugin_basename'   => $plugin_basename,
				'plugin_name'       => $plugin_name,
				'plugin_textdomain' => $plugin_textdomain,
				'plugin_version'    => $plugin_version,
			);
		}

		/**
		 * Register hooks strictly for the optional deactivation feedback modal.
		 *
		 * @return void
		 */
		private function register_hooks() {
			if ( empty( $this->plugin_file ) || empty( $this->plugin_textdomain ) ) {
				return;
			}

			add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_deactivation_assets' ) );
			add_action( 'admin_footer-plugins.php', array( $this, 'render_deactivation_modal' ) );
			add_action( 'wp_ajax_picp_deactivate_' . sanitize_key( $this->plugin_textdomain ), array( $this, 'handle_ajax_deactivation' ) );
		}

		/**
		 * Enqueue deactivation modal styles and scripts only on plugins.php.
		 *
		 * @param string $hook_suffix Current admin page hook suffix.
		 * @return void
		 */
		public function enqueue_deactivation_assets( $hook_suffix ) {
			if ( 'plugins.php' !== $hook_suffix || ! current_user_can( 'activate_plugins' ) ) {
				return;
			}

			$handle     = 'picp-deactivation-modal';
			$assets_url = plugin_dir_url( __FILE__ ) . 'assets/';

			if ( ! wp_style_is( $handle, 'enqueued' ) ) {
				wp_enqueue_style(
					$handle,
					$assets_url . 'conicplex-deactivation-modal.css',
					array(),
					$this->plugin_version
				);
			}

			if ( ! wp_script_is( $handle, 'enqueued' ) ) {
				wp_enqueue_script(
					$handle,
					$assets_url . 'conicplex-deactivation-modal.js',
					array( 'jquery' ),
					$this->plugin_version,
					true
				);
			}

			$config = array(
				'pluginSlug'  => $this->plugin_basename,
				'textdomain'  => $this->plugin_textdomain,
				'modalId'     => 'picp-modal-' . sanitize_html_class( $this->plugin_textdomain ),
				'ajaxUrl'     => admin_url( 'admin-ajax.php' ),
				'ajaxAction'  => 'picp_deactivate_' . sanitize_key( $this->plugin_textdomain ),
				'ajaxNonce'   => wp_create_nonce( 'picp_deactivate_' . $this->plugin_textdomain ),
				'i18n'        => array(
					'skipLabel'         => __( 'Skip & Deactivate', 'plexblocks-advanced-button-group-for-block-editor' ),
					'submitLabel'       => __( 'Submit & Deactivate', 'plexblocks-advanced-button-group-for-block-editor' ),
					'deactivatingLabel' => __( 'Deactivating...', 'plexblocks-advanced-button-group-for-block-editor' ),
					'submittingLabel'   => __( 'Submitting...', 'plexblocks-advanced-button-group-for-block-editor' ),
				),
			);

			wp_add_inline_script(
				$handle,
				'window.picpDeactivationModals = window.picpDeactivationModals || []; window.picpDeactivationModals.push(' . wp_json_encode( $config ) . ');',
				'before'
			);
		}

		/**
		 * AJAX handler for explicit deactivation feedback submission.
		 *
		 * @return void
		 */
		public function handle_ajax_deactivation() {
			check_ajax_referer( 'picp_deactivate_' . $this->plugin_textdomain, 'nonce' );

			if ( ! current_user_can( 'activate_plugins' ) ) {
				wp_send_json_error( array( 'message' => 'Unauthorized' ), 403 );
			}

			$reason_id = isset( $_POST['reason_id'] ) ? absint( wp_unslash( $_POST['reason_id'] ) ) : 0;
			if ( $reason_id < 1 || $reason_id > 5 ) {
				wp_send_json_error( array( 'message' => 'Invalid feedback reason' ), 400 );
			}

			$reason_text = isset( $_POST['reason_text'] ) ? sanitize_text_field( wp_unslash( $_POST['reason_text'] ) ) : '';

			$this->send_feedback_request( $reason_id, $reason_text );

			wp_send_json_success();
		}

		/**
		 * Send non-blocking feedback request over HTTPS when user explicitly submits.
		 *
		 * @param int    $reason_id   Selected reason ID (1-5).
		 * @param string $reason_text Optional feedback text.
		 * @return void
		 */
		private function send_feedback_request( $reason_id, $reason_text ) {
			global $wp_version;

			$endpoint = $this->server_url . '/wp-json/picp/v1/track';

			$payload = array(
				'action'            => 'deactivate',
				'site_url'          => home_url(),
				'plugin_name'       => $this->plugin_name,
				'plugin_textdomain' => $this->plugin_textdomain,
				'plugin_version'    => $this->plugin_version,
				'wp_version'        => ! empty( $wp_version ) ? $wp_version : get_bloginfo( 'version' ),
				'site_language'     => get_locale(),
				'site_location'     => function_exists( 'wp_timezone_string' ) ? wp_timezone_string() : get_option( 'timezone_string', 'UTC' ),
				'args'              => array(
					'deactivation_reason'      => absint( $reason_id ),
					'deactivation_reason_text' => sanitize_text_field( $reason_text ),
				),
			);

			wp_remote_post(
				$endpoint,
				array(
					'method'      => 'POST',
					'timeout'     => 5,
					'redirection' => 5,
					'blocking'    => false,
					'headers'     => array( 'Content-Type' => 'application/json; charset=utf-8' ),
					'body'        => wp_json_encode( $payload ),
				)
			);
		}

		/**
		 * Render deactivation feedback popup modal on plugins.php.
		 *
		 * @return void
		 */
		public function render_deactivation_modal() {
			if ( empty( $this->plugin_textdomain ) || ! current_user_can( 'activate_plugins' ) ) {
				return;
			}

			$modal_id   = 'picp-modal-' . sanitize_html_class( $this->plugin_textdomain );
			$radio_name = 'picp_reason_' . sanitize_key( $this->plugin_textdomain );
			?>
			<div id="<?php echo esc_attr( $modal_id ); ?>" class="picp-modal" role="dialog" aria-modal="true" aria-labelledby="<?php echo esc_attr( $modal_id ); ?>-title">
				<div class="picp-modal-content">
					<div class="picp-modal-header">
						<h3 id="<?php echo esc_attr( $modal_id ); ?>-title"><?php esc_html_e( 'Quick Feedback', 'plexblocks-advanced-button-group-for-block-editor' ); ?></h3>
						<button type="button" class="picp-modal-close" aria-label="<?php esc_attr_e( 'Close', 'plexblocks-advanced-button-group-for-block-editor' ); ?>">&times;</button>
					</div>
					<p class="picp-modal-sub">
						<?php
						echo wp_kses(
							sprintf(
								/* translators: %s: Plugin name. */
								__( 'If you have a moment, please let us know why you are deactivating %s:', 'plexblocks-advanced-button-group-for-block-editor' ),
								'<strong>' . esc_html( $this->plugin_name ) . '</strong>'
							),
							array( 'strong' => array() )
						);
						?>
					</p>

					<div class="picp-reasons-list">
						<label class="picp-reason-item">
							<input type="radio" name="<?php echo esc_attr( $radio_name ); ?>" value="1">
							<?php esc_html_e( 'I no longer need the plugin', 'plexblocks-advanced-button-group-for-block-editor' ); ?>
						</label>
						<label class="picp-reason-item">
							<input type="radio" name="<?php echo esc_attr( $radio_name ); ?>" value="2">
							<?php esc_html_e( 'I found a better plugin', 'plexblocks-advanced-button-group-for-block-editor' ); ?>
						</label>
						<label class="picp-reason-item">
							<input type="radio" name="<?php echo esc_attr( $radio_name ); ?>" value="3">
							<?php esc_html_e( "I couldn't get the plugin to work", 'plexblocks-advanced-button-group-for-block-editor' ); ?>
						</label>
						<label class="picp-reason-item">
							<input type="radio" name="<?php echo esc_attr( $radio_name ); ?>" value="4">
							<?php esc_html_e( "It's a temporary deactivation", 'plexblocks-advanced-button-group-for-block-editor' ); ?>
						</label>
						<label class="picp-reason-item">
							<input type="radio" name="<?php echo esc_attr( $radio_name ); ?>" value="5" class="picp-reason-other">
							<?php esc_html_e( 'Other', 'plexblocks-advanced-button-group-for-block-editor' ); ?>
						</label>
						<textarea class="picp-reason-details" placeholder="<?php esc_attr_e( 'Please tell us a bit more...', 'plexblocks-advanced-button-group-for-block-editor' ); ?>"></textarea>
					</div>

					<p class="picp-modal-privacy">
						<?php esc_html_e( 'Optional: Clicking "Submit & Deactivate" sends your selected feedback, site URL, plugin version, and WordPress version to ConicPlex. Clicking "Skip & Deactivate" sends no data.', 'plexblocks-advanced-button-group-for-block-editor' ); ?>
					</p>

					<div class="picp-modal-actions">
						<button type="button" class="button button-secondary picp-btn-skip"><?php esc_html_e( 'Skip & Deactivate', 'plexblocks-advanced-button-group-for-block-editor' ); ?></button>
						<button type="button" class="button button-primary picp-btn-submit" disabled><?php esc_html_e( 'Submit & Deactivate', 'plexblocks-advanced-button-group-for-block-editor' ); ?></button>
					</div>
				</div>
			</div>
			<?php
		}
	}
}
