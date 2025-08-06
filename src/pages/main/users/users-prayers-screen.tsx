import { RouteProp } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useGetPrayersByColumnIdQuery } from "../../../features/column/api/api.ts";
import { PrayerList } from "../../../features/prayer/prayer-list/prayer-list.tsx";
import { useUsersNavigation } from "../../../shared/hooks/navigation/use-users-navigation.ts";
import { UsersStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";

type UsersPrayersScreenRouteProp = RouteProp<
  UsersStackParamList,
  "UsersPrayersScreen"
>;

type Props = {
  route: UsersPrayersScreenRouteProp;
};

export const UsersPrayersScreen = ({ route }: Props) => {
  const { columnId } = route.params;
  const { data } = useGetPrayersByColumnIdQuery(columnId);
  const navigation = useUsersNavigation();

  if (!data) {
    return null;
  }

  return (
    <View style={styles.container}>
      <PrayerList
        data={data}
        onPress={(id) =>
          navigation.navigate("UsersPrayerDetailsScreen", { prayerId: id })
        }
        emptyComponent={
          <EmptyContent
            text={"You haven't created any prayer."}
            showArrow={true}
            icon={"search"}
          />
        }
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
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
