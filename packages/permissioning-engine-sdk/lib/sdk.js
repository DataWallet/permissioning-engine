/* eslint-disable no-console */

import {
  FRONT_END_URL,
  NO_ACCOUNT_FRONT_END_URL,
  WELL_KNOWN_COMPANY_URLS,
  BRAND_S3_BUCKET,
  SECURE_EXECUTION_IFRAME_URL,
  ADMIN_SERVICE_URL,
} from '@datawallet/constants/urls';
import {BANNER_LOCATIONS} from '@datawallet/constants/ccpa';
import fetch from 'isomorphic-fetch';
import {v4 as uuidV4} from 'uuid';

import {NAMESPACE, DEFAULT_COLORS, COOKIE_CONSENT_URL} from './utils/constants';
import {getContrastingColor} from './utils/colors';
import {addScript, addStylesheet, createIframe} from './utils/html';
import {on, off} from './listeners';
import revokeCookieButton from './dw-revoke-logo';
import manageDataButton from './dw-manage-data-btn';

const ipinfoToken = process.env.IP_INFO_TOKEN;

let companyId = null;

/**
 * @typedef {'home'|'do-not-sell'|'privacy'} Intent
 * @param {Intent} intent
 * @param {boolean} withAccount
 */
function intentToPath(intent, withAccount) {
  switch (intent) {
    case 'do-not-sell':
      return withAccount ? '/business-categories/sale' : '/sale';
    case 'privacy':
      return withAccount ? '/home/learn' : '/';

    case 'home':
    default:
      return '/';
  }
}

/**
 *
 *
 *
 * @param {(string|Intent)?} idTokenOrIntent
 * @param {Intent?} intent
 */
function launch(idTokenOrIntent, intent) {
  if (typeof companyId !== 'string' || !companyId) {
    throw new Error(
      `[${NAMESPACE}][error]: config must be called before any other available method`,
    );
  }

  let idToken;
  let path;
  if (idTokenOrIntent && intent) {
    idToken = idTokenOrIntent;
    path = intentToPath(intent, true);
  } else {
    idToken = null;
    path = intentToPath(idTokenOrIntent);
  }

  let iframeSrc;
  if (idToken) {
    iframeSrc = `${FRONT_END_URL}${path}?id_token=${idToken}`;
  } else {
    iframeSrc = `${NO_ACCOUNT_FRONT_END_URL}${path}?cid=${companyId}`;
  }

  createIframe(iframeSrc);
}

function onPopupOpen({personalization, publicData}) {
  return function inner() {
    const [container] = this.element.getElementsByClassName('cc-compliance');
    manageDataButton(container, {
      launch,
      companyId,
      personalization,
      publicData,
    });
  };
}

async function insertCookieBannerScript() {
  addStylesheet(`${COOKIE_CONSENT_URL}.css`);

  const promises = [
    addScript(`${COOKIE_CONSENT_URL}.js`),
    fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}`,
    ).then(x => x.json()),
    fetch(
      `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/public-data`,
    ).then(x => x.json()),
    fetch(`https://ipinfo.io?token=${ipinfoToken}`, {
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    }).then(x => x.json()),
  ];

  const [, personalization, publicData, ipinfo] = await Promise.all(promises);

  const {bannerLocation} = publicData;
  const {country, region} = ipinfo;

  if (bannerLocation === BANNER_LOCATIONS.CA && region !== 'California') {
    return;
  }

  if (bannerLocation === BANNER_LOCATIONS.US && country !== 'US') {
    return;
  }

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
      allow: 'Learn more',
      href: publicData.privacyUrl,
    },
    location: true,
    onPopupOpen: onPopupOpen({personalization, publicData}),
    // eslint-disable-next-line no-unused-vars
    onStatusChange(status) {
      // TODO: notify via `listeners`
      // console.log(status, this.hasConsented());
    },
  });
}

/**
 *
 * @param {string} _companyId
 */
function config(_companyId) {
  if (typeof _companyId !== 'string' || !_companyId) {
    throw new Error(
      `[${NAMESPACE}][error]: \`companyId\` must be a non-empty string!`,
    );
  }

  if (companyId && _companyId !== companyId) {
    throw new Error(`[${NAMESPACE}][error]: \`companyId\` is already defined!`);
  }

  companyId = _companyId;
  console.log(`[${NAMESPACE}][info]: CONFIG_SDK_SUCCESS`, companyId);

  insertCookieBannerScript()
    .then(() => {
      console.log(`[${NAMESPACE}][info]: INSERT_BANNER_SUCCESS`, companyId);
    })
    .catch(err => {
      console.log(`[${NAMESPACE}][info]: INSERT_BANNER_ERROR`, companyId, err);
    });
}

async function makeRemoteChoice(token, publicIds, optIn) {
  console.log(
    `[${NAMESPACE}][info]: REMOTE_CHOICE settings ${optIn}`,
    publicIds.length,
    'items',
  );

  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  const uuid = uuidV4();
  const iframeId = `permissioning-engine-sdk-iframe-${uuid}`;
  iframe.setAttribute('src', SECURE_EXECUTION_IFRAME_URL);
  iframe.setAttribute('id', iframeId);

  return new Promise((resolve, reject) => {
    window.addEventListener('message', event => {
      if (event.origin !== SECURE_EXECUTION_IFRAME_URL) {
        return;
      }

      const {data} = event;
      if (typeof data !== 'object') {
        return;
      }

      const {remoteChoice} = data;
      if (!remoteChoice || typeof remoteChoice !== 'object') {
        return;
      }

      const {id, error} = remoteChoice;
      if (!id || id !== uuid) {
        return;
      }

      document.body.removeChild(iframe);
      console.log(
        `[${NAMESPACE}][info]: REMOTE_CHOICE response`,
        error || 'success',
      );

      if (error) reject(error);
      else resolve();
    });

    iframe.onload = function onLoad() {
      iframe.contentWindow.postMessage(
        {remoteChoice: {id: uuid, payload: [token, publicIds, optIn]}},
        SECURE_EXECUTION_IFRAME_URL,
      );
    };

    document.body.appendChild(iframe);
  });
}

export default {
  config,
  launch,
  on,
  off,
  remoteChoice: makeRemoteChoice,
};
