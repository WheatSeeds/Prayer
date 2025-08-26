import { API_URL } from "@env";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { Comment, CommentListResponse, CreateCommentDto } from "../types/types";

export const commentsApi = createApi({
  reducerPath: "commentsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Comments"],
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
      providesTags: (result, error, { prayerId }) => [
        { type: "Comments", id: prayerId },
      ],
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
      invalidatesTags: (result, error, { prayerId }) => [
        { type: "Comments", id: prayerId },
      ],
    }),
  }),
});

export const { useGetPrayerCommentsQuery, useCreatePrayerCommentMutation } =
  commentsApi;
