import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button } from "@shared/ui/buttons/button/ui/button";
import KeyboardWrapper from "@widgets/keyboard-wrapper/ui/keyboard-wrapper";
import type { ReactNode } from "react";
import React from "react";
import { ImageBackground, Text, View } from "react-native";

import { styles } from "./styles";

type FormProps = {
  title: string;
  buttonText: string;
  children: ReactNode;
  onSubmit: () => void;
  isLoading?: boolean;
  isValid?: boolean;
};

export type AuthStackParamList = {
  "Sign-in": undefined;
  "Sign-up": undefined;
};

const AuthForm = ({
  title,
  buttonText,
  children,
  onSubmit,
  isLoading = false,
  isValid = false,
}: FormProps) => {
  type AuthNav = NativeStackNavigationProp<AuthStackParamList>;
  type AuthRoute = RouteProp<AuthStackParamList>;

  const navigation = useNavigation<AuthNav>();
  const route = useRoute<AuthRoute>();

  const isSignUp = route.name === "Sign-up";
  const handleToggle = () => {
    navigation.navigate(isSignUp ? "Sign-in" : "Sign-up");
  };

  return (
    <KeyboardWrapper>
      <ImageBackground
        source={require("@shared/assets/background/Pattern.png")}
        resizeMode="repeat"
        style={styles.background}
      >
        <View style={styles.container}>
          <View style={styles.root}>
            <Text style={[styles.title]}>{title}</Text>
            <View style={styles.fields}>{children}</View>
            <View style={styles.buttons}>
              <Button
                text={buttonText}
                size={"large"}
                variant={"primary"}
                onPress={onSubmit}
                isLoading={isLoading}
                isDisable={!isValid}
              />
              <Text style={styles.bottomText}>
                {isSignUp
                  ? "Already have an account? "
                  : "Don't have an account? "}
                <Text onPress={handleToggle}>
                  {isSignUp ? "Sign in" : "Sign up"}
                </Text>
              </Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </KeyboardWrapper>
  );
};

export default AuthForm;
