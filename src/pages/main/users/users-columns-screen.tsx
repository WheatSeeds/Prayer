import { RouteProp } from "@react-navigation/native";
import React from "react";

import { ColumnList } from "../../../entities/column/column-list/column-list.tsx";
import { useGetColumnsByDeskIdQuery } from "../../../entities/desk/api/api.ts";
import { useUsersNavigation } from "../../../shared/hooks/navigation/use-users-navigation.ts";
import { useScroll } from "../../../shared/hooks/use-scroll/use-scroll.ts";
import { UsersStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";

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
      onPress={(id) =>
        navigation.navigate("UsersPrayersScreen", { columnId: id })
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
