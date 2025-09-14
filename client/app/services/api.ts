import { createApi, BaseQueryFn } from '@reduxjs/toolkit/query/react';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { defaultUrl } from "./apiConfig"

// BaseQuery Axios
export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' }
  ): BaseQueryFn<{ url: string; method?: AxiosRequestConfig['method']; data?: any }, unknown, unknown> =>
  async ({ url, method = 'GET', data }) => {
    try {
      const result = await axios({ 
        url: baseUrl + url, 
        method, 
        data,
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data,
        },
      };
    }
  };


