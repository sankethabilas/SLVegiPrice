import React, { createContext, useContext } from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import { colors, FontWeight, sinhalaFont, systemWeight } from '../theme';

// Large Text Mode (ලොකු අකුරු මාදිලිය) scales every Txt, like `text-lg` on the web app's root
export const TextScaleContext = createContext(1);

interface TxtProps extends TextProps {
  size?: number;
  weight?: FontWeight;
  color?: string;
  // Latin/number text in the web app uses font-sans instead of Noto Sans Sinhala
  sans?: boolean;
}

export const Txt: React.FC<TxtProps> = ({ size = 12, weight = 'regular', color = colors.slate[900], sans, style, ...rest }) => {
  const scale = useContext(TextScaleContext);
  const font: TextStyle = sans
    ? { fontWeight: systemWeight[weight] }
    : { fontFamily: sinhalaFont[weight] };
  return (
    <Text
      {...rest}
      style={[{ fontSize: size * scale, lineHeight: size * scale * 1.45, color }, font, StyleSheet.flatten(style)]}
    />
  );
};
