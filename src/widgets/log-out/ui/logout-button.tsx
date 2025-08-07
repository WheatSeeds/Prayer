import { useDispatch } from "react-redux";

import { AppDispatch } from "../../../app/store.ts";
import { logout } from "../../../features/auth/api/api.ts";
import SvgExit from "../../../shared/assets/icons/components/exit.tsx";
import { IconButton } from "../../../shared/ui/buttons/icon-button/ui/icon-button.tsx";

export const LogoutButton = () => {
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = async () => {
    await dispatch(logout());
  };

  return (
    <IconButton
      onPress={handleLogout}
      variant={"secondary"}
      form={"initial"}
      icon={<SvgExit />}
    />
  );
};
