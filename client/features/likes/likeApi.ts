import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../app/services/api";
import { commentApi } from "../comments/commentApi";  // import du type
import { Like } from "./likeTypes";  
import { Comment } from "../comments/commentTypes";  // import du type
import { postApi } from "../posts/postApi"; 

export const likeApi = createApi({
  reducerPath: "likeApi",
  baseQuery: axiosBaseQuery({ baseUrl: 'http://localhost:3000/api/' }),
  tagTypes: ["Likes"],

  endpoints: (builder) => ({

    createLike: builder.mutation<Like, Like>({
        query: ({ postId, commentId, isLike, isPost, isComment}) => ({
            url: "likes",
            method: "POST",
            data: { postId, commentId, isLike,  isPost, isComment},
        }),
        //Optimistic update
        async onQueryStarted({ postId, commentId, isLike, isPost, isComment, isReplay}, { dispatch, queryFulfilled }) {
            if(isPost)
            {
                const patchPosts = dispatch(
                    postApi.util.updateQueryData('getPosts', undefined, (draft) => {
                        const post = draft.find(p => p.id === postId);
                        if (post)
                        {
                            post.isLike = isLike
                            if(isLike) post._count.like += 1; 
                            else post._count.like -= 1;
                        } 
                    })
                );

                try
                {
                    const { data: newPost} = await queryFulfilled;
                } catch {
                    patchPosts.undo();
                }
            }


            if(isComment && postId)
            {
                    // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                const patchComments = dispatch(
                    commentApi.util.updateQueryData("getComments", postId, (draft: Comment[]) => {
                        const comment = draft.find(c => c.id === commentId);
                        if (comment)
                        {
                            comment.isLike = isLike
                            if(isLike) comment._count.like += 1; 
                            else comment._count.like -= 1;
                        } 
                    })
                );
                    

                try {
                    // attendre la fin de la requête
                    const { data: newComment } = await queryFulfilled;
                } catch {
                // rollback si erreur
                    patchComments.undo();
                }
            }


            if(isReplay && commentId)
            {
                // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                const patchComments = dispatch(
                    commentApi.util.updateQueryData("getCommentById", commentId, (draft: Comment) => {
                        const index = draft.replies?.findIndex(c => c.id === commentId)
                        if (index !== -1 && index !== undefined  && draft.replies)
                        {
                            draft.replies[index].isLike = isLike
                            if(isLike) draft.replies[index]._count.like += 1; 
                            else draft.replies[index]._count.like -= 1;
                        }
                    })
                );

                    const patchComments1 = dispatch(
                    commentApi.util.updateQueryData("getCommentById", commentId, (draft: Comment) => {
                        if (draft.id === commentId) {
                            draft.isLike = isLike;
                            if (isLike)  draft._count.like += 1;
                            else draft._count.like -= 1;
                        }
                    })
                );


                try
                {
                    const { data: newPost} = await queryFulfilled;
                } catch {
                    patchComments.undo();
                    patchComments1.undo();
                }
            }
        },
    }),
  }),
});

export const {
  useCreateLikeMutation
} = likeApi;
