import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../app/services/api";
import { newPost, getPost } from "./postTypes";  // import du type

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes: ["Posts"],

  endpoints: (builder) => ({
    getPosts: builder.query<getPost[], void>({
      query: () => ({ url: "posts", method: "GET" }),
      providesTags: ["Posts"],
    }),
    getPost: builder.query<newPost, string>({
      query: (id) => ({ url: `posts/${id}`, method: "GET" }),
      providesTags: (result, error, id) => [{ type: "Posts", id }],
    }),
    createPost: builder.mutation<newPost, FormData>({
      query: (formData) => ({
        url: "posts",
        method: "POST",
        data: formData
      }),
      invalidatesTags: ["Posts"],
    }),
    updatePost: builder.mutation<newPost, { id: string; data: Partial<newPost> }>({
      query: ({ id, data }) => ({
        url: `posts/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Posts", id }],
    }),
    deletePost: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({ url: `posts/${id}`, method: "DELETE" }),
      invalidatesTags: ["Posts"],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = postApi;
