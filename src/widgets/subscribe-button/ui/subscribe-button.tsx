import React from "react";
import { Text } from "react-native";

import {
  useGetSubscribedPrayersQuery,
  useSubscribePrayerMutation,
  useUnsubscribePrayerMutation,
} from "../../../entities/prayer/api/api.ts";
import SvgCheckSubscribe from "../../../shared/assets/icons/components/check-subscribe.tsx";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";

type SubscribeButtonProps = {
  prayerId: number;
};

export const SubscribeButton = ({ prayerId }: SubscribeButtonProps) => {
  const {
    data,
    isLoading: isFetching,
    refetch,
  } = useGetSubscribedPrayersQuery();

  const subscribedPrayerIds = data?.map((prayer) => String(prayer.id));
  const isFollowing = subscribedPrayerIds?.includes(String(prayerId));

  const [subscribePrayer] = useSubscribePrayerMutation();
  const [unsubscribePrayer] = useUnsubscribePrayerMutation();

  const handleToggle = async () => {
    try {
      if (isFollowing) {
        await unsubscribePrayer(prayerId);
      } else {
        await subscribePrayer(prayerId);
      }

      refetch();
    } catch (err) {
      console.error("Failed to toggle subscription:", err);
    }
  };

  return (
    <Button variant="secondary" size="large" onPress={handleToggle} text="">
      {isFollowing ? (
        <>
          <Text>Following</Text>
          <SvgCheckSubscribe />
        </>
      ) : (
        <Text>Follow</Text>
      )}
    </Button>
  );
};
