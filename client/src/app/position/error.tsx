'use client';

import { RouteError, type RouteErrorProps } from '@/shared/components/route-error';

export default function PositionError({ error, reset, retry }: RouteErrorProps) {
	return (
		<RouteError
			error={error}
			reset={reset}
			retry={retry}
			title="Не удалось загрузить позиции"
			description="Сервис позиций вернул ошибку. Проверьте соединение и попробуйте снова."
		/>
	);
}
