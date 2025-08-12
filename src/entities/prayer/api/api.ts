import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { Prayer } from "../types/types.ts";

export const prayersApi = createApi({
  reducerPath: "prayersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://internship-prayer.purrweb.net",
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getSubscribedPrayers: builder.query<Prayer[], void>({
      query: () => "/subscribed-prayers",
    }),

    getPrayerById: builder.query<Prayer, number>({
      query: (prayerId) => `/prayers/${prayerId}`,
    }),
    subscribePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/subscribe`,
        method: "POST",
      }),
    }),
    unsubscribePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/subscribe`,
        method: "DELETE",
      }),
    }),
    completePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/complete`,
        method: "POST",
      }),
    }),
    uncompletePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/complete`,
        method: "DELETE",
      }),
    }),
    doPrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/do`,
        method: "POST",
      }),
    }),
    deletePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetSubscribedPrayersQuery,
  useGetPrayerByIdQuery,
  useSubscribePrayerMutation,
  useUnsubscribePrayerMutation,
  useCompletePrayerMutation,
  useUncompletePrayerMutation,
  useDoPrayerMutation,
  useDeletePrayerMutation,
} = prayersApi;
