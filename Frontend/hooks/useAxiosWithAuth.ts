import { useEffect, useRef } from "react";
import { axiosClient } from "../lib/axiosClient";
import { API_URL } from "../lib/config/config";
import useAuthToken from "./useAuthToken";

const useAxiosWithAuth = () => {
  const { token, refreshToken } = useAuthToken();
  const tokenRef = useRef(token);

  useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  useEffect(() => {
    const requestInterceptor = axiosClient.interceptors.request.use(
      (config) => {
        if (tokenRef.current) {
          if (!config.headers) {
            config.headers = {};
          }
          config.headers.Authorization = `Bearer ${tokenRef.current}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseInterceptor = axiosClient.interceptors.response.use(
      (response) => response,
      async (error: any) => {
        const originalRequest = error.config;

        // Attempt a single silent refresh when the access token has expired.
        if (
          error.response?.status === 401 &&
          refreshToken &&
          !originalRequest?._retry
        ) {
          originalRequest._retry = true;
          try {
            const { data } = await axiosClient.post<{ access_token: string }>(
              `${API_URL}/auth/refresh`,
              { refresh_token: refreshToken }
            );
            tokenRef.current = data.access_token;
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
            return axiosClient(originalRequest);
          } catch (refreshError) {
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosClient.interceptors.request.eject(requestInterceptor);
      axiosClient.interceptors.response.eject(responseInterceptor);
    };
  }, [refreshToken]);

  return axiosClient;
};

export default useAxiosWithAuth;