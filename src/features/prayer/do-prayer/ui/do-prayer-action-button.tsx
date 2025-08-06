import React from "react";

import { Button } from "../../../../shared/ui/buttons/button/ui/button.tsx";

type DoPrayerActionButtonProps = {
  allowedToPray: boolean;
  onPress: () => void;
};

const DoPrayerActionButton = ({
  allowedToPray,
  onPress,
}: DoPrayerActionButtonProps) => {
  return (
    <Button
      size="large"
      variant="primary"
      text={allowedToPray ? "Pray" : "Prayed"}
      onPress={onPress}
    />
  );
};

export default DoPrayerActionButton;
