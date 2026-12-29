import { LocationFilter } from '@/app/location/page';
import { apiClient } from '@/shared/api/axios-instance';
import { Envelope } from '@/shared/api/envelope';
import { PagginationResponse } from '@/shared/api/types';
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { LocationDto } from './types';

export type GetLocationFilterRequest = {
	name?: string;
	minDepartmentCount?: number;
	isDeleted?: boolean;
	sortByColumns?: string;
	sortDir?: number;
	page?: number;
	pageSize?: number;
};

export type CreateLocationRequest = {
	name: string;
	address: string;
	timeZone: string;
};

export type UpdateLocationRequest = {
	locationId: string;
	name: string;
	address: string;
	timeZone: string;
};

export const locationsApi = {
	getLocations: async (request: GetLocationFilterRequest) => {
		const response = await apiClient.get<Envelope<PagginationResponse<LocationDto>>>('/locations', {
			params: request,
		});

		return response.data;
	},

	createLocation: async (request: CreateLocationRequest) => {
		const response = await apiClient.post('/locations', request);

		return response.data;
	},

	deleteLocation: async (locationId: string) => {
		const response = await apiClient.delete(`/locations/${locationId}`);

		return response.data;
	},

	updateLocation: async ({ locationId, name, address, timeZone }: UpdateLocationRequest) => {
		const response = await apiClient.post(`/locations/location/${locationId}`, { name, address, timeZone });

		return response.data;
	},
};

export const locationsQueryOptions = {
	baseKey: 'locations',

	getLocationsOptions: ({ page, pageSize }: { page: number; pageSize: number }) => {
		return queryOptions({
			queryFn: () => locationsApi.getLocations({ page: page, pageSize: pageSize }),
			queryKey: [locationsQueryOptions.baseKey, { page }],
		});
	},

	getLocationInfiniteOptions: (filter: LocationFilter) => {
		return infiniteQueryOptions({
			queryKey: [locationsQueryOptions.baseKey, filter],

			queryFn: ({ pageParam }) => {
				return locationsApi.getLocations({ ... filter, page: pageParam});
			},

			initialPageParam: 1,

			getNextPageParam: (response) => {
				const result = response.result;
				if (!result || result.page >= result.totalPages) return undefined;
				return result.page + 1;
			},

			select: (data): PagginationResponse<LocationDto> => ({
				items: data.pages.flatMap((page) => page?.result?.items ?? []),
				totalCount: data.pages[0]?.result?.totalCount ?? 0,
				page: data.pages[data.pages.length - 1]?.result?.page ?? 1,
				pageSize: data.pages[0]?.result?.pageSize ?? pageSize,
				totalPages: data.pages[0]?.result?.totalPages ?? 1,
			}),
		});
	},
};
