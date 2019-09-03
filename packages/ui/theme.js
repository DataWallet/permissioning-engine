import {generate as generateTheme} from 'grommet/themes/base';
import {deepMerge} from 'grommet/utils';
import pickBy from 'lodash/pickBy';
import mapValues from 'lodash/mapValues';

const babyBlue = '#0089F5';

const REPLACEMENTS = {
  primary: Symbol('primary'),
  accent: Symbol('accent'),
  fontFamily: Symbol('fontFamily'),
  logo: Symbol('logo'),
  background: Symbol('background'),
};

const defaults = {
  primary: babyBlue,
  background: babyBlue,
  accent: babyBlue,
  fontFamily: 'GT-America-Standard, Helvetica, system-ui, Arial, sans',
  baseSize: 18,
};

export const datawalletTheme = {
  global: {
    brandAssets: {
      logo: REPLACEMENTS.logo,
      background: REPLACEMENTS.background,
    },
    colors: {
      'accent-1': REPLACEMENTS.accent,
      'light-1': '#FFF',
      'light-2': '#EFEFF4',
      'light-3': '#F8F8F8',
      'light-4': '#707070',
      'light-5': '#E3E3E8',
      'dark-1': '#000',
      'dark-2': '#8E8E93',
      'dark-3': '#C9C9C9',
      'dark-4': '#E0E0E0',
      'blue-1': '#183043',
      alert: '#ED4B3D',
      primary: REPLACEMENTS.primary,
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
      return replacements[value.description];
    }
    return wellKnownReplacer(value, replacements);
  });
};

/**
 *
 * @typedef {{
 * baseSize?: number
 * primary?: string
 * accent?: string
 * fontFamily?: string
 * logo?: {'1x': string, '2x': string}
 * background?: string
 * }} Theme
 */

/**
 *
 * @param {Theme} param0
 */
const theme = ({
  baseSize,
  primary,
  accent,
  fontFamily,
  logo,
  background,
} = defaults) => {
  const withDefaults = deepMerge(
    defaults,
    pickBy({baseSize, primary, accent, fontFamily, logo, background}, Boolean),
  );
  return deepMerge(
    generateTheme(withDefaults.baseSize),
    wellKnownReplacer(datawalletTheme, withDefaults),
  );
};

export default theme;
