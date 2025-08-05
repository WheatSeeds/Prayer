import { UseFormSetError } from "react-hook-form";

import { useCreatePrayerInColumnMutation } from "../../../column/api/api.ts";

type PrayerData = {
  title: string;
  description: string;
};

export const useCreatePrayerSubmit = (
  setError: UseFormSetError<PrayerData>,
  refresh: () => void,
  columnId: number,
) => {
  const [createPrayer] = useCreatePrayerInColumnMutation();

  return async (data: PrayerData) => {
    console.log(data);
    const response = await createPrayer({ columnId, data });
    console.log(response);
    refresh();
  };
};
