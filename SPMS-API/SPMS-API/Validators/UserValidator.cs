using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class UserValidator : AbstractValidator<UserDto>
    {
        public UserValidator()
        {
            RuleFor(x => x.FullName)
                .NotEmpty().WithMessage("Full Name is required.")
                .MaximumLength(150).WithMessage("Full Name cannot exceed 150 characters.");

            RuleFor(x => x.Email)
                .NotEmpty().WithMessage("Email is required.")

                .EmailAddress().WithMessage("A valid email address is required.")

                .MaximumLength(150).WithMessage("Email cannot exceed 150 characters.");

            RuleFor(x => x.MobileNumber)
                .NotEmpty().WithMessage("Mobile Number is required.")
                .MaximumLength(15).WithMessage("Mobile Number cannot exceed 15 characters.");

            RuleFor(x => x.UserTypeID)
                .GreaterThan(0).WithMessage("User Type ID must be greater than 0.");
        }
    }
}
