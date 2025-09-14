// features/postSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { newPost } from './postTypes'

interface PostState {
  lastCreatedPost?: newPost;
}

const initialState: PostState = {};
const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setLastCreatedPost: (state, action: PayloadAction<newPost>) => {
      state.lastCreatedPost = action.payload;
    },
  },
});

export const { setLastCreatedPost } = postSlice.actions;
export default postSlice.reducer;
