import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { ClipPath, Defs, G, Path, Rect, Svg } from "react-native-svg";
const SvgPlus = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <G clipPath="url(#clip0_1_335)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3.75C12.4142 3.75 12.75 4.08579 12.75 4.5V11.25H19.5C19.9142 11.25 20.25 11.5858 20.25 12C20.25 12.4142 19.9142 12.75 19.5 12.75H12.75V19.5C12.75 19.9142 12.4142 20.25 12 20.25C11.5858 20.25 11.25 19.9142 11.25 19.5V12.75H4.5C4.08579 12.75 3.75 12.4142 3.75 12C3.75 11.5858 4.08579 11.25 4.5 11.25H11.25V4.5C11.25 4.08579 11.5858 3.75 12 3.75Z"
        fill="white"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_1_335">
        <Rect width={24} height={24} fill="white" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPlus;
