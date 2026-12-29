'use client';

import { ErrorFallback } from '@/shared/components/error-fallback';
import './globals.css';

type GlobalErrorProps = {
	error: Error & { digest?: string };
	retry: () => void;
};

/**
 * Replaces the root layout when it crashes, so it must render its own
 * <html> and <body> and import global styles explicitly.
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
	return (
		<html lang="en" className="dark">
			<body className="min-h-screen bg-background font-sans text-foreground antialiased">
				<ErrorFallback
					error={error}
					retry={retry}
					title="Приложение не может продолжить работу"
					description="Критическая ошибка в корневом макете. Попробуйте восстановить приложение или перезагрузить страницу."
					fullPage
				/>
			</body>
		</html>
	);
}
