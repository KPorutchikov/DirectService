using System.Data;
using System.Text;
using CSharpFunctionalExtensions;
using Dapper;
using DirectService.Application.Database;
using DirectService.Application.Locations.Queries;
using DirectService.Contracts.Positions;
using Microsoft.Extensions.Logging;
using Shared;
using Shared.DTO;

namespace DirectService.Application.Positions.Queries;

public class GetPositionsByFilterHandler
{
    private readonly IDbConnectionFactory _dbConnection;
    private readonly ILogger<GetPositionsByFilterHandler> _logger;

    public GetPositionsByFilterHandler(IDbConnectionFactory dbConnection, ILogger<GetPositionsByFilterHandler> logger)
    {
        _dbConnection = dbConnection;
        _logger = logger;
    }

    public async Task<Result<PagedList<GetPositionDto?>, Error>> Handle(GetPositionFilterRequest filterRequest, CancellationToken ct)
    {
        var parameters = new DynamicParameters();

        long? totalCount = null;
        
        var connection  = await _dbConnection.CreateConnectionAsync(ct);

        var sql = new StringBuilder(
            """
            SELECT p.id, p.name, p.description, p.is_active, p.created_at, p.updated_at, COUNT(*) OVER() as total_count
            FROM positions p
            WHERE 1 = 1
            """);
        
        if (!string.IsNullOrWhiteSpace(filterRequest.Name))
        {
            sql.Append(" AND p.name ILIKE @Name");
            parameters.Add("name", $"%{filterRequest.Name}%", DbType.String);
        }
        
        if (filterRequest.IsActive.HasValue)
        {
            sql.Append(" AND p.is_active = @IsActive");
            parameters.Add("IsActive", filterRequest.IsActive.Value, DbType.Boolean);
        }

        if (!string.IsNullOrWhiteSpace(filterRequest.SortByColumns))
        {
            var orderByField = filterRequest.SortByColumns?.ToLower() switch
            {
                "name" => "name",
                "date" => "created_at",
                "is_active" => "is_active",
                _ => ""
            };

            if (orderByField == "")
            {
                _logger.LogInformation($"SortColumn is not found");
                return Error.Failure("position", $"SortColumn is not found");
            }
            
            sql.Append($" ORDER BY {orderByField} {(filterRequest.SortDir == 1 ? "DESC" : "ASC")}");
        }
        
        if (filterRequest.Page.HasValue) 
        {
            if (filterRequest.Page < 0 || filterRequest.PageSize <= 0 || filterRequest.PageSize > 100)
            {
                _logger.LogInformation($"Page(size) is not valid");
                return Error.Failure("position", $"Page(size) is not valid");
            }
            sql.Append(" LIMIT @PageSize OFFSET @Offset");
            parameters.Add("@PageSize", filterRequest.PageSize, DbType.Int32);
            parameters.Add("@Offset", (filterRequest.Page - 1) * filterRequest.PageSize, DbType.Int32);
        }
        
        _logger.LogInformation($"SQL: {sql}");
        
        var positionDto = await connection.QueryAsync<GetPositionDto, long, GetPositionDto>(
            sql.ToString(),
            splitOn: "total_count",
            map: (@position, count) =>
            {
                totalCount ??= count;
                return @position;
            },
            param: parameters);
        
        if (!positionDto.Any())
        {
            _logger.LogInformation($"Position not found");
            return Error.NotFound("position", $"Positions not found");
        }

        var totalPages = 1;
        
        if (filterRequest.PageSize.HasValue && filterRequest.PageSize > 0)
        {
            totalPages = (int)Math.Ceiling((double)totalCount! / (double)filterRequest.PageSize);
        }

        return new PagedList<GetPositionDto>()
        {
            Items = positionDto.ToList(),
            TotalCount = (int)(totalCount ?? 0),
            PageSize = filterRequest.PageSize  ?? 0,
            Page = filterRequest.Page ?? 0,
            TotalPages = totalPages
        };
        
    }
    
}