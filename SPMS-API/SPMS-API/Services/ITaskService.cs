using SPMS_API.DTO;

namespace SPMS_API.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetAllTasksAsync(int? userId = null, string? role = null);
        Task<TaskDto?> GetTaskByIdAsync(int id);
        Task<TaskDto> CreateTaskAsync(TaskDto dto);
        Task<TaskDto?> UpdateTaskAsync(int id, TaskDto dto);
        Task<TaskDto?> DeleteTaskAsync(int id);

        Task<IEnumerable<TaskStatusDto>> GetAllTaskStatusesAsync();
        Task<TaskStatusDto?> GetTaskStatusByIdAsync(int id);
        Task<TaskStatusDto> CreateTaskStatusAsync(TaskStatusDto dto);
        Task<TaskStatusDto?> UpdateTaskStatusAsync(int id, TaskStatusDto dto);
        Task<TaskStatusDto?> DeleteTaskStatusAsync(int id);

        Task<IEnumerable<TaskPriorityDto>> GetAllTaskPrioritiesAsync();
        Task<TaskPriorityDto?> GetTaskPriorityByIdAsync(int id);
        Task<TaskPriorityDto> CreateTaskPriorityAsync(TaskPriorityDto dto);
        Task<TaskPriorityDto?> UpdateTaskPriorityAsync(int id, TaskPriorityDto dto);
        Task<TaskPriorityDto?> DeleteTaskPriorityAsync(int id);
    }
}
