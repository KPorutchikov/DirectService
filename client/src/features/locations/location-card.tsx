import { LocationDto } from '@/entities/locations/types';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/components/ui/card';
import { Link, Pencil, Trash2 } from 'lucide-react';
import { useDeleteLocation } from './model/use-delete-location';

type Props = {
	location: LocationDto;
	onEdit: () => void;
};

export function LocationCard({ location, onEdit }: Props) {
	const { deleteLocation, isPendingDelete } = useDeleteLocation();

	const handleDelete = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();

		if (confirm('Вы учерены что хотите удалить локацию?')) {
			deleteLocation(location.id);
		}
	};

	const handleEdit = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		onEdit();
	};

	return (
		<Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
			<CardHeader className="p-0">
				<div className="relative aspect-auto bg-muted flex items-center justify-center">
					<div>{location.locationName}</div>
				</div>
			</CardHeader>
			<CardContent className="pt-4">
				<h3 className="font-semibold text-lg mb-2 line-clamp-2">{location.address}</h3>
				<p className="text-sm text-muted-foreground line-clamp-3">TimeZone = {location.timeZone}</p>
			</CardContent>
			<CardFooter className="text-xs text-muted-foreground">
				<span>Обновлено {location.updatedAt?.toLocaleString()}</span>
				<div className="flex gap-1">
					<Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors" onClick={handleEdit}>
						<Pencil className="h-4 w-4" />
					</Button>

					<Button
						variant="ghost"
						size="icon"
						className="h-8 w-8 text-destructive hover:text-white! hover:bg-red-500! transition-colors"
						onClick={handleDelete}
						disabled={isPendingDelete}
					>
						<Trash2 className="h-4 w-4" />
					</Button>
				</div>
			</CardFooter>
			<Link
				href={`/location/${location.id}`}
				aria-label={`Открыть локацию ${location.locationName}`}
				className="absolute inset-0 z-0 rounded-xl focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
			/>
		</Card>
	);
}
