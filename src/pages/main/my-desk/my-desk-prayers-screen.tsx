import { useGetPrayersByColumnIdQuery } from "@entities/column/api/api";
import { useDeletePrayerMutation } from "@entities/prayer/api/api";
import { PrayerList } from "@entities/prayer/prayer-list/prayer-list";
import { CreatePrayerForm } from "@features/prayer/create-prayer/ui/create-prayer-form";
import { RouteProp } from "@react-navigation/native";
import { useMyDeskNavigation } from "@shared/hooks/navigation/use-my-desk-navigation";
import { MyDeskStackParamList } from "@shared/lib/routing/main-stack/types/types";
import { CreateButton } from "@widgets/create-button/ui/create-button";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen";
import React from "react";
import { StyleSheet, View } from "react-native";

type MyDeskPrayersScreenRouteProp = RouteProp<
  MyDeskStackParamList,
  "MyDeskPrayersScreen"
>;

type Props = {
  route: MyDeskPrayersScreenRouteProp;
};
const MyDeskPrayersScreen = ({ route }: Props) => {
  const { columnId } = route.params;
  const { data, refetch, isLoading } = useGetPrayersByColumnIdQuery(columnId);
  const navigation = useMyDeskNavigation();
  const [deletePrayer] = useDeletePrayerMutation();
  const prayersData = data || [];
  return (
    <View style={styles.container}>
      <PrayerList
        data={prayersData}
        onPress={(id, title) =>
          navigation.navigate("MyDeskPrayerDetailsScreen", {
            prayerId: id,
            headerTitle: title,
          })
        }
        emptyComponent={
          <EmptyContent
            text={"You haven't created any prayer."}
            showArrow={true}
            icon={"search"}
          />
        }
        isSwipeable={true}
        onSwipe={(id) => {
          deletePrayer(id);
          refetch();
        }}
        isLoading={isLoading}
        renderItem={undefined}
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
