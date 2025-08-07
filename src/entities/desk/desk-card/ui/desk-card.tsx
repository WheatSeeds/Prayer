import React from "react";
import { Text, TouchableOpacity } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";
import { styles } from "./styles.ts";

type DeskCardProps = {
  name: string;
  onPress?: () => void;
};

const DeskCard = ({ name, onPress }: DeskCardProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={[styles.content, TYPOGRAPHY.Headline1_SemiBold_20pt]}>
        {name}
        {"’s desk"}
      </Text>
    </TouchableOpacity>
  );
};

export default DeskCard;
