import { useDeleteColumnMutation } from "@entities/column/api/api";
import { ColumnList } from "@entities/column/column-list/column-list";
import {
  useGetColumnsByDeskIdQuery,
  useGetMyDeskQuery,
} from "@entities/desk/api/api";
import { CreateColumnForm } from "@features/column/create-column/ui/create-column-form";
import { useMyDeskNavigation } from "@shared/hooks/navigation/use-my-desk-navigation";
import { useScroll } from "@shared/hooks/use-scroll/use-scroll";
import { CreateButton } from "@widgets/create-button/ui/create-button";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen";
import React from "react";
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
    <>
      <ColumnList
        data={columns}
        onPress={(id, title) =>
          navigation.navigate("MyDeskPrayersScreen", {
            columnId: id,
            headerTitle: title,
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
    </>
  );
};

export default MyDeskScreen;
