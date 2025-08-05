export type Desk = {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type DeskListResponse = {
  data: Desk[];
  cursor: {
    afterCursor: string;
    beforeCursor: string;
  };
};
