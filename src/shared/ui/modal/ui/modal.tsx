import React from "react";
import { Modal, TouchableWithoutFeedback, View } from "react-native";

import { useToggle, UseToggleProps } from "../../../hooks/use-toggle";
import { styles } from "./styles";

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
              {typeof children === "function" ? children(toggle) : children}
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};
