import { API_URL } from "@env";
import { getToken } from "@features/auth/api/auth-token";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import {
  Column,
  ColumnsResponse,
  CreateColumnDto,
} from "../../column/types/types";
import { Desk, DeskListResponse } from "../types/types";

export const desksApi = createApi({
  reducerPath: "desksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers) => {
      const token = await getToken();
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Desks", "Columns"],
  endpoints: (builder) => ({
    getColumnsByDeskId: builder.query<
      ColumnsResponse,
      { deskId: number; limit: number; afterCursor?: string }
    >({
      query: ({ deskId, limit, afterCursor }) => {
        const params = new URLSearchParams({ limit: String(limit) });
        if (afterCursor) params.append("afterCursor", afterCursor);

        return `/desks/${deskId}/columns?${params.toString()}`;
      },
      providesTags: (result, error, { deskId }) => [
        { type: "Columns", id: deskId },
      ],
    }),

    createColumn: builder.mutation<Column, CreateColumnDto>({
      query: (body) => ({
        url: "/columns",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Columns"],
    }),

    deleteColumn: builder.mutation<void, number>({
      query: (columnId) => ({
        url: `/columns/${columnId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Columns"],
    }),

    getDesks: builder.query<
      DeskListResponse,
      { limit: number; afterCursor?: string }
    >({
      query: ({ limit, afterCursor }) => {
        const params = new URLSearchParams({ limit: String(limit) });
        if (afterCursor) params.append("afterCursor", afterCursor);

        return `/desks?${params.toString()}`;
      },
      providesTags: ["Desks"],
    }),

    getMyDesk: builder.query<Desk, void>({
      query: () => "/desks/my",
      providesTags: ["Desks"],
    }),
  }),
});

export const {
  useGetColumnsByDeskIdQuery,
  useCreateColumnMutation,
  useDeleteColumnMutation,
  useGetMyDeskQuery,
  useGetDesksQuery,
} = desksApi;
