import React from "react";

import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field.tsx";
import CreateFormModal from "../../../../widgets/create-form-modal/ui/create-form-modal.tsx";
import { useCreatePrayerForm } from "../model/use-create-prayer-form.ts";
import { useCreatePrayerSubmit } from "../model/use-create-prayer-submit.ts";

type Props = {
  refresh: () => void;
  columnId: number;
  toggle: { onDisableToggle: () => void };
};

export const CreatePrayerForm = ({ refresh, columnId, toggle }: Props) => {
  const { control, handleSubmit, setError, formState } = useCreatePrayerForm();
  const onSubmit = useCreatePrayerSubmit(setError, columnId);
  return (
    <CreateFormModal
      text={"New Prayer"}
      isDisable={!formState.isValid}
      onSubmit={async () => {
        await handleSubmit(onSubmit)();
        refresh();
        toggle.onDisableToggle();
      }}
    >
      <InputDefaultField name={"title"} control={control} />
    </CreateFormModal>
  );
};
