import { useGetSubscribedPrayersQuery } from "@entities/prayer/api/api";
import { PrayerList } from "@entities/prayer/prayer-list/prayer-list";
import { useFollowedNavigation } from "@shared/hooks/navigation/use-followed-navigation";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen";
import React from "react";
import { View } from "react-native";

import { styles } from "./styles/styles";

export const FollowedPrayersScreen = () => {
  const { data, isLoading } = useGetSubscribedPrayersQuery();
  const navigation = useFollowedNavigation();

  return (
    <View style={styles.container}>
      <PrayerList
        data={data}
        onPress={(id, title) =>
          navigation.navigate("FollowedPrayerDetailsScreen", {
            prayerId: id,
            headerTitle: title,
          })
        }
        emptyComponent={
          <EmptyContent
            text={"You haven no subscriptions yet."}
            showArrow={false}
            icon={"search"}
          />
        }
        isSwipeable={false}
        isLoading={isLoading}
      />
    </View>
  );
};
