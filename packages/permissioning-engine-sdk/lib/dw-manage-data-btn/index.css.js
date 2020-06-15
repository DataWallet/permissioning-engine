// @preval
const css = require('../utils/css');

const learnMoreBtn = css`
  .cc-banner .dw--btn-container {
    display: flex;
    flex-direction: row;
    align-items: center !important;
    justify-content: space-between !important;
  }

  @media (max-width: 900px) {
    .cc-banner,
    .cc-banner .dw--btn-container {
      flex-direction: column !important;
      width: 100%;
    }

    .cc-btn {
      margin: 1rem 0 0 0;
      width: 100%;
    }
  }
`;

module.exports = {
  css: learnMoreBtn,
  containerClassName: 'dw--btn-container',
  btnClassName: 'dw--btn',
};
