import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { MyDeskStackParamList } from "../../lib/routing/main-stack/types/types.ts";

export const useMyDeskNavigation = () =>
  useNavigation<StackNavigationProp<MyDeskStackParamList>>();
