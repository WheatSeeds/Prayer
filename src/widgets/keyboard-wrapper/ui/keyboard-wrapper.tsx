import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";

import { styles } from "./styles/styles";

type Props = {
  children: React.ReactNode;
};

const KeyboardWrapper = ({ children }: Props) => {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.flex}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default KeyboardWrapper;
