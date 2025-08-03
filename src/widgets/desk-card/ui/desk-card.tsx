import React from "react";
import { Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { styles } from "./styles.ts";

type DeskCardProps = {
  name: string;
};

const DeskCard = ({ name }: DeskCardProps) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.content, TYPOGRAPHY.Headline1_SemiBold_20pt]}>
        {name}
        {"’s desk"}
      </Text>
    </View>
  );
};

export default DeskCard;
