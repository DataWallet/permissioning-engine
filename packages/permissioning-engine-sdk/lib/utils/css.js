const autoprefixer = require('autoprefixer');
const postcss = require('postcss');

function css(string) {
  const result = postcss([autoprefixer]).process(string);
  return result.css;
}

module.exports = css;
