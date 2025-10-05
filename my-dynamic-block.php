<?php
/**
 * Plugin Name:       My Dynamic Block
 * Description:       Example block scaffolded with Create Block tool.
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       my-dynamic-block
 */

if ( ! defined( 'ABSPATH' ) ) {exit;}

define( 'BPT_VERSION', isset( $_SERVER['HTTP_HOST'] ) && 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );
define( 'BPT_DIR_URL', plugin_dir_url( __FILE__ ) );
define( 'BPT_DIR_PATH', plugin_dir_path( __FILE__ ) );

if( !class_exists( 'MDYMPlugin' ) ){
	class MDYMPlugin{
		function __construct(){
			add_action( 'init', [ $this, 'onInit' ] );
		}

		function onInit(){
			register_block_type( __DIR__ . '/build' );
		}
	}
	new MDYMPlugin();
}