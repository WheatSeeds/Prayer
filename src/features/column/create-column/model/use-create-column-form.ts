import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { schema } from "./create-column-schema.ts";

export const useCreateColumnForm = () => {
  return useForm({
    resolver: yupResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      title: "",
    },
  });
};
