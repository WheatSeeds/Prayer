import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { UsersStackParamList } from "../../lib/routing/main-stack/types/types";

export const useUsersNavigation = () =>
  useNavigation<StackNavigationProp<UsersStackParamList>>();
