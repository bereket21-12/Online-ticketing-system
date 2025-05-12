import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosWithAuth from "./useAxiosWithAuth";

const useCreateEntity = <T>(path: string) => {
  const queryClient = useQueryClient();
  const axiosClient = useAxiosWithAuth();
  const teams = path.startsWith("teams");

  return useMutation({
    mutationFn: async (formData: T) => {
      const response = await axiosClient.post(`/${path}`, formData);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [path] });
      teams && queryClient.invalidateQueries({ queryKey: ["teams"] });
      toast.success("Successfully created.");
    },
    onError: (error: any) =>
      toast.error(
        error.response?.data?.error?.field_error?.[0]?.description ||
          error?.response?.data?.error?.message ||
          error?.message ||
          "Network Error!"
      ),
  });
};

export default useCreateEntity;
