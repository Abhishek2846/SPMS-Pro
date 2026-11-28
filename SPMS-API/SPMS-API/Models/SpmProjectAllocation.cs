using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_ProjectAllocation")]
public class SpmProjectAllocation
{
    [Key]

    public int ProjectAllocationID { get; set; }

    [Required]
    public int ProjectID { get; set; }

    [ForeignKey("ProjectID")]
    public SpmProjectMaster? Project { get; set; }

    [Required]
    public int StudentID { get; set; }

    [ForeignKey("StudentID")]
    public SpmUser? Student { get; set; }

    [Required]
    public int FacultyID { get; set; }

    [ForeignKey("FacultyID")]
    public SpmUser? Faculty { get; set; }

    public DateTime AssignedDate { get; set; } = DateTime.UtcNow;

    public DateTime ProjectStartDate { get; set; }

    public DateTime ProjectEndDate { get; set; }

    public int TotalTasksGiven { get; set; } = 0;

    public int TotalCompletedTasks { get; set; } = 0;

    [Column(TypeName = "decimal(5, 2)")]
    public decimal ProgressPercentage { get; set; } = 0.00m;

    [MaxLength(1)]
    public string? OverAllGrade { get; set; }

    public ICollection<SpmTask> Tasks { get; set; } = new List<SpmTask>();
}
