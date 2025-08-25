import SvgTrash from "@shared/assets/icons/components/trash.tsx";
import React from "react";
import { Pressable } from "react-native";

import { styles } from "./styles/styles.ts";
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

export default DeleteButton;
