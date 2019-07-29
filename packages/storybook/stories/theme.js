import theme from '@datawallet/ui/theme';
import logo from './dw-logo.png';
import logo2x from './dw-logo@2x.png';

export const differentTheme = theme({
  primary: 'turquoise',
  accent: 'coral',
  logo: {
    '1x': logo,
    '2x': logo2x,
  },
});

export default theme({
  baseSize: 18,
  primary: 'salmon',
  accent: 'deepskyblue',
  logo: {
    '1x': logo,
    '2x': logo2x,
  },
});
