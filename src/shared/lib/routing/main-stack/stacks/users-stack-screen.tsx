import { LogoutButton } from "@features/auth/log-out/ui/logout-button";
import { UsersColumnsScreen } from "@pages/main/users/users-columns-screen";
import { UsersDesksScreen } from "@pages/main/users/users-desks-screen";
import { UsersPrayerDetailsScreen } from "@pages/main/users/users-prayer-details-screen";
import { UsersPrayersScreen } from "@pages/main/users/users-prayers-screen";
import { createStackNavigator } from "@react-navigation/stack";
import { mainHeaderStyles } from "@shared/utils/header-styles.ts";
import { screenStyles } from "@shared/utils/screen-styles.ts";

import { UsersStackParamList } from "../types/types";

const UsersStack = createStackNavigator<UsersStackParamList>();

export const UsersStackScreen = () => (
  <UsersStack.Navigator
    screenOptions={{
      cardStyle: { ...screenStyles.root },
    }}
  >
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
