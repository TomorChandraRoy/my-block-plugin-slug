<?php
// This file is generated. Do not modify it manually.
return array(
	'build' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/my-dynamic-block',
		'version' => '0.1.0',
		'title' => 'My Dynamic Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'textdomain' => 'my-dynamic-block',
		'attributes' => array(
			'title' => array(
				'type' => 'string',
				'default' => 'ripon block.json thake title'
			),
			'age' => array(
				'type' => 'number',
				'default' => 24
			),
			'year' => array(
				'type' => 'number',
				'default' => 2025
			),
			'textAlign' => array(
				'type' => 'string',
				'default' => 'left'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#000000'
			)
		),
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./view.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
