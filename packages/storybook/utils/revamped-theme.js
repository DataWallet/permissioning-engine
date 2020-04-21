const baseSize = 24;
const revampedTheme = {
  baseSize,
  primary: 'red',
  global: {
    edgeSize: {
      none: '0px',
      hair: '1px', // for Chart
      xxsmall: `${baseSize / 8}px`, // 3
      xsmall: `${baseSize / 4}px`, // 6
      small: `${baseSize / 2}px`, // 12
      medium: `${baseSize}px`, // 24
      large: `${baseSize * 2}px`, // 48
      xlarge: `${baseSize * 4}px`, // 96
      responsiveBreakpoint: 'small',
    },
    size: {
      medium: '712px',
      small: '380px',
    },
    colors: {
      primary: '#1a7bff',
      'light-1': '#efeff4',
      'light-2': '#dddfe3',
      'light-3': '#c6cbd1',
      'light-4': '#adb5be',
      'dark-1': '#121619',
      'dark-2': '#393d41',
      'dark-3': '#596470',
      'dark-4': '#808c98',
      'status-critical': '#ff2d05',
      'status-warning': '#ff8c0a',
      'status-ok': '#60c233',
      'status-unknown': '#cccccc',
    },
  },
  text: {
    extend: () => 'font-family: GT-America-Standard',
  },
};

export default revampedTheme;
