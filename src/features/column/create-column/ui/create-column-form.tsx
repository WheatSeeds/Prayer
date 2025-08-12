import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field.tsx";
import CreateFormModal from "../../../../widgets/create-form-modal/ui/create-form-modal.tsx";
import { useCreateColumnForm } from "../model/use-create-column-form.ts";
import { useCreateColumnSubmit } from "../model/use-create-column-submit.ts";
type Props = {
  refresh: () => void;
  toggle: { onDisableToggle: () => void };
};
export const CreateColumnForm = ({ refresh, toggle }: Props) => {
  const { control, handleSubmit, setError, formState } = useCreateColumnForm();
  const onSubmit = useCreateColumnSubmit(setError);

  return (
    <CreateFormModal
      text={"New Column"}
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
