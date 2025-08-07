export type Comment = {
  id: number;
  body: string;
  prayerId: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export type CommentListResponse = {
  data: Comment[];
  cursor: {
    afterCursor: string;
    beforeCursor: string;
  };
};

export type CreateCommentDto = {
  body: string;
};
