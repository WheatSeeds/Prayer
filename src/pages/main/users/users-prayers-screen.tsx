import { RouteProp } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useGetPrayersByColumnIdQuery } from "../../../entities/column/api/api.ts";
import { PrayerList } from "../../../entities/prayer/prayer-list/prayer-list.tsx";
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
  const { data, isLoading } = useGetPrayersByColumnIdQuery(columnId);
  const navigation = useUsersNavigation();
  const prayersData = data || [];
  return (
    <View style={styles.container}>
      <PrayerList
        data={prayersData}
        isLoading={isLoading}
        onPress={(id) =>
          navigation.navigate("UsersPrayerDetailsScreen", { prayerId: id })
        }
        emptyComponent={
          <EmptyContent
            text={"The user has not created any prayers yet"}
            showArrow={false}
            icon={"search"}
          />
        }
        renderItem={undefined}
        isSwipeable={false}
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
