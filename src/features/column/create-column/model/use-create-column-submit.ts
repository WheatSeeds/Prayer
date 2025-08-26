import { useCreateColumnMutation } from "@entities/desk/api/api";

type ColumnData = {
  title: string;
};

export const useCreateColumnSubmit = () => {
  const [createColumn] = useCreateColumnMutation();

  return async (data: ColumnData) => {
    try {
      await createColumn(data).unwrap();
    } catch (error) {
      console.error(error);
    }
  };
};
