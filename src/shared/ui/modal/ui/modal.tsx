import React from "react";
import {
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { COLORS } from "../../../assets/styles/colors.ts";
import { useToggle, UseToggleProps } from "../../../hooks/useToggle.ts";

type ModalProps = {
  children?: React.ReactNode | ((toggle: UseToggleProps) => React.ReactNode);
  trigger?: (toggle: UseToggleProps) => React.ReactElement;
  defaultOpened?: boolean;
};

export const UIModal = ({
  children,
  trigger,
  defaultOpened = false,
}: ModalProps) => {
  const toggle = useToggle(defaultOpened);

  return (
    <>
      {trigger?.(toggle)}
      <Modal
        visible={toggle.isEnable}
        transparent={true}
        animationType="fade"
        onRequestClose={toggle.onDisableToggle}
      >
        <TouchableWithoutFeedback onPress={toggle.onDisableToggle}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalBase}>
                {typeof children === "function" ? children(toggle) : children}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalInner: {
    width: "100%",
  },
  modalBase: {
    width: 343,
    height: 259,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderRadius: 28,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
});
