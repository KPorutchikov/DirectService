'use client';

import { RouteError, type RouteErrorProps } from '@/shared/components/route-error';

export default function ErrorTestError({ error, reset, retry }: RouteErrorProps) {
	return (
		<RouteError error={error} reset={reset} retry={retry} title="Тестовая ошибка перехвачена" description="Этот экран подтверждает, что error.tsx сегмента /error-test работает." />
	);
}
