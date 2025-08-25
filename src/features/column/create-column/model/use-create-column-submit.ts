import { useCreateColumnMutation } from "@entities/column/api/api";

type ColumnData = {
  title: string;
};

export const useCreateColumnSubmit = () => {
  const [createColumn] = useCreateColumnMutation();

  return async (data: ColumnData) => {
    await createColumn(data);
  };
};
