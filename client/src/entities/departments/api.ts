import { apiClient } from '@/shared/api/axios-instance';
import { Envelope } from '@/shared/api/envelope';
import { PagginationResponse } from '@/shared/api/types';
import { DepartmentDto } from './types';

export type GetDepartmentFilterRequest = {
	name?: string;
	minDepartmentCount?: number;
	sortByColumns?: string;
	sortDir?: number;
	page?: number;
	pageSize?: number;
};

export type CreateDepartmentRequest = {
	name: string;
	identifier: string;
	parentId?: string;
	locationIds: string;
};

export const departmentsApi = {
	getDepartments: async (request: GetDepartmentFilterRequest) => {
		const response = await apiClient.get<Envelope<PagginationResponse<DepartmentDto>>>('/departments', {
			params: request,
		});

		return response.data;
	},

	createDepartment: async (request: CreateDepartmentRequest) => {
		const response = await apiClient.post('/departments', request);
		return response.data;
	},
};
