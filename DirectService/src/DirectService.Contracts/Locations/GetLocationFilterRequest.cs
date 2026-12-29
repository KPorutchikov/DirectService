namespace DirectService.Contracts.Locations;

public record GetLocationFilterRequest(string? Name, int? MinDepartmentCount, bool? IsDeleted, string? SortByColumns, int? SortDir, int? Page, int? PageSize);