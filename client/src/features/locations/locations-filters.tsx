import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { Input } from '@base-ui/react';
import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDebounce } from 'use-debounce';
import { setLocationIsDeletedFilter, setLocationNameFilter, useGetLocationFilter } from './model/locations-filter-store';


export function LocationsFilters() {
	
	const {name, isDeleted} = useGetLocationFilter();
	const [localName, setLocalName] = useState(name ?? "");
	const [debouncedSearch] = useDebounce(localName, 400);

	const STATUS_ITEMS = {
		all: "Все",
		active: "Активные",
		deleted: "Удалённые",
	} as const;

	useEffect(() => {
		setLocationNameFilter(debouncedSearch.trim());		
	}, [debouncedSearch]);

	return (
		<div className="flex gap-4 mb-4">
					<div className="relative flex-1">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
						<Input 
							value={localName}
							onChange={(e) => setLocalName(e.target.value)}
							placeholder="Поиск по названию ..." 
							className="pl-9" />
					</div>
				
					<Select
						items={STATUS_ITEMS}
						value={isDeleted === undefined ? "all" : isDeleted ? "deleted" : "active"}
						onValueChange={(value) => {
							if (value === "all") setLocationIsDeletedFilter(undefined);
							else if (value === "deleted") setLocationIsDeletedFilter(true);
							else setLocationIsDeletedFilter(false);
						}}
					>
						<SelectTrigger className="w-50">
							<SelectValue placeholder="Статус" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">Все</SelectItem>
							<SelectItem value="active">Активные</SelectItem>
							<SelectItem value="deleted">Удаленные</SelectItem>
						</SelectContent>
					</Select>
				</div>
	)
}