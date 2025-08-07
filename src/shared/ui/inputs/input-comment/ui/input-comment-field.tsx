import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import SvgPaperAirplane from "../../../../../../shared/assets/icons/components/paper-airplane.tsx";
import { IconButton } from "../../../buttons/icon-button/ui/icon-button.tsx";
import { BaseInputProps } from "../../base-input/ui/base-input.tsx";
import { InputComment } from "./input-comment.tsx";

type InputCommentProps = {
  onSubmit: () => void;
};

export function InputCommentField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  onSubmit,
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
        <IconButton
          variant={"primary"}
          form={"square"}
          icon={<SvgPaperAirplane />}
          onPress={() => onSubmit()}
        />
      }
    />
  );
}
