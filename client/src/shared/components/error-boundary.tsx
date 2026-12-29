'use client';

import { catchError, type ErrorInfo } from 'next/error';
import { ErrorFallback } from './error-fallback';

export type AppErrorBoundaryProps = {
	title?: string;
	description?: string;
	className?: string;
};

function AppErrorBoundaryFallback(props: AppErrorBoundaryProps, { error, retry, reset }: ErrorInfo) {
	return <ErrorFallback error={error} retry={retry} reset={reset} title={props.title} description={props.description} className={props.className} />;
}

/**
 * Component-level error boundary powered by Next.js `catchError`.
 * Wrap any widget or subtree to keep the rest of the page interactive when it crashes.
 */
export const AppErrorBoundary = catchError<AppErrorBoundaryProps>(AppErrorBoundaryFallback);
