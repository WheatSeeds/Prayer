import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { schema } from "./create-prayer-schema";

export const useCreatePrayerForm = () => {
  return useForm({
    resolver: yupResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      title: "",
    },
  });
};
