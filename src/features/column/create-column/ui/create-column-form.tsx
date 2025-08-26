import { InputDefaultField } from "@shared/ui/inputs/input-default/ui/input-default-field";
import CreateFormModal from "@widgets/create-form-modal/ui/create-form-modal";

import { useCreateColumnForm } from "../model/use-create-column-form";
import { useCreateColumnSubmit } from "../model/use-create-column-submit";
type Props = {
  toggle: { onDisableToggle: () => void };
};
export const CreateColumnForm = ({ toggle }: Props) => {
  const { control, handleSubmit, formState } = useCreateColumnForm();
  const onSubmit = useCreateColumnSubmit();

  return (
    <CreateFormModal
      text={"New Column"}
      isDisable={!formState.isValid}
      onSubmit={async () => {
        await handleSubmit(onSubmit)();
        toggle.onDisableToggle();
      }}
    >
      <InputDefaultField name={"title"} control={control} />
    </CreateFormModal>
  );
};
