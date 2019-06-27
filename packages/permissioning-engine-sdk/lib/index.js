/* eslint-disable no-underscore-dangle */

const PERMISSION_SCREEN_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://cdn.datawallet.com/permissioning-screen/index.html'
    : 'http://localhost:3000';

const NAMESPACE = 'permissioning-sdk';
let companyId = null;

function createIframe(src) {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.border = 'none';
  iframe.style.borderWidth = '0';
  iframe.style.width = '100vw';
  iframe.style.height = '100vh';
  iframe.style.top = '0';
  iframe.style.left = '0';
  iframe.style.zIndex = '99999999';
  iframe.title = NAMESPACE;
  iframe.src = src;
  iframe.id = `js--${NAMESPACE}-iframe`;
  return iframe;
}

function config(_companyId) {
  if (typeof _companyId !== 'string' || !_companyId) {
    throw new Error(
      `${NAMESPACE} error: \`companyId\` must be a non-empty string!`,
    );
  }
  companyId = _companyId;
}

function launch(userId, readOnly) {
  if (typeof userId !== 'string' || !userId) {
    throw new Error(
      `${NAMESPACE} error: \`userId\` must be a non-empty string!`,
    );
  }

  let iframeSrc = `${PERMISSION_SCREEN_URL}?cid=${companyId}&uid=${userId}`;
  if (readOnly) {
    iframeSrc += '&disabled=true';
  }

  const iframe = createIframe(iframeSrc);

  let firstLoad = true;
  iframe.onload = () => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    iframe.parentElement.removeChild(iframe);
  };

  document.body.appendChild(iframe);
}

const methods = {
  config,
  launch,
};

if (Array.isArray(window._dwSDK) || !window._dwSDK) {
  const previousCalls = window._dwSDK;
  window._dwSDK = {
    push([methodName, ...args]) {
      if (methods[methodName]) {
        methods[methodName](...args);
      }
    },
  };

  if (previousCalls && previousCalls.length) {
    for (let index = 0; index < previousCalls.length; index += 1) {
      const call = previousCalls[index];
      window._dwSDK.push(call);
    }
  }
}
