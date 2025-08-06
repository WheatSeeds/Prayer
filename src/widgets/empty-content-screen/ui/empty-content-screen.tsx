import React from "react";
import { Text, View } from "react-native";

import SvgArrow from "../../../../shared/assets/icons/components/arrow.tsx";
import SvgSearch from "../../../../shared/assets/icons/components/search.tsx";
import SvgSketch from "../../../../shared/assets/icons/components/sketch.tsx";
import { styles } from "./styles.ts";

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
