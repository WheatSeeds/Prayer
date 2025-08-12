import SvgArrow from "@shared/assets/icons/components/arrow";
import SvgSearch from "@shared/assets/icons/components/search";
import SvgSketch from "@shared/assets/icons/components/sketch";
import React from "react";
import { Text, View } from "react-native";

import { styles } from "./styles";

type EmptyContentProps = {
  text: string;
  icon: "search" | "sketch";
  showArrow?: boolean;
};

export const EmptyContent = ({
  text,
  showArrow = true,
  icon = "search",
}: EmptyContentProps) => {
  return (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyContent}>
        {icon === "sketch" ? <SvgSketch /> : <SvgSearch />}

        <Text style={styles.emptyText}>{text}</Text>
      </View>
      {showArrow && <SvgArrow style={styles.arrow} />}
    </View>
  );
};
