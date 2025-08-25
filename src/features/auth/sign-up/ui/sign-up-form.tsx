import { RootState } from "@app/store.ts";
import { InputDefaultField } from "@shared/ui/inputs/input-default/ui/input-default-field";
import { InputPasswordField } from "@shared/ui/inputs/input-password/input-password-field";
import AuthForm from "@widgets/auth-form/ui/auth-form";
import React from "react";
import { useSelector } from "react-redux";

import { useSignUpForm } from "../model/use-sign-up-form";
import { useSignUpSubmit } from "../model/use-sign-up-submit";

const SignUpForm = () => {
  const { control, handleSubmit, setError, formState, getFieldState } =
    useSignUpForm();
  const onSubmit = useSignUpSubmit(setError);
  const isLoading = useSelector((state: RootState) => state.auth.isLoading);
  return (
    <AuthForm
      title={"Registration"}
      buttonText={"Register"}
      onSubmit={handleSubmit(onSubmit)}
      isValid={formState.isValid}
      isLoading={isLoading}
    >
      <InputDefaultField
        label={"Name"}
        placeholder={"Enter your first name"}
        name="name"
        control={control}
      />
      <InputDefaultField
        label={"E-mail"}
        placeholder={"Enter your e-mail"}
        name="email"
        control={control}
        hasSuccess={
          getFieldState("email").isTouched && !getFieldState("email").error
        }
      />
      <InputPasswordField
        label={"Password"}
        placeholder={"Enter your password"}
        name="password"
        control={control}
      />
      <InputPasswordField
        label={"Confirm Password"}
        placeholder={"Enter your password again"}
        name="confirmPassword"
        control={control}
        hasSuccess={
          getFieldState("confirmPassword").isTouched &&
          !getFieldState("confirmPassword").error
        }
      />
    </AuthForm>
  );
};

export default SignUpForm;
