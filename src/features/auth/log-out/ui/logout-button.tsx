import { AppDispatch } from "@app/store";
import SvgExit from "@shared/assets/icons/components/exit";
import { IconButton } from "@shared/ui/buttons/icon-button/ui/icon-button";
import { UIModal } from "@shared/ui/modal/ui/modal";
import ConfirmLogOutModal from "@widgets/confirm-log-out-modal/ui/confirm-log-out-modal";
import React from "react";
import { useDispatch } from "react-redux";

import { logout } from "../../api/api";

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
