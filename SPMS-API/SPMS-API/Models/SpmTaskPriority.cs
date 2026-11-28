using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_TaskPriority")]
public class SpmTaskPriority
{
    [Key]
    public int TaskPriorityID { get; set; }

    [Required]
    [MaxLength(20)]
    public string TaskPriorityName { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string TaskPriortyCssClass { get; set; } = string.Empty;
}
