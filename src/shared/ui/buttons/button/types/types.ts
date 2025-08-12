import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "subscribe";
export type ButtonSize = "small" | "medium" | "large";
export type ButtonState =
  | "initial"
  | "loading"
  | "pressed"
  | "disabled"
  | "exit";

export type ButtonVariantKey = `${ButtonVariant}_${ButtonState}`;

export type ButtonProps = {
  size: ButtonSize;
  variant: ButtonVariant;
  text?: string;
  children?: ReactNode;
  isLoading?: boolean;
  isDisable?: boolean;
  onPress?: () => void;
};
