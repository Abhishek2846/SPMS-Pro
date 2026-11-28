using SPMS_API.DTO;

namespace SPMS_API.Services
{
    public interface IProjectService
    {
        Task<IEnumerable<ProjectMasterDto>> GetAllProjectMastersAsync();
        Task<ProjectMasterDto?> GetProjectMasterByIdAsync(int id);
        Task<ProjectMasterDto> CreateProjectMasterAsync(ProjectMasterDto dto);
        Task<ProjectMasterDto?> UpdateProjectMasterAsync(int id, ProjectMasterDto dto);
        Task<ProjectMasterDto?> DeleteProjectMasterAsync(int id);

        Task<IEnumerable<ProjectAllocationDto>> GetAllProjectAllocationsAsync(int? userId = null, string? role = null);
        Task<ProjectAllocationDto?> GetProjectAllocationByIdAsync(int id);
        Task<ProjectAllocationDto> CreateProjectAllocationAsync(ProjectAllocationDto dto);
        Task<ProjectAllocationDto?> UpdateProjectAllocationAsync(int id, ProjectAllocationDto dto);
        Task<ProjectAllocationDto?> DeleteProjectAllocationAsync(int id);
    }
}
