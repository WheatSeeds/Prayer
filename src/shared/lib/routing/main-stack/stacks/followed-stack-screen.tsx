import { LogoutButton } from "@features/auth/log-out/ui/logout-button";
import { FollowedPrayerDetailsScreen } from "@pages/main/followed/followed-prayer-details-screen";
import { FollowedPrayersScreen } from "@pages/main/followed/followed-prayers-screen";
import { createStackNavigator } from "@react-navigation/stack";
import {
  headerStyles,
  mainHeaderStyles,
  secondaryHeaderStyles,
} from "@shared/utils/header-styles";
import { screenStyles } from "@shared/utils/screen-styles";
import { View } from "react-native";

import { FollowedStackParamList } from "../types/types";

const FollowedStack = createStackNavigator<FollowedStackParamList>();

export const FollowedStackScreen = () => (
  <FollowedStack.Navigator
    screenOptions={{
      cardStyle: { ...screenStyles.root },
    }}
  >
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
      options={({ route }) => ({
        title: `${route.params.headerTitle}`,
        ...secondaryHeaderStyles,
        headerRight: () => <View style={headerStyles.rightContent} />,
      })}
    />
  </FollowedStack.Navigator>
);
