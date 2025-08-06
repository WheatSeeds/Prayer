import React from "react";
import { Text } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";
import { Button } from "../../../../shared/ui/buttons/button/ui/button.tsx";
import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field.tsx";
import { useCreatePrayerForm } from "../model/use-create-prayer-form.ts";
import { useCreatePrayerSubmit } from "../model/use-create-prayer-submit.ts";

type Props = {
  refresh: () => void;
  columnId: number;
  toggle: { onDisableToggle: () => void };
};

export const CreatePrayerForm = ({ refresh, columnId, toggle }: Props) => {
  const { control, handleSubmit, setError } = useCreatePrayerForm();
  const onSubmit = useCreatePrayerSubmit(setError, columnId);
  return (
    <>
      <Text style={{ ...TYPOGRAPHY.Title2_SemiBold_28pt, marginBottom: 8 }}>
        New Prayer
      </Text>
      <InputDefaultField name={"title"} control={control} />
      <Button
        size={"medium"}
        variant={"primary"}
        text={"Add"}
        onPress={async () => {
          await handleSubmit(onSubmit)();
          refresh();
          toggle.onDisableToggle();
        }}
      />
    </>
  );
};
