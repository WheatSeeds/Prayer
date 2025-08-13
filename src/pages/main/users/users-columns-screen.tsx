import { ColumnList } from "@entities/column/column-list/column-list";
import { useGetColumnsByDeskIdQuery } from "@entities/desk/api/api";
import { RouteProp } from "@react-navigation/native";
import { useUsersNavigation } from "@shared/hooks/navigation/use-users-navigation";
import { useScroll } from "@shared/hooks/use-scroll/use-scroll";
import { UsersStackParamList } from "@shared/lib/routing/main-stack/types/types";
import { EmptyContent } from "@widgets/empty-content-screen/ui/empty-content-screen.tsx";
import React from "react";

type UsersPrayersScreenRouteProp = RouteProp<
  UsersStackParamList,
  "UsersColumnsScreen"
>;

type Props = {
  route: UsersPrayersScreenRouteProp;
};

export const UsersColumnsScreen = ({ route }: Props) => {
  const { deskId } = route.params;
  const { data, isLoading, fetchMore, isLoadingMore, hasMore } = useScroll(
    useGetColumnsByDeskIdQuery,
    { deskId },
    10,
  );
  const navigation = useUsersNavigation();
  return (
    <ColumnList
      data={data}
      onPress={(id, title) =>
        navigation.navigate("UsersPrayersScreen", {
          columnId: id,
          headerTitle: title,
        })
      }
      emptyComponent={
        <EmptyContent
          text={"User has not created columns yet"}
          showArrow={false}
          icon={"search"}
        />
      }
      isLoading={isLoading}
      isSwipeable={false}
      fetchMore={fetchMore}
      isLoadingMore={isLoadingMore}
      hasMore={hasMore}
      renderItem={undefined}
    />
  );
};
