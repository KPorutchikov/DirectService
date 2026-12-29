'use client';

import { RouteError, type RouteErrorProps } from '@/shared/components/route-error';

export default function TodoError({ error, reset, retry }: RouteErrorProps) {
	return (
		<RouteError error={error} reset={reset} retry={retry} title="Не удалось загрузить список дел" description="Произошла ошибка при отображении списка дел. Попробуйте снова." />
	);
}
