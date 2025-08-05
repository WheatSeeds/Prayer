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
  deletedAt: string;
};

export interface CreatePrayerDto {
  title: string;
  description: string;
}
