import { InputCommentField } from "@shared/ui/inputs/input-comment/ui/input-comment-field";

import { useCreateCommentForm } from "../model/use-create-comment-form";
import { useCreateCommentSubmit } from "../model/use-create-comment-submit";

type Props = {
  prayerId: number;
};
export const CreateCommentForm = ({ prayerId }: Props) => {
  const { control, handleSubmit, formState, reset } = useCreateCommentForm();
  const onSubmit = useCreateCommentSubmit(prayerId);

  return (
    <InputCommentField
      name={"body"}
      placeholder={"Enter your comment"}
      control={control}
      onSubmit={handleSubmit(async (data) => {
        await onSubmit(data);
        reset();
      })}
      isValid={formState.isValid}
    />
  );
};
