import {generate as generateTheme} from 'grommet/themes/base';
import {deepMerge} from 'grommet/utils';
import pickBy from 'lodash/pickBy';
import mapValues from 'lodash/mapValues';

// import genericDWLogo1x from './images/generic-logo@1x.png';
import genericDWLogo2x from './images/generic-logo@2x.png';

const KEY = 'D.A.S.H.B.O.A.R.D/theme';
/**
 *
 * @param {string} companyId
 * @returns {Theme}
 */
export function readLocalTheme(companyId) {
  try {
    const theme = JSON.parse(localStorage.getItem(`${KEY}/${companyId}`));
    return theme;
  } catch (e) {
    return null;
  }
}

/**
 *
 * @param {string} companyId
 * @param {Theme} theme
 */
export function writeLocalTheme(companyId, theme) {
  localStorage.setItem(`${KEY}/${companyId}`, JSON.stringify(theme));
}

/**
 *
 * @param {Symbol} symbol
 * polyfill Symbol.prototype.description ish
 */
const description = symbol => {
  return symbol.toString().slice(7, -1);
};

const babyBlue = '#1a7bff';

const REPLACEMENTS = {
  primary: Symbol('primary'),
  alert: Symbol('alert'),
  accent: Symbol('accent'),
  fontFamily: Symbol('fontFamily'),
  logo: Symbol('logo'),
  background: Symbol('background'),
};

/**
 *
 * @typedef {{
 * baseSize?: number
 * primary?: string
 * accent?: string
 * alert?: string
 * fontFamily?: string
 * logo?: {image?: string, background?: string}
 * background?: {color?: string, image?: string, opacity?: number},
 * }} Theme
 *
 * @type {Theme} defaults
 */
const defaults = {
  primary: babyBlue,
  background: {color: '#efeff4', opacity: 0},
  accent: babyBlue,
  alert: '#ED4B3D',
  logo: {image: genericDWLogo2x, background: babyBlue},
  fontFamily: 'GT-America-Standard, Helvetica, system-ui, Arial, sans',
  baseSize: 18,
};

export const datawalletTheme = {
  global: {
    size: {
      xlarge: '600px',
    },
    brandSettings: {
      logo: REPLACEMENTS.logo,
      background: REPLACEMENTS.background,
      family: REPLACEMENTS.fontFamily,
      'accent-1': REPLACEMENTS.accent,
      primary: REPLACEMENTS.primary,
      alert: REPLACEMENTS.alert,
    },
    colors: {
      'accent-1': REPLACEMENTS.accent,
      'light-1': '#FFF',
      'light-2': '#EFEFF4',
      'light-3': '#F8F8F8',
      'light-4': '#707070',
      'light-5': '#E3E3E8',
      'light-6': '#E6E6E6',
      'dark-1': '#000',
      'dark-2': '#8E8E93',
      'dark-3': '#C9C9C9',
      'dark-4': '#E0E0E0',
      'dark-disabled': '#D3D3D3',
      'blue-1': '#183043',
      alert: REPLACEMENTS.alert,
      added: '#EAFFE5',
      deleted: '#FFE5E6',
      edited: '#EDEDED',
      primary: REPLACEMENTS.primary,
      success: '#2a742a',
      error: '#ff2d05',
      warning: '#ff8c0a',
      'do-not-sell': '#ffb819',
      'status-error': '#ca5055',
      'status-ok': '#76ca4f',
      'status-unknown': '#adb5be',
      detail: '#2a742a',
      text: {
        dark: '#000',
        disabled: '#707070',
      },
      border: {
        dark: '#EFEFF4',
      },
    },
    font: {
      family: REPLACEMENTS.fontFamily,
    },
    focus: {
      border: {
        color: 'transparent',
      },
    },
    input: {
      weight: 400,
    },
  },
  anchor: {
    fontWeight: 400,
    hover: {
      textDecoration: 'none',
    },
  },
  layer: {
    background: 'light-2',
  },
  button: {
    border: {
      color: 'transparent',
      radius: '6px',
    },
    primary: {
      color: REPLACEMENTS.primary,
    },
    extend: () => 'font-weight: 500;',
  },
  checkBox: {
    hover: {
      border: {
        color: {
          light: 'primary',
        },
      },
    },
    color: {
      light: 'primary',
    },
  },
  heading: {
    weight: 500,
  },
  meter: {
    color: 'accent-3',
  },
  paragraph: {
    small: {
      maxWidth: '327px',
    },
    medium: {
      maxWidth: '327px',
    },
  },
  squircle: {
    large: {
      size: '88px',
    },
    medium: {
      size: '40px',
    },
    small: {
      size: '25px',
    },
  },
  table: {
    header: {
      border: {side: 'bottom', color: 'light-2'},
      pad: {horizontal: 'large'},
    },
    body: {
      pad: {horizontal: 'large'},
    },
  },
  rangeInput: {
    thumb: {
      color: 'light-1',
      extend: () =>
        'border: 1px solid #E3E3E8; width: 26px; height: 26px; box-shadow: 0px 1px 3px #000000; margin-top: -5px;',
    },
    track: {
      height: '16px',
      color: 'light-5',
      extend: () => 'border-radius: 8px',
    },
  },
  text: {
    extend: () => 'font-family: GT-America-Standard',
  },
};

const wellKnownReplacer = (object, replacements) => {
  if (!object) {
    return object;
  }
  if (typeof object !== 'object') {
    return object;
  }
  if (Array.isArray(object)) {
    return object;
  }
  return mapValues(object, value => {
    if (typeof value === 'symbol') {
      return replacements[description(value)];
    }
    return wellKnownReplacer(value, replacements);
  });
};

/**
 *
 * @param {Theme?} customTheme
 */
const theme = (customTheme = null) => {
  const withDefaults = deepMerge(
    defaults,
    pickBy(customTheme || {}, x => x != null),
  );

  return deepMerge(
    generateTheme(withDefaults.baseSize),
    wellKnownReplacer(datawalletTheme, withDefaults),
  );
};

export default theme;
