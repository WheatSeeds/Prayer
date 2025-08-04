import * as yup from "yup";

export const schema = yup.object({
  name: yup.string().required("Enter your name"),

  email: yup
    .string()
    .email("Enter correct e-mail")
    .required("Enter your email"),

  password: yup
    .string()
    .min(5, "Password field must be at least 5 characters")
    .required("Enter your password"),

  confirmPassword: yup
    .string()
    .required("Enter confirm password")
    .oneOf([yup.ref("password")], "Passwords must match"),
});
