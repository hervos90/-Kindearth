import { configureStore } from '@reduxjs/toolkit';
import { userApi } from './services/homeApi';
import authReducer from "../features/auth/authSlice";
import { postApi } from '../features/posts/postApi';
import { commentApi } from '../features/comments/commentApi';
import { likeApi } from '../features/likes/likeApi';
import { dailyMessageApi } from '../features/daily-message/dailyMessageApi';


export const store = configureStore({
  reducer: {
    auth: authReducer,
    [userApi.reducerPath]: userApi.reducer,
    [postApi.reducerPath]: postApi.reducer,
    [commentApi.reducerPath]: commentApi.reducer,
    [likeApi.reducerPath]: likeApi.reducer,
    [dailyMessageApi.reducerPath]: dailyMessageApi.reducer,
    
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userApi.middleware)
      .concat(postApi.middleware)
      .concat(commentApi.middleware)
      .concat(likeApi.middleware)
      .concat(dailyMessageApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
