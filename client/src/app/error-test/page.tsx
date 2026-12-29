'use client';

import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { useState } from 'react';

export default function ErrorTestPage() {
	const [shouldThrow, setShouldThrow] = useState(false);

	if (shouldThrow) {
		throw new Error('Тестовая ошибка: boundary успешно перехватил исключение при рендере.');
	}

	return (
		<div className="container mx-auto py-8 px-4">
			<Card className="max-w-xl">
				<CardHeader>
					<CardTitle>Проверка ErrorBoundary</CardTitle>
					<CardDescription>
						Кнопка выбрасывает ошибку во время рендера. Её перехватит ближайший error.tsx, а кнопка «Попробовать снова» сбросит состояние и восстановит страницу.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Button variant="destructive" onClick={() => setShouldThrow(true)}>
						Выбросить ошибку
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
