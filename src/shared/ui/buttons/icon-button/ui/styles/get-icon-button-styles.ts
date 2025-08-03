import type { IconButtonForm, IconButtonVariant } from "../../types/types.ts";
import {
  iconButtonBackgroundColor,
  iconButtonForm,
  iconButtonStyles,
} from "./styles.ts";

export const getIconButtonStyles = (
  variant: IconButtonVariant,
  form: IconButtonForm,
  isPressed: boolean,
  isLoading: boolean,
  isDisabled: boolean,
) => {
  const state = isDisabled
    ? "disabled"
    : isPressed
    ? "pressed"
    : isLoading
    ? "isLoading"
    : "initial";
  const backgroundColorKey =
    `${variant}_${state}` as keyof typeof iconButtonBackgroundColor;
  return [
    iconButtonForm[form],
    { backgroundColor: iconButtonBackgroundColor[backgroundColorKey] },
    iconButtonStyles.base,
  ];
};
