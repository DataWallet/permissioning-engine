import {addLocaleData} from 'react-intl';
import enLocaleData from 'react-intl/locale-data/en';
import esLocaleData from 'react-intl/locale-data/es';
import frLocaleData from 'react-intl/locale-data/fr';
import dotFlatten from './dot-flatten';

async function polyfills() {
  if (typeof Intl === 'undefined') {
    await import('intl');
    await Promise.all([
      import('intl/locale-data/jsonp/en'),
      import('intl/locale-data/jsonp/es'),
    ]);
  }
  if (!Intl.PluralRules) {
    await import('intl-pluralrules');
  }
  if (!Intl.RelativeTimeFormat) {
    await import('@formatjs/intl-relativetimeformat/polyfill');
    await Promise.all([
      import('@formatjs/intl-relativetimeformat/dist/locale-data/en'),
      import('@formatjs/intl-relativetimeformat/dist/locale-data/es'),
    ]);
  }
}

addLocaleData(enLocaleData);
addLocaleData(esLocaleData);
addLocaleData(frLocaleData);

const DEFAULT_LOCALE = 'en';
const SUPPORTED_LOCALES = ['en', 'es', 'fr'];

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
