export type MyDeskStackParamList = {
  MyDeskColumns: undefined;
  MyDeskPrayersScreen: { columnId: number };
  MyDeskPrayerDetailsScreen: { prayerId: number };
};

export type FollowedStackParamList = {
  FollowedPrayersScreen: undefined;
  FollowedPrayerDetailsScreen: { prayerId: number };
};

export type UsersStackParamList = {
  UsersDeskScreen: undefined;
  UsersColumnsScreen: { deskId: number };
  UsersPrayersScreen: { columnId: number };
  UsersPrayerDetailsScreen: { prayerId: number };
};
