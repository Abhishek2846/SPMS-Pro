using FluentValidation;
using SPMS_API.DTO;

namespace SPMS_API.Validators
{
    public class ProjectMasterValidator : AbstractValidator<ProjectMasterDto>
    {
        public ProjectMasterValidator()
        {
            RuleFor(x => x.ProjectTitle)
                .NotEmpty().WithMessage("Project Title is required.")
                .MaximumLength(200).WithMessage("Project Title cannot exceed 200 characters.");

            RuleFor(x => x.Description)
                .MaximumLength(2000).WithMessage("Description cannot exceed 2000 characters.");
        }
    }
}
