import { useDeletePrayerMutation } from "@entities/column/api/api";

export const useDeletePrayer = (refetch: () => void) => {
  const [deletePrayer] = useDeletePrayerMutation();

  return async (id: number) => {
    try {
      await deletePrayer(id).unwrap();
      refetch();
    } catch (error) {
      console.error("Упс", error);
    }
  };
};
