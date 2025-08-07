import * as yup from "yup";

export const schema = yup.object({
  body: yup.string().required(),
});
