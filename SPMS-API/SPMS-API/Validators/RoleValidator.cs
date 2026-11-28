using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class RoleValidator : AbstractValidator<RoleDto>
    {
        public RoleValidator()
        {
            RuleFor(x => x.RoleName)
                .NotEmpty().WithMessage("Role Name is required.")
                .MaximumLength(50).WithMessage("Role Name cannot exceed 50 characters.")
                .Matches(@"^[a-zA-Z0-9\s]+$").WithMessage("Role Name must only contain letters, numbers, and spaces.");

            RuleFor(x => x.Description)
                .MaximumLength(250).WithMessage("Description cannot exceed 250 characters.");
        }
    }
}
