import { createStackNavigator } from "@react-navigation/stack";

import { LogoutButton } from "../../../../../features/auth/log-out/ui/logout-button.tsx";
import { UsersColumnsScreen } from "../../../../../pages/main/users/users-columns-screen.tsx";
import { UsersDesksScreen } from "../../../../../pages/main/users/users-desks-screen.tsx";
import { UsersPrayerDetailsScreen } from "../../../../../pages/main/users/users-prayer-details-screen.tsx";
import { UsersPrayersScreen } from "../../../../../pages/main/users/users-prayers-screen.tsx";
import { mainHeaderStyles } from "../../../../utils/header-styles.ts";
import { UsersStackParamList } from "../types/types.ts";

const UsersStack = createStackNavigator<UsersStackParamList>();

export const UsersStackScreen = () => (
  <UsersStack.Navigator>
    <UsersStack.Screen
      name="UsersDeskScreen"
      component={UsersDesksScreen}
      options={{
        headerTitle: "Users desks",
        ...mainHeaderStyles,
        headerRight: () => <LogoutButton />,
      }}
    />
    <UsersStack.Screen
      name="UsersColumnsScreen"
      component={UsersColumnsScreen}
      options={{ headerTitleAlign: "center" }}
    />
    <UsersStack.Screen
      name="UsersPrayersScreen"
      component={UsersPrayersScreen}
      options={{ title: "Desk Details" }}
    />
    <UsersStack.Screen
      name="UsersPrayerDetailsScreen"
      component={UsersPrayerDetailsScreen}
      options={{ title: "Desk Details" }}
    />
  </UsersStack.Navigator>
);
