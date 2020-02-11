// @preval
const css = require('../utils/css');

const learnMoreBtn = css`
  .cc-banner .cc-message.dw--btn-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  @media screen and (max-width: 900px) {
    .dw--btn {
      margin-top: 1rem;
      width: 100%;
    }
  }
`;

module.exports = {
  css: learnMoreBtn,
  containerClassName: 'dw--btn-container',
  btnClassName: 'dw--btn',
};
