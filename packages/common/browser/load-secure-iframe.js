import {v4 as uuidV4} from 'uuid';

import {SECURE_EXECUTION_IFRAME_URL} from '@datawallet/constants/urls';

let iframePromise = null;

const promises = {};

/**
 *
 * @param {{
 * fetch?: [RequestInfo, RequestInit?]
 * } | {
 * ipinfo?: true
 * } | {
 * remoteChoice?: {
 *  token: string,
 *  publicIds: string[],
 *  optIn: boolean
 * }
 * }} payload
 *
 * @returns Promise<any>
 */
export default async function secureIframeMessage(payload) {
  if (!iframePromise) {
    iframePromise = new Promise(resolve => {
      const iframeElement = document.createElement('iframe');
      iframeElement.style.display = 'none';
      const iframeId = `permissioning-engine-sdk-iframe`;
      iframeElement.setAttribute('src', SECURE_EXECUTION_IFRAME_URL);
      iframeElement.setAttribute('id', iframeId);

      iframeElement.onload = function onLoad() {
        resolve(iframeElement);
      };

      document.body.appendChild(iframeElement);
    });

    window.addEventListener('message', event => {
      if (event.origin !== SECURE_EXECUTION_IFRAME_URL) {
        return;
      }

      const {data} = event;
      if (!data || typeof data !== 'object') {
        return;
      }

      const {id, error, response} = data;
      const fn = promises[id];
      if (!fn) {
        return;
      }

      if (error) {
        promises[id].reject(error);
      } else {
        promises[id].resolve(response);
      }

      delete promises[id];
    });
  }

  const iframe = await iframePromise;

  const uuid = uuidV4();
  return new Promise((resolve, reject) => {
    promises[uuid] = {resolve, reject};

    iframe.contentWindow.postMessage(
      {id: uuid, ...payload},
      SECURE_EXECUTION_IFRAME_URL,
    );
  });
}
