import SvgPlus from "@shared/assets/icons/components/plus";
import { IconButton } from "@shared/ui/buttons/icon-button/ui/icon-button";
import { UIModal } from "@shared/ui/modal/ui/modal";
import React, { ReactNode } from "react";

import { styles } from "./styles/styles";
type Toggle = {
  onEnableToggle: () => void;
  onDisableToggle: () => void;
};
type Props = {
  refresh: () => void;
  id?: number;
  children: (toggle: Toggle, refresh: () => void, id?: number) => ReactNode;
};
export const CreateButton = ({ refresh, id, children }: Props) => {
  return (
    <UIModal
      trigger={(toggle) => (
        <IconButton
          style={styles.icon}
          variant={"primary"}
          form={"circle"}
          icon={<SvgPlus />}
          onPress={toggle.onEnableToggle}
        />
      )}
    >
      {(toggle) => children(toggle, refresh, id)}
    </UIModal>
  );
};
