import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// ─── Colores de la marca ─────────────────────────────────────────────────────

const palette = {
  primary: '#6750A4',
  secondary: '#625B71',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#B3261E',

  // Colores para tarjetas de Ideas
  ideaColors: [
    '#F28B82', // rojo suave
    '#FBBC04', // amarillo
    '#34A853', // verde
    '#4ECDE6', // cyan
    '#AF5CF7', // violeta
    '#FF9800', // naranja
  ],
};

// ─── Tema claro ──────────────────────────────────────────────────────────────

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.primary,
    secondary: palette.secondary,
    error: palette.error,
  },
};

// ─── Tema oscuro ─────────────────────────────────────────────────────────────

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: palette.primary,
    secondary: palette.secondary,
    error: palette.error,
  },
};

// ─── Tokens de espaciado ─────────────────────────────────────────────────────

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// ─── Tokens tipográficos ─────────────────────────────────────────────────────

export const fontSize = {
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const ideaColors = palette.ideaColors;