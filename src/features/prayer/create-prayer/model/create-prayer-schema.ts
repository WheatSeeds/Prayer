import * as yup from "yup";

export const schema = yup.object({
  title: yup.string().required("Enter prayer name"),
  description: yup.string(),
});
