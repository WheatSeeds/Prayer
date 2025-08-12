import React from "react";
import { Text, View } from "react-native";

import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";
import { styles } from "./styles.ts";

type ConfirmLogOutModalProps = {
  handleLogout: () => void;
  handleCancel: () => void;
};

const ConfirmLogOutModal = ({
  handleLogout,
  handleCancel,
}: ConfirmLogOutModalProps) => {
  return (
    <View style={styles.root}>
      <View style={styles.container}>
        <View style={styles.message}>
          <Text style={styles.text}>Are you sure you want to log out?</Text>
        </View>
        <Button
          size={"large"}
          variant={"primary"}
          text="Log out"
          onPress={handleLogout}
        />
      </View>
      <Button
        size={"large"}
        variant={"primary"}
        text="Cancel"
        onPress={handleCancel}
      />
    </View>
  );
};

export default ConfirmLogOutModal;
