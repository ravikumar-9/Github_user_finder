import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 5 * 60,
      gcTime: 1000 * 5 * 60,
      refetchOnWindowFocus: false,
      refetchInterval:0
    },
  },
});
