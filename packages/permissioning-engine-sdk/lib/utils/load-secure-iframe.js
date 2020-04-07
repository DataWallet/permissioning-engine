import {v4 as uuidV4} from 'uuid';

import {SECURE_EXECUTION_IFRAME_URL} from '@datawallet/constants/urls';

export default function(payload) {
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
      if (!data || typeof data !== 'object') {
        return;
      }

      const {id, error, response} = data;
      if (id !== uuid) {
        return;
      }

      document.body.removeChild(iframe);
      if (error) reject(error);
      else resolve(response);
    });

    iframe.onload = function onLoad() {
      iframe.contentWindow.postMessage(
        {id: uuid, ...payload},
        SECURE_EXECUTION_IFRAME_URL,
      );
    };

    document.body.appendChild(iframe);
  });
}
