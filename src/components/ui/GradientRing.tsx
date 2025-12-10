import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors } from '../../theme/colors';

type Props = {
  size?: number;           // outer diameter in px
  strokeWidth?: number;    // ring thickness
  colorsProp?: [string, string]; // gradient stops (start, end)
};

export const GradientRing: React.FC<Props> = ({
  size = 64,
  strokeWidth = 4,
  colorsProp = [colors.gradientStart, colors.gradientEnd],
}) => {
  const half = size / 2;
  // radius needs to account for stroke width
  const radius = half - strokeWidth / 2;
  const id = `grad-${size}-${strokeWidth}-${colorsProp[0].replace('#', '')}`;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={colorsProp[0]} stopOpacity="1" />
            <Stop offset="100%" stopColor={colorsProp[1]} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        <Circle
          cx={half}
          cy={half}
          r={radius}
          stroke={`url(#${id})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
};

export default GradientRing;
