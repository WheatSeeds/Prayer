import SvgMyDesk from "../../../assets/icons/components/my-desk";
import SvgSubscribers from "../../../assets/icons/components/subscribers";
import SvgUsersDesks from "../../../assets/icons/components/users-desks";
import { FollowedStackScreen } from "../../../lib/routing/main-stack/stacks/followed-stack-screen";
import { MyDeskStackScreen } from "../../../lib/routing/main-stack/stacks/my-desk-stack-screen";
import { UsersStackScreen } from "../../../lib/routing/main-stack/stacks/users-stack-screen";
import { TabsConfig } from "../types/types";

export const tabsConfig: TabsConfig[] = [
  {
    name: "MyDesk",
    component: MyDeskStackScreen,
    label: "My desk",
    Icon: SvgMyDesk,
  },
  {
    name: "UsersDesk",
    component: UsersStackScreen,
    label: "Users desks",
    Icon: SvgUsersDesks,
  },
  {
    name: "Followed",
    component: FollowedStackScreen,
    label: "Followed",
    Icon: SvgSubscribers,
  },
];
