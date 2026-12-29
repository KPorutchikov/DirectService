'use client';

import { departmentsApi } from '@/entities/departments/api';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/components/ui/card';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/shared/components/ui/pagination';
import { Spinner } from '@/shared/components/ui/spinner';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
	return (
		<div>
			<DepartmnetPage />
		</div>
	);
}

const PAGE_SIZE = 5;

export function DepartmnetPage() {
	const queryClient = useQueryClient();

	const [page, setPage] = useState(1);

	const { data, isPending: getIsPending } = useQuery({
		queryFn: () => departmentsApi.getDepartments({ page: page, pageSize: PAGE_SIZE }),
		queryKey: ['departments', { page }],
	});

	const {
		mutate: createDepartment,
		isPending: createIsPending,
		error: createError,
	} = useMutation({
		mutationFn: () =>
			departmentsApi.createDepartment({
				name: 'Новый департамент ОИБа',
				identifier: 'oib',
				parentId: '02c04882-fe0c-4a2f-9b16-30b56b7b0882',
				locationIds: 'e45d7bd2-c3f1-4193-9ac0-a0dbb67ae485',
			}),
		// после события "выполнено", сделать инвалидацию кеша
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ['departments'] });
		},
	});

	if (getIsPending) {
		return <Spinner />;
	}

	return (
		<div className="container mx-auto py-8 px-4">
			<div className="mb-8">
				<Button onClick={() => createDepartment()} disabled={createIsPending}>
					Создать департамент
				</Button>
				{createError && <div>Ошибка: {createError.message}</div>}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{data?.result?.items?.map((department) => (
					<Link key={department.id} href={`/department/${department.id}`}>
						<Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
							<CardHeader className="p-0">
								<div className="relative aspect-auto bg-muted flex items-center justify-center">
									<div>{department.departmentName}</div>
								</div>
							</CardHeader>
							<CardContent className="pt-4">
								<h3 className="font-semibold text-lg mb-2 line-clamp-2">{department.path}</h3>
							</CardContent>
							<CardFooter className="text-xs text-muted-foreground">Обновлено {department.createdAt.toLocaleString()}</CardFooter>
						</Card>
					</Link>
				))}
			</div>

			<div></div>
			{data && (
				<div className="mt-8">
					<Pagination>
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious onClick={() => setPage((prev) => prev - 1)} className={page === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
							</PaginationItem>

							{Array.from({ length: data.result?.totalPages ?? 1 }, (_, i) => i + 1).map((pageNum) => (
								<PaginationItem key={pageNum}>
									<PaginationLink onClick={() => setPage(pageNum)} isActive={pageNum === page} className="cursor-pointer">
										{pageNum}
									</PaginationLink>
								</PaginationItem>
							))}

							<PaginationItem>
								<PaginationNext
									onClick={() => setPage((prev) => Math.min(data.result?.totalPages ?? 1, prev + 1))}
									className={page === data.result?.totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				</div>
			)}
		</div>
	);
}
