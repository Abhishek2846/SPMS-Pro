using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_UserType")]
public class SpmUserType
{
    [Key]
    public int UserTypeID { get; set; }

    [Required]
    [MaxLength(50)]
    public string UserTypeName { get; set; } = string.Empty;

    [MaxLength(250)]
    public string? Description { get; set; }

    public ICollection<SpmUser> Users { get; set; } = new List<SpmUser>();
}
