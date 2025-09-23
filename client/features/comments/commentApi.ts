import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../app/services/api";
import { CreateCommentRequest, Comment } from "./commentTypes";  // import du type

export const commentApi = createApi({
  reducerPath: "commentApi",
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes: ["Comments"],

  endpoints: (builder) => ({
    getComments: builder.query<Comment[], number>({
      query: (postId) => ({ url: `comments/${postId}`, method: "GET" }),
      providesTags: ["Comments"],
    }),
    getComment: builder.query<Comment, number>({
      query: (id) => ({ url: `comments/${id}`, method: "GET" }),
      providesTags: (result, error, id) => [{ type: "Comments", id }],
    }),
    createComment: builder.mutation<CreateCommentRequest, CreateCommentRequest>({
      query: (formData) => ({
        url: "comments",
        method: "POST",
        data: formData
      }),
      invalidatesTags: ["Comments"],
    }),
    updateComment: builder.mutation<CreateCommentRequest, { id: string; data: Partial<CreateCommentRequest> }>({
      query: ({ id, data }) => ({
        url: `comments/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Comments", id }],
    }),
    deleteComment: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({ url: `comments/${id}`, method: "DELETE" }),
      invalidatesTags: ["Comments"],
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useGetCommentQuery,
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentApi;
