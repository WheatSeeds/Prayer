import { createStackNavigator } from "@react-navigation/stack";
import { View } from "react-native";

import { LogoutButton } from "../../../../../features/auth/log-out/ui/logout-button.tsx";
import MyDeskColumnsScreen from "../../../../../pages/main/my-desk/my-desk-columns-screen.tsx";
import { MyDeskPrayerDetailsScreen } from "../../../../../pages/main/my-desk/my-desk-prayer-details-screen.tsx";
import MyDeskPrayersScreen from "../../../../../pages/main/my-desk/my-desk-prayers-screen.tsx";
import {
  mainHeaderStyles,
  secondaryHeaderStyles,
} from "../../../../utils/header-styles.ts";
import { MyDeskStackParamList } from "../types/types.ts";

const MyDeskStack = createStackNavigator<MyDeskStackParamList>();

export const MyDeskStackScreen = () => (
  <MyDeskStack.Navigator>
    <MyDeskStack.Screen
      name="MyDeskColumns"
      component={MyDeskColumnsScreen}
      options={{
        headerTitle: "My desk",
        ...mainHeaderStyles,
        headerRight: () => <LogoutButton />,
      }}
    />
    <MyDeskStack.Screen
      name="MyDeskPrayersScreen"
      component={MyDeskPrayersScreen}
      options={({ route }) => ({
        title: `Column ${route.params.columnId}`,
        ...secondaryHeaderStyles,
        headerRight: () => <View style={{ width: 40 }} />,
      })}
    />
    <MyDeskStack.Screen
      name="MyDeskPrayerDetailsScreen"
      component={MyDeskPrayerDetailsScreen}
      options={{
        title: "Desk Details",
        ...secondaryHeaderStyles,
        headerRight: () => <View style={{ width: 40 }} />,
      }}
    />
  </MyDeskStack.Navigator>
);
