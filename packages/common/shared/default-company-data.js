import {DOMAIN} from '@datawallet/constants/urls';

const BABY_BLUE = '#1a7bff';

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
 * @type {Theme} DEFAULT_PERSONALIZATION
 */
const DEFAULT_PERSONALIZATION = {
  primary: BABY_BLUE,
  background: {color: '#efeff4', opacity: 0},
  accent: BABY_BLUE,
  alert: '#ED4B3D',
  logo: {
    image: `https://cdn.${DOMAIN}.com/generic-logo.png`,
    background: BABY_BLUE,
  },
  fontFamily: 'GT-America-Standard, Helvetica, system-ui, Arial, sans',
  baseSize: 18,
};

export default DEFAULT_PERSONALIZATION;
