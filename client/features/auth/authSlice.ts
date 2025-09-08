// store/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// interface User {
//   id: string;
//   name: string;
//   email: string;
// }

interface AuthState {
  token: string | null;
  userId: number | null;
  loading: boolean;
  otpRequired: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: null,
  userId: null,
  loading: false,
  otpRequired: true,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
     setOtpRequired: (state, action: PayloadAction<boolean>) => {
      state.otpRequired = action.payload;
    },
    setToken: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload;
    },
    setUserId: (state, action: PayloadAction<number | null>) => {
      state.userId = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload ?? null;
    },
    logout: (state) => {
      state.token = null;
      state.userId = null;
    },
  },
});

export const { setOtpRequired, setLoading, setToken, setUserId, setError, logout } = authSlice.actions;
export default authSlice.reducer;
