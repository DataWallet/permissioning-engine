// @preval
const css = require('../utils/css');

const learnMoreBtn = css`
  .cc-banner .cc-message.dw--btn-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .dw--btn {
    color: black;
  }
`;

module.exports = {
  css: learnMoreBtn,
  containerClassName: 'dw--btn-container',
  btnClassName: 'dw--btn',
};
