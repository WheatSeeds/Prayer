import { UseFormSetError } from "react-hook-form";

import { useCreatePrayerCommentMutation } from "../../../../entities/comments/api/api.ts";

type FormData = {
  body: string;
};

export const useCreateCommentSubmit = (
  setError: UseFormSetError<FormData>,
  prayerId: number,
) => {
  const [createPrayerComment] = useCreatePrayerCommentMutation();

  return async (data: FormData) => {
    const response = await createPrayerComment({ prayerId, data });
    console.log(response);
  };
};
