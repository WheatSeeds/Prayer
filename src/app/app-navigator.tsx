import { getToken } from "@features/auth/api/auth-token";
import { restoreSession } from "@features/auth/api/slice.ts";
import { NavigationContainer } from "@react-navigation/native";
import { AuthStack } from "@shared/lib/routing/auth-stack/auth-stack";
import MainStack from "@shared/lib/routing/main-stack/main-stack";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "./store";

export const AppNavigator = () => {
  const [loading, setLoading] = useState(true);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();
      if (token) {
        dispatch(restoreSession());
      }
      setLoading(false);
    };
    checkAuth();
    setLoading(false);
  }, [dispatch]);

  if (loading) return null;

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};
