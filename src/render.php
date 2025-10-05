<?php
$id = wp_unique_id('myDynamicBlock-');

?>
<div
    <?php echo get_block_wrapper_attributes(['class' => 'ripon-my-dynamic-block']); ?>
    id="<?php echo esc_attr($id); ?>"
    data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
</div>




