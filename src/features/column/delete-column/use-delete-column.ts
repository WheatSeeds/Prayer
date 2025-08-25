import { useDeleteColumnMutation } from "@entities/column/api/api";

export const useDeleteColumn = (refetch: () => void) => {
  const [deleteColumn] = useDeleteColumnMutation();

  return async (id: number) => {
    try {
      await deleteColumn(id).unwrap();
      refetch();
    } catch (error) {
      console.error("Упс", error);
    }
  };
};
