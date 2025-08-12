import React from "react";
import { View } from "react-native";

import Skeleton from "../../ui/skeleton";
import { styles } from "./styles";

const SkeletonList = () => {
  return (
    <View style={styles.root}>
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
    </View>
  );
};

export default SkeletonList;
