import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../app/services/api";
import { CreateCommentRequest, Comment } from "./commentTypes";  // import du type
import { postApi } from "../posts/postApi"; 

export const commentApi = createApi({
  reducerPath: "commentApi",
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes: ["Comments"],

  endpoints: (builder) => ({
    getComments: builder.query<Comment[], number>({
      query: (postId) => ({ url: `comments/post/${postId}`, method: "GET" }),
       providesTags: (result, error, postId) =>
        result
          ? [
              ...result.map(({ id }: any) => ({ type: "Comments" as const, id })),
              { type: "Comments", id: `LIST-${postId}` },
            ]
          : [{ type: "Comments", id: `LIST-${postId}` }],
    }),

    getCommentById: builder.query<Comment, number>({
      query: (parentId) => ({ url: `comments/${parentId}`, method: "GET" }),
       providesTags: (result, error, parentId) => [{ type: "Comments", parentId }],
    }),

    // getCommentsByParentId: builder.query<Comment, number>({
    //   query: (id) => ({ url: `comments/${id}`, method: "GET" }),
    //   providesTags: (result, error, id) => [{ type: "Comments", id }],
    // }),

    createComment: builder.mutation<Comment, CreateCommentRequest>({
        query: ({ postId, content, parentId }) => ({
            url: "comments",
            method: "POST",
            data: { postId, content, parentId },
        }),
        // invalidatesTags: (result, error, { id }) => [{ type: "Comments", id }],
        invalidatesTags: (result, error, { postId, parentId }) => {
            const tags = [{ type: "Comments"  as const, id: `LIST-${postId}` }];
            if (parentId) tags.push({ type: "Comments"  as const, id: `COMMENT-${parentId}` });
            return tags;
        },
        //Optimistic update
        async onQueryStarted({ postId, content, parentId }, { dispatch, queryFulfilled }) {
            
            const tempId = Date.now() + Math.random(); // ID temporaire unique
            // s'il s'agit d'une réponse
            if(parentId)
            {
                const patchCommentsReplies = dispatch(
                    commentApi.util.updateQueryData("getCommentById", parentId, (draft: Comment) => {
                        draft.replies?.push({
                            id: tempId,
                            like: [{isLike: false}],
                            postId,
                            content,
                            parentId,
                            userId: 0,
                            user: { userName: "You", profilePicture: "" },
                            createdAt: new Date().toISOString(),
                            _count: { like: 0 },
                        });
                    })
                );

                try
                {
                    // attendre la fin de la requête
                    const { data: newComment } = await queryFulfilled;
                    // Optimistic update côté post : incrémenter compteur
                    const patchPosts = dispatch(
                        postApi.util.updateQueryData('getPosts', undefined, (draft) => {
                            const post = draft.find(p => p.id === postId);
                            if (post) post._count.comment += 1;
                        })
                    );

                    // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                    dispatch(
                        commentApi.util.updateQueryData("getCommentById", parentId, (draft: Comment) => {
                            const index = draft.replies?.findIndex(c => c.id === tempId)
                            if (index !== -1 && index !== undefined  && draft.replies)
                                 draft.replies[index] = newComment;
                        })
                    );

                    //Optimistic commentaire parent:incrémenter compteur
                    dispatch(
                        commentApi.util.updateQueryData("getComments",postId,  (draft: Comment[]) => {
                            const index = draft.find(c => c.id === parentId);
                            if (index) index._count.replies += 1;
                        })
                    );
                } catch {
                    patchCommentsReplies.undo();
                }

            }
            else
            {
                const patchComments = dispatch(
                    commentApi.util.updateQueryData("getComments", postId, (draft: Comment[]) => {
                        return [
                            {
                                id: tempId,           // number pour correspondre à Comment.id
                                postId,
                                like: [{isLike: false}], // par défaut pas liké
                                content,
                                parentId,
                                userId: 0,                // temporaire, ou ton ID local
                                user: { 
                                    userName: "You",
                                    profilePicture: "",     // obligatoire selon User
                                },
                                replies: [],              // tableau vide
                                createdAt: new Date().toISOString(),
                                _count: { like: 0, replies: 0 }            // champ custom pour l'UI
                            },
                            ...draft
                        ];
                    })
                );
                       

                try {
                    // attendre la fin de la requête
                    const { data: newComment } = await queryFulfilled;
                    // Optimistic update côté post : incrémenter compteur
                    const patchPosts = dispatch(
                        postApi.util.updateQueryData('getPosts', undefined, (draft) => {
                            const post = draft.find(p => p.id === postId);
                            if (post) post._count.comment += 1;
                        })
                    );

                
                    // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                    dispatch(
                        commentApi.util.updateQueryData("getComments", postId, (draft: Comment[]) => {
                            const index = draft.findIndex(c => c.id === tempId);
                            if (index !== -1) draft[index] = newComment;
                        })
                    );

                } catch {
                    // rollback si erreur
                // patchComments.undo();
                // patchPosts.undo();
                }
            }
        },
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
  useGetCommentByIdQuery,
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentApi;
