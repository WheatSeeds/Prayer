import { useGetDesksQuery } from "@entities/desk/api/api";
import { DeskList } from "@entities/desk/desk-list/desk-list";
import { useUsersNavigation } from "@shared/hooks/navigation/use-users-navigation";
import { useScroll } from "@shared/hooks/use-scroll/use-scroll";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen";
import React from "react";

export const UsersDesksScreen = () => {
  const {
    data: desks,
    fetchMore,
    isLoadingMore,
    hasMore,
    isLoading,
  } = useScroll(useGetDesksQuery, {}, 10);

  const navigation = useUsersNavigation();

  return (
    <DeskList
      data={desks}
      onPress={(id, title) =>
        navigation.navigate("UsersColumnsScreen", {
          deskId: id,
          headerTitle: title,
        })
      }
      emptyComponent={
        <EmptyContent
          text={"No one’s created a desk yet :("}
          showArrow={false}
          icon={"search"}
        />
      }
      isLoading={isLoading}
      fetchMore={fetchMore}
      isLoadingMore={isLoadingMore}
      hasMore={hasMore}
      renderItem={undefined}
      isSwipeable={false}
    />
  );
};
