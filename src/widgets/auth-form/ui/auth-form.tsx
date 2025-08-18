import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { Button } from "@shared/ui/buttons/button/ui/button";
import KeyboardWrapper from "@widgets/keyboard-wrapper/ui/keyboard-wrapper.tsx";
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
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <View style={styles.root}>
            <Text style={[styles.title, TYPOGRAPHY.Title1_Bold_28pt]}>
              {title}
            </Text>
            <View style={styles.fields}>{children}</View>
            <View style={styles.buttons}>
              <Button
                text={buttonText}
                size={"large"}
                variant={"primary"}
                onPress={onSubmit}
                isDisable={!isValid}
              />
              <Text
                style={[
                  TYPOGRAPHY.Body2_Regular_16pt,
                  { color: COLORS.GRAYSCALE_700 },
                ]}
              >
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
