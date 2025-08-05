import { FollowedStackScreen } from "../../../pages/main/followed-stack-screen.tsx";
import { MyDeskStackScreen } from "../../../pages/main/my-desk-stack-screen.tsx";
import { UsersStackScreen } from "../../../pages/main/users-stack-screen.tsx";
import SvgMyDesk from "../../../shared/assets/icons/components/my-desk.tsx";
import SvgSubscribers from "../../../shared/assets/icons/components/subscribers.tsx";
import SvgUsersDesks from "../../../shared/assets/icons/components/users-desks.tsx";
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
