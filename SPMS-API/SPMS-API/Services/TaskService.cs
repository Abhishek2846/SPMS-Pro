using Microsoft.EntityFrameworkCore;
using SPMS_API.Data;
using SPMS_API.DTO;
using SPMS_API.Models;

namespace SPMS_API.Services
{
    public class TaskService : ITaskService
    {
        private readonly SpmDbContext _context;

        public TaskService(SpmDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<TaskDto>> GetAllTasksAsync(int? userId = null, string? role = null)
        {
            var query = _context.Tasks
                .Include(t => t.ProjectAllocation)
                    .ThenInclude(pa => pa != null ? pa.Project : null)
                .Include(t => t.TaskStatus)
                .Include(t => t.TaskPriority)
                .AsQueryable();

            if (userId.HasValue && !string.IsNullOrWhiteSpace(role))
            {
                if (role.Equals("Student", StringComparison.OrdinalIgnoreCase))
                {
                    query = query.Where(t => t.ProjectAllocation != null && t.ProjectAllocation.StudentID == userId.Value);
                }
                else if (role.Equals("Faculty", StringComparison.OrdinalIgnoreCase) || role.Equals("Faculty Member", StringComparison.OrdinalIgnoreCase))
                {
                    query = query.Where(t => t.ProjectAllocation != null && t.ProjectAllocation.FacultyID == userId.Value);
                }
            }

            return await query
                .Select(t => new TaskDto
                {
                    TaskID = t.TaskID,
                    ProjectAllocationID = t.ProjectAllocationID,
                    ProjectTitle = t.ProjectAllocation != null && t.ProjectAllocation.Project != null ? t.ProjectAllocation.Project.ProjectTitle : string.Empty,
                    TaskTitle = t.TaskTitle,
                    TaskDescription = t.TaskDescription,
                    TaskStatusID = t.TaskStatusID,
                    TaskStatusName = t.TaskStatus != null ? t.TaskStatus.TaskStatusName : string.Empty,
                    TaskPriorityID = t.TaskPriorityID,
                    TaskPriorityName = t.TaskPriority != null ? t.TaskPriority.TaskPriorityName : string.Empty,
                    AssignedScore = t.AssignedScore,
                    EarnedScore = t.EarnedScore,
                    ProgressPercentage = t.ProgressPercentage,
                    TaskAssignedDate = t.TaskAssignedDate,
                    TaskStartDate = t.TaskStartDate,
                    TaskDueDate = t.TaskDueDate,
                    TaskCompletedDate = t.TaskCompletedDate,
                    NextFollowUpDate = t.NextFollowUpDate,
                    FacultyRemarks = t.FacultyRemarks,
                    StudentRemarks = t.StudentRemarks
                })
                .ToListAsync();
        }

        public async Task<TaskDto?> GetTaskByIdAsync(int id)
        {
            var t = await _context.Tasks
                .Include(item => item.ProjectAllocation)
                    .ThenInclude(pa => pa != null ? pa.Project : null)
                .Include(item => item.TaskStatus)
                .Include(item => item.TaskPriority)
                .FirstOrDefaultAsync(item => item.TaskID == id);

            if (t == null) return null;

            return new TaskDto
            {
                TaskID = t.TaskID,
                ProjectAllocationID = t.ProjectAllocationID,
                ProjectTitle = t.ProjectAllocation != null && t.ProjectAllocation.Project != null ? t.ProjectAllocation.Project.ProjectTitle : string.Empty,
                TaskTitle = t.TaskTitle,
                TaskDescription = t.TaskDescription,
                TaskStatusID = t.TaskStatusID,
                TaskStatusName = t.TaskStatus != null ? t.TaskStatus.TaskStatusName : string.Empty,
                TaskPriorityID = t.TaskPriorityID,
                TaskPriorityName = t.TaskPriority != null ? t.TaskPriority.TaskPriorityName : string.Empty,
                AssignedScore = t.AssignedScore,
                EarnedScore = t.EarnedScore,
                ProgressPercentage = t.ProgressPercentage,
                TaskAssignedDate = t.TaskAssignedDate,
                TaskStartDate = t.TaskStartDate,
                TaskDueDate = t.TaskDueDate,
                TaskCompletedDate = t.TaskCompletedDate,
                NextFollowUpDate = t.NextFollowUpDate,
                FacultyRemarks = t.FacultyRemarks,
                StudentRemarks = t.StudentRemarks
            };
        }

        public async Task<TaskDto> CreateTaskAsync(TaskDto dto)
        {
            var task = new SpmTask
            {
                ProjectAllocationID = dto.ProjectAllocationID,
                TaskTitle = dto.TaskTitle,
                TaskDescription = dto.TaskDescription,
                TaskStatusID = dto.TaskStatusID,
                TaskPriorityID = dto.TaskPriorityID,
                AssignedScore = dto.AssignedScore,
                EarnedScore = dto.EarnedScore,
                ProgressPercentage = dto.ProgressPercentage,
                TaskAssignedDate = DateTime.UtcNow,
                TaskStartDate = dto.TaskStartDate,
                TaskDueDate = dto.TaskDueDate,
                TaskCompletedDate = dto.TaskCompletedDate,
                NextFollowUpDate = dto.NextFollowUpDate,
                FacultyRemarks = dto.FacultyRemarks,
                StudentRemarks = dto.StudentRemarks
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();
            await RecalculateProjectAllocationProgressAsync(task.ProjectAllocationID);

            return (await GetTaskByIdAsync(task.TaskID))!;
        }

        public async Task<TaskDto?> UpdateTaskAsync(int id, TaskDto dto)
        {
            var oldTask = await _context.Tasks.FindAsync(id);
            if (oldTask == null) return null;

            oldTask.ProjectAllocationID = dto.ProjectAllocationID;
            oldTask.TaskTitle = dto.TaskTitle;
            oldTask.TaskDescription = dto.TaskDescription;
            oldTask.TaskStatusID = dto.TaskStatusID;
            oldTask.TaskPriorityID = dto.TaskPriorityID;
            oldTask.AssignedScore = dto.AssignedScore;
            oldTask.EarnedScore = dto.EarnedScore;
            oldTask.ProgressPercentage = dto.ProgressPercentage;
            oldTask.TaskStartDate = dto.TaskStartDate;
            oldTask.TaskDueDate = dto.TaskDueDate;
            oldTask.TaskCompletedDate = dto.TaskCompletedDate;
            oldTask.NextFollowUpDate = dto.NextFollowUpDate;
            oldTask.FacultyRemarks = dto.FacultyRemarks;
            oldTask.StudentRemarks = dto.StudentRemarks;

            await _context.SaveChangesAsync();
            await RecalculateProjectAllocationProgressAsync(oldTask.ProjectAllocationID);

            return await GetTaskByIdAsync(oldTask.TaskID);
        }

        public async Task<TaskDto?> DeleteTaskAsync(int id)
        {
            var existing = await GetTaskByIdAsync(id);
            if (existing == null) return null;

            var task = await _context.Tasks.FindAsync(id);
            if (task != null)
            {
                var allocId = task.ProjectAllocationID;
                _context.Tasks.Remove(task);
                await _context.SaveChangesAsync();
                await RecalculateProjectAllocationProgressAsync(allocId);
            }

            return existing;
        }

        private async Task RecalculateProjectAllocationProgressAsync(int projectAllocationId)
        {
            var allocation = await _context.ProjectAllocations
                .Include(pa => pa.Tasks)
                    .ThenInclude(t => t.TaskStatus)
                .FirstOrDefaultAsync(pa => pa.ProjectAllocationID == projectAllocationId);

            if (allocation == null) return;

            var tasks = allocation.Tasks.ToList();
            allocation.TotalTasksGiven = tasks.Count;
            allocation.TotalCompletedTasks = tasks.Count(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName.Equals("Completed", StringComparison.OrdinalIgnoreCase));
            allocation.ProgressPercentage = tasks.Count > 0 ? Math.Round(tasks.Average(t => t.ProgressPercentage), 2) : 0.00m;

            await _context.SaveChangesAsync();
        }

        public async Task<IEnumerable<TaskStatusDto>> GetAllTaskStatusesAsync()
        {
            return await _context.TaskStatuses
                .Select(s => new TaskStatusDto
                {
                    TaskStatusID = s.TaskStatusID,
                    TaskStatusName = s.TaskStatusName,
                    TaskStatusCssClass = s.TaskStatusCssClass
                })
                .ToListAsync();
        }

        public async Task<TaskStatusDto?> GetTaskStatusByIdAsync(int id)
        {
            var s = await _context.TaskStatuses.FindAsync(id);
            if (s == null) return null;

            return new TaskStatusDto
            {
                TaskStatusID = s.TaskStatusID,
                TaskStatusName = s.TaskStatusName,
                TaskStatusCssClass = s.TaskStatusCssClass
            };
        }

        public async Task<TaskStatusDto> CreateTaskStatusAsync(TaskStatusDto dto)
        {
            var status = new SpmTaskStatus
            {
                TaskStatusName = dto.TaskStatusName,
                TaskStatusCssClass = dto.TaskStatusCssClass
            };

            _context.TaskStatuses.Add(status);
            await _context.SaveChangesAsync();

            return new TaskStatusDto
            {
                TaskStatusID = status.TaskStatusID,
                TaskStatusName = status.TaskStatusName,
                TaskStatusCssClass = status.TaskStatusCssClass
            };
        }

        public async Task<TaskStatusDto?> UpdateTaskStatusAsync(int id, TaskStatusDto dto)
        {
            var status = await _context.TaskStatuses.FindAsync(id);
            if (status == null) return null;

            status.TaskStatusName = dto.TaskStatusName;
            status.TaskStatusCssClass = dto.TaskStatusCssClass;
            await _context.SaveChangesAsync();

            return new TaskStatusDto
            {
                TaskStatusID = status.TaskStatusID,
                TaskStatusName = status.TaskStatusName,
                TaskStatusCssClass = status.TaskStatusCssClass
            };
        }

        public async Task<TaskStatusDto?> DeleteTaskStatusAsync(int id)
        {
            var status = await _context.TaskStatuses.FindAsync(id);
            if (status == null) return null;

            _context.TaskStatuses.Remove(status);
            await _context.SaveChangesAsync();

            return new TaskStatusDto
            {
                TaskStatusID = status.TaskStatusID,
                TaskStatusName = status.TaskStatusName,
                TaskStatusCssClass = status.TaskStatusCssClass
            };
        }

        public async Task<IEnumerable<TaskPriorityDto>> GetAllTaskPrioritiesAsync()
        {
            return await _context.TaskPriorities
                .Select(p => new TaskPriorityDto
                {
                    TaskPriorityID = p.TaskPriorityID,
                    TaskPriorityName = p.TaskPriorityName,
                    TaskPriortyCssClass = p.TaskPriortyCssClass
                })
                .ToListAsync();
        }

        public async Task<TaskPriorityDto?> GetTaskPriorityByIdAsync(int id)
        {
            var p = await _context.TaskPriorities.FindAsync(id);
            if (p == null) return null;

            return new TaskPriorityDto
            {
                TaskPriorityID = p.TaskPriorityID,
                TaskPriorityName = p.TaskPriorityName,
                TaskPriortyCssClass = p.TaskPriortyCssClass
            };
        }

        public async Task<TaskPriorityDto> CreateTaskPriorityAsync(TaskPriorityDto dto)
        {
            var priority = new SpmTaskPriority
            {
                TaskPriorityName = dto.TaskPriorityName,
                TaskPriortyCssClass = dto.TaskPriortyCssClass
            };

            _context.TaskPriorities.Add(priority);
            await _context.SaveChangesAsync();

            return new TaskPriorityDto
            {
                TaskPriorityID = priority.TaskPriorityID,
                TaskPriorityName = priority.TaskPriorityName,
                TaskPriortyCssClass = priority.TaskPriortyCssClass
            };
        }

        public async Task<TaskPriorityDto?> UpdateTaskPriorityAsync(int id, TaskPriorityDto dto)
        {
            var priority = await _context.TaskPriorities.FindAsync(id);
            if (priority == null) return null;

            priority.TaskPriorityName = dto.TaskPriorityName;
            priority.TaskPriortyCssClass = dto.TaskPriortyCssClass;
            await _context.SaveChangesAsync();

            return new TaskPriorityDto
            {
                TaskPriorityID = priority.TaskPriorityID,
                TaskPriorityName = priority.TaskPriorityName,
                TaskPriortyCssClass = priority.TaskPriortyCssClass
            };
        }

        public async Task<TaskPriorityDto?> DeleteTaskPriorityAsync(int id)
        {
            var priority = await _context.TaskPriorities.FindAsync(id);
            if (priority == null) return null;

            _context.TaskPriorities.Remove(priority);
            await _context.SaveChangesAsync();

            return new TaskPriorityDto
            {
                TaskPriorityID = priority.TaskPriorityID,
                TaskPriorityName = priority.TaskPriorityName,
                TaskPriortyCssClass = priority.TaskPriortyCssClass
            };
        }
    }
}
