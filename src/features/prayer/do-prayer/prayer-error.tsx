import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";

type Props = {
  onClose: () => void;
};

const PrayerError = ({ onClose }: Props) => {
  return (
    <View>
      <Text style={[TYPOGRAPHY.Title2_SemiBold_28pt, styles.text]}>Sorry!</Text>
      <Text style={[TYPOGRAPHY.Headline3_Regular_18pt, styles.text]}>
        The counter can be pressed once per hour.
      </Text>
      <Button size="medium" variant="primary" text="OK" onPress={onClose} />
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    textAlign: "center",
  },
});

export default PrayerError;
