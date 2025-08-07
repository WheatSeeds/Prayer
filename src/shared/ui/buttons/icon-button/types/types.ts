import type { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

export type IconButtonVariant = "primary" | "secondary";
export type IconButtonForm = "circle" | "square" | "initial";

export type IconButtonProps = {
  variant: IconButtonVariant;
  form: IconButtonForm;
  icon?: ReactNode;
  isLoading?: boolean;
  isDisable?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};
