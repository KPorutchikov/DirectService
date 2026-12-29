import { locationsApi, locationsQueryOptions } from '@/entities/locations/api';
import { EnvelopeError } from '@/shared/api/errors';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useDeleteLocation() {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: locationsApi.deleteLocation,

		onSettled: () => queryClient.invalidateQueries({ queryKey: [locationsQueryOptions.baseKey] }),

		onError: (error) => {
			if (error instanceof EnvelopeError) {
				toast.error(error.getAllMessages(), { style: { whiteSpace: 'pre-line' }, duration: 5000 });
				return;
			}
			toast.error('Ошибка при удалении локации!');
		},

		onSuccess: () => {
			toast.success('Локация успешно удалена!');
		},
	});

	return {
		deleteLocation: mutation.mutate,
		isError: mutation.isError,
		error: mutation.error instanceof EnvelopeError ? mutation.error : undefined,
		isPendingDelete: mutation.isPending,
	};
}
