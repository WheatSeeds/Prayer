import { Text } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";
import { Button } from "../../../../shared/ui/buttons/button/ui/button.tsx";
import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field.tsx";
import { useCreateColumnForm } from "../model/use-create-column-form.ts";
import { useCreateColumnSubmit } from "../model/use-create-column-submit.ts";
type Props = {
  refresh: () => void;
  toggle: { onDisableToggle: () => void };
};
export const CreateColumnForm = ({ refresh, toggle }: Props) => {
  const { control, handleSubmit, setError } = useCreateColumnForm();
  const onSubmit = useCreateColumnSubmit(setError);

  return (
    <>
      <Text style={{ ...TYPOGRAPHY.Title2_SemiBold_28pt, marginBottom: 8 }}>
        New Column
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
