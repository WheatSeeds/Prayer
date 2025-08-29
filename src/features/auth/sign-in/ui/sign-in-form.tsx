import { RootState } from "@app/store.ts";
import { InputDefaultField } from "@shared/ui/inputs/input-default/ui/input-default-field";
import { InputPasswordField } from "@shared/ui/inputs/input-password/input-password-field";
import AuthForm from "@widgets/auth-form/ui/auth-form";
import React from "react";
import { useSelector } from "react-redux";

import { useSignInForm } from "../model/use-sign-in-form";
import { useSignInSubmit } from "../model/use-sign-in-submit";

const SignInForm = () => {
  const { control, handleSubmit, setError, formState } = useSignInForm();
  const onSubmit = useSignInSubmit(setError);
  const isLoading = useSelector((state: RootState) => state.auth.isLoading);
  return (
    <AuthForm
      title={"Log in"}
      buttonText={"Confirm"}
      onSubmit={handleSubmit(onSubmit)}
      isValid={formState.isValid}
      isLoading={isLoading}
    >
      <InputDefaultField
        label="E-mail"
        placeholder="Enter your e-mail"
        name="email"
        control={control}
      />
      <InputPasswordField
        label="Password"
        placeholder="Enter your password"
        name="password"
        control={control}
      />
    </AuthForm>
  );
};

export default SignInForm;
