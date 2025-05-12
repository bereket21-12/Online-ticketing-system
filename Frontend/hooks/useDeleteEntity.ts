import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosWithAuth from "./useAxiosWithAuth";

const useDeleteEntity = (path: string) => {
  const queryClient = useQueryClient();
  const axiosClient = useAxiosWithAuth();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosClient.delete(`/${path}/${id}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [path] });
      toast.success("Successfully deleted.");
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

export default useDeleteEntity;
