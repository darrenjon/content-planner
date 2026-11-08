import {
  type CSSVariablesResolver,
  createTheme,
  defaultVariantColorsResolver,
  type MantineColorsTuple,
} from '@mantine/core';
import type { Status } from '@/types/post';

export const tokens = {
  text: '#1f2328',
  textMuted: '#6b7280',
  textPlaceholder: '#a3a8b0',
  border: '#e5e7eb',
  columnBg: '#f7f7f5',
  primaryText: '#14532d',
  disabledBg: '#eef0f2',
  danger: '#e03e3e',
  check: '#2e9e4f',
  composerShadow: '0 8px 24px rgba(0, 0, 0, 0.18)',
  menuShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
  overlayOpacity: 0.35,
};

export const statusColors: Record<Status, { bg: string; dot: string; text: string }> = {
  idea: { bg: '#eeeeec', dot: '#9b9a97', text: '#5a5955' },
  draft: { bg: '#ddebf8', dot: '#3b82c4', text: '#24598a' },
  ready: { bg: '#eae2f5', dot: '#8b5cc6', text: '#5f3f8f' },
  published: { bg: '#dff0e3', dot: '#44a361', text: '#2d6a40' },
};

// Shade 6 is the Figma primary (#87d68d).
const brand: MantineColorsTuple = [
  '#eefaef',
  '#dcf3dd',
  '#c4ebc6',
  '#ace2af',
  '#9cdca0',
  '#91d996',
  '#87d68d',
  '#74c47a',
  '#5fae66',
  '#4a9551',
];

export const theme = createTheme({
  fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
  fontWeights: { medium: '500' },
  colors: { brand },
  primaryColor: 'brand',
  radius: { sm: '6px', lg: '10px' },
  defaultRadius: 'sm',
  // Primary buttons use dark green text instead of Mantine's default white.
  variantColorResolver: (input) => {
    const colors = defaultVariantColorsResolver(input);
    if (input.variant === 'filled' && (input.color ?? 'brand') === 'brand') {
      return { ...colors, color: tokens.primaryText };
    }
    return colors;
  },
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--mantine-color-text': tokens.text,
    '--mantine-color-dimmed': tokens.textMuted,
    '--mantine-color-placeholder': tokens.textPlaceholder,
    '--mantine-color-default-border': tokens.border,
    '--mantine-color-disabled': tokens.disabledBg,
    '--mantine-color-disabled-color': tokens.textPlaceholder,
  },
  dark: {},
});
