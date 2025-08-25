import SvgPaperAirplane from "@shared/assets/icons/components/paper-airplane";
import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import { IconButton } from "../../../buttons/icon-button/ui/icon-button";
import { BaseInputProps } from "../../base-input/ui/base-input";
import { InputComment } from "./input-comment";
import { styles } from "./styles/styles";

type InputCommentProps = {
  onSubmit: () => void;
  isValid: boolean;
};

export function InputCommentField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  onSubmit,
  isValid,
  ...props
}: UseControllerProps<T> & BaseInputProps & InputCommentProps) {
  const {
    field: { onChange, onBlur, value },
    fieldState: { error },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  return (
    <InputComment
      {...props}
      value={value}
      onChangeText={onChange}
      onBlur={onBlur}
      errorMessage={error?.message}
      contentRight={
        isValid ? (
          <IconButton
            style={styles.icon}
            variant="primary"
            form="square"
            icon={<SvgPaperAirplane />}
            onPress={onSubmit}
          />
        ) : null
      }
    />
  );
}
