import { apiClient } from '@/shared/api/axios-instance';
import { Envelope } from '@/shared/api/envelope';
import { PagginationResponse } from '@/shared/api/types';
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import { PositionDto } from './types';

export type GetPositionFilterRequest = {
	name?: string;
	isActive?: boolean;
	minDepartmentCount?: number;
	sortByColumns?: string;
	sortDir?: number;
	page?: number;
	pageSize?: number;
};

export type CreatePositionsRequest = {
	name: string;
	description: string;
	departmentIds?: string;
};

export const positionsApi = {
	getPositions: async (request: GetPositionFilterRequest) => {
		const response = await apiClient.get<Envelope<PagginationResponse<PositionDto>>>('/positions', {
			params: request,
		});

		return response.data;
	},

	createPosition: async (request: CreatePositionsRequest) => {
		const response = await apiClient.post('/positions', request);
		return response.data;
	},
};

export const positionsQueryOptions = {
	baseKey: 'positions',

	getPositionsOptions: ({ page, pageSize }: { page: number; pageSize: number }) => {
		return queryOptions({
			queryFn: () => positionsApi.getPositions({ page: page, pageSize: pageSize }),
			queryKey: [positionsQueryOptions.baseKey, { page }],
		});
	},

	getPositionsInfiniteOptions: ({ pageSize }: { pageSize: number }) => {
		return infiniteQueryOptions({
			queryKey: [positionsQueryOptions.baseKey],

			queryFn: ({ pageParam }) => {
				return positionsApi.getPositions({ page: pageParam, pageSize: pageSize });
			},

			initialPageParam: 1,

			getNextPageParam: (response) => {
				const result = response.result;
				if (!result || result.page >= result.totalPages) return undefined;
				return result.page + 1;
			},

			select: (data): PagginationResponse<PositionDto> => ({
				items: data.pages.flatMap((page) => page?.result?.items ?? []),
				totalCount: data.pages[0]?.result?.totalCount ?? 0,
				page: data.pages[data.pages.length - 1]?.result?.page ?? 1,
				pageSize: data.pages[0]?.result?.pageSize ?? pageSize,
				totalPages: data.pages[0]?.result?.totalPages ?? 1,
			}),
		});
	},
};
