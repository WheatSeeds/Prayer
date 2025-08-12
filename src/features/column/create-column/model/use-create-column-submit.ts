import { useCreateColumnMutation } from "@entities/column/api/api";
import { UseFormSetError } from "react-hook-form";

type ColumnData = {
  title: string;
  deskId: number;
};

export const useCreateColumnSubmit = (
  setError: UseFormSetError<ColumnData>,
) => {
  const [createColumn] = useCreateColumnMutation();

  return async (data: ColumnData) => {
    await createColumn(data);
  };
};
