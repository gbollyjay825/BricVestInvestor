import { TextStyle } from 'react-native';
import { colors } from './tokens';

export const type = {
  displayXL: {
    fontFamily: 'System',
    fontSize: 42,
    fontWeight: '600',
    letterSpacing: -1.2,
    color: colors.ink,
  } as TextStyle,
  displayL: {
    fontFamily: 'System',
    fontSize: 36,
    fontWeight: '600',
    letterSpacing: -1.2,
    color: colors.ink,
  } as TextStyle,
  displayM: {
    fontFamily: 'System',
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -1,
    color: colors.ink,
  } as TextStyle,
  h3: {
    fontFamily: 'System',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.ink,
  } as TextStyle,
  h4: {
    fontFamily: 'System',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.ink,
  } as TextStyle,
  body: {
    fontFamily: 'System',
    fontSize: 14,
    fontWeight: '500',
    color: colors.ink,
  } as TextStyle,
  bodyS: {
    fontFamily: 'System',
    fontSize: 13,
    fontWeight: '500',
    color: colors.ink,
  } as TextStyle,
  caption: {
    fontFamily: 'System',
    fontSize: 11,
    fontWeight: '500',
    color: colors.ink50,
  } as TextStyle,
  eyebrow: {
    fontFamily: 'Courier',
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 1.5,
    color: colors.ink50,
    textTransform: 'uppercase',
  } as TextStyle,
  mono: {
    fontFamily: 'Courier',
    fontSize: 13,
    fontWeight: '500',
  } as TextStyle,
};
