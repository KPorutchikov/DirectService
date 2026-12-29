namespace DirectService.Contracts.Positions;

public record GetPositionFilterRequest(string? Name, bool? IsActive, string? SortByColumns, int? SortDir, int? Page, int? PageSize);