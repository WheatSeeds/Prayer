import React from "react";

import { useGetDesksQuery } from "../../../entities/desk/api/api.ts";
import { DeskList } from "../../../entities/desk/desk-list/desk-list.tsx";
import { useUsersNavigation } from "../../../shared/hooks/navigation/use-users-navigation.ts";
import { EmptyContent } from "../../../widgets/empty-content-screen/ui/empty-content-screen.tsx";

export const UsersDesksScreen = () => {
  const { data } = useGetDesksQuery({ limit: 10 });
  const desks = data?.data ?? [];
  const navigation = useUsersNavigation();
  return (
    <DeskList
      data={desks}
      onPress={(id) =>
        navigation.navigate("UsersColumnsScreen", { deskId: id })
      }
      emptyComponent={
        <EmptyContent
          text={"No one’s created a desk yet :("}
          showArrow={false}
          icon={"search"}
        />
      }
    />
  );
};
