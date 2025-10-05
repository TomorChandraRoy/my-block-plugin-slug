<!-- <p <?php echo get_block_wrapper_attributes(); ?>>
	<?php esc_html_e( 'My Dynamic Block – hello from a dynamic block!', 'my-dynamic-block ripon' ); ?>
</p> -->

<!-- এই ফাইল PHP দিয়ে frontend HTML output দেয়।
এখনো কোনো JS behavior নেই, শুধু static HTML।
যদি তুমি dynamic content চাই, তখন placeholder div + data attributes দিতে হবে।


উদাহরণ dynamic version:

<?php
$id = wp_unique_id('myDynamicBlock-');
?>
<div
    <?php echo get_block_wrapper_attributes(); ?>
    id="<?php echo esc_attr($id); ?>"
    data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
</div>

এখন এই div-এ JS React code inject করতে পারবে। -->


<!--//! ##wp_unique_id:

কাজ:
1. এটা WordPress এর ফাংশন wp_unique_id() দিয়ে একটা ইউনিক ID তৈরি করে প্রতিটি ব্লকের জন্য।
2. Prefix হিসেবে 'myDynamicBlock-' যুক্ত করা হচ্ছে। -->

<!-- Example output:  $id = 'myDynamicBlock-0'; -->

<!--//? কেন দরকার? -->
 <!-- 1. JS বা React render করার সময়, প্রতিটি block এর unique DOM element দরকার হয় — এই ID তার জন্য ব্যবহার হবে। -->


<!-- //!<?php echo get_block_wrapper_attributes(['class' => 'my-dynamic-block']); ?> -->:

<!-- 🔸 কাজ:
WordPress-এর get_block_wrapper_attributes() function automatically block class গুলো add করে।
তুমি এখানে extra class my-dynamic-block pass করছো।
Output: class="wp-block-my-namespace-my-block my-dynamic-block"

🔸কেন দরকার?
WordPress auto-generated block class থাকবে (যেমন wp-block-my-namespace-my-block)এবং তোমার custom class (my-dynamic-block) ও থাকবে। এই class ধরে JS detect করতে পারবে। -->

<!-- //!###id="<?php echo esc_attr($id); ?>" -->

<!-- 🔸 কাজ:

উপরে তৈরি করা $id ব্যবহার করে এই div এ unique id attribute সেট করা হচ্ছে।
🔸 Example output: id="myDynamicBlock-0"

🔸 //?কেন দরকার?

JS / React component কে unique element ধরার জন্য। Future JS event বা dynamic rendering এর জন্য important। -->


<!-- //?data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>' -->

<!-- 🔸 কাজ:
block.json থেকে Gutenberg editor যেসব attribute পাঠায়, তা JSON encode করে data-attributes নামে div-এর মধ্যে পাঠানো হচ্ছে। -->

<!-- 🔸 Example output: data-attributes='{"title":"Hello","content":"This is a block"}' -->

<!-- 🔸 কেন দরকার?
JS এই data-attributes থেকে attributes নিয়ে React দিয়ে frontend render করে।
এটা হলো PHP → JS communication bridge. -->