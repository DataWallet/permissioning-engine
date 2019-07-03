import {generate as generateTheme} from 'grommet/themes/base';
import {deepMerge} from 'grommet/utils';

const fluoro = '#DEFF29';

export const datawalletTheme = {
  global: {
    colors: {
      'accent-1': fluoro,
      'dark-1': '#222222',
      'dark-2': '#333333',
      'status-critical': '#F14B4B',
      'dark-5': '#F2F2F2',
      primary: fluoro,
      secondary: '#999',
      text: {
        dark: '#DADADA',
      },
      border: {
        dark: '#4f4f4f',
      },
    },
    font: {
      family: 'GT-America-Standard, Helvetica, system-ui, Arial, sans',
    },
  },
  anchor: {
    fontWeight: 400,
  },
  button: {
    border: {
      color: 'transparent',
      radius: '8px',
    },
    primary: {
      color: fluoro,
    },
    extend: () => 'font-weight: 500;',
  },
  heading: {
    weight: 500,
  },
  checkBox: {
    toggle: {
      color: {light: 'secondary'},
    },
    color: {light: 'primary'},
    hover: {
      border: {
        color: '',
      },
    },
  },
  layer: {
    background: 'dark-2',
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
};

// export default theme;

const theme = (baseSize = 18) => {
  return deepMerge(generateTheme(baseSize), datawalletTheme);
};

export default theme;
