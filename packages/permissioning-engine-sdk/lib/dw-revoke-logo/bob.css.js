// @preval
const css = require('../utils/css');

const bob = css`
  @keyframes dw--bob {
    0% {
      transform: translateY(-8px);
    }

    50% {
      transform: translateY(-4px);
    }

    100% {
      transform: translateY(-8px);
    }
  }

  @keyframes dw--bob-float {
    100% {
      transform: translateY(-8px);
    }
  }

  .dw--bob {
    display: inline-block;
    vertical-align: middle;
    transform: perspective(1px) translateZ(0);
    box-shadow: 0 0 1px rgba(0, 0, 0, 0);
  }

  .dw--bob:hover,
  .dw--bob:focus,
  .dw--bob:active {
    animation-name: dw--bob-float, dw--bob;
    animation-duration: 0.3s, 1.5s;
    animation-delay: 0s, 0.3s;
    animation-timing-function: ease-out, ease-in-out;
    animation-iteration-count: 1, infinite;
    animation-fill-mode: forwards;
    animation-direction: normal, alternate;
  }

  .dw--cc-revoke {
    width: 48px !important;
    height: 48px !important;
    border-radius: 50% !important;
    position: fixed !important;
    bottom: 16px !important;
    left: 16px !important;
    z-index: 100000;
  }

  .dw--cc-revoke svg {
    width: 100% !important;
    height: 100% !important;
    pointer-events: none !important;
  }
`;

module.exports = {
  css: bob,
  className: 'dw--bob',
};
