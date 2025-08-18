import { InputCommentField } from "@shared/ui/inputs/input-comment/ui/input-comment-field";

import { useCreateCommentForm } from "../model/use-create-comment-form";
import { useCreateCommentSubmit } from "../model/use-create-comment-submit";

type Props = {
  refetch: () => void;
  prayerId: number;
};
export const CreateCommentForm = ({ refetch, prayerId }: Props) => {
  const { control, handleSubmit, setError, formState, reset } =
    useCreateCommentForm();
  const onSubmit = useCreateCommentSubmit(setError, prayerId);

  return (
    <InputCommentField
      name={"body"}
      placeholder={"Enter your comment"}
      control={control}
      onSubmit={handleSubmit(async (data) => {
        await onSubmit(data);
        refetch();
        reset();
      })}
      isValid={formState.isValid}
    />
  );
};
