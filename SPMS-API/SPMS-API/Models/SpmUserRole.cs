using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_UserRole")]
public class SpmUserRole
{
    [Key]
    public int RolePermissionID { get; set; }

    [Required]
    public int RoleID { get; set; }

    [ForeignKey("RoleID")]
    public SpmRole? Role { get; set; }

    [Required]
    public int UserID { get; set; }

    [ForeignKey("UserID")]
    public SpmUser? User { get; set; }
}
