using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class UserTypeValidator : AbstractValidator<UserTypeDto>
    {
        public UserTypeValidator()
        {
            RuleFor(x => x.UserTypeName)
                .NotEmpty().WithMessage("User Type Name is required.")
                .MaximumLength(50).WithMessage("User Type Name cannot exceed 50 characters.");

            RuleFor(x => x.Description)
                .MaximumLength(250).WithMessage("Description cannot exceed 250 characters.");
        }
    }
}
