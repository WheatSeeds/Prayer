import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { Circle, Path, Svg } from "react-native-svg";
const SvgLoadingMediumDark = (props: SvgProps) => (
  <Svg width={18} height={18} fill="none" {...props}>
    <Circle
      opacity={0.5}
      cx={9}
      cy={9}
      r={6.75}
      stroke="#CFCFCF"
      strokeWidth={1.5}
    />
    <Path
      d="M9 15.75C5.27208 15.75 2.25 12.7279 2.25 9"
      stroke="#2A2A2A"
      strokeWidth={1.5}
    />
  </Svg>
);
export default SvgLoadingMediumDark;
