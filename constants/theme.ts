/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const primaryRed = '#FF6B6B'; // Softer, sweeter red
const primaryOrange = '#FFA07A'; // Warm, soft orange
const softBackground = '#F7F9FC'; // Very light bluish-grey for depth

export const Colors = {
  light: {
    text: '#2D3748', // Softer black/grey
    textLight: '#718096',
    background: softBackground,
    tint: primaryRed,
    icon: '#A0AEC0',
    tabIconDefault: '#CBD5E0',
    tabIconSelected: primaryRed,
    cardBackground: '#FFFFFF',
    border: '#EDF2F7', // Very subtle border
    primary: primaryRed,
    secondary: primaryOrange,
    primaryLight: '#FFF5F5',
    secondaryLight: '#FFFaf0',
  },
  dark: {
    text: '#F7FAFC',
    textLight: '#A0AEC0',
    background: '#1A202C',
    tint: primaryRed,
    icon: '#718096',
    tabIconDefault: '#4A5568',
    tabIconSelected: primaryRed,
    cardBackground: '#2D3748',
    border: '#4A5568',
    primary: primaryRed,
    secondary: primaryOrange,
    primaryLight: '#2D3748',
    secondaryLight: '#2D3748',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
