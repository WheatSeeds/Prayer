import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { UseFormSetError } from "react-hook-form";
import { useDispatch } from "react-redux";

import { AppDispatch } from "../../../../app/store.ts";
import { RegistrationStackParamList } from "../../../../shared/lib/routing/main-stack/types/types.ts";
import { signUp } from "../../api/api.ts";

type AuthData = {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
};

export const useSignUpSubmit = (setError: UseFormSetError<AuthData>) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation =
    useNavigation<StackNavigationProp<RegistrationStackParamList>>();

  return async (data: AuthData) => {
    const response = await dispatch(signUp(data));
    if (response.meta.requestStatus === "fulfilled") {
      navigation.navigate("GetStartedScreen");
    } else if (response.meta.requestStatus === "rejected") {
      if (response.payload === "Email already in use") {
        setError("email", {
          type: "manual",
          message: "This email is already registered",
        });
      }
    }
  };
};
