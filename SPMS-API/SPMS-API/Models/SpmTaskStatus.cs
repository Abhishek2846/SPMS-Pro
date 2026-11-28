using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_TaskStatus")]
public class SpmTaskStatus
{
    [Key]
    public int TaskStatusID { get; set; }

    [Required]
    [MaxLength(20)]
    public string TaskStatusName { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string TaskStatusCssClass { get; set; } = string.Empty;
}
