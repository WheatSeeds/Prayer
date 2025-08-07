import { UseFormSetError } from "react-hook-form";

import { useCreateColumnMutation } from "../../../../entities/column/api/api.ts";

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
