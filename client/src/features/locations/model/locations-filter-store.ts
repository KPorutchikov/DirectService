import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { PAGE_SIZE } from './use-locations-list';

export type LocationFilterState = {
	name?: string;
	isDeleted?: boolean;
	pageSize?: number;
};

type Actions = {
	setName: (input: LocationFilterState["name"]) => void;
	setIsDeleted: (isDeleted: LocationFilterState["isDeleted"]) => void;
};

const initialState: LocationFilterState = {
	name: "",
	isDeleted: undefined,
	pageSize: PAGE_SIZE,
};

const useLocationsFilterStore = create<LocationFilterState & Actions>((set) => ({
	...initialState,
	setName: (input: LocationFilterState["name"]) => set(() => ({name: input?.trim() || undefined})),
	setIsDeleted: (isDeleted: LocationFilterState["isDeleted"]) => set(() => ({ isDeleted }))	
}));


export const useGetLocationFilter = () => {
	return useLocationsFilterStore(
		useShallow((state) => ({
		name: state.name,
		isDeleted: state.isDeleted,
		pageSize: state.pageSize
	})));
};

export const setLocationNameFilter = (input: LocationFilterState["name"]) => 
	useLocationsFilterStore.getState().setName(input);

export const setLocationIsDeletedFilter = (isDeleted: LocationFilterState["isDeleted"]) => 
	useLocationsFilterStore.getState().setIsDeleted(isDeleted);