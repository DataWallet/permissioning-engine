import theme from '@datawallet/ui/theme';
// eslint-disable-next-line import/no-webpack-loader-syntax, import/no-unresolved
import logo from '!url-loader!./io.svg';

export const differentTheme = theme({
  baseSize: 18,
  primary: '#fa430c',
  accent: '#fa430c',
  logo: {
    image: logo,
    background: 'transparent',
  },
  background: {
    color: 'light-2',
  },
});

export default theme({});
