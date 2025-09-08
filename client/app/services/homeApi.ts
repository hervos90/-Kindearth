
// src/services/userApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './api'; // import baseQuery et type User
import { Home } from '../types/home'; // import baseQuery et type User

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:5000/api/' }),
  tagTypes: ['Users'], // utile pour le cache/invalidation
  endpoints: (builder) => ({
    getUsers: builder.query<Home[], void>({
      query: () => ({ url: 'users', method: 'GET' }),
      providesTags: ['Users'],
    }),
    getUser: builder.query<Home, string>({
      query: (id) => ({ url: `users/${id}`, method: 'GET' }),
      providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),
    createUser: builder.mutation<Home, Partial<Home>>({
      query: (user) => ({ url: 'users', method: 'POST', data: user }),
      invalidatesTags: ['Users'],
    }),
    updateUser: builder.mutation<Home, { id: string; data: Partial<Home> }>({
      query: ({ id, data }) => ({ url: `users/${id}`, method: 'PUT', data }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Users', id }],
    }),
    deleteUser: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({ url: `users/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
