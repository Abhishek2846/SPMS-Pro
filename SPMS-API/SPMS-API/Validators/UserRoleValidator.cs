using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class UserRoleValidator : AbstractValidator<UserRoleDto>
    {
        public UserRoleValidator()
        {
            RuleFor(x => x.RoleID)
                .GreaterThan(0).WithMessage("Role ID must be a valid positive integer.");

            RuleFor(x => x.UserID)
                .GreaterThan(0).WithMessage("User ID must be a valid positive integer.");
        }
    }
}
