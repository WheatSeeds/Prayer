import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";

type SkeletonProps = {
  width?: number;
  height?: number;
  borderRadius?: number;
};

const Skeleton = ({ width, height, borderRadius }: SkeletonProps) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [opacity]);

  return (
    <Animated.View
      style={[styles.skeleton, { width, height, borderRadius, opacity }]}
    />
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#E1E9EE",
    marginVertical: 4,
  },
});

export default Skeleton;
