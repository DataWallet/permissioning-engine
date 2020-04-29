import dotFlatten from './dot-flatten';

async function polyfills() {
  if (typeof Intl === 'undefined') {
    await import(/* webpackChunkName: 'intl' */ 'intl');
    await Promise.all([
      import(/* webpackChunkName: 'intl' */ 'intl/locale-data/jsonp/en'),
      import(/* webpackChunkName: 'intl' */ 'intl/locale-data/jsonp/es'),
      import(/* webpackChunkName: 'intl' */ 'intl/locale-data/jsonp/fr'),
    ]);
  }
  if (!Intl.PluralRules) {
    await import(
      /* webpackChunkName: 'intl' */ '@formatjs/intl-pluralrules/polyfill'
    );
    await Promise.all([
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-pluralrules/dist/locale-data/en'
      ),
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-pluralrules/dist/locale-data/es'
      ),
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-pluralrules/dist/locale-data/fr'
      ),
    ]);
  }
  if (!Intl.RelativeTimeFormat) {
    await import(
      /* webpackChunkName: 'intl' */ '@formatjs/intl-relativetimeformat/polyfill'
    );
    await Promise.all([
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-relativetimeformat/dist/locale-data/en'
      ),
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-relativetimeformat/dist/locale-data/es'
      ),
      import(
        /* webpackChunkName: 'intl' */ '@formatjs/intl-relativetimeformat/dist/locale-data/fr'
      ),
    ]);
  }
}

export const DEFAULT_LOCALE = 'en';
export const SUPPORTED_LOCALES = ['en', 'es', 'fr'];

function formatTranslationMessages(locale, messages, fallbackMessages) {
  const defaultFormattedMessages =
    locale !== DEFAULT_LOCALE
      ? formatTranslationMessages(DEFAULT_LOCALE, fallbackMessages)
      : {};

  return Object.keys(messages).reduce((acc, key) => {
    const formattedMessage =
      !messages[key] && locale !== DEFAULT_LOCALE
        ? defaultFormattedMessages[key]
        : messages[key];
    acc[key] = formattedMessage;
    return acc;
  }, {});
}

export default async function prepareTranslationsMessages(messages) {
  if (!messages.en) {
    throw new Error(`@datawallet/intl: 'en' locale is mandatory!`);
  }

  await polyfills();

  return Object.freeze(
    Object.keys(messages).reduce((acc, locale) => {
      if (!SUPPORTED_LOCALES.includes(locale)) {
        throw new Error(`@datawallet/intl: ${locale} not supported yet!`);
      }

      acc[locale] = dotFlatten(
        formatTranslationMessages(locale, messages[locale], messages.en),
      );
      return acc;
    }, {}),
  );
}
