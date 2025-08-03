import {
  ButtonState,
  ButtonVariant,
  ButtonVariantKey,
} from "../../types/types.ts";
import {
  buttonBackgroundColors,
  buttonSize,
  buttonStyles,
  buttonTextColors,
} from "./styles.ts";

export const getButtonStyles = (
  variant: ButtonVariant,
  size: keyof typeof buttonSize,
  isPressed: boolean,
  isLoading: boolean,
  isDisabled: boolean,
) => {
  const state: ButtonState = isDisabled
    ? "disabled"
    : isLoading
    ? "loading"
    : isPressed
    ? "pressed"
    : "initial";

  const key = `${variant}_${state}` as ButtonVariantKey;

  return {
    container: [
      buttonSize[size],
      { backgroundColor: buttonBackgroundColors[key] },
      buttonStyles.base,
    ],
    textColor: buttonTextColors[key],
  };
};
