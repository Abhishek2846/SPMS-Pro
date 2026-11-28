using Microsoft.EntityFrameworkCore;
using SPMS_API.Data;
using SPMS_API.DTO;
using SPMS_API.Models;

namespace SPMS_API.Services
{
    public class RoleService : IRoleService
    {
        private readonly SpmDbContext _context;

        public RoleService(SpmDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<RoleDto>> GetAllRolesAsync()
        {
            return await _context.Roles
                .Select(r => new RoleDto
                {
                    RoleID = r.RoleID,
                    RoleName = r.RoleName,
                    Description = r.Description
                })
                .ToListAsync();
        }

        public async Task<RoleDto?> GetRoleByIdAsync(int id)
        {
            var r = await _context.Roles.FindAsync(id);
            if (r == null) return null;

            return new RoleDto
            {
                RoleID = r.RoleID,
                RoleName = r.RoleName,
                Description = r.Description
            };
        }

        public async Task<bool> RoleNameExistsAsync(string roleName, int? excludeRoleId = null)
        {
            var normalized = roleName.Trim().ToLower();
            if (excludeRoleId.HasValue)
            {
                return await _context.Roles.AnyAsync(r => r.RoleName.ToLower() == normalized && r.RoleID != excludeRoleId.Value);
            }
            return await _context.Roles.AnyAsync(r => r.RoleName.ToLower() == normalized);
        }

        public async Task<RoleDto> CreateRoleAsync(RoleDto dto)
        {
            var role = new SpmRole
            {
                RoleName = dto.RoleName.Trim(),
                Description = dto.Description
            };

            _context.Roles.Add(role);
            await _context.SaveChangesAsync();

            return new RoleDto
            {
                RoleID = role.RoleID,
                RoleName = role.RoleName,
                Description = role.Description
            };
        }

        public async Task<RoleDto?> UpdateRoleAsync(int id, RoleDto dto)
        {
            var role = await _context.Roles.FindAsync(id);
            if (role == null) return null;

            role.RoleName = dto.RoleName.Trim();
            role.Description = dto.Description;
            await _context.SaveChangesAsync();

            return new RoleDto
            {
                RoleID = role.RoleID,
                RoleName = role.RoleName,
                Description = role.Description
            };
        }

        public async Task<RoleDto?> DeleteRoleAsync(int id)
        {
            var role = await _context.Roles.FindAsync(id);
            if (role == null) return null;

            _context.Roles.Remove(role);
            await _context.SaveChangesAsync();

            return new RoleDto
            {
                RoleID = role.RoleID,
                RoleName = role.RoleName,
                Description = role.Description
            };
        }

        public async Task<IEnumerable<UserRoleDto>> GetAllUserRolesAsync()
        {
            return await _context.UserRoles
                .Include(ur => ur.User)
                .Include(ur => ur.Role)
                .Select(ur => new UserRoleDto
                {
                    RolePermissionID = ur.RolePermissionID,
                    RoleID = ur.RoleID,
                    RoleName = ur.Role != null ? ur.Role.RoleName : string.Empty,
                    UserID = ur.UserID,
                    UserFullName = ur.User != null ? ur.User.FullName : string.Empty,
                    UserEmail = ur.User != null ? ur.User.Email : string.Empty
                })
                .ToListAsync();
        }

        public async Task<UserRoleDto?> GetUserRoleByIdAsync(int id)
        {
            var ur = await _context.UserRoles
                .Include(item => item.User)
                .Include(item => item.Role)
                .FirstOrDefaultAsync(item => item.RolePermissionID == id);

            if (ur == null) return null;

            return new UserRoleDto
            {
                RolePermissionID = ur.RolePermissionID,
                RoleID = ur.RoleID,
                RoleName = ur.Role != null ? ur.Role.RoleName : string.Empty,
                UserID = ur.UserID,
                UserFullName = ur.User != null ? ur.User.FullName : string.Empty,
                UserEmail = ur.User != null ? ur.User.Email : string.Empty
            };
        }

        public async Task<bool> UserRoleExistsAsync(int userId, int roleId, int? excludeId = null)
        {
            if (excludeId.HasValue)
            {
                return await _context.UserRoles.AnyAsync(ur => ur.UserID == userId && ur.RoleID == roleId && ur.RolePermissionID != excludeId.Value);
            }
            return await _context.UserRoles.AnyAsync(ur => ur.UserID == userId && ur.RoleID == roleId);
        }

        public async Task<UserRoleDto> CreateUserRoleAsync(UserRoleDto dto)
        {
            var userRole = new SpmUserRole
            {
                RoleID = dto.RoleID,
                UserID = dto.UserID
            };

            _context.UserRoles.Add(userRole);
            await _context.SaveChangesAsync();

            var role = await _context.Roles.FindAsync(dto.RoleID);
            var user = await _context.Users.FindAsync(dto.UserID);

            return new UserRoleDto
            {
                RolePermissionID = userRole.RolePermissionID,
                RoleID = userRole.RoleID,
                RoleName = role?.RoleName ?? string.Empty,
                UserID = userRole.UserID,
                UserFullName = user?.FullName ?? string.Empty,
                UserEmail = user?.Email ?? string.Empty
            };
        }

        public async Task<UserRoleDto?> UpdateUserRoleAsync(int id, UserRoleDto dto)
        {
            var userRole = await _context.UserRoles.FindAsync(id);
            if (userRole == null) return null;

            userRole.RoleID = dto.RoleID;
            userRole.UserID = dto.UserID;
            await _context.SaveChangesAsync();

            var role = await _context.Roles.FindAsync(dto.RoleID);
            var user = await _context.Users.FindAsync(dto.UserID);

            return new UserRoleDto
            {
                RolePermissionID = userRole.RolePermissionID,
                RoleID = userRole.RoleID,
                RoleName = role?.RoleName ?? string.Empty,
                UserID = userRole.UserID,
                UserFullName = user?.FullName ?? string.Empty,
                UserEmail = user?.Email ?? string.Empty
            };
        }

        public async Task<UserRoleDto?> DeleteUserRoleAsync(int id)
        {
            var userRole = await _context.UserRoles
                .Include(ur => ur.Role)
                .Include(ur => ur.User)
                .FirstOrDefaultAsync(ur => ur.RolePermissionID == id);

            if (userRole == null) return null;

            _context.UserRoles.Remove(userRole);
            await _context.SaveChangesAsync();

            return new UserRoleDto
            {
                RolePermissionID = userRole.RolePermissionID,
                RoleID = userRole.RoleID,
                RoleName = userRole.Role?.RoleName ?? string.Empty,
                UserID = userRole.UserID,
                UserFullName = userRole.User?.FullName ?? string.Empty,
                UserEmail = userRole.User?.Email ?? string.Empty
            };
        }

        public async Task<IEnumerable<UserTypeDto>> GetAllUserTypesAsync()
        {
            return await _context.UserTypes
                .Select(ut => new UserTypeDto
                {
                    UserTypeID = ut.UserTypeID,
                    UserTypeName = ut.UserTypeName,
                    Description = ut.Description
                })
                .ToListAsync();
        }

        public async Task<UserTypeDto?> GetUserTypeByIdAsync(int id)
        {
            var ut = await _context.UserTypes.FindAsync(id);
            if (ut == null) return null;

            return new UserTypeDto
            {
                UserTypeID = ut.UserTypeID,
                UserTypeName = ut.UserTypeName,
                Description = ut.Description
            };
        }

        public async Task<UserTypeDto> CreateUserTypeAsync(UserTypeDto dto)
        {
            var userType = new SpmUserType
            {
                UserTypeName = dto.UserTypeName.Trim(),
                Description = dto.Description
            };

            _context.UserTypes.Add(userType);
            await _context.SaveChangesAsync();

            return new UserTypeDto
            {
                UserTypeID = userType.UserTypeID,
                UserTypeName = userType.UserTypeName,
                Description = userType.Description
            };
        }

        public async Task<UserTypeDto?> UpdateUserTypeAsync(int id, UserTypeDto dto)
        {
            var userType = await _context.UserTypes.FindAsync(id);
            if (userType == null) return null;

            userType.UserTypeName = dto.UserTypeName.Trim();
            userType.Description = dto.Description;
            await _context.SaveChangesAsync();

            return new UserTypeDto
            {
                UserTypeID = userType.UserTypeID,
                UserTypeName = userType.UserTypeName,
                Description = userType.Description
            };
        }

        public async Task<UserTypeDto?> DeleteUserTypeAsync(int id)
        {
            var userType = await _context.UserTypes.FindAsync(id);
            if (userType == null) return null;

            _context.UserTypes.Remove(userType);
            await _context.SaveChangesAsync();

            return new UserTypeDto
            {
                UserTypeID = userType.UserTypeID,
                UserTypeName = userType.UserTypeName,
                Description = userType.Description
            };
        }
    }
}
