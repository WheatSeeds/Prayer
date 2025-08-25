import { useDoPrayerMutation } from "@entities/prayer/api/api";
import { UIModal } from "@shared/ui/modal/ui/modal";
import { canDoPrayer } from "@shared/utils/can-do-prayer";
import React, { useState } from "react";

import PrayerError from "../prayer-error/prayer-error.tsx";
import DoPrayerActionButton from "./do-prayer-action-button";

type DoPrayerButtonProps = {
  prayerId: number;
  refetch: () => void;
  lastPrayerTime: string;
};

const DoPrayerButton = ({
  prayerId,
  refetch,
  lastPrayerTime,
}: DoPrayerButtonProps) => {
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [doPrayer] = useDoPrayerMutation();
  const allowedToPray = canDoPrayer(lastPrayerTime);

  const handleDoPrayer = async () => {
    if (!allowedToPray) {
      setShowWarningModal(true);
      return;
    }
    try {
      await doPrayer(prayerId).unwrap();
      refetch();
    } catch {
      setShowWarningModal(true);
    }
  };

  return (
    <UIModal
      defaultOpened={showWarningModal}
      trigger={(toggle) => (
        <DoPrayerActionButton
          allowedToPray={allowedToPray}
          onPress={async () => {
            if (allowedToPray) {
              await handleDoPrayer();
            } else {
              setShowWarningModal(true);
              toggle.onEnableToggle();
            }
          }}
        />
      )}
    >
      {(toggle) => (
        <PrayerError
          onClose={() => {
            setShowWarningModal(false);
            toggle.onDisableToggle();
          }}
        />
      )}
    </UIModal>
  );
};

export default DoPrayerButton;
