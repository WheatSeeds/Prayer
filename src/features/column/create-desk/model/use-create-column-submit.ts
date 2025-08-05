import { UseFormSetError } from "react-hook-form";

import { useCreateColumnMutation } from "../../api/api.ts";

type ColumnData = {
  title: string;
  deskId: number;
};

export const useCreateColumnSubmit = (
  setError: UseFormSetError<ColumnData>,
  refresh: () => void,
) => {
  const [createColumn] = useCreateColumnMutation();

  return async (data: ColumnData) => {
    await createColumn(data);
    refresh();
  };
};
