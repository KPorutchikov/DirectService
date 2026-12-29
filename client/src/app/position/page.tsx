'use client';
import { usePositionList } from '@/features/positions/model/use-positions-list';
import { AppErrorBoundary } from '@/shared/components/error-boundary';
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/components/ui/card';
import { Spinner } from '@/shared/components/ui/spinner';
import Link from 'next/link';

export default function Home() {
	return (
		<div>
			<PositionPage />
		</div>
	);
}

export function PositionPage() {
	return (
		<div className="container mx-auto py-8 px-4">
			<AppErrorBoundary title="Не удалось загрузить список позиций" description="Сервис позиций временно недоступен. Остальная часть страницы продолжает работать.">
				<PositionList />
			</AppErrorBoundary>
		</div>
	);
}

function PositionList() {
	const { positions, isPending, isFetchingNextPage, cursorRef } = usePositionList();

	if (isPending) {
		return (
			<div className="flex justify-center py-4">
				<Spinner />
			</div>
		);
	}

	return (
		<>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{positions?.map((position) => (
					<Link key={position.id} href={`/position/${position.id}`}>
						<Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
							<CardHeader className="p-0">
								<div className="relative aspect-auto bg-muted flex items-center justify-center">
									<div>{position.name}</div>
								</div>
							</CardHeader>
							<CardContent className="pt-4">
								<h3 className="font-semibold text-lg mb-2 line-clamp-2">{position.description}</h3>
								<p className="text-sm text-muted-foreground line-clamp-3">Position.Active = {position.isActive ? 'true' : 'false'}</p>
							</CardContent>
							<CardFooter className="text-xs text-muted-foreground">Обновлено {formatDateTime(position.createdAt)}</CardFooter>
						</Card>
					</Link>
				))}
				<div ref={cursorRef} className="flex justify-center py-4">
					{isFetchingNextPage && <Spinner />}
				</div>
			</div>
		</>
	);
}

function formatDateTime(value: string) {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('ru-RU');
}
