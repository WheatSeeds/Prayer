import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { ReactNode } from "react";
import React from "react";
import { Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";
import { styles } from "./styles.ts";

type FormProps = {
  title: string;
  buttonText: string;
  children: ReactNode;
  onSubmit: () => void;
  isLoading?: boolean;
};

export type AuthStackParamList = {
  "Sign-in": undefined;
  "Sign-up": undefined;
};

const AuthForm = ({ title, buttonText, children, onSubmit }: FormProps) => {
  type AuthNav = NativeStackNavigationProp<AuthStackParamList>;
  type AuthRoute = RouteProp<AuthStackParamList>;

  const navigation = useNavigation<AuthNav>();
  const route = useRoute<AuthRoute>();

  const isSignUp = route.name === "Sign-up";
  const handleToggle = () => {
    navigation.navigate(isSignUp ? "Sign-in" : "Sign-up");
  };
  return (
    <View style={styles.root}>
      <Text style={[styles.title, TYPOGRAPHY.Title1_Bold_28pt]}>{title}</Text>
      <View>{children}</View>
      <View style={styles.buttons}>
        <Button
          text={buttonText}
          size={"large"}
          variant={"primary"}
          onPress={onSubmit}
        />
        <Text>
          {isSignUp ? "Already have an account? " : "Don't have an account? "}
          <Text onPress={handleToggle}>{isSignUp ? "Sign in" : "Sign up"}</Text>
        </Text>
      </View>
    </View>
  );
};

export default AuthForm;
