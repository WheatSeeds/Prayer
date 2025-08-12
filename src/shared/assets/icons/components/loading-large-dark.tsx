import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { Circle, Path, Svg } from "react-native-svg";
const SvgLoadingLargeDark = (props: SvgProps) => (
  <Svg width={22} height={22} fill="none" {...props}>
    <Circle
      opacity={0.5}
      cx={11}
      cy={11}
      r={8.25}
      stroke="#696969"
      strokeWidth={2}
    />
    <Path
      d="M11 19.25C6.44366 19.25 2.75001 15.5563 2.75001 11"
      stroke="#2A2A2A"
      strokeWidth={2}
    />
  </Svg>
);
export default SvgLoadingLargeDark;
