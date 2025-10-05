const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const plugins = defaultConfig.plugins.filter((p) => {
  if (
    Object.values(p).length === 2 &&
    Object.values(p)?.[1]["filename"] &&
    Object.values(p)?.[1]["filename"] === "[name]-rtl.css"
  ) {
    return false;
  }
  return true;
});

module.exports = {
  ...defaultConfig,
  plugins: [...plugins],
  optimization: {},
};

//সোজা ভাষায়:webpack.config.js হলো কোথা থেকে code নেবে, কিভাবে convert করবে, আর কোথায় final file রাখবে—এই সব rules Webpack কে বলে দেয়ার config file।

// যদি default config-এর ওপর নিজের কাস্টমাইজেশন দরকার হয়, তখন করতে হবে
// extend:
// প্রজেক্টে একটা webpack.config.js বানাও, তারপর ভেতরে লিখো:
// const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

// module.exports = {
//   ...defaultConfig,
// }
