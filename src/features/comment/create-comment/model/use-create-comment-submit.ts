import { useCreatePrayerCommentMutation } from "@entities/comments/api/api";

type FormData = {
  body: string;
};

export const useCreateCommentSubmit = (prayerId: number) => {
  const [createPrayerComment] = useCreatePrayerCommentMutation();

  return async (data: FormData) => {
    await createPrayerComment({ prayerId, data });
  };
};
