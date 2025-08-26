import { API_URL } from "@env";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { Prayer } from "../types/types";

export const prayersApi = createApi({
  reducerPath: "prayersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: async (headers) => {
      const token = await AsyncStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Prayers", "SubscribedPrayers"],
  endpoints: (builder) => ({
    getSubscribedPrayers: builder.query<Prayer[], void>({
      query: () => "/subscribed-prayers",
      providesTags: (result) =>
        result
          ? [{ type: "SubscribedPrayers", id: "LIST" }]
          : [{ type: "SubscribedPrayers", id: "LIST" }],
    }),

    getPrayerById: builder.query<Prayer, number>({
      query: (prayerId) => `/prayers/${prayerId}`,
      providesTags: (result, error, prayerId) => [
        { type: "Prayers", id: prayerId },
      ],
    }),

    subscribePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/subscribe`,
        method: "POST",
      }),
      invalidatesTags: [{ type: "SubscribedPrayers", id: "LIST" }],
    }),

    unsubscribePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/subscribe`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "SubscribedPrayers", id: "LIST" }],
    }),

    completePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/complete`,
        method: "POST",
      }),
      invalidatesTags: (result, error, prayerId) => [
        { type: "Prayers", id: prayerId },
      ],
    }),

    uncompletePrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/complete`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, prayerId) => [
        { type: "Prayers", id: prayerId },
      ],
    }),

    doPrayer: builder.mutation<Prayer, number>({
      query: (prayerId) => ({
        url: `/prayers/${prayerId}/do`,
        method: "POST",
      }),
      invalidatesTags: (result, error, prayerId) => [
        { type: "Prayers", id: prayerId },
      ],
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
} = prayersApi;
