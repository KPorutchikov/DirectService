import { positionsQueryOptions } from '@/entities/positions/api';
import { EnvelopeError } from '@/shared/api/errors';
import { useInfiniteQuery } from '@tanstack/react-query';
import { RefCallback, useCallback } from 'react';

const PAGE_SIZE = 6;

export function usePositionList() {
	const { data, isPending, error, isError, refetch, fetchNextPage, isFetchingNextPage, hasNextPage } = useInfiniteQuery({
		...positionsQueryOptions.getPositionsInfiniteOptions({ pageSize: PAGE_SIZE }),
	});

	const cursorRef: RefCallback<HTMLDivElement> = useCallback(
		(el) => {
			const observer = new IntersectionObserver(
				(entries) => {
					if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
						fetchNextPage();
					}
				},
				{ threshold: 0.5 },
			);
			if (el) {
				observer.observe(el);
				return () => observer.disconnect();
			}
		},
		[fetchNextPage, hasNextPage, isFetchingNextPage],
	);

	return {
		positions: data?.items,
		totalPages: data?.totalPages,
		totalCount: data?.totalCount,
		isPending,
		error: error instanceof EnvelopeError ? error : undefined,
		isError: isError,
		refetch,
		isFetchingNextPage,
		cursorRef,
	};
}
