import {getContrastingColor} from '../utils/colors';
import {createStylesheet} from '../utils/html';

const {css, className: bobClassName} = require('./bob.css');

const className = `dw--cc-revoke`;
const HTML = `
<div class="${className} cc-revoke ${bobClassName}">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="currentColor"
  >
    <g>
      <path
        d="M16.31,16.87a2,2,0,0,0-.74-2.7l-6.88-4a1.93,1.93,0,0,0-1-.27,2,2,0,0,0-2,2v8.08a2,2,0,0,0,1.46,1.91,2.24,2.24,0,0,0,.51.07,1.92,1.92,0,0,0,1-.28l6.88-4A1.91,1.91,0,0,0,16.31,16.87ZM7.73,19.93l0-8,6.86,4Z" />
      <path
        d="M24,3a2,2,0,0,0-1.2-.93,1.91,1.91,0,0,0-1.5.2l-6.88,4h0a2,2,0,0,0-.71.72,2,2,0,0,0,.71,2.71l6.88,4.05a2,2,0,0,0,1,.27,2,2,0,0,0,2-2V4A2,2,0,0,0,24,3ZM15.46,8l6.81-4,.05,8.08Z" />
      <path
        d="M22.8,18a1.9,1.9,0,0,0-1.49.21l-6.87,4a1.87,1.87,0,0,0-.72.73,2,2,0,0,0,.71,2.71l6.87,4a2,2,0,0,0,1,.27h0a2,2,0,0,0,2-2V19.93a2,2,0,0,0-.26-1A1.94,1.94,0,0,0,22.8,18Zm-7.34,6,6.81-4L22.32,28Z" />
    </g>
  </svg>
</div>
`;

/**
 *
 * @param {{primaryColor: string}} param0
 */
export default function revokeCookieButton({primaryColor}) {
  createStylesheet(`
    ${css}

    .${className} {
      background: ${primaryColor} !important;
      color: ${getContrastingColor(primaryColor)} !important;
    }
  `);

  return HTML;
}
