import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { ClipPath, Defs, G, Path, Rect, Svg } from "react-native-svg";

const SvgMyDesk = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <G clipPath="url(#clip0_1_300)">
      <Path
        d="M14.625 2C16.2819 2 17.625 3.34315 17.625 5L17.625 18.5C17.625 20.1569 16.2819 21.5 14.625 21.5L8.625 21.5C6.96814 21.5 5.625 20.1569 5.625 18.5L5.625 5C5.625 3.34315 6.96815 2 8.625 2L14.625 2Z"
        fill={props.fill || "#CFCFCF"}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_1_300">
        <Rect
          width={24}
          height={24}
          fill="white"
          transform="translate(24) rotate(90)"
        />
      </ClipPath>
    </Defs>
  </Svg>
);

export default SvgMyDesk;
