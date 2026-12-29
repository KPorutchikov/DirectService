'use client';

import { RouteError, type RouteErrorProps } from '@/shared/components/route-error';

export default function DepartmentError({ error, reset, retry }: RouteErrorProps) {
	return (
		<RouteError
			error={error}
			reset={reset}
			retry={retry}
			title="Не удалось загрузить департаменты"
			description="Сервис департаментов вернул ошибку. Проверьте соединение и попробуйте снова."
		/>
	);
}
