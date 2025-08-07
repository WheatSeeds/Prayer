import { configureStore } from "@reduxjs/toolkit";

import { columnsApi } from "../entities/column/api/api.ts";
import { commentsApi } from "../entities/comments/api/api.ts";
import { desksApi } from "../entities/desk/api/api";
import { prayersApi } from "../entities/prayer/api/api.ts";
import authReducer from "../features/auth/api/slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [desksApi.reducerPath]: desksApi.reducer,
    [columnsApi.reducerPath]: columnsApi.reducer,
    [prayersApi.reducerPath]: prayersApi.reducer,
    [commentsApi.reducerPath]: commentsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(desksApi.middleware)
      .concat(columnsApi.middleware)
      .concat(prayersApi.middleware)
      .concat(commentsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
