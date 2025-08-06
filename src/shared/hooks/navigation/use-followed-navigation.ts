import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { FollowedStackParamList } from "../../lib/routing/main-stack/types/types.ts";

export const useFollowedNavigation = () =>
  useNavigation<StackNavigationProp<FollowedStackParamList>>();
