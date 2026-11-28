using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SPMS_API.Models;

[Table("SPM_User")]
public class SpmUser
{
    [Key]
    public int UserID { get; set; }

    [Required]
    public int UserTypeID { get; set; }

    [ForeignKey("UserTypeID")]
    public SpmUserType? UserType { get; set; }

    [Required]
    [MaxLength(150)]
    public string FullName { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? UserCode { get; set; }

    [Required]
    [MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;

    [Required]
    [MaxLength(15)]
    public string MobileNumber { get; set; } = string.Empty;

    [Required]
    [MaxLength(500)]
    public string ProfilePicturePath { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;

    public bool? IsDeleted { get; set; } = false;

    public ICollection<SpmUserRole> UserRoles { get; set; } = new List<SpmUserRole>();
}
