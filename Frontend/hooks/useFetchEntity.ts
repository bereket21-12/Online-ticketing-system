import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosWithAuth from "./useAxiosWithAuth";

const useFetchEntity = <T>(path: string, options?: any) => {
  const axiosClient = useAxiosWithAuth();

  return useQuery<T>({
    queryKey: [path],
    queryFn: async () => {
      const separator = path.includes("?") ? "&" : "?";
      const fullPath = `/${path}${separator}`;

      const response = await axiosClient.get(fullPath);
      return response.data;
    },
    onError: (error: any) =>
      toast.error(
        error.response?.data?.error?.field_error?.[0]?.description ||
          error?.response?.data?.error?.message ||
          error?.message ||
          "Network Error!"
      ),
    ...options,
  });
};

export default useFetchEntity;
