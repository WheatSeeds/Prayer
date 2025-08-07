import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { schema } from "./schema.ts";

export const useCreateCommentForm = () => {
  return useForm({
    resolver: yupResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      body: "",
    },
  });
};
