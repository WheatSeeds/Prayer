import { API_URL } from "@env";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { CreatePrayerDto, Prayer } from "../../prayer/types/types";
import { Column } from "../types/types";

export const columnsApi = createApi({
  reducerPath: "columnsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Columns", "Prayers"],
  endpoints: (builder) => ({
    getColumnById: builder.query<Column, number>({
      query: (columnId) => `/columns/${columnId}`,
      providesTags: (result, error, columnId) => [
        { type: "Columns", id: columnId },
      ],
    }),

    getPrayersByColumnId: builder.query<Prayer[], number>({
      query: (columnId) => `/columns/${columnId}/prayers`,
      providesTags: (result, error, columnId) =>
        result
          ? [
              ...result.map((prayer) => ({
                type: "Prayers" as const,
                id: prayer.id,
              })),
              { type: "Columns", id: columnId },
            ]
          : [{ type: "Columns", id: columnId }],
    }),

    createPrayerInColumn: builder.mutation<
      Prayer,
      { columnId: number; data: CreatePrayerDto }
    >({
      query: ({ columnId, data }) => ({
        url: `/columns/${columnId}/prayers`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: (result, error, { columnId }) => [
        { type: "Columns", id: columnId },
      ],
    }),
    deletePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({ url: `/prayers/${prayerId}`, method: "DELETE" }),
      invalidatesTags: ["Prayers"],
    }),
  }),
});

export const {
  useGetColumnByIdQuery,
  useGetPrayersByColumnIdQuery,
  useCreatePrayerInColumnMutation,
  useDeletePrayerMutation,
} = columnsApi;
