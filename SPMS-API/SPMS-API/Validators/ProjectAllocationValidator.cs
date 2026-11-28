using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class ProjectAllocationValidator : AbstractValidator<ProjectAllocationDto>
    {
        public ProjectAllocationValidator()
        {
            RuleFor(x => x.ProjectID)
                .GreaterThan(0).WithMessage("Project ID must be a valid positive integer.");

            RuleFor(x => x.StudentID)
                .GreaterThan(0).WithMessage("Student ID must be a valid positive integer.");

            RuleFor(x => x.FacultyID)
                .GreaterThan(0).WithMessage("Faculty ID must be a valid positive integer.");

            RuleFor(x => x.TotalTasksGiven)
                .GreaterThanOrEqualTo(0).WithMessage("Total Tasks Given cannot be negative.");

            RuleFor(x => x.TotalCompletedTasks)
                .GreaterThanOrEqualTo(0).WithMessage("Total Completed Tasks cannot be negative.")
                .LessThanOrEqualTo(x => x.TotalTasksGiven).WithMessage("Total Completed Tasks cannot exceed Total Tasks Given.");

            RuleFor(x => x.ProgressPercentage)
                .InclusiveBetween(0.00m, 100.00m).WithMessage("Progress Percentage must be between 0.00 and 100.00.");

            RuleFor(x => x.ProjectEndDate)
                .GreaterThan(x => x.ProjectStartDate).WithMessage("Project End Date must be after Project Start Date.");

            RuleFor(x => x.OverAllGrade)
                .MaximumLength(2).WithMessage("Overall Grade cannot exceed 2 characters.")
                .Matches(@"^[A-F]?[+-]?$").WithMessage("Overall Grade must be a valid letter grade (e.g. A+, B-, C, F).");
        }
    }
}
