import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/shared/components/ui/pagination';

interface Props {
	currentPage: number;
	totalPages?: number;
	onPageChange: (page: number) => void;
}

export function LocationPagination({ currentPage, totalPages, onPageChange }: Props) {
	return (
		<Pagination>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious onClick={() => onPageChange(Math.max(1, currentPage - 1))} className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'} />
				</PaginationItem>

				{Array.from({ length: totalPages ?? 1 }, (_, i) => i + 1).map((pageNum) => (
					<PaginationItem key={pageNum}>
						<PaginationLink onClick={() => onPageChange(pageNum)} isActive={pageNum === currentPage} className="cursor-pointer">
							{pageNum}
						</PaginationLink>
					</PaginationItem>
				))}

				<PaginationItem>
					<PaginationNext
						onClick={() => onPageChange(Math.min(totalPages ?? 1, currentPage + 1))}
						className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}
