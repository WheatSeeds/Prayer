import React, { FC } from "react";
import { Pressable } from "react-native";

import SvgEyeClosed from "../../../assets/icons/components/eye-closed.tsx";
import SvgEyeOpen from "../../../assets/icons/components/eye-open.tsx";

type SecureButtonProps = {
  isSecured: boolean;
  onPress: () => void;
};

export const SecureButton: FC<SecureButtonProps> = ({ isSecured, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      {isSecured ? <SvgEyeClosed /> : <SvgEyeOpen />}
    </Pressable>
  );
};
