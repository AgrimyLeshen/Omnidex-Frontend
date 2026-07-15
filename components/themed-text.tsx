import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link' | 'error' | 'googleText' | 'headerTitle';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        type === 'error' ? styles.error : undefined,
        type === 'googleText' ? styles.googleText : undefined,
        type === 'headerTitle' ? styles.headerTitle : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'EncodeSansSemiExpanded_400Regular',
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'EncodeSansSemiExpanded_400Regular',
  },
  title: {
    fontSize: 32,
    lineHeight: 42,
    fontFamily: 'EncodeSansSemiExpanded_700Bold',
  },
  subtitle: {
    fontSize: 20,
    fontFamily: 'EncodeSansSemiExpanded_700Bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
    color: '#0a7ea4',
    fontFamily: 'EncodeSansSemiExpanded_400Regular',
  },
  error: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'EncodeSansSemiExpanded_400Regular',
    color: "red",
  },
  googleText: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'EncodeSansSemiExpanded_400Regular',
    color: "white",
  },
  headerTitle: {
    fontSize: 32,
    lineHeight: 42,
    fontFamily: 'EncodeSansSemiExpanded_700Bold',
    color: '#580001',
    shadowColor: '#740002',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 3,
  },
});
