import { QueryClient } from "@tanstack/react-query";
import { handleHttpError } from "../services/httpErrorHandler";


// QueryClient instance
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,              // Hata olursa 1 kez dene
      refetchOnWindowFocus: false, // Sekme odaklanınca tekrar fetch etmesin
    },
    mutations: {
      onError: (error) => {
        const appError = handleHttpError(error);
        console.error("Mutation Error:", appError);
      },
    },
  },
});
