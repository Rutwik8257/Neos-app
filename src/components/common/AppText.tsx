// src/components/common/AppText.tsx
import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

type Variant = 'title' | 'body' | 'small';

type AppTextProps = TextProps & {
  variant?: Variant;
  style?: StyleProp<TextStyle>;
};

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  style,
  children,
  ...rest
}) => {
  // make sure typography.* conforms to TextStyle
  const baseStyle: TextStyle =
    variant === 'title'
      ? (typography.title as TextStyle)
      : variant === 'small'
      ? (typography.small as TextStyle)
      : (typography.body as TextStyle);

  // Build a StyleProp<TextStyle> explicitly
  const combinedStyle: StyleProp<TextStyle> = [
    { color: colors.textPrimary, ...baseStyle },
    style,
  ];

  return (
    <Text style={combinedStyle} {...rest}>
      {children}
    </Text>
  );
};
