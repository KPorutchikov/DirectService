import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type GlobalSearchState = {
	globalSearch: string;
};

type Actions = {
	setSearch: (input: string) => void;
};

const initialState: GlobalSearchState = {
	globalSearch: "",
};

const useGlobalSearchStore = create<GlobalSearchState & Actions>()(
	persist(
		(set) => ({
			...initialState,
			setSearch: (input: GlobalSearchState["globalSearch"]) => set(() => ({globalSearch: input})),
		}),
		{	name: "global-search", 
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({ globalSearch: state.globalSearch }),
		},
	),
);

export const useGetGlobalSearch = () => 
	useGlobalSearchStore((state) => state.globalSearch);

export const setGlobalSearch = (input: string) => 
	useGlobalSearchStore.getState().setSearch(input);



