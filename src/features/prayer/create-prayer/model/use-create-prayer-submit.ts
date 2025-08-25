import { useCreatePrayerInColumnMutation } from "@entities/column/api/api";
type PrayerData = {
  title: string;
  description: string;
};

export const useCreatePrayerSubmit = (id: number) => {
  const [createPrayer] = useCreatePrayerInColumnMutation();

  return async (data: { title: string }) => {
    const fullData: PrayerData = {
      ...data,
      description: "",
    };
    await createPrayer({ columnId: id, data: fullData });
  };
};
