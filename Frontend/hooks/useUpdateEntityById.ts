import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosWithAuth from "./useAxiosWithAuth";

const useUpdateEntityById = <T>(path: string) => {
  const queryClient = useQueryClient();
  const axiosClient = useAxiosWithAuth();

  return useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: T }) => {
      const method =
        path.startsWith("users") || path.startsWith("tickettype")
          ? "put"
          : "patch";
      const response = await axiosClient[method](`/${path}/${id}`, formData);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [path] });
      toast.success("Successfully updated.");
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

export default useUpdateEntityById;
