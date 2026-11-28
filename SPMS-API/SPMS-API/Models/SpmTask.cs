using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_Task")]
public class SpmTask
{
    [Key]
    public int TaskID { get; set; }

    [Required]
    public int ProjectAllocationID { get; set; }

    [ForeignKey("ProjectAllocationID")]
    public SpmProjectAllocation? ProjectAllocation { get; set; }

    [Required]
    [MaxLength(200)]
    public string TaskTitle { get; set; } = string.Empty;

    public string? TaskDescription { get; set; }

    [Required]
    public int TaskStatusID { get; set; }

    [ForeignKey("TaskStatusID")]
    public SpmTaskStatus? TaskStatus { get; set; }

    [Required]
    public int TaskPriorityID { get; set; }

    [ForeignKey("TaskPriorityID")]
    public SpmTaskPriority? TaskPriority { get; set; }

    [Column(TypeName = "decimal(5, 2)")]
    public decimal AssignedScore { get; set; }

    [Column(TypeName = "decimal(5, 2)")]
    public decimal? EarnedScore { get; set; }

    [Column(TypeName = "decimal(5, 2)")]
    public decimal ProgressPercentage { get; set; } = 0.00m;

    public DateTime TaskAssignedDate { get; set; } = DateTime.UtcNow;

    public DateTime? TaskStartDate { get; set; }

    public DateTime? TaskDueDate { get; set; }

    public DateTime? TaskCompletedDate { get; set; }

    public DateTime? NextFollowUpDate { get; set; }

    [MaxLength(500)]
    public string? FacultyRemarks { get; set; }

    [MaxLength(500)]
    public string? StudentRemarks { get; set; }
}
