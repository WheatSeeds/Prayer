import { RouteProp } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { useGetPrayersByColumnIdQuery } from "../../../features/column/api/api.ts";
import { CreatePrayerForm } from "../../../features/prayer/create-prayer/ui/create-prayer-form.tsx";
import { PrayerList } from "../../../features/prayer/prayer-list/prayer-list.tsx";
import { useMyDeskNavigation } from "../../../shared/hooks/navigation/use-my-desk-navigation.ts";
import { MyDeskStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";
import { CreateButton } from "../../../widgets/create-button/ui/create-button.tsx";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";

type MyDeskPrayersScreenRouteProp = RouteProp<
  MyDeskStackParamList,
  "MyDeskPrayersScreen"
>;

type Props = {
  route: MyDeskPrayersScreenRouteProp;
};
const MyDeskPrayersScreen = ({ route }: Props) => {
  const { columnId } = route.params;
  const { data, refetch } = useGetPrayersByColumnIdQuery(columnId);
  const navigation = useMyDeskNavigation();

  if (!data) {
    return null;
  }

  return (
    <View style={styles.container}>
      <PrayerList
        data={data}
        onPress={(id) =>
          navigation.navigate("MyDeskPrayerDetailsScreen", { prayerId: id })
        }
        emptyComponent={
          <EmptyContent
            text={"You haven't created any prayer."}
            showArrow={true}
            icon={"search"}
          />
        }
      />
      <CreateButton refresh={refetch} id={columnId}>
        {(toggle, refresh, id) => (
          <CreatePrayerForm refresh={refresh} columnId={id!} toggle={toggle} />
        )}
      </CreateButton>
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
export default MyDeskPrayersScreen;
