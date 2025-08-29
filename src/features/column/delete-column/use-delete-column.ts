import { useDeleteColumnMutation } from "@entities/desk/api/api";

export const useDeleteColumn = () => {
  const [deleteColumn] = useDeleteColumnMutation();

  return async (id: number) => {
    try {
      await deleteColumn(id).unwrap();
    } catch (error) {
      console.error("Упс", error);
    }
  };
};
