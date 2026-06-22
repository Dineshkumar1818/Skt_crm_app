import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../styles/colors';

const GradientBackground = ({ children, style }) => {
  return (
    <LinearGradient
      colors={[COLORS.gradientStart, COLORS.gradientEnd]}
      style={[{ flex: 1 }, style]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

export default GradientBackground;
