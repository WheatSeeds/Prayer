import SvgMyDesk from "../../../assets/icons/components/my-desk.tsx";
import SvgSubscribers from "../../../assets/icons/components/subscribers.tsx";
import SvgUsersDesks from "../../../assets/icons/components/users-desks.tsx";
import { FollowedStackScreen } from "../../../lib/routing/main-stack/stacks/followed-stack-screen.tsx";
import { MyDeskStackScreen } from "../../../lib/routing/main-stack/stacks/my-desk-stack-screen.tsx";
import { UsersStackScreen } from "../../../lib/routing/main-stack/stacks/users-stack-screen.tsx";
import { TabsConfig } from "../types/types.ts";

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
