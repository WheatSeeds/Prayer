export type Column = {
  id: number;
  title: string;
  description: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type ColumnsResponse = {
  data: Column[];
  cursor: {
    afterCursor: string;
    beforeCursor: string;
  };
};

export interface CreateColumnDto {
  title: string;
  description: string;
}
