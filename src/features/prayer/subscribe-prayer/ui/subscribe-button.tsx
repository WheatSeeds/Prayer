import {
  useGetSubscribedPrayersQuery,
  useSubscribePrayerMutation,
  useUnsubscribePrayerMutation,
} from "@entities/prayer/api/api";
import SvgCheckSubscribe from "@shared/assets/icons/components/check-subscribe";
import { Button } from "@shared/ui/buttons/button/ui/button";
import React from "react";

type SubscribeButtonProps = {
  prayerId: number;
};

export const SubscribeButton = ({ prayerId }: SubscribeButtonProps) => {
  const { data, isLoading, refetch } = useGetSubscribedPrayersQuery();

  const subscribedPrayerIds = data?.map((prayer) => String(prayer.id));
  const isFollowing = subscribedPrayerIds?.includes(String(prayerId));

  const [subscribePrayer] = useSubscribePrayerMutation();
  const [unsubscribePrayer] = useUnsubscribePrayerMutation();

  const handleToggle = async () => {
    if (isFollowing) {
      await unsubscribePrayer(prayerId);
    } else {
      await subscribePrayer(prayerId);
    }
    refetch();
  };

  return (
    <Button
      variant="secondary"
      size="large"
      onPress={handleToggle}
      text={isFollowing ? "Following" : "Follow"}
      isLoading={isLoading}
    >
      {isFollowing && <SvgCheckSubscribe />}
    </Button>
  );
};
