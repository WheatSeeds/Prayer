import React from "react";
import { View } from "react-native";

import Skeleton from "../../ui/skeleton";
import { styles } from "./styles";

const SkeletonGrid = () => {
  return (
    <View style={styles.root}>
      <Skeleton width={150} height={109} borderRadius={28} />
      <Skeleton width={150} height={109} borderRadius={28} />
      <Skeleton width={150} height={109} borderRadius={28} />
      <Skeleton width={150} height={109} borderRadius={28} />
    </View>
  );
};

export default SkeletonGrid;
