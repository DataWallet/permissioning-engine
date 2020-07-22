/* eslint-disable no-console */

import {
  FRONT_END_URL,
  NO_ACCOUNT_FRONT_END_URL,
  ADMIN_SERVICE_URL,
  DASHBOARD_FRONT_END_URL,
} from '@datawallet/constants/urls';
import {BANNER_LOCATIONS} from '@datawallet/constants/ccpa';
import secureIframeMessage from '@datawallet/common/browser/load-secure-iframe';
import isUUID from 'validator/lib/isUUID';
import decode from 'jsonwebtoken/decode';

import {NAMESPACE, DEFAULT_COLORS, COOKIE_CONSENT_URL} from './utils/constants';
import {getContrastingColor} from './utils/colors';
import {addScript, addStylesheet, createIframe} from './utils/html';
import {on, off} from './listeners';
import revokeCookieButton from './dw-revoke-logo';
import manageDataButton from './dw-manage-data-btn';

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
  let jwtData;
  try {
    jwtData = decode(idTokenOrIntent);
  } catch (e) {
    // noop
  }

  if (idTokenOrIntent && intent) {
    idToken = idTokenOrIntent;
    path = intentToPath(intent, true);
  } else {
    idToken = jwtData ? idTokenOrIntent : null;
    path = intentToPath(idTokenOrIntent, Boolean(jwtData));
  }

  let iframeSrc;
  if (idToken) {
    if (!jwtData) {
      throw new Error(`[${NAMESPACE}][error]: idToken must be a valid jwt`);
    }
    if (!jwtData.sub) {
      throw new Error(`[${NAMESPACE}][error]: jwt.sub must be present`);
    }
    if (!isUUID(jwtData.sub, '4')) {
      throw new Error(`[${NAMESPACE}][error]: jwt.sub must be a valid UUIDv4`);
    }
    if (!jwtData.email) {
      throw new Error(`[${NAMESPACE}][error]: jwt.email must be present`);
    }
    if (!jwtData.iss) {
      throw new Error(`[${NAMESPACE}][error]: jwt.iss must be present`);
    }
    if (!isUUID(jwtData.iss, '4')) {
      throw new Error(`[${NAMESPACE}][error]: jwt.iss must be a valid UUIDv4`);
    }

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
    secureIframeMessage({
      fetch: [
        `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/personalization`,
      ],
    }),
    secureIframeMessage({
      fetch: [
        `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/public-data`,
      ],
    }),
    secureIframeMessage({ipinfo: true}),
  ];

  const [, personalization, publicData, ipinfo] = await Promise.all(promises);

  const {bannerLocation} = publicData;
  const {country, region} = ipinfo;

  if (bannerLocation === BANNER_LOCATIONS.NOWHERE) {
    return;
  }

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
      text:
        'We collect personal information. To find more details about the information we collect and the purposes for collection,',
      allow: 'please click here',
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

  if (window.location.href.indexOf(DASHBOARD_FRONT_END_URL) === 0) {
    console.log(
      `[${NAMESPACE}][info]: INSERT_BANNER_SKIP (reason: tour)`,
      companyId,
    );
    return;
  }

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

  await secureIframeMessage({
    remoteChoice: {
      token,
      publicIds,
      optIn,
    },
  });
}

export default {
  config,
  launch,
  on,
  off,
  remoteChoice: makeRemoteChoice,
};
