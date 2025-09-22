// features/postSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CreateCommentRequest } from './commentTypes'

interface CommentState {
  lastCreatedComment?: CreateCommentRequest;
}

const initialState: CommentState = {};
const commentSlice = createSlice({
  name: "comment",
  initialState,
  reducers: {
    setLastCreatedComment: (state, action: PayloadAction<CreateCommentRequest>) => {
      state.lastCreatedComment = action.payload;
    },
  },
});

export const { setLastCreatedComment } = commentSlice.actions;
export default commentSlice.reducer;
