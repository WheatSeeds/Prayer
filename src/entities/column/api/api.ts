import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { CreatePrayerDto, Prayer } from "../../prayer/types/types.ts";
import { Column, CreateColumnDto } from "../types/types.ts";

export const columnsApi = createApi({
  reducerPath: "columnsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://internship-prayer.purrweb.net",
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getColumnById: builder.query<Column, number>({
      query: (columnId) => `/columns/${columnId}`,
    }),

    deleteColumn: builder.mutation<void, number>({
      query: (columnId) => ({
        url: `/columns/${columnId}`,
        method: "DELETE",
      }),
    }),

    createColumn: builder.mutation<Column, CreateColumnDto>({
      query: (body) => ({
        url: "/columns",
        method: "POST",
        body,
      }),
    }),

    getPrayersByColumnId: builder.query<Prayer[], number>({
      query: (columnId) => `/columns/${columnId}/prayers`,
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
    }),
  }),
});

export const {
  useGetColumnByIdQuery,
  useDeleteColumnMutation,
  useCreateColumnMutation,
  useGetPrayersByColumnIdQuery,
  useCreatePrayerInColumnMutation,
} = columnsApi;
