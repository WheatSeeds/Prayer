import React from "react";
import { useDispatch } from "react-redux";

import { AppDispatch } from "../../../../app/store.ts";
import SvgExit from "../../../../shared/assets/icons/components/exit.tsx";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button.tsx";
import { UIModal } from "../../../../shared/ui/modal/ui/modal.tsx";
import ConfirmLogOutModal from "../../../../widgets/confirm-log-out-modal/ui/confirm-log-out-modal.tsx";
import { logout } from "../../api/api.ts";

export const LogoutButton = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = async () => {
    await dispatch(logout());
  };
  return (
    <UIModal
      trigger={(toggle) => (
        <IconButton
          onPress={() => toggle.onEnableToggle()}
          variant={"secondary"}
          form={"initial"}
          icon={<SvgExit />}
        />
      )}
    >
      {(toggle) => (
        <ConfirmLogOutModal
          handleLogout={handleLogout}
          handleCancel={toggle.onDisableToggle}
        />
      )}
    </UIModal>
  );
};
