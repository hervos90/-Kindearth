import axios from "axios";


type LoginResponse =
  | { twoFactorRequired: true; userId: number }
  | { token: string; user: any };

type verfy2factor = 
  | {  userId: number }
  | { error: string }

const API_URL = "http://localhost:3000"; // ton backend

export const handleRegister = async (userData: any): Promise<LoginResponse> => {
  try {

    const response = await axios.post(`${API_URL}/api/register`, userData, {
      headers: { "Content-Type": "application/json" },
    });
    return  response.data;
  } catch (err) {
    console.error("Erreur registration: "+ err);
    throw err;
  }
};


export const handleVerify2factor = async (verfy2factorData: any): Promise<verfy2factor> => {
  try {
    const response = await axios.post(`${API_URL}/api/2fa/verify`, verfy2factorData, {
      headers: { "Content-Type": "application/json" },
    });
    return  response.data;
  } catch (err: any) {
     if (axios.isAxiosError(err) && err.response) {
      return { error: err.response.data.error };
    }
    return { error: "Une erreur est survenue" };
  }
};
