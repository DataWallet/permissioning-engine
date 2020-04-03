import {parse as parseUrl} from 'url';
import {isDev} from '@datawallet/constants/environment';

/**
 * Configures cors to allow one additional levels of subdomains.
 *
 * For example passing 'https://example.com' would allow requests
 * from 'https://*.example.com' as well
 */
export default (multiLevel, standard = []) => {
  const {host} = parseUrl(multiLevel);
  const originRegex = new RegExp(`https://(.+)?${host}`);

  return (origin, callback) => {
    if (isDev) {
      callback(null, true);
      return;
    }

    if (!origin) {
      callback(null, true);
      return;
    }

    if (standard.some(o => o === origin)) {
      callback(null, true);
      return;
    }

    const match = origin.match(originRegex);
    if (match) {
      callback(null, true);
      return;
    }

    callback(new Error('Not allowed by cors'));
  };
};
