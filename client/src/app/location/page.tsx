'use client';
import { CreateLocationDialog } from '@/features/locations/create-location-dialog';
import { LocationsFilters } from '@/features/locations/locations-filters';
import { LocationsList } from '@/features/locations/locations-list';
import { AppErrorBoundary } from '@/shared/components/error-boundary';
import { Button } from '@/shared/components/ui/button';

import { useState } from 'react';

export default function Home() {
	return (
		<div>
			<LocationPage />
		</div>
	);
}


export function LocationPage() {
	const [open, setOpen] = useState(false);


	return (
		<div className="container mx-auto py-8 px-4">
			<div className="mb-8">
				<h1 className="text-3xl font-bold mb-2">Локации</h1>
				<LocationsFilters />
				<Button onClick={() => setOpen(true)}>Создать локацию</Button>
			</div>

			<AppErrorBoundary title="Не удалось загрузить список локаций" description="Сервис локаций временно недоступен. Остальная часть страницы продолжает работать.">
				<LocationsList />
			</AppErrorBoundary>

			<CreateLocationDialog open={open} onOpenChange={setOpen} />
		</div>
	);
}
