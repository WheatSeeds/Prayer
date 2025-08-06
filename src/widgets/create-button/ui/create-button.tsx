import React, { ReactNode } from "react";

import SvgPlus from "../../../../shared/assets/icons/components/plus.tsx";
import { IconButton } from "../../../shared/ui/buttons/icon-button/ui/icon-button.tsx";
import { UIModal } from "../../../shared/ui/modal/ui/modal.tsx";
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
          style={{ position: "absolute", right: 16, bottom: 12 }}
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
