import { Button } from '@/shared/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog';
import { Input } from '@/shared/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useCreateLocation } from './model/use-create-location';

type Props = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

const createLocationSchema = z.object({
	name: z.string().trim().min(1, 'Название обязательно').min(3, 'Название должно содержать минимум 3 символа').max(600, 'Название не должно превышать 100 символов'),

	address: z.string().trim().min(1, 'Адресс обязателен').min(3, 'Адрес должен содержать минимум 3 символа').max(120, 'Адресс не должнен превышать 120 символов'),

	timeZone: z.string().trim().min(1, 'TimeZone обязателен').min(3, 'TimeZone должен содержать минимум 3 символа').max(30, 'TimeZone не должен превышать 30 символов'),
});

type CreateLocationData = z.infer<typeof createLocationSchema>;

export function CreateLocationDialog({ open, onOpenChange }: Props) {
	const initialData: CreateLocationData = {
		name: '',
		address: '',
		timeZone: '',
	};

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<CreateLocationData>({
		defaultValues: initialData,
		resolver: zodResolver(createLocationSchema),
	});

	const { createLocation, isPending, error, isError } = useCreateLocation();

	const onSubmit = (data: CreateLocationData) => {
		createLocation(data, {
			onSuccess: () => {
				reset(initialData);
				onOpenChange(false);
			},
		});
	};

	const fieldNameIsInvalid = (): boolean => {
		if (isError) {
			return error?.messages[0].invalidField?.includes('name') ?? false;
		}
		return false;
	};

	const getErrorMessageIfExists = (): string => {
		if (isError) {
			return error ? error.message : 'Неизвестная ошибка!';
		}
		return '';
	};

	return (
		<div>
			<Dialog open={open} onOpenChange={onOpenChange}>
				<DialogContent className="sm:max-w-125">
					<DialogHeader>
						<DialogTitle>Создание локации</DialogTitle>
						<DialogDescription>Заполните форму</DialogDescription>
					</DialogHeader>

					<form onSubmit={handleSubmit(onSubmit)}>
						<div className="grid gap-4 py-4">
							<div className="grid gap-2">
								<label htmlFor="name">Название локации</label>
								<Input id="name" placeholder="Ведите название локации" className="w-full" {...register('name')} />
								{errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
								{fieldNameIsInvalid() && <p className="text-sm text-destructive">{getErrorMessageIfExists()}</p>}
							</div>

							<div className="grid gap-2">
								<label htmlFor="address">Адресс</label>
								<Input id="address" placeholder="Ведите адресс локации" className="w-full" {...register('address')} />
								{errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
								{error?.messages[0].invalidField?.includes('address') && <p className="text-sm text-destructive">{getErrorMessageIfExists()}</p>}
							</div>

							<div className="grid gap-2">
								<label htmlFor="timezone">TimeZone</label>
								<Input id="timezone" placeholder="Ведите timeZone" className="w-full" {...register('timeZone')} />
								{errors.timeZone && <p className="text-sm text-destructive">{getErrorMessageIfExists()}</p>}
								{error?.messages[0].invalidField?.includes('timezone') && <p className="text-sm text-destructive">{getErrorMessageIfExists()}</p>}
							</div>
						</div>

						<DialogFooter>
							<Button variant="outline" onClick={() => onOpenChange(false)}>
								Отмена
							</Button>
							<Button type="submit" disabled={isPending}>
								{isPending ? "Отправка..." : "Создать"}
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>
		</div>
	);
}
