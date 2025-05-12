import { useEffect } from "react";
import { axiosClient } from "../lib/axiosClient";
import useAuthToken from "./useAuthToken";

const useAxiosWithAuth = () => {
  const token = useAuthToken();

  useEffect(() => {
    const requestInterceptor = axiosClient.interceptors.request.use(
      (config) => {
        if (token) {
          if (!config.headers) {
            config.headers = {};
          }
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    return () => {
      axiosClient.interceptors.request.eject(requestInterceptor);
    };
  }, [token]);

  return axiosClient;
};

export default useAxiosWithAuth;
