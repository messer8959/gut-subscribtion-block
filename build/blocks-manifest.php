<?php
// This file is generated. Do not modify it manually.
return array(
	'subscribtion-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'wpcat/subscribtion-block',
		'version' => '0.1.0',
		'title' => 'Subscribtion Block',
		'category' => 'text',
		'icon' => 'smiley',
		'description' => 'Test block',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => true,
			'color' => array(
				'text' => false,
				'background' => true
			)
		),
		'textdomain' => 'subscribtion-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'attributes' => array(
			'titleText' => array(
				'type' => 'string',
				'selector' => 'h3',
				'default' => 'Take 10% off your first order',
				'source' => 'text'
			),
			'btnText' => array(
				'type' => 'string',
				'selector' => 'button',
				'default' => 'Subscribe',
				'source' => 'text'
			),
			'justText' => array(
				'type' => 'string',
				'selector' => 'p',
				'default' => 'Become a subscriber to get 10% off your first purchase',
				'source' => 'text'
			),
			'listId' => array(
				'type' => 'string'
			),
			'doubleoptin' => array(
				'type' => 'boolean'
			),
			'image' => array(
				'type' => 'object',
				'default' => array(
					'id' => 0
				)
			)
		)
	)
);
