using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_ProjectMaster")]
public class SpmProjectMaster
{
    [Key]
    public int ProjectID { get; set; }

    [Required]
    [MaxLength(200)]
    public string ProjectTitle { get; set; } = string.Empty;

    public string? Description { get; set; }

    public ICollection<SpmProjectAllocation> ProjectAllocations { get; set; } = new List<SpmProjectAllocation>();
}
