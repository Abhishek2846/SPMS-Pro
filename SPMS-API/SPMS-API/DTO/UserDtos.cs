using System.ComponentModel.DataAnnotations;

namespace SPMS_API.DTO;

public class UserDto
{
    public int UserID { get; set; }
    public int UserTypeID { get; set; }
    public string? UserTypeName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string? UserCode { get; set; }
    public string Email { get; set; } = string.Empty;
    public string MobileNumber { get; set; } = string.Empty;
    public string? ProfilePicturePath { get; set; } = string.Empty;
    public bool IsActive { get; set; }
}

public class UserLoginDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class LoginResponseDto
{
    public string Token { get; set; } = string.Empty;
    public int UserID { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public int UserTypeID { get; set; }
    public string UserTypeName { get; set; } = string.Empty;
    public List<string> Roles { get; set; } = new();
    public UserDto? User { get; set; }
}

public class ChangePasswordDto
{
    public string CurrentPassword { get; set; } = string.Empty;
    public string NewPassword { get; set; } = string.Empty;
}
