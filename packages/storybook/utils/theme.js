import theme from '@datawallet/ui/theme';
import logo2x from './dw-logo@2x.png';

export const differentTheme = theme({
  primary: 'turquoise',
  accent: 'coral',
  background: {
    color: 'light-2',
  },
  logo: {
    image: logo2x,
    background: 'turquoise',
  },
});

export default theme({
  baseSize: 18,
  primary: '#17A589',
  accent: '#17A589',
  logo: {
    image: logo2x,
    background: '#17A589',
  },
  background: {
    color: 'light-2',
  },
});
