import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/api/slice";
import { columnsApi } from "../features/column/api/api.ts";
import { commentsApi } from "../features/comment/api/api.ts";
import { desksApi } from "../features/desk/api/api";
import { prayersApi } from "../features/prayer/api/api.ts";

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
