import axios from "axios";
import * as Keychain from "react-native-keychain";


type LoginRegister =
  | { twoFactorRequired: true; userId: number }
  | { token: string; user: any }
  | { error: string };

type LoginResponse = { token: string; };

type verfy2factor = 
  | {  userId: number }
  | { error: string }

const API_URL = "http://localhost:3000"; // ton backend

export const handleLogin = async (userData: any): Promise<LoginResponse> => {
  try {

    const response = await axios.post(`${API_URL}/api/login`, userData, {
      headers: { "Content-Type": "application/json" },
    });
    await Keychain.setGenericPassword("token", response.data.token);
    return  response.data;
  } catch (err) {
    console.error("Erreur registration: "+ err);
    throw err;
  }
};

// export const handleRegister = async (userData: any): Promise<LoginRegister> => {
//   try {

//     const response = await axios.post(`${API_URL}/api/register`, userData, {
//       headers: { "Content-Type": "application/json" },
//     });
//     return  response.data;
//   } catch (err: any) {
//     if (axios.isAxiosError(err) && err.response) {
//       return { error: err.response.data.error };
//     }
//     return { error: "Une erreur est survenue" };
//   }
// };


export const handleVerify2factor = async (verfy2factorData: any): Promise<verfy2factor> => {
  try {
    const response = await axios.post(`${API_URL}/api/2fa/verify`, verfy2factorData, {
      headers: { "Content-Type": "application/json" },
    });
    await Keychain.setGenericPassword("token", response.data.token);
    return  response.data;
  } catch (err: any) {
        
     if (axios.isAxiosError(err) && err.response) {
      return { error: err.response.data.message };
     }
    return { error: "Une erreur est survenue" };

  }
};
