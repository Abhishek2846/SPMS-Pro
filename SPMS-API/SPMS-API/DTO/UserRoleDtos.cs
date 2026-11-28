using System.ComponentModel.DataAnnotations;

namespace SPMS_API.DTO;

public class UserRoleDto
{
    public int RolePermissionID { get; set; }
    public int RoleID { get; set; }
    public string RoleName { get; set; } = string.Empty;
    public int UserID { get; set; }
    public string UserFullName { get; set; } = string.Empty;
    public string UserEmail { get; set; } = string.Empty;
}
