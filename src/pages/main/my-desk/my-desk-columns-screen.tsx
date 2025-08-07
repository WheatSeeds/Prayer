import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useDeleteColumnMutation } from "../../../entities/column/api/api.ts";
import { ColumnList } from "../../../entities/column/column-list/column-list.tsx";
import {
  useGetColumnsByDeskIdQuery,
  useGetMyDeskQuery,
} from "../../../entities/desk/api/api.ts";
import { CreateColumnForm } from "../../../features/column/create-column/ui/create-column-form.tsx";
import { COLORS } from "../../../shared/assets/styles/colors.ts";
import { useMyDeskNavigation } from "../../../shared/hooks/navigation/use-my-desk-navigation.ts";
import { CreateButton } from "../../../widgets/create-button/ui/create-button.tsx";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";
const MyDeskScreen = () => {
  const navigation = useMyDeskNavigation();
  const { data } = useGetMyDeskQuery();
  const deskId = data?.id;
  const { data: columns, refetch } = useGetColumnsByDeskIdQuery({
    deskId: deskId!,
    limit: 10,
  });
  const [deleteColumn] = useDeleteColumnMutation();

  if (!deskId || !columns) {
    return <Text>Temp no skelet</Text>;
  }
  return (
    <View style={styles.container}>
      <ColumnList
        data={columns.data}
        onPress={(id) =>
          navigation.navigate("MyDeskPrayersScreen", { columnId: id })
        }
        isLoading={true}
        emptyComponent={
          <EmptyContent
            text={"You haven't created any column."}
            showArrow={true}
            icon={"search"}
          />
        }
        isSwipeable={true}
        onSwipe={(id) => {
          deleteColumn(id);
          refetch();
        }}
      />
      <CreateButton refresh={refetch}>
        {(toggle, refresh) => (
          <CreateColumnForm refresh={refresh} toggle={toggle} />
        )}
      </CreateButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: COLORS.GRAYSCALE_100,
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

export default MyDeskScreen;
