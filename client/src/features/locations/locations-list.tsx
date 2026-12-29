import { LocationDto } from '@/entities/locations/types';
import { Button } from '@/shared/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Spinner } from '@/shared/components/ui/spinner';
import { useGetGlobalSearch } from '@/shared/stores/global-search-store';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { LocationCard } from './location-card';
import { useGetLocationFilter } from './model/locations-filter-store';
import { useLocationsList } from './model/use-locations-list';
import { UpdateLocationDialog } from './update-location-dialog';

export function LocationsList() {
	const globalSearch = useGetGlobalSearch();
	const {name, isDeleted, pageSize} = useGetLocationFilter();
	const [updateOpen, setUpdateOpen] = useState(false);
	const [selectedLocation, setSelectedLocation] = useState<LocationDto | undefined>(undefined);

	console.log(globalSearch);

	const { locations, 
					isPending, 
					isError, 
					error, 
					refetch, 
					isFetchingNextPage, 
					cursorRef 
				} = useLocationsList({ 
					name: globalSearch?.trim() || name,
					isDeleted, 
					pageSize });

	if (isError) {
		return (
			<div className="container mx-auto py-8 px-4 flex justify-center">
				<Card className="max-w-md border-destructive/50 bg-destructive/5">
					<CardHeader className="text-center">
						<div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full">
							<AlertCircle className="h- w-6 text-destructive" />
						</div>
						<CardTitle className="text-destructive">Не удалось загрузить локации</CardTitle>
						<CardDescription>{error?.firstMessage ?? 'Произошла неизвестная ошибка'}</CardDescription>
					</CardHeader>
					<CardFooter className="justify-center">
						<Button variant="outline" onClick={() => refetch()}>
							<RefreshCw className="mr-2 h-4 w-4" />
							Попробовать снова
						</Button>
					</CardFooter>
				</Card>
			</div>
		);
	}

	return (
		<>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{isPending ? (
					<div className="flex justify-center py-4">
						<Spinner />
					</div>
				) : (
					locations?.map((location) => (
						<LocationCard
							key={location.id}
							location={location}
							onEdit={() => {
								setSelectedLocation(location);
								setUpdateOpen(true);
							}}
						/>
					))
				)}

				{selectedLocation && (
					<UpdateLocationDialog
							key={selectedLocation.id} 
							location={selectedLocation} 
							open={selectedLocation != undefined && updateOpen} 
							onOpenChange={setUpdateOpen} 
						/>
				)}

				<div ref={cursorRef} className="flex justify-center py-4">
					{isFetchingNextPage && <Spinner />}
				</div>
			</div>
		</>
	);
}
