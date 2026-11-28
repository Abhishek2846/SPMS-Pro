using System.ComponentModel.DataAnnotations;

namespace SPMS_API.DTO;

public class TaskPriorityDto
{
    public int TaskPriorityID { get; set; }
    public string TaskPriorityName { get; set; } = string.Empty;
    public string TaskPriortyCssClass { get; set; } = string.Empty;
}
