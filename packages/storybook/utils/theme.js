import theme from '@datawallet/ui/theme';
// eslint-disable-next-line import/no-webpack-loader-syntax, import/no-unresolved
import logo from '!url-loader!./io.svg';

export const differentTheme = theme({
  primary: 'turquoise',
  accent: 'coral',
  background: {
    color: 'light-2',
  },
  logo: {
    image: logo,
    background: 'transparent',
  },
});

export default theme({
  baseSize: 18,
  primary: '#17A589',
  accent: '#17A589',
  logo: {
    image: logo,
    background: 'transparent',
  },
  background: {
    color: 'light-2',
  },
});
