// Frontend JS automatically loaded because of viewScript
import { createRoot } from "react-dom/client";
import "./style.scss"; // optional, if frontend styles needed
import Fs from "./FrontEnd/Fs";
import FrontBlock from "./FrontEnd/FrontBlock";
//dynamic style
// import Style from './Components/Common/Style';


document.addEventListener("DOMContentLoaded", () => {
  const blockEls = document.querySelectorAll(
    ".wp-block-create-block-my-dynamic-block"
  );
  //create-block-my-dynamic-block  ata block.json aer name hobe wp-block bydefault takbe

  blockEls.forEach((blockEl) => {
    const attributes = JSON.parse(blockEl.dataset.attributes || "{}");
    createRoot(blockEl).render(
      <>
        <Fs attributes={attributes} id={blockEl.id} />
        <FrontBlock attributes={attributes} id={blockEl.id} />
      </>
    );

    blockEl.removeAttribute("data-attributes");
  });
});

// blockEl.id  only frontEnd aer jonno unique ID

// 4️⃣ Workflow (connection)

// block.json → viewScript define → WordPress enqueue view.js automatically।

// render.php → frontend এ div তৈরি করে + attributes embed।

// view.js → div detect করে → React render করে dynamic content।

// console.log → browser console এ show হবে।

// "viewScript": "file:./view.js" → এটা WordPress কে বলে এই JS ফাইল frontend এ enqueue করতে হবে।

// অর্থাৎ, যেকোনো post/page-এ block থাকলে view.js automatically load হবে।
