import { InputDefaultField } from "@shared/ui/inputs/input-default/ui/input-default-field";
import CreateFormModal from "@widgets/create-form-modal/ui/create-form-modal";
import React from "react";

import { useCreatePrayerForm } from "../model/use-create-prayer-form";
import { useCreatePrayerSubmit } from "../model/use-create-prayer-submit";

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
