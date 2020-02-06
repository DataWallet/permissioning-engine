import {
  FRONT_END_URL,
  NO_ACCOUNT_FRONT_END_URL,
  WELL_KNOWN_COMPANY_URLS,
  BRAND_S3_BUCKET,
} from '@datawallet/constants/urls';
import fetch from 'isomorphic-fetch';

import {NAMESPACE, DEFAULT_COLORS, COOKIE_CONSENT_URL} from './utils/constants';
import {getContrastingColor} from './utils/colors';
import {addScript, addStylesheet, createIframe} from './utils/html';
import {on, off} from './listeners';
import revokeCookieButton from './dw-revoke-logo';
import learnMoreButton from './dw-learn-more-btn';

let companyId = null;

/**
 * @typedef {'home'|'do-not-sell'|'privacy'} Intent
 * @param {Intent} intent
 * @param {boolean} withAccount
 */
function intentToPath(intent, withAccount) {
  switch (intent) {
    case 'do-not-sell':
      return withAccount ? '/business-categories/sale' : '/do-not-sell';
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
 * @param {string?} idToken
 * @param {Intent?} intent
 */
function launch(idToken = null, intent = 'home') {
  if (typeof companyId !== 'string' || !companyId) {
    throw new Error(
      `[${NAMESPACE}][error]: config must be called before any other available method`,
    );
  }

  const path = intentToPath(intent, !!idToken);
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
    const [link] = this.element.getElementsByClassName('cc-link');
    if (!link) {
      return;
    }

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
  addStylesheet(`${COOKIE_CONSENT_URL}.css`);

  const scriptPromise = addScript(`${COOKIE_CONSENT_URL}.js`);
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

export default {
  config,
  launch,
  on,
  off,
};
