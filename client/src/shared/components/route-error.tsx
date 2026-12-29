'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { ErrorFallback } from './error-fallback';

export type RouteErrorProps = {
	error: Error & { digest?: string };
	reset?: () => void;
	retry?: () => void;
	title?: string;
	description?: string;
	className?: string;
};

/**
 * Shared UI used by `error.tsx` files. It resets TanStack Query cache state before
 * retrying so failed queries are refetched instead of re-throwing the cached error.
 */
export function RouteError({ error, reset, retry, title, description, className }: RouteErrorProps) {
	const queryClient = useQueryClient();

	const handleRetry = useCallback(() => {
		queryClient.resetQueries();
		retry?.();
	}, [queryClient, retry]);

	const handleReset = useCallback(() => {
		queryClient.resetQueries();
		reset?.();
	}, [queryClient, reset]);

	return (
		<ErrorFallback error={error} retry={retry ? handleRetry : undefined} reset={reset ? handleReset : undefined} title={title} description={description} className={className} />
	);
}
