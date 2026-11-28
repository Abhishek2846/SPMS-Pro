using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class TaskPriorityValidator : AbstractValidator<TaskPriorityDto>
    {
        public TaskPriorityValidator()
        {
            RuleFor(x => x.TaskPriorityName)
                .NotEmpty().WithMessage("Task Priority Name is required.")
                .MaximumLength(20).WithMessage("Task Priority Name cannot exceed 20 characters.");

            RuleFor(x => x.TaskPriortyCssClass)
                .NotEmpty().WithMessage("CSS Class is required.")
                .MaximumLength(20).WithMessage("CSS Class cannot exceed 20 characters.");
        }
    }
}
