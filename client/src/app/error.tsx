'use client';

import { RouteError, type RouteErrorProps } from '@/shared/components/route-error';

export default function AppError({ error, reset, retry }: RouteErrorProps) {
	return (
		<RouteError
			error={error}
			reset={reset}
			retry={retry}
			title="Не удалось загрузить страницу"
			description="Произошла непредвиденная ошибка при отображении раздела. Попробуйте обновить данные."
		/>
	);
}
