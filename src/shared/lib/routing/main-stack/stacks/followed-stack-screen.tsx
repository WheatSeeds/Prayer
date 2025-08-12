import { LogoutButton } from "@features/auth/log-out/ui/logout-button";
import { FollowedPrayerDetailsScreen } from "@pages/main/followed/followed-prayer-details-screen";
import { FollowedPrayersScreen } from "@pages/main/followed/followed-prayers-screen";
import { createStackNavigator } from "@react-navigation/stack";

import { mainHeaderStyles } from "../../../../utils/header-styles";
import { FollowedStackParamList } from "../types/types";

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
