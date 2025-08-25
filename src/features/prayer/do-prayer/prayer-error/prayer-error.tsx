import { Button } from "@shared/ui/buttons/button/ui/button.tsx";
import React from "react";
import { Text, View } from "react-native";

import { styles } from "./styles/styles";

type Props = {
  onClose: () => void;
};

const PrayerError = ({ onClose }: Props) => {
  return (
    <View style={styles.root}>
      <Text style={[styles.title, styles.text]}>Sorry!</Text>
      <Text style={[styles.message, styles.text]}>
        The counter can be pressed once per hour.
      </Text>
      <Button size="medium" variant="primary" text="OK" onPress={onClose} />
    </View>
  );
};

export default PrayerError;
