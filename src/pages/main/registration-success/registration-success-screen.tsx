import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import React from "react";
import { Text, View } from "react-native";

import SvgFrame1 from "../../../shared/assets/icons/components/frame-1.tsx";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";
import { styles } from "./styles.ts";
type MainStackParamList = {
  GetStartedScreen: undefined;
  Tabbar: undefined;
};
type NavigationProp = StackNavigationProp<MainStackParamList>;

const RegistrationSuccessScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const goToMyDesk = () => {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: "Tabbar",
          params: { screen: "MyDesk" },
        },
      ],
    });
  };
  return (
    <View style={styles.root}>
      <View style={styles.content}>
        <SvgFrame1 />
        <Text style={styles.message}>You have been registered!</Text>
      </View>
      <Button
        size={"large"}
        variant={"primary"}
        text={"Get Started"}
        onPress={goToMyDesk}
      />
    </View>
  );
};

export default RegistrationSuccessScreen;
