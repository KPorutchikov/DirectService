'use client';

import { isEnvelopeError } from '@/shared/api/errors';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { cn } from '@/shared/lib/utils';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useEffect, useMemo } from 'react';

export type ErrorFallbackProps = {
	/** Caught value. Next.js forwards an Error, but catchError types it as unknown. */
	error: unknown;
	/** Re-fetches and re-renders the errored segment (Next.js 16.3+). */
	retry?: () => void;
	/** Clears the boundary state and re-renders without re-fetching. */
	reset?: () => void;
	title?: string;
	description?: string;
	/** Centers the fallback in the viewport. Used by global-error. */
	fullPage?: boolean;
	className?: string;
};

function getDigest(error: unknown): string | undefined {
	if (error !== null && typeof error === 'object' && 'digest' in error) {
		const digest = (error as { digest?: unknown }).digest;
		if (typeof digest === 'string' && digest.length > 0) {
			return digest;
		}
	}
	return undefined;
}

function getErrorMessages(error: unknown): string[] {
	if (isEnvelopeError(error)) {
		const messages = error.messages.map((message) => message.message).filter(Boolean);
		return messages.length > 0 ? messages : ['Неизвестная ошибка сервера.'];
	}

	if (error instanceof Error && error.message) {
		return [error.message];
	}

	if (typeof error === 'string' && error.length > 0) {
		return [error];
	}

	return ['Неизвестная ошибка.'];
}

export function ErrorFallback({
	error,
	retry,
	reset,
	title = 'Что-то пошло не так',
	description = 'Произошла непредвиденная ошибка. Попробуйте повторить действие.',
	fullPage = false,
	className,
}: ErrorFallbackProps) {
	const messages = useMemo(() => getErrorMessages(error), [error]);
	const digest = useMemo(() => getDigest(error), [error]);

	useEffect(() => {
		// Replace with an error reporting service (Sentry, OpenTelemetry, etc.) when available.
		console.error('[ErrorBoundary]', error);
	}, [error]);

	return (
		<div role="alert" aria-live="assertive" className={cn('flex w-full items-center justify-center px-4 py-10', fullPage && 'min-h-screen', className)}>
			<Card className="w-full max-w-xl">
				<CardHeader>
					<div className="mb-1 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
						<AlertTriangle className="size-5" aria-hidden="true" />
					</div>
					<CardTitle>{title}</CardTitle>
					<CardDescription>{description}</CardDescription>
				</CardHeader>

				<CardContent className="space-y-2">
					{messages.map((message, index) => (
						<p key={`${index}-${message}`} className="text-sm break-words whitespace-pre-line">
							{message}
						</p>
					))}
					{digest && <p className="text-xs text-muted-foreground">Идентификатор ошибки: {digest}</p>}
				</CardContent>

				{(retry || reset) && (
					<CardFooter className="justify-end gap-2">
						{reset && (
							<Button variant="outline" onClick={reset}>
								Сбросить состояние
							</Button>
						)}
						{retry && (
							<Button onClick={retry}>
								<RotateCcw className="size-4" aria-hidden="true" />
								Попробовать снова
							</Button>
						)}
					</CardFooter>
				)}
			</Card>
		</div>
	);
}
