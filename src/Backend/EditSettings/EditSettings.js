// import { __ } from '@wordpress/i18n';
import { InspectorControls } from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";
const EditSettings = ({ attributes, setAttributes }) => {
  const { alignment } = attributes;

  return (
    <>
      <InspectorControls>
        {/* <div className="bBlocksInspectorInfo">
          Need more block like this? Checkout the bundle ➡{" "}
          <a
            href="https://wordpress.org/plugins/b-blocks"
            target="_blank"
            rel="noopener noreferrer"
          >
            B Blocks
          </a>
        </div> */}
        <TabPanel
          className='bPlTabPanel' activeClass='activeTab'
          tabs={[
            { name: "content", title: "Content", className: "bBlocksTab" },
            { name: "style", title: "Style", className: "bBlocksTab" },
          ]}
        >
          {(tab) => {
            if (tab.name === "content") {
              return (
                <div>
                  <p>General settings go here.</p>
                  {/* Add your general settings controls */}
                </div>
              );
            }
            if (tab.name === "style") {
              return (
                <div>
                  <p>Advanced settings go here.</p>
                  {/* Add your advanced settings controls */}
                </div>
              );
            }
            return null;
          }}
        </TabPanel>
      </InspectorControls>
    </>
  );
};

export default EditSettings;

// InspectorControls এর ভিতরের component গুলো sidebar only।
