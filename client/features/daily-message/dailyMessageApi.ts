import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../app/services/api";
import { DailyMessage, CreateDailyMessage } from "./dailyMessageTypes";  // import du type

export const dailyMessageApi = createApi({
  reducerPath: "dailyMessageApi",
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes: ["DailyMessages"],

  endpoints: (builder) => ({
    getDailyMessages: builder.query<DailyMessage[], void>({
      query: () => ({ url: `daily-messages`, method: "GET" }),
       providesTags: (result, error) =>
        result
        ? [
            // Tague chaque message individuellement
            ...result.map(({ id }) => ({ type: "DailyMessages" as const, id })),
            // Tag global de la liste complète
            { type: "DailyMessages" as const, id: "LIST" },
            ]
        : [
            // Si la liste est vide, on tague quand même la liste globale
            { type: "DailyMessages" as const, id: "LIST" },
            ],
    }),

    getDailyMessageById: builder.query<DailyMessage, number>({
      query: (id) => ({ url: `daily-messages/${id}`, method: "GET" }),
       providesTags: (result, error, id) => [{ type: "DailyMessages", id }],
    }),

    createDailyMessage: builder.mutation<DailyMessage, CreateDailyMessage>({
        query: ({  dateSend, content }) => ({
            url: "daily-messages",
            method: "POST",
            data: { dateSend, content },
        }),
        invalidatesTags: (result, error, arg) => [{ type: "DailyMessages", id: "LIST" }],
    }),

    updateDailyMessage: builder.mutation<DailyMessage, { id: string; data: Partial<CreateDailyMessage> }>({
      query: ({ id, data }) => ({
        url: `daily-messages/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "DailyMessages", id }],
    }),

    deleteDailyMessage: builder.mutation<{ success: boolean; id: string }, string>({
      query: (id) => ({ url: `daily-messages/${id}`, method: "DELETE" }),
      invalidatesTags: ["DailyMessages"],
    }),
  }),
});

export const {
  useGetDailyMessagesQuery,
  useGetDailyMessageByIdQuery,
  useCreateDailyMessageMutation,
  useUpdateDailyMessageMutation,
  useDeleteDailyMessageMutation,
} = dailyMessageApi;
