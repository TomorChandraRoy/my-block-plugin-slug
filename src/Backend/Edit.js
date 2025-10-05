// import { __ } from '@wordpress/i18n';
import {
  AlignmentToolbar,
  BlockControls,
  useBlockProps,
} from "@wordpress/block-editor";
import "../editor.scss";
import Fs from "../FrontEnd/Fs";
import EditSettings from "./EditSettings/EditSettings";

export default function Edit(props) {
  const { attributes, setAttributes, clientId } = props;
  const { textAlign } = attributes;
  // console.log(textAlign);
  // console.log(clientId);

  return (
    <>
      {/* sidebar settings */}
      <EditSettings {...{ attributes, setAttributes }} />

      <div {...useBlockProps()}>
        <BlockControls>
          <AlignmentToolbar
            value={textAlign}
            onChange={(val) => setAttributes({ textAlign: val })}
          />
        </BlockControls>
        <Fs attributes={attributes} />
      </div>
    </>
  );
}

// 1️⃣ clientId কি?

// প্রতিটি block editor এ যখন block create হয়, WordPress automatically একটা unique ID assign করে।এটাকে clientId বলে।

// React component (edit.js) props এর মাধ্যমে আসে:
// const { attributes, setAttributes, clientId } = props;
// এটি শুধু editor session এর জন্য unique।
// clientId = Editor-এর internal unique ID।
// Frontend এ সাধারণত দরকার হয় না, কারণ PHP/frontend wp_unique_id() দিয়ে unique ID generate করে।
// প্রয়োজন হয় block instance tracking, DOM targeting, debugging এর জন্য।

// useBlockProps() একটি helper function যা block wrapper attributes auto apply করে:

// = class names (wp-block-<block-name>), block ID, custom data attributes ইত্যাদি।
// example:
{
  /* <p class="wp-block-create-block-my-dynamic-block">Hello, editor!</p> */
}
