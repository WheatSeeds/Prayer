import { UseFormSetError } from "react-hook-form";
import { useDispatch } from "react-redux";

import { AppDispatch } from "../../../../app/store.ts";
import { signIn } from "../../api/api.ts";

type AuthData = {
  email: string;
  password: string;
};

export const useSignInSubmit = (setError: UseFormSetError<AuthData>) => {
  const dispatch = useDispatch<AppDispatch>();

  return async (data: AuthData) => {
    const response = await dispatch(signIn(data));
    if (response.meta.requestStatus === "rejected") {
      if (response.payload === "Ошибка входа") {
        setError("email", {
          type: "manual",
          message: "Invalid email or password",
        });
        setError("password", {
          type: "manual",
          message: "Invalid email or password",
        });
      }
    }
  };
};
