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
        async onQueryStarted({ postId, parentId, commentId, isLike, isPost, isComment, isReplay}, { dispatch, queryFulfilled }) {
            
            if(isPost)
            {
                const patchPosts = dispatch(
                    postApi.util.updateQueryData('getPosts', undefined, (draft) => {
                        const post = draft.find(p => p.id === postId);
                        if (post)
                        {
                            if(isLike) post._count.like += 1; 
                            else post._count.like -= 1;
                            if (post.like.length > 0) post.like[0].isLike = isLike
                            else post.like.push({isLike:isLike})

                            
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


            if(isComment && postId && !isReplay)
            {
                // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                const patchComments = dispatch(
                    commentApi.util.updateQueryData("getComments", postId, (draft: Comment[]) => {
                        const comment = draft.find(c => c.id === commentId);
                        if (comment)
                        {
                            if(isLike) comment._count.like += 1; 
                            else comment._count.like -= 1;
                            if (comment.like.length > 0) comment.like[0].isLike = isLike
                            else comment.like.push({isLike:isLike})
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


            if(isReplay && parentId)
            {
                // Remplacer le commentaire temporaire par celui renvoyé par le serveur
                const patchComments = dispatch(
                    commentApi.util.updateQueryData("getCommentById", parentId, (draft: Comment) => {
                        if (draft.id === commentId) {
                            // draft.like[0].isLike = isLike;
                            if (isLike)  draft._count.like += 1;
                            else draft._count.like -= 1;
                            if (draft.like.length > 0) draft.like[0].isLike = isLike
                            else draft.like.push({isLike:isLike});

                        }
                        else
                        {
                            const index = draft.replies?.findIndex(c => c.id === commentId)
                            if (index !== -1 && index !== undefined  && draft.replies)
                            {
                                if(isLike) draft.replies[index]._count.like += 1; 
                                else draft.replies[index]._count.like -= 1;

                                if (draft.replies[index].like.length > 0) draft.replies[index].like[0].isLike = isLike
                                else draft.replies[index].like.push({isLike: isLike})

                            }
                        }
                    })
                );

                // const patchComments1 = dispatch(
                //     commentApi.util.updateQueryData("getCommentById", commentId, (draft: Comment) => {
                //         if (draft.id === commentId) {
                //             draft.isLike = isLike;
                //             if (isLike)  draft._count.like += 1;
                //             else draft._count.like -= 1;
                //         }
                //     })
                // );


                try
                {
                    const { data: newPost} = await queryFulfilled;
                } catch {
                    patchComments.undo();
                    // patchComments1.undo();
                }
            }
        },
    }),
  }),
});

export const {
  useCreateLikeMutation
} = likeApi;
