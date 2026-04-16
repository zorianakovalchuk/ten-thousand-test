import { configureStore } from "@reduxjs/toolkit";
import { formBuilderSlice } from "./features/forms/formBuilderSlice";
import { submissionUiSlice } from "./features/forms/submissionUiSlice";
import { graphqlApi } from "./store/graphqlApi";

export const store = configureStore({
  reducer: {
    [graphqlApi.reducerPath]: graphqlApi.reducer,
    [formBuilderSlice.name]: formBuilderSlice.reducer,
    [submissionUiSlice.name]: submissionUiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(graphqlApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
