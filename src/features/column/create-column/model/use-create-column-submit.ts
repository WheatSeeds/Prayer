import { useCreateColumnMutation } from "@entities/column/api/api";

type ColumnData = {
  title: string;
  deskId: number;
};

export const useCreateColumnSubmit = () => {
  const [createColumn] = useCreateColumnMutation();

  return async (data: ColumnData) => {
    await createColumn(data);
  };
};
