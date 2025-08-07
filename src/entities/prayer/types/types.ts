export type PrayerEvent = {
  id: number;
  userId: number;
  prayerId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type Prayer = {
  id: number;
  title: string;
  description: string;
  columnId: number;
  completesCount: number;
  subscribersCount: number;
  myPrayCount: number;
  otherPrayCount: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  lastPrayerEvent?: PrayerEvent | null;
};

export interface CreatePrayerDto {
  title: string;
  description: string;
}
