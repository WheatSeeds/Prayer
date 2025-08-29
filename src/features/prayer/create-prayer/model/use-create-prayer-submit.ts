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
      description: " ",
    };

    try {
      const response = await createPrayer({
        columnId: id,
        data: fullData,
      }).unwrap();
      console.log(response);
    } catch (error) {
      console.error(error, fullData, id);
    }
  };
};
