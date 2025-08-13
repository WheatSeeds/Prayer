import { API_URL } from "@env";
import { getToken } from "@features/auth/api/auth-token";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { ColumnsResponse } from "../../column/types/types";
import { Desk, DeskListResponse } from "../types/types";

export const desksApi = createApi({
  reducerPath: "desksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers) => {
      const token = await getToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getColumnsByDeskId: builder.query<
      ColumnsResponse,
      { deskId: number; limit: number; afterCursor?: string }
    >({
      query: ({ deskId, limit, afterCursor }) => {
        const params = new URLSearchParams({ limit: String(limit) });
        if (afterCursor) params.append("afterCursor", afterCursor);

        return {
          url: `/desks/${deskId}/columns?${params.toString()}`,
          method: "GET",
        };
      },
    }),
    getDesks: builder.query<
      DeskListResponse,
      { limit: number; afterCursor?: string }
    >({
      query: ({ limit, afterCursor }) => {
        const params = new URLSearchParams({ limit: String(limit) });
        if (afterCursor) params.append("afterCursor", afterCursor);

        return {
          url: `/desks?${params.toString()}`,
          method: "GET",
        };
      },
    }),
    getMyDesk: builder.query<Desk, void>({
      query: () => ({
        url: "/desks/my",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetColumnsByDeskIdQuery,
  useGetMyDeskQuery,
  useGetDesksQuery,
} = desksApi;
