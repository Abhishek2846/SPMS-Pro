using System.ComponentModel.DataAnnotations;

namespace SPMS_API.DTO;

public class TaskStatusDto
{
    public int TaskStatusID { get; set; }
    public string TaskStatusName { get; set; } = string.Empty;
    public string TaskStatusCssClass { get; set; } = string.Empty;
}
