import React from "react";
import { StyleSheet, View } from "react-native";

import { useGetSubscribedPrayersQuery } from "../../../entities/prayer/api/api.ts";
import { PrayerList } from "../../../entities/prayer/prayer-list/prayer-list.tsx";
import { Prayer } from "../../../entities/prayer/types/types.ts";
import { COLORS } from "../../../shared/assets/styles/colors.ts";
import { useFollowedNavigation } from "../../../shared/hooks/navigation/use-followed-navigation.ts";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";

export const FollowedPrayersScreen = () => {
  const { data, isLoading } = useGetSubscribedPrayersQuery();
  const prayers: Prayer[] = Array.isArray(data) ? data : [];
  const navigation = useFollowedNavigation();

  return (
    <View style={styles.container}>
      <PrayerList
        data={prayers}
        onPress={(id) =>
          navigation.navigate("FollowedPrayerDetailsScreen", { prayerId: id })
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
        renderItem={undefined}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: COLORS.GRAYSCALE_200,
  },
  flatListContent: {
    flexGrow: 1,
  },
  addButton: {
    position: "absolute",
    right: 16,
    bottom: 12,
  },
});
