import {addLocaleData} from 'react-intl';
import enLocaleData from 'react-intl/locale-data/en';
import esLocaleData from 'react-intl/locale-data/es';
import frLocaleData from 'react-intl/locale-data/fr';
import dotFlatten from './dot-flatten';

addLocaleData(enLocaleData);
addLocaleData(esLocaleData);
addLocaleData(frLocaleData);

const DEFAULT_LOCALE = 'en';
const SUPPORTED_LOCALES = ['en', 'es', 'fr'];

const polyfills = [
  {
    predicate: () => typeof Intl !== 'undefined',
    polyfill: 'intl',
    locales: ['intl/locale-data/jsonp/en', 'intl/locale-data/jsonp/es'],
  },
  {
    predicate: () => Boolean(typeof Intl !== 'undefined' && Intl.PluralRules),
    polyfill: 'intl-pluralrules',
  },
  {
    predicate: () =>
      Boolean(typeof Intl !== 'undefined' && Intl.RelativeTimeFormat),
    polyfill: '@formatjs/intl-relativetimeformat/polyfill',
    locales: [
      '@formatjs/intl-relativetimeformat/dist/locale-data/en',
      '@formatjs/intl-relativetimeformat/dist/locale-data/es',
    ],
  },
];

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

  await polyfills.reduce(async (previous, {predicate, polyfill, locales}) => {
    await previous;
    if (predicate()) {
      return;
    }

    await import(polyfill);
    if (locales) {
      await Promise.all(locales.map(locale => import(locale)));
    }
  }, Promise.resolve());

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
