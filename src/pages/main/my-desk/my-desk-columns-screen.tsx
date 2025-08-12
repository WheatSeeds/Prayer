import React from "react";
import { StyleSheet, View } from "react-native";

import { useDeleteColumnMutation } from "../../../entities/column/api/api.ts";
import { ColumnList } from "../../../entities/column/column-list/column-list.tsx";
import {
  useGetColumnsByDeskIdQuery,
  useGetMyDeskQuery,
} from "../../../entities/desk/api/api.ts";
import { CreateColumnForm } from "../../../features/column/create-column/ui/create-column-form.tsx";
import { useMyDeskNavigation } from "../../../shared/hooks/navigation/use-my-desk-navigation.ts";
import { useScroll } from "../../../shared/hooks/use-scroll/use-scroll.ts";
import { CreateButton } from "../../../widgets/create-button/ui/create-button.tsx";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";
const MyDeskScreen = () => {
  const navigation = useMyDeskNavigation();
  const { data } = useGetMyDeskQuery();
  const deskId = data?.id || 1;
  const {
    data: columns,
    isLoading,
    fetchMore,
    isLoadingMore,
    hasMore,
    refetch,
  } = useScroll(useGetColumnsByDeskIdQuery, { deskId }, 20);
  const [deleteColumn] = useDeleteColumnMutation();

  return (
    <View style={styles.container}>
      <ColumnList
        data={columns}
        onPress={(id) =>
          navigation.navigate("MyDeskPrayersScreen", {
            columnId: id,
          })
        }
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
        isLoading={isLoading}
        fetchMore={fetchMore}
        isLoadingMore={isLoadingMore}
        hasMore={hasMore}
        renderItem={undefined}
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
