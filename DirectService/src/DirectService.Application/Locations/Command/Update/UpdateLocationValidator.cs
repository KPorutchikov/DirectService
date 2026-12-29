using FluentValidation;

namespace DirectService.Application.Locations.Command.Update;

public class UpdateLocationValidator : AbstractValidator<UpdateLocationCommand>
{
    public UpdateLocationValidator()
    {
        RuleFor(x => x.LocationId)
            .NotEmpty().WithMessage("LocationId is not be empty.").WithErrorCode("location.is.empty");

        RuleFor(x => x.Request.Name).NotEmpty().WithMessage("New name locations is not be empty.").WithErrorCode("location.is.empty");
        RuleFor(x => x.Request.Address).NotEmpty().WithMessage("New address locations is not be empty.").WithErrorCode("location.is.empty");
        RuleFor(x => x.Request.TimeZone).NotEmpty().WithMessage("New time-zone locations is not be empty.").WithErrorCode("location.is.empty");
    }
}