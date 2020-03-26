import {parse as parseUrl} from 'url';

/**
 * Configures cors to allow one additional level of subdomain.
 *
 * For example passing 'https://example.com' would allow requests
 * from 'https://*.example.com' as well
 */
export default root => {
  const {host} = parseUrl(root);
  const allowedOrigins = [root, `https://*.${host}`];

  return (origin, callback) => {
    if (!origin) {
      callback(null, true);
      return;
    }

    const matches = allowedOrigins.some(o => o === origin);
    if (matches) {
      callback(null, true);
      return;
    }

    callback(new Error('Not allowed by cors'));
  };
};
