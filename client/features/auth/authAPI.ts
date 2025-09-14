// api/auth.ts
import axios from "axios";
import * as Keychain from "react-native-keychain";
import { store } from "../../app/store";
import { setOtpRequired,setLoading, setToken, setUserId, setError } from "./authSlice";


  
const API_URL = "http://localhost:3000/api"; // ton backend

export const login = async (email: string, password: string) => {
  try {
    store.dispatch(setLoading(true));
    const response = await axios.post(`${API_URL}/login`, { email, password });
    const { token } = response.data;

    // Stockage sécurisé du token
    await Keychain.setGenericPassword("user", token);

    // Mise à jour Redux
    store.dispatch(setToken(token));
    // store.dispatch(setUser(user));
    store.dispatch(setError(null));
  } catch (error: any) {
    store.dispatch(setError(error.response?.data?.message || "Erreur login"));
  } finally {
    store.dispatch(setLoading(false));
  }
};




export const register = async (userName: string, email: string, password: string) => {
  try 
  {
    store.dispatch(setLoading(true));
    const response = await axios.post(`${API_URL}/register`, { userName, email, password});
    const { userId, otpRequired } = response.data;

    // Mise à jour Redux
    store.dispatch(setUserId(userId));
    store.dispatch(setOtpRequired(otpRequired));
    store.dispatch(setError(null));
  } catch (error: any) {
    store.dispatch(setError(error.response?.data?.error || "Une erreur est survenue"));
    store.dispatch(setLoading(false));
  } finally {
    store.dispatch(setLoading(false));
  }
};



export const otpRequired = async (userId: number, twoFactorCode: string) => {
    try
    {
        store.dispatch(setLoading(true));
        const response = await axios.post(`${API_URL}/otp-required`, { userId, twoFactorCode});
        const { token } = response.data;

        // Stockage sécurisé du token
        await Keychain.setGenericPassword("token", token);
        // Mise à jour Redux
        store.dispatch(setToken(token));
    } catch (error: any) {
        console.log("rrereuur   "+error.response?.data?.error);
        store.dispatch(setError(error.response?.data?.error || "Une erreur est survenue"));
        store.dispatch(setLoading(false));
    } finally {
        store.dispatch(setLoading(false));
    }
};


// api/auth.ts
export const verifyToken = async (token: string) => {
  try {
    const response = await axios.get(`${API_URL}/verify-token`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.valid; // true ou false
  } catch (err) {
    return false;
  }
};



export const loadTokenFromKeychain = async () => {
  const credentials = await Keychain.getGenericPassword();
  if (credentials) {
    store.dispatch(setToken(credentials.password));
  }
};
