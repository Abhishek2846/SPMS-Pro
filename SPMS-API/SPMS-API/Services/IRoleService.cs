using SPMS_API.DTO;

namespace SPMS_API.Services
{
    public interface IRoleService
    {
        Task<IEnumerable<RoleDto>> GetAllRolesAsync();
        Task<RoleDto?> GetRoleByIdAsync(int id);
        Task<bool> RoleNameExistsAsync(string roleName, int? excludeRoleId = null);
        Task<RoleDto> CreateRoleAsync(RoleDto dto);
        Task<RoleDto?> UpdateRoleAsync(int id, RoleDto dto);
        Task<RoleDto?> DeleteRoleAsync(int id);

        Task<IEnumerable<UserRoleDto>> GetAllUserRolesAsync();
        Task<UserRoleDto?> GetUserRoleByIdAsync(int id);
        Task<bool> UserRoleExistsAsync(int userId, int roleId, int? excludeId = null);
        Task<UserRoleDto> CreateUserRoleAsync(UserRoleDto dto);
        Task<UserRoleDto?> UpdateUserRoleAsync(int id, UserRoleDto dto);
        Task<UserRoleDto?> DeleteUserRoleAsync(int id);

        Task<IEnumerable<UserTypeDto>> GetAllUserTypesAsync();
        Task<UserTypeDto?> GetUserTypeByIdAsync(int id);
        Task<UserTypeDto> CreateUserTypeAsync(UserTypeDto dto);
        Task<UserTypeDto?> UpdateUserTypeAsync(int id, UserTypeDto dto);
        Task<UserTypeDto?> DeleteUserTypeAsync(int id);
    }
}
