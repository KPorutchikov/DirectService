using DirectService.Contracts.Locations;
using Shared.Abstractions;

namespace DirectService.Application.Locations.Command.Update;

public record UpdateLocationCommand(Guid LocationId, UpdateLocationRequest Request ) : ICommand;
