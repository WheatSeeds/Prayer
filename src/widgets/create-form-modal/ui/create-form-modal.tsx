import React, { ReactNode } from "react";
import { Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";
import { styles } from "./styles.ts";

type MessageModalProps = {
  children: ReactNode;
  text: string;
  isDisable: boolean;
  onSubmit: () => void;
};

const CreateFormModal = ({
  children,
  text,
  isDisable,
  onSubmit,
}: MessageModalProps) => {
  return (
    <View style={styles.root}>
      <Text style={{ ...TYPOGRAPHY.Title2_SemiBold_28pt, marginBottom: 8 }}>
        {text}
      </Text>
      <View style={styles.content}>
        {children}
        <Button
          size={"medium"}
          variant={"primary"}
          text={"Add"}
          isDisable={isDisable}
          onPress={onSubmit}
        />
      </View>
    </View>
  );
};

export default CreateFormModal;
