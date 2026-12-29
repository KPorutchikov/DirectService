import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 5 * 60 * 1000, // 5 minutes
			// Query errors are thrown during render and caught by the nearest
			// error boundary (error.tsx or a catchError widget boundary).
			throwOnError: true,
		},
		mutations: {
			// Mutations surface errors through onError callbacks and toasts.
			throwOnError: false,
		},
	},
});
