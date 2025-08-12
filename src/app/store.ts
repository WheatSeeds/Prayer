import { columnsApi } from "@entities/column/api/api";
import { commentsApi } from "@entities/comments/api/api";
import { desksApi } from "@entities/desk/api/api";
import { prayersApi } from "@entities/prayer/api/api";
import authReducer from "@features/auth/api/slice";
import { configureStore } from "@reduxjs/toolkit";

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
