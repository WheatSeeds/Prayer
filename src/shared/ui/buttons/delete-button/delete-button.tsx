import React from "react";
import { Pressable, StyleSheet } from "react-native";

import SvgTrash from "../../../../../shared/assets/icons/components/trash.tsx";
import { COLORS } from "../../../assets/styles/colors.ts";
type DeleteButtonProps = {
  variant: "initial" | "secondary";
  onPress: () => void;
};

const DeleteButton = ({ variant, onPress }: DeleteButtonProps) => {
  return (
    <Pressable onPress={onPress} style={[styles[variant], styles.base]}>
      <SvgTrash style={styles.icon} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  initial: {
    width: 76,
    height: 76,
  },
  secondary: {
    width: 76,
    height: 95,
  },
  base: {
    backgroundColor: COLORS.ADDITIONAL_ERROR,
    justifyContent: "center",
    position: "absolute", // фиксируем кнопку относительно контейнера
    right: 0, // прижимаем к правому краю Swipeable
    width: 76, // реальная ширина кнопки
    height: "100%",
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
  },
  icon: {
    position: "absolute",
    right: 16,
  },
});

export default DeleteButton;
