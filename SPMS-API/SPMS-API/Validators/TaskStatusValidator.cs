using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class TaskStatusValidator : AbstractValidator<TaskStatusDto>
    {
        public TaskStatusValidator()
        {
            RuleFor(x => x.TaskStatusName)
                .NotEmpty().WithMessage("Task Status Name is required.")
                .MaximumLength(20).WithMessage("Task Status Name cannot exceed 20 characters.");

            RuleFor(x => x.TaskStatusCssClass)
                .NotEmpty().WithMessage("CSS Class is required.")
                .MaximumLength(100).WithMessage("CSS Class cannot exceed 100 characters.");
        }
    }
}
