import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";

import { COLORS } from "../../../shared/assets/styles/colors";
import { tabsConfig } from "../model/tabs-config.ts";
import { tabBarOptions } from "../types/types.ts";
import { TabLabel } from "./tab-label/ui/tab-label.tsx";

const Tab = createBottomTabNavigator();

export const Tabbar = () => (
  <Tab.Navigator screenOptions={tabBarOptions}>
    {tabsConfig.map(({ name, component, label, Icon }) => (
      <Tab.Screen
        key={name}
        name={name}
        component={component}
        options={{
          tabBarLabel: ({ focused }) => (
            <TabLabel label={label} focused={focused} />
          ),
          tabBarIcon: ({ focused }) => (
            <Icon
              fill={focused ? COLORS.GRAYSCALE_800 : COLORS.GRAYSCALE_600}
            />
          ),
        }}
      />
    ))}
  </Tab.Navigator>
);
