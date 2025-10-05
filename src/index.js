import { registerBlockType } from '@wordpress/blocks';
import './editor.scss';
import metadata from './block.json';
import Edit from './Backend/Edit.js';

// console.log(metadata,"index.js");

registerBlockType( metadata.name, {
	...metadata,
	edit: Edit,
	save: () => null
} );

// index.js ফাইলের আসল কাজ:👇
// index.js হলো তোমার Gutenberg block registration entry point
// 👉 এটা WordPress কে বলে: "এই ব্লকটা আছে, এটা editor-এ দেখাও, "


// import { registerBlockType } from '@wordpress/blocks'👇

// 🟢 এটা WordPress-এর Block API থেকে registerBlockType ফাংশন আনছে।
// 👉 এই ফাংশন দিয়ে তুমি তোমার ব্লকটা register করো WordPress-এ।

// registerBlockType( metadata.name, {
// 	...metadata,
// 	edit: Edit,
// 	save: () => null
// } );

// 🟢 এই code ti WordPress-কে বলে:

// "এই ব্লকটার নাম my-plugin/my-block, এর config metadata ফাইল থেকে আসবে,
// Editor এ দেখাবে Edit, আর save করবে না (dynamic block)।"


// 💡 Important: save: () => null

// 🔸 এর মানে এই ব্লক dynamic — মানে:

// Frontend এ PHP দিয়ে render হবে (render.php)

// Editor এ React দিয়ে preview

// 📍 Dynamic block হলে সবসময় save() ফাঁকা/null return করে।