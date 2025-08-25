import { LogoutButton } from "@features/auth/log-out/ui/logout-button";
import { UsersColumnsScreen } from "@pages/main/users/users-columns-screen";
import { UsersDesksScreen } from "@pages/main/users/users-desks-screen";
import { UsersPrayerDetailsScreen } from "@pages/main/users/users-prayer-details-screen";
import { UsersPrayersScreen } from "@pages/main/users/users-prayers-screen";
import { createStackNavigator } from "@react-navigation/stack";
import {
  headerStyles,
  mainHeaderStyles,
  secondaryHeaderStyles,
} from "@shared/utils/header-styles";
import { screenStyles } from "@shared/utils/screen-styles";
import { View } from "react-native";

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
      options={({ route }) => ({
        title: `${route.params.headerTitle}`,
        ...secondaryHeaderStyles,
        headerRight: () => <View style={headerStyles.rightContent} />,
      })}
    />
    <UsersStack.Screen
      name="UsersPrayersScreen"
      component={UsersPrayersScreen}
      options={({ route }) => ({
        title: `${route.params.headerTitle}`,
        ...secondaryHeaderStyles,
        headerRight: () => <View style={headerStyles.rightContent} />,
      })}
    />
    <UsersStack.Screen
      name="UsersPrayerDetailsScreen"
      component={UsersPrayerDetailsScreen}
      options={({ route }) => ({
        title: `${route.params.headerTitle}`,
        ...secondaryHeaderStyles,
        headerRight: () => <View style={headerStyles.rightContent} />,
        tabBarStyle: { display: "none" },
      })}
    />
  </UsersStack.Navigator>
);
