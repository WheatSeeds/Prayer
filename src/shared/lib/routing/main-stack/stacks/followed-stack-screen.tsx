import { createStackNavigator } from "@react-navigation/stack";

import { LogoutButton } from "../../../../../features/auth/log-out/ui/logout-button.tsx";
import { FollowedPrayerDetailsScreen } from "../../../../../pages/main/followed/followed-prayer-details-screen.tsx";
import { FollowedPrayersScreen } from "../../../../../pages/main/followed/followed-prayers-screen.tsx";
import { mainHeaderStyles } from "../../../../utils/header-styles.ts";
import { FollowedStackParamList } from "../types/types.ts";

const FollowedStack = createStackNavigator<FollowedStackParamList>();

export const FollowedStackScreen = () => (
  <FollowedStack.Navigator>
    <FollowedStack.Screen
      name="FollowedPrayersScreen"
      component={FollowedPrayersScreen}
      options={{
        ...mainHeaderStyles,
        headerTitle: "Followed",
        headerRight: () => <LogoutButton />,
      }}
    />
    <FollowedStack.Screen
      name="FollowedPrayerDetailsScreen"
      component={FollowedPrayerDetailsScreen}
      options={{ title: "Desk Details" }}
    />
  </FollowedStack.Navigator>
);
