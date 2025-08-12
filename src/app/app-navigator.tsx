import { NavigationContainer } from "@react-navigation/native";
import { AuthStack } from "@shared/lib/routing/auth-stack/auth-stack";
import MainStack from "@shared/lib/routing/main-stack/main-stack";
import React from "react";
import { useSelector } from "react-redux";

import { RootState } from "./store";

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
