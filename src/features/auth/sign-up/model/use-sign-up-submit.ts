import { UseFormSetError } from "react-hook-form";
import { useDispatch } from "react-redux";

import { AppDispatch } from "../../../../app/store.ts";
import { signUp } from "../../api/api.ts";

type AuthData = {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
};

export const useSignUpSubmit = (setError: UseFormSetError<AuthData>) => {
  const dispatch = useDispatch<AppDispatch>();

  return async (data: AuthData) => {
    await dispatch(signUp(data));
  };
};
