const palette = {
  white: '#FFFFFF',
  black: '#0B0B0F',
  gray100: '#F2F4F7',
  gray300: '#D0D5DD',
  gray500: '#667085',
  gray700: '#344054',
  gray900: '#101828',
  blue500: '#2563EB',
  blue600: '#1D4ED8',
  red500: '#D92D20',
  green500: '#12B76A',
} as const;

export type AppColors = {
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryPressed: string;
  danger: string;
  success: string;
};

export const lightColors: AppColors = {
  background: palette.white,
  surface: palette.gray100,
  border: palette.gray300,
  text: palette.gray900,
  textMuted: palette.gray500,
  primary: palette.blue500,
  primaryPressed: palette.blue600,
  danger: palette.red500,
  success: palette.green500,
};

export const darkColors: AppColors = {
  background: palette.black,
  surface: palette.gray900,
  border: palette.gray700,
  text: palette.white,
  textMuted: palette.gray300,
  primary: palette.blue500,
  primaryPressed: palette.blue600,
  danger: palette.red500,
  success: palette.green500,
};
