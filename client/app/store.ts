import { configureStore } from '@reduxjs/toolkit';
import { userApi } from './services/homeApi';
import authReducer from "../features/auth/authSlice";
import { postApi } from '../features/posts/postApi';
  


export const store = configureStore({
  reducer: {
    auth: authReducer,
    [userApi.reducerPath]: userApi.reducer,
    [postApi.reducerPath]: postApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userApi.middleware)
      .concat(postApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
