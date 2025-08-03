import React, { forwardRef } from "react";
import { TextInput } from "react-native";

import SvgPaperAirplane from "../../../../../shared/assets/icons/components/paper-airplane.tsx";
import { IconButton } from "../../buttons/icon-button/ui/icon-button.tsx";
import { BaseInput, BaseInputProps } from "../base-input/ui/base-input.tsx";

export const InputComment = forwardRef<TextInput, BaseInputProps>(
  ({ ...props }, ref) => {
    return (
      <BaseInput
        {...props}
        ref={ref}
        contentRight={
          <IconButton
            variant={"primary"}
            form={"square"}
            icon={<SvgPaperAirplane />}
          />
        }
      />
    );
  },
);
