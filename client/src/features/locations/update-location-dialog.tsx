import { LocationDto } from '@/entities/locations/types';
import { Button } from '@/shared/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog';
import { Input } from '@/shared/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useUpdateLocation } from './model/use-update-location';

const updateLocationSchema = z.object({
	name: z.string().trim().min(1, 'Название обязательно').min(3, 'Название должно содержать минимум 3 символа').max(600, 'Название не должно превышать 600 символов'),

	address: z.string().trim().min(1, 'Адресс обязателен').min(3, 'Адрес должен содержать минимум 3 символа').max(120, 'Адресс не должнен превышать 120 символов'),

	timeZone: z.string().trim().min(1, 'TimeZone обязателен').min(3, 'TimeZone должен содержать минимум 3 символа').max(30, 'TimeZone не должен превышать 30 символов'),
});

type UpdateLocationData = z.infer<typeof updateLocationSchema>;

type Props = {
	location: LocationDto;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function UpdateLocationDialog({ location, open, onOpenChange }: Props) {
	const initialData: UpdateLocationData = {
		name: location.locationName,
		address: location.address,
		timeZone: location.timeZone,
	};

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<UpdateLocationData>({
		defaultValues: initialData,
		resolver: zodResolver(updateLocationSchema),
	});

	const { updateLocation, isPending, error, isError } = useUpdateLocation();

	const onSubmit = (data: UpdateLocationData) => {
		updateLocation(
			{ locationId: location.id, ...data },
			{
				onSuccess: () => {
					onOpenChange(false);
				},
			},
		);
	};

	const getErrorMessage = (): string => {
		if (isError) {
			return error ? error.message : 'Неизвестная ошибка!';
		}
		return '';
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-125">
				<DialogHeader>
					<DialogTitle>Редактирование локации</DialogTitle>
					<DialogDescription>Измените данные локации</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="grid gap-4 py-4">
						<div className="grid gap-2">
							<label htmlFor="name">Название локации</label>
							<Input
								id="name"
								placeholder="Ведите название локации"
								className={'w-full ${errors.name.message ? "border-destructive focus-visible:ring-destructive" : ""}'}
								{...register('name')}
							/>
						</div>

						<div className="grid gap-2">
							<label htmlFor="address">Адресс</label>
							<Input
								id="address"
								placeholder="Ведите адресс локации"
								className={'w-full ${errors.name.message ? "border-destructive focus-visible:ring-destructive" : ""}'}
								{...register('address')}
							/>
							{errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
						</div>

						<div className="grid gap-2">
							<label htmlFor="timezone">TimeZone</label>
							<Input
								id="timezone"
								placeholder="Ведите timeZone"
								className={'w-full ${errors.name.message ? "border-destructive focus-visible:ring-destructive" : ""}'}
								{...register('timeZone')}
							/>
							{errors.timeZone && <p className="text-sm text-destructive">{errors.timeZone.message}</p>}
						</div>
					</div>

					<DialogFooter>
						<Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
							Отмена
						</Button>
						<Button type="submit" disabled={isPending}>
							Сохранить
						</Button>
						{error && <div className="text-red-500">{getErrorMessage()}</div>}
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
