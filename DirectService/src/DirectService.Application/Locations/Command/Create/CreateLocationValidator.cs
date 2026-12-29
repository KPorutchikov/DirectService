using DirectService.Application.Validation;
using DirectService.Domain.Locations;
using FluentValidation;

namespace DirectService.Application.Locations.Command.Create;

public class CreateLocationValidator : AbstractValidator<CreateLocationCommand>
{
    public CreateLocationValidator()
    {
        RuleFor(x => x.Request.Name)
            .MustBeValueObject(LocationName.Create);
           
        RuleFor(x => x.Request.Address)
            .NotEmpty().WithMessage("Address is not be empty.").WithErrorCode("address.is.empty")
            .MaximumLength(120).WithMessage("Address must be less 120 characters.").WithErrorCode("address.max.length");
        
        RuleFor(x => x.Request.TimeZone)
            .NotEmpty().WithMessage("TimeZone is not be empty.").WithErrorCode("timezone.is.empty")
            .MaximumLength(30).WithMessage("TimeZone must be less 30 characters.").WithErrorCode("timezone.max.length");
    }
}