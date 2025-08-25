import { Button } from "@shared/ui/buttons/button/ui/button";
import React, { ReactNode } from "react";
import { Text, View } from "react-native";

import { styles } from "./styles";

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
      <Text style={styles.text}>{text}</Text>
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
