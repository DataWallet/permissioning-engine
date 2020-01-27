/* eslint-disable no-underscore-dangle */
import {
  FRONT_END_URL,
  NO_ACCOUNT_FRONT_END_URL,
  WELL_KNOWN_COMPANY_URLS,
  BRAND_S3_BUCKET,
} from '@datawallet/constants/urls';
import fetch from 'isomorphic-fetch';
import {getContrastingColor} from './utils/colors';
import {addScript, addStylesheet} from './utils/html';
import revokeCookieButton from './dw-revoke-logo';
import learnMoreButton from './dw-learn-more-btn';

const NAMESPACE = 'permissioning-sdk';
let companyId = null;

const DEFAULT_COLORS = {
  primary: '#111',
};

const listeners = {};
/**
 * @typedef {'cookie-accept'|'cookie-deny'|'cookie-dismiss'} EventName
 * @param {EventName} eventName
 * @param {(...args: any[]) => any} newListener
 */
function on(eventName, newListener) {
  listeners[eventName] = listeners[eventName] || [];
  listeners[eventName].push(newListener);
}

/**
 *
 * @param {EventName} eventName
 * @param {(...args: any[]) => any} listener
 */
function off(eventName, listener = null) {
  if (!listener) {
    listeners[eventName] = [];
  }
  listeners[eventName] = (listeners[eventName] || []).filter(
    l => l !== listener,
  );
}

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
  iframe.style.background = 'rgba(0, 0, 0, .7)';
  iframe.title = NAMESPACE;
  iframe.src = src;
  iframe.id = `js--${NAMESPACE}-iframe`;
  return iframe;
}

/**
 *
 * @param {string?} idToken
 */
function launch(idToken = null) {
  if (typeof companyId !== 'string' || !companyId) {
    throw new Error(
      `${NAMESPACE} error: config must be called before any other available method`,
    );
  }

  let iframeSrc;
  if (idToken) {
    iframeSrc = `${FRONT_END_URL}?id_token=${idToken}`;
  } else {
    iframeSrc = `${NO_ACCOUNT_FRONT_END_URL}?cid=${companyId}`;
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

function onPopupOpen({personalization, publicData}) {
  return function inner() {
    const [link] = this.element.getElementsByClassName('cc-link');
    const container = link.parentElement;
    link.remove();

    learnMoreButton(container, {
      launch,
      companyId,
      personalization,
      publicData,
    });
  };
}

function insertCookieBannerScript() {
  addStylesheet(
    'https://cdn.jsdelivr.net/npm/cookieconsent@3/build/cookieconsent.min.css',
  );
  const scriptPromise = addScript(
    'https://cdn.jsdelivr.net/npm/cookieconsent@3/build/cookieconsent.min.js',
  );
  const companyPromises = ['personalization', 'publicData'].map(method =>
    fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS[method](
        companyId,
      )}`,
    ).then(x => x.json()),
  );
  return Promise.all([scriptPromise, ...companyPromises]).then(
    // eslint-disable-next-line no-unused-vars
    ([_, personalization, publicData]) => {
      // eslint-disable-next-line
      window.cookieconsent.initialise({
        position: 'bottom',
        theme: 'wire',
        palette: {
          popup: {
            background: getContrastingColor(
              personalization.primary || DEFAULT_COLORS.primary,
            ),
          },
          button: {
            background: 'transparent',
            text: personalization.primary || DEFAULT_COLORS.primary,
            border: personalization.primary || DEFAULT_COLORS.primary,
          },
        },
        revokable: true,
        revokeBtn: revokeCookieButton({
          primaryColor: personalization.primary || DEFAULT_COLORS.primary,
        }),
        content: {
          allow: 'Allow cookies',
          href: `#`,
        },
        location: true,
        onPopupOpen: onPopupOpen({personalization, publicData}),
        // eslint-disable-next-line no-unused-vars
        onStatusChange(status) {
          // TODO: notify via `listeners`
          // console.log(status, this.hasConsented());
        },
      });
    },
  );
}

/**
 *
 * @param {string} _companyId
 */
function config(_companyId) {
  if (typeof _companyId !== 'string' || !_companyId) {
    throw new Error(
      `${NAMESPACE} error: \`companyId\` must be a non-empty string!`,
    );
  }
  companyId = _companyId;
  insertCookieBannerScript();
}

const methods = {
  config,
  launch,
  on,
  off,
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
