export type MyDeskStackParamList = {
  MyDeskColumns: undefined;
  MyDeskPrayersScreen: { columnId: number; headerTitle?: string };
  MyDeskPrayerDetailsScreen: { prayerId: number; headerTitle?: string };
};

export type FollowedStackParamList = {
  FollowedPrayersScreen: undefined;
  FollowedPrayerDetailsScreen: { prayerId: number; headerTitle?: string };
};

export type UsersStackParamList = {
  UsersDeskScreen: undefined;
  UsersColumnsScreen: { deskId: number; headerTitle?: string };
  UsersPrayersScreen: { columnId: number; headerTitle?: string };
  UsersPrayerDetailsScreen: { prayerId: number; headerTitle?: string };
};

export type RegistrationStackParamList = {
  GetStartedScreen: undefined;
};
