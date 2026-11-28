using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class TaskValidator : AbstractValidator<TaskDto>
    {
        public TaskValidator()
        {
            RuleFor(x => x.ProjectAllocationID)
                .GreaterThan(0).WithMessage("Project Allocation ID must be a valid positive integer.");

            RuleFor(x => x.TaskTitle)
                .NotEmpty().WithMessage("Task Title is required.")
                .MaximumLength(200).WithMessage("Task Title cannot exceed 200 characters.");

            RuleFor(x => x.TaskDescription)
                .MaximumLength(2000).WithMessage("Task Description cannot exceed 2000 characters.");

            RuleFor(x => x.TaskStatusID)
                .GreaterThan(0).WithMessage("Task Status ID must be a valid positive integer.");

            RuleFor(x => x.TaskPriorityID)
                .GreaterThan(0).WithMessage("Task Priority ID must be a valid positive integer.");

            RuleFor(x => x.AssignedScore)
                .GreaterThan(0).WithMessage("Assigned Score must be greater than 0.")
                .LessThanOrEqualTo(100.00m).WithMessage("Assigned Score cannot exceed 100.00.");

            RuleFor(x => x.EarnedScore)
                .GreaterThanOrEqualTo(0.00m).WithMessage("Earned Score cannot be negative.")
                .LessThanOrEqualTo(x => x.AssignedScore).WithMessage("Earned Score cannot exceed Assigned Score.")
                .When(x => x.EarnedScore.HasValue);

            RuleFor(x => x.ProgressPercentage)
                .InclusiveBetween(0.00m, 100.00m).WithMessage("Progress Percentage must be between 0.00 and 100.00.");

            RuleFor(x => x.TaskDueDate)
                .GreaterThan(x => x.TaskStartDate!.Value).WithMessage("Task Due Date must be after Task Start Date.")
                .When(x => x.TaskStartDate.HasValue && x.TaskDueDate.HasValue);

            RuleFor(x => x.TaskCompletedDate)
                .GreaterThan(x => x.TaskStartDate!.Value).WithMessage("Task Completed Date must be after Task Start Date.")
                .When(x => x.TaskStartDate.HasValue && x.TaskCompletedDate.HasValue);

            RuleFor(x => x.FacultyRemarks)
                .MaximumLength(500).WithMessage("Faculty Remarks cannot exceed 500 characters.");

            RuleFor(x => x.StudentRemarks)
                .MaximumLength(500).WithMessage("Student Remarks cannot exceed 500 characters.");
        }
    }
}
