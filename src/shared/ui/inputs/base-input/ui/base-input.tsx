import { COLORS } from "@shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "@shared/assets/styles/typography.ts";
import React, { forwardRef, useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

import SvgCheck from "../../../../assets/icons/components/check";
import { styles } from "./styles";

export interface BaseInputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  contentLeft?: React.ReactNode;
  contentRight?: React.ReactNode;
  successMessage?: string;
  errorMessage?: string;
  captionMessage?: string;
  isLoading?: boolean;
  isClearable?: boolean;
  hasErrorIcon?: boolean;
  hasError?: boolean;
  hasSuccess?: boolean;
  variant?: "border" | "clear";
}

export const BaseInput = forwardRef<TextInput, BaseInputProps>(
  (
    {
      label,
      value,
      onChangeText,
      contentLeft,
      contentRight,
      placeholder,
      editable = true,
      successMessage,
      errorMessage,
      captionMessage,
      isLoading,
      hasError,
      hasSuccess,
      variant = "border",
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const isError = Boolean(errorMessage) || hasError;
    const isSuccess = Boolean(successMessage) || hasSuccess;
    const captionText = errorMessage || successMessage || captionMessage;
    const hasCaption = Boolean(captionText);

    const getBorderColor = () => {
      if (!editable) return COLORS.GRAYSCALE_500;
      if (isError) return COLORS.ADDITIONAL_ERROR;
      if (isSuccess) return COLORS.ADDITIONAL_SUCCESS;
      if (isFocused) return COLORS.GRAYSCALE_800;
      return "#ccc";
    };

    return (
      <View style={styles.root}>
        {label && (
          <Text style={[styles.label, TYPOGRAPHY.Headline4_SemiBold_16pt]}>
            {label}
          </Text>
        )}

        <View
          style={[
            styles.inputWrapper,
            styles[variant],
            { borderBottomColor: getBorderColor() },
          ]}
        >
          {contentLeft && <View style={styles.contentLeft}>{contentLeft}</View>}

          <TextInput
            ref={ref}
            style={[
              styles.input,
              TYPOGRAPHY.Body2_Regular_16pt,
              { color: getBorderColor() },
            ]}
            value={value}
            editable={editable && !isLoading}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={COLORS.GRAYSCALE_600}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          <View style={styles.contentRight}>
            {hasSuccess ? <SvgCheck /> : contentRight}
          </View>
        </View>

        {hasCaption && (
          <Text style={[styles.caption, isError && styles.captionError]}>
            {captionText}
          </Text>
        )}
      </View>
    );
  },
);

BaseInput.displayName = "BaseInput";
