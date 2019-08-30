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
  primary: '#17A589',
  accent: '#17A589',
  logo: {
    '1x': logo,
    '2x': logo2x,
  },
});
