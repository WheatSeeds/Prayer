import { UseFormSetError } from "react-hook-form";

import { useCreatePrayerInColumnMutation } from "../../../../entities/column/api/api.ts";

type PrayerData = {
  title: string;
  description: string;
};

export const useCreatePrayerSubmit = (
  setError: UseFormSetError<PrayerData>,
  id: number,
) => {
  const [createPrayer] = useCreatePrayerInColumnMutation();

  return async (data: { title: string }) => {
    const fullData: PrayerData = {
      ...data,
      description: "",
    };
    await createPrayer({ columnId: id, data: fullData });
  };
};
