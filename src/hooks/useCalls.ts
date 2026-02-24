import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchCalls, updateCallStatus } from "../api/calls";
import type { Call } from "../types";

export function useCalls() {
  const queryClient = useQueryClient();

  const callsQuery = useQuery<Call[]>({
    queryKey: ["calls"],
    queryFn: fetchCalls,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const updateStatus = useMutation({
    mutationFn: updateCallStatus,
    onMutate: async ({
      id,
      status,
    }: {
      id: string;
      status: Call["status"];
    }) => {
      await queryClient.cancelQueries({ queryKey: ["calls"] });

      const previous = queryClient.getQueryData<Call[]>(["calls"]);

      queryClient.setQueryData<Call[]>(
        ["calls"],
        (old) => old?.map((c) => (c.id === id ? { ...c, status } : c)) ?? [],
      );

      return { previous };
    },

    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["calls"], context.previous);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["calls"] });
    },
  });

  return { callsQuery, updateStatus };
}
