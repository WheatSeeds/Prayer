import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import {
  Comment,
  CommentListResponse,
  CreateCommentDto,
} from "../types/types.ts";

export const commentsApi = createApi({
  reducerPath: "commentsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://internship-prayer.purrweb.net",
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getPrayerComments: builder.query<
      CommentListResponse,
      { prayerId: number; limit: number; afterCursor?: string }
    >({
      query: ({ prayerId, limit, afterCursor }) => {
        const params = new URLSearchParams({ limit: String(limit) });
        if (afterCursor) params.append("afterCursor", afterCursor);

        return {
          url: `/prayers/${prayerId}/comments?${params.toString()}`,
          method: "GET",
        };
      },
    }),

    createPrayerComment: builder.mutation<
      Comment,
      { prayerId: number; data: CreateCommentDto }
    >({
      query: ({ prayerId, data }) => ({
        url: `/prayers/${prayerId}/comments`,
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useGetPrayerCommentsQuery, useCreatePrayerCommentMutation } =
  commentsApi;
