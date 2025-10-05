<!-- // Frontend JS automatically loaded because of viewScript
import { createRoot } from 'react-dom/client';
import './style.scss'; // optional, if frontend styles needed

const FrontendBlock = ({ attributes, id }) => {
    return (
        <div id={id} className="my-dynamic-block-frontend">
            <h2>{attributes.title || 'Default Title'}</h2>
            <p>{attributes.content || 'Default content from view.js'}</p>
        </div>
    );
};

document.addEventListener('DOMContentLoaded', () => {
    const blockEls = document.querySelectorAll('.wp-block-create-block/my-dynamic-block');

    blockEls.forEach(blockEl => {
        const attributes = JSON.parse(blockEl.dataset.attributes || '{}');

        createRoot(blockEl).render(
            <FrontendBlock attributes={attributes} id={blockEl.id} />
        );

        blockEl.removeAttribute('data-attributes');
    });
}); -->




<!-- 🔹1. DOMContentLoaded Event:
document.addEventListener('DOMContentLoaded', () => {})

🔸 কাজ:
যখন পুরো HTML DOM লোড হয়ে যাবে, তখন নিচের JS কোড চালু হবে।
এটা ensure করে যে HTML structure ready থাকার পরেই React render করবে।


🔹2. Select block elements:
const blockEls = document.querySelectorAll('.wp-block-create-block-my-dynamic-block');

কাজ:
সব block খোঁজে যেগুলোর class wp-block-create-block-my-dynamic-block।
এই class WordPress auto generate করে block.json এর name থেকে।

📍 এসেছে:
তোমার block.json এ যদি থাকে:
"name": "create-block/my-dynamic-block"
→ তাহলে WordPress output করে: -->
<!-- <div class="wp-block-create-block-my-dynamic-block"> -->


<!--//? . Loop করে প্রতিটি block এ কাজ কর blockEls.forEach(blockEl => {}) -->

<!-- 🔸 কাজ:
প্রতিটি matched div (block) এর উপর React rendering চালাবে।
 forEach JS এর array loop method → উপরে বিস্তারিত বলা হয়েছে। -->


 <!-- //?6. Read attributes from HTML -->
<!-- const attributes = JSON.parse(blockEl.dataset.attributes || '{}'); -->
<!-- 🔸 কাজ:
HTML এর data-attributes থেকে JSON string read করে parse করা হচ্ছে।
যদি না থাকে, তাহলে fallback হিসেবে {} দেওয়া হচ্ছে।

📍 এসেছে:
PHP থেকে → render.php এর ভিতরে:
data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>' -->

<!-- //?7. React render হচ্ছে -->
<!-- createRoot(blockEl).render(
    <FrontendBlock attributes={attributes} id={blockEl.id} />
); -->

<!-- 🔸 কাজ:
এই blockEl DOM element এর ভিতরে React দিয়ে FrontendBlock render করা হচ্ছে।
props হিসেবে attributes এবং id পাঠানো হচ্ছে।
📍 React থেকে এসেছে:

তুমি নিজেই বানালে এই component, আর React render method ইউজ করলে। -->

<!-- //?8. Unset data-attributes -->
<!-- blockEl.removeAttribute('data-attributes');

🔸 কাজ:
security/performance এর জন্য data attribute remove করে দিচ্ছে। এখন আর JS এর দরকার নেই, already render হয়ে গেছে। -->