import {generate as generateTheme} from 'grommet/themes/base';
import {deepMerge} from 'grommet/utils';

const babyBlue = '#0089F5';

export const datawalletTheme = {
  global: {
    colors: {
      'accent-1': babyBlue,
      'light-1': '#FFF',
      'light-2': '#EFEFF4',
      'light-3': '#F8F8F8',
      'dark-1': '#000',
      'dark-2': '#8E8E93',
      primary: babyBlue,
      text: {
        dark: '#000',
      },
      border: {
        dark: '#EFEFF4',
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
      radius: '6px',
    },
    primary: {
      color: babyBlue,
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
