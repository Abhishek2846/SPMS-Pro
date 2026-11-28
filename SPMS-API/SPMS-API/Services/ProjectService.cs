using Microsoft.EntityFrameworkCore;
using SPMS_API.Data;
using SPMS_API.DTO;
using SPMS_API.Models;

namespace SPMS_API.Services
{
    public class ProjectService : IProjectService
    {
        private readonly SpmDbContext _context;

        public ProjectService(SpmDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ProjectMasterDto>> GetAllProjectMastersAsync()
        {
            return await _context.ProjectMasters
                .Select(pm => new ProjectMasterDto
                {
                    ProjectID = pm.ProjectID,
                    ProjectTitle = pm.ProjectTitle,
                    Description = pm.Description
                })
                .ToListAsync();
        }

        public async Task<ProjectMasterDto?> GetProjectMasterByIdAsync(int id)
        {
            var pm = await _context.ProjectMasters.FindAsync(id);
            if (pm == null) return null;

            return new ProjectMasterDto
            {
                ProjectID = pm.ProjectID,
                ProjectTitle = pm.ProjectTitle,
                Description = pm.Description
            };
        }

        public async Task<ProjectMasterDto> CreateProjectMasterAsync(ProjectMasterDto dto)
        {
            var projectMaster = new SpmProjectMaster
            {
                ProjectTitle = dto.ProjectTitle,
                Description = dto.Description
            };

            _context.ProjectMasters.Add(projectMaster);
            await _context.SaveChangesAsync();

            return new ProjectMasterDto
            {
                ProjectID = projectMaster.ProjectID,
                ProjectTitle = projectMaster.ProjectTitle,
                Description = projectMaster.Description
            };
        }

        public async Task<ProjectMasterDto?> UpdateProjectMasterAsync(int id, ProjectMasterDto dto)
        {
            var pm = await _context.ProjectMasters.FindAsync(id);
            if (pm == null) return null;

            pm.ProjectTitle = dto.ProjectTitle;
            pm.Description = dto.Description;
            await _context.SaveChangesAsync();

            return new ProjectMasterDto
            {
                ProjectID = pm.ProjectID,
                ProjectTitle = pm.ProjectTitle,
                Description = pm.Description
            };
        }

        public async Task<ProjectMasterDto?> DeleteProjectMasterAsync(int id)
        {
            var pm = await _context.ProjectMasters.FindAsync(id);
            if (pm == null) return null;

            _context.ProjectMasters.Remove(pm);
            await _context.SaveChangesAsync();

            return new ProjectMasterDto
            {
                ProjectID = pm.ProjectID,
                ProjectTitle = pm.ProjectTitle,
                Description = pm.Description
            };
        }

        public async Task<IEnumerable<ProjectAllocationDto>> GetAllProjectAllocationsAsync(int? userId = null, string? role = null)
        {
            var query = _context.ProjectAllocations
                .Include(pa => pa.Project)
                .Include(pa => pa.Student)
                .Include(pa => pa.Faculty)
                .AsQueryable();

            if (userId.HasValue && !string.IsNullOrWhiteSpace(role))
            {
                if (role.Equals("Student", StringComparison.OrdinalIgnoreCase))
                {
                    query = query.Where(pa => pa.StudentID == userId.Value);
                }
                else if (role.Equals("Faculty", StringComparison.OrdinalIgnoreCase) || role.Equals("Faculty Member", StringComparison.OrdinalIgnoreCase))
                {
                    query = query.Where(pa => pa.FacultyID == userId.Value);
                }
            }

            return await query
                .Select(pa => new ProjectAllocationDto
                {
                    ProjectAllocationID = pa.ProjectAllocationID,
                    ProjectID = pa.ProjectID,
                    ProjectTitle = pa.Project != null ? pa.Project.ProjectTitle : string.Empty,
                    StudentID = pa.StudentID,
                    StudentName = pa.Student != null ? pa.Student.FullName : string.Empty,
                    FacultyID = pa.FacultyID,
                    FacultyName = pa.Faculty != null ? pa.Faculty.FullName : string.Empty,
                    AssignedDate = pa.AssignedDate,
                    ProjectStartDate = pa.ProjectStartDate,
                    ProjectEndDate = pa.ProjectEndDate,
                    TotalTasksGiven = pa.TotalTasksGiven,
                    TotalCompletedTasks = pa.TotalCompletedTasks,
                    ProgressPercentage = pa.ProgressPercentage,
                    OverAllGrade = pa.OverAllGrade
                })
                .ToListAsync();
        }

        public async Task<ProjectAllocationDto?> GetProjectAllocationByIdAsync(int id)
        {
            var pa = await _context.ProjectAllocations
                .Include(p => p.Project)
                .Include(s => s.Student)
                .Include(f => f.Faculty)
                .FirstOrDefaultAsync(item => item.ProjectAllocationID == id);

            if (pa == null) return null;

            return new ProjectAllocationDto
            {
                ProjectAllocationID = pa.ProjectAllocationID,
                ProjectID = pa.ProjectID,
                ProjectTitle = pa.Project != null ? pa.Project.ProjectTitle : string.Empty,
                StudentID = pa.StudentID,
                StudentName = pa.Student != null ? pa.Student.FullName : string.Empty,
                FacultyID = pa.FacultyID,
                FacultyName = pa.Faculty != null ? pa.Faculty.FullName : string.Empty,
                AssignedDate = pa.AssignedDate,
                ProjectStartDate = pa.ProjectStartDate,
                ProjectEndDate = pa.ProjectEndDate,
                TotalTasksGiven = pa.TotalTasksGiven,
                TotalCompletedTasks = pa.TotalCompletedTasks,
                ProgressPercentage = pa.ProgressPercentage,
                OverAllGrade = pa.OverAllGrade
            };
        }

        public async Task<ProjectAllocationDto> CreateProjectAllocationAsync(ProjectAllocationDto dto)
        {
            var pa = new SpmProjectAllocation
            {
                ProjectID = dto.ProjectID,
                StudentID = dto.StudentID,
                FacultyID = dto.FacultyID,
                AssignedDate = DateTime.UtcNow,
                ProjectStartDate = dto.ProjectStartDate,
                ProjectEndDate = dto.ProjectEndDate,
                TotalTasksGiven = dto.TotalTasksGiven,
                TotalCompletedTasks = 0,
                ProgressPercentage = 0.00m,
                OverAllGrade = dto.OverAllGrade
            };

            _context.ProjectAllocations.Add(pa);
            await _context.SaveChangesAsync();

            return (await GetProjectAllocationByIdAsync(pa.ProjectAllocationID))!;
        }

        public async Task<ProjectAllocationDto?> UpdateProjectAllocationAsync(int id, ProjectAllocationDto dto)
        {
            var pa = await _context.ProjectAllocations.FindAsync(id);
            if (pa == null) return null;

            pa.ProjectID = dto.ProjectID;
            pa.StudentID = dto.StudentID;
            pa.FacultyID = dto.FacultyID;
            pa.ProjectStartDate = dto.ProjectStartDate;
            pa.ProjectEndDate = dto.ProjectEndDate;
            pa.TotalTasksGiven = dto.TotalTasksGiven;
            pa.TotalCompletedTasks = dto.TotalCompletedTasks;
            pa.ProgressPercentage = dto.ProgressPercentage;
            pa.OverAllGrade = dto.OverAllGrade;

            await _context.SaveChangesAsync();

            return await GetProjectAllocationByIdAsync(pa.ProjectAllocationID);
        }

        public async Task<ProjectAllocationDto?> DeleteProjectAllocationAsync(int id)
        {
            var existing = await GetProjectAllocationByIdAsync(id);
            if (existing == null) return null;

            var pa = await _context.ProjectAllocations.FindAsync(id);
            if (pa != null)
            {
                _context.ProjectAllocations.Remove(pa);
                await _context.SaveChangesAsync();
            }

            return existing;
        }
    }
}
