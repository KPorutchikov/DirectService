using System.Text.Json;
using CSharpFunctionalExtensions;
using DirectService.Application.Database;
using DirectService.Domain.Locations;
using FluentValidation;
using Microsoft.Extensions.Logging;
using Shared;
using Shared.Abstractions;
using TimeZone = DirectService.Domain.Locations.TimeZone;

namespace DirectService.Application.Locations.Command.Update;

public class UpdateLocationHandler : ICommandHandler<Guid, UpdateLocationCommand>
{
    private readonly ILocationsRepository _locationsRepository;
    private readonly ITransactionManager _transactionManager;
    private readonly IValidator<UpdateLocationCommand> _validator;
    private readonly ILogger<UpdateLocationHandler> _logger;

    public UpdateLocationHandler(ILocationsRepository locationsRepository
        , ITransactionManager transactionManager
        , IValidator<UpdateLocationCommand> validator
        , ILogger<UpdateLocationHandler> logger)
    {
        _locationsRepository = locationsRepository;
        _transactionManager = transactionManager;
        _validator = validator;
        _logger = logger;
    }
    
    public async Task<Result<Guid, Error>> Handle(UpdateLocationCommand command, CancellationToken ct)
    {
        var validationResult = await _validator.ValidateAsync(command, ct);
        if (validationResult.IsValid == false)
        {
            var error = Error.Validation(validationResult.Errors
                .Select(e => new ErrorMessage(e.ErrorCode ?? "value.is.invalid", e.ErrorMessage, e.PropertyName)));

            _logger.LogError("Validate a location is failed: {err}", JsonSerializer.Serialize(error));
            return error;
        }
        
        // Откроем транзакцию
        var transactionScopeResult = await _transactionManager.BeginTransactionAsync(ct);
        if (transactionScopeResult.IsFailure) return transactionScopeResult.Error;
        
        using var transactionScope = transactionScopeResult.Value;
        
        var locationLock = await _locationsRepository.SetLockLocationSql(command.LocationId, ct);
        if (locationLock.IsFailure)
        {
            transactionScope.Rollback();
            return locationLock.Error; 
        }
        
        // Проверим на существование объекта
        var location = await _locationsRepository.GetById(command.LocationId, ct);
        if (location.IsFailure)
        {
            return location.Error;
        }

        // Обновим данные
        location.Value.Update(
            LocationName.Create(command.Request.Name).Value,
            Address.Create(command.Request.Address).Value, 
            TimeZone.Create(command.Request.TimeZone).Value);
        
        var resultUpdate = await _locationsRepository.Update(location.Value, ct);
        if (resultUpdate.IsFailure)
        {
            transactionScope.Rollback();
            return resultUpdate.Error;
        }
        
        
        // Коммитим транзакцию
        var commitedResult = transactionScope.Commit();
        if (commitedResult.IsFailure)
        {
            transactionScope.Rollback();
            return commitedResult.Error;
        }

        return command.LocationId;
    }
}