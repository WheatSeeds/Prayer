import { createStackNavigator } from "@react-navigation/stack";
import React from "react";

import { Tabbar } from "../../../ui/tabbar/ui/tabbar.tsx";
const Stack = createStackNavigator();
const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabbar" component={Tabbar} />
    </Stack.Navigator>
  );
};

export default MainStack;
