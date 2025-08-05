import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { useSelector } from "react-redux";

import { AuthStack } from "../shared/lib/routing/auth-stack/auth-stack.tsx";
import MainStack from "../shared/lib/routing/main-stack/main-stack.tsx";
import { RootState } from "./store.ts";

export const AppNavigator = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};
