import { InputCommentField } from "../../../../shared/ui/inputs/input-comment/ui/input-comment-field.tsx";
import { useCreateCommentForm } from "../model/use-create-comment-form.ts";
import { useCreateCommentSubmit } from "../model/use-create-comment-submit.ts";

type Props = {
  refetch: () => void;
  prayerId: number;
};
export const CreateCommentForm = ({ refetch, prayerId }: Props) => {
  const { control, handleSubmit, setError } = useCreateCommentForm();
  const onSubmit = useCreateCommentSubmit(setError, prayerId);

  return (
    <InputCommentField
      name={"body"}
      control={control}
      onSubmit={handleSubmit(async (data) => {
        await onSubmit(data);
        refetch();
      })}
    />
  );
};
