import { useGetSubscribedPrayersQuery } from "@entities/prayer/api/api";
import { PrayerList } from "@entities/prayer/prayer-list/prayer-list";
import { Prayer } from "@entities/prayer/types/types";
import { COLORS } from "@shared/assets/styles/colors";
import { useFollowedNavigation } from "@shared/hooks/navigation/use-followed-navigation";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen";
import React from "react";
import { StyleSheet, View } from "react-native";

export const FollowedPrayersScreen = () => {
  const { data, isLoading } = useGetSubscribedPrayersQuery();
  const prayers: Prayer[] = Array.isArray(data) ? data : [];
  const navigation = useFollowedNavigation();

  return (
    <View style={styles.container}>
      <PrayerList
        data={prayers}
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
