using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using SPMS_API.Data;
using SPMS_API.DTO;
using SPMS_API.Models;

namespace SPMS_API.Services
{
    public class UserService : IUserService
    {
        private readonly SpmDbContext _context;
        private readonly TokenServices _tokenServices;
        private readonly IPasswordHasher<SpmUser> _passwordHasher;

        public UserService(
            SpmDbContext context,
            TokenServices tokenServices,
            IPasswordHasher<SpmUser> passwordHasher)
        {
            _context = context;
            _tokenServices = tokenServices;
            _passwordHasher = passwordHasher;
        }

        public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
        {
            return await _context.Users
                .Include(u => u.UserType)
                .Select(u => new UserDto
                {
                    UserID = u.UserID,
                    UserTypeID = u.UserTypeID,
                    UserTypeName = u.UserType != null ? u.UserType.UserTypeName : string.Empty,
                    FullName = u.FullName,
                    UserCode = u.UserCode,
                    Email = u.Email,
                    MobileNumber = u.MobileNumber,
                    ProfilePicturePath = u.ProfilePicturePath,
                    IsActive = u.IsActive
                })
                .ToListAsync();
        }

        public async Task<UserDto?> GetUserByIdAsync(int id)
        {
            var u = await _context.Users
                .Include(user => user.UserType)
                .FirstOrDefaultAsync(item => item.UserID == id);

            if (u == null) return null;

            return new UserDto
            {
                UserID = u.UserID,
                UserTypeID = u.UserTypeID,
                UserTypeName = u.UserType != null ? u.UserType.UserTypeName : string.Empty,
                FullName = u.FullName,
                UserCode = u.UserCode,
                Email = u.Email,
                MobileNumber = u.MobileNumber,
                ProfilePicturePath = u.ProfilePicturePath,
                IsActive = u.IsActive
            };
        }

        public async Task<bool> EmailExistsAsync(string email, int? excludeUserId = null)
        {
            var normalizedEmail = email.Trim().ToLower();
            if (excludeUserId.HasValue)
            {
                return await _context.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail && u.UserID != excludeUserId.Value && (u.IsDeleted == null || u.IsDeleted == false));
            }

            return await _context.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail && (u.IsDeleted == null || u.IsDeleted == false));
        }

        public async Task<UserDto> CreateUserAsync(UserDto dto)
        {
            var user = new SpmUser
            {
                UserTypeID = dto.UserTypeID,
                FullName = dto.FullName,
                UserCode = string.IsNullOrWhiteSpace(dto.UserCode) ? $"USR{Random.Shared.Next(100, 999)}" : dto.UserCode,
                Email = dto.Email.Trim(),
                MobileNumber = dto.MobileNumber,
                ProfilePicturePath = string.IsNullOrWhiteSpace(dto.ProfilePicturePath) ? "/images/users/default.png" : dto.ProfilePicturePath,
                IsActive = true,
                IsDeleted = false
            };

            user.Password = _passwordHasher.HashPassword(user, "Default@123");

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var createdUser = await _context.Users
                .Include(u => u.UserType)
                .FirstOrDefaultAsync(u => u.UserID == user.UserID);

            return new UserDto
            {
                UserID = user.UserID,
                UserTypeID = user.UserTypeID,
                UserTypeName = createdUser?.UserType?.UserTypeName ?? string.Empty,
                FullName = user.FullName,
                UserCode = user.UserCode,
                Email = user.Email,
                MobileNumber = user.MobileNumber,
                ProfilePicturePath = user.ProfilePicturePath,
                IsActive = user.IsActive
            };
        }

        public async Task<UserDto?> UpdateUserAsync(int id, UserDto dto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return null;

            user.UserTypeID = dto.UserTypeID;
            user.FullName = dto.FullName;
            if (!string.IsNullOrWhiteSpace(dto.UserCode)) user.UserCode = dto.UserCode;
            user.Email = dto.Email.Trim();
            user.MobileNumber = dto.MobileNumber;
            if (!string.IsNullOrWhiteSpace(dto.ProfilePicturePath)) user.ProfilePicturePath = dto.ProfilePicturePath;
            user.IsActive = dto.IsActive;

            await _context.SaveChangesAsync();

            var updatedUser = await _context.Users
                .Include(u => u.UserType)
                .FirstOrDefaultAsync(u => u.UserID == user.UserID);

            return new UserDto
            {
                UserID = user.UserID,
                UserTypeID = user.UserTypeID,
                UserTypeName = updatedUser?.UserType?.UserTypeName ?? string.Empty,
                FullName = user.FullName,
                UserCode = user.UserCode,
                Email = user.Email,
                MobileNumber = user.MobileNumber,
                ProfilePicturePath = user.ProfilePicturePath,
                IsActive = user.IsActive
            };
        }

        public async Task<UserDto?> DeleteUserAsync(int id)
        {
            var user = await _context.Users
                .Include(u => u.UserType)
                .FirstOrDefaultAsync(u => u.UserID == id);

            if (user == null) return null;

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return new UserDto
            {
                UserID = user.UserID,
                UserTypeID = user.UserTypeID,
                UserTypeName = user.UserType?.UserTypeName ?? string.Empty,
                FullName = user.FullName,
                UserCode = user.UserCode,
                Email = user.Email,
                MobileNumber = user.MobileNumber,
                ProfilePicturePath = user.ProfilePicturePath,
                IsActive = user.IsActive
            };
        }

        public async Task<(bool Success, string Message, LoginResponseDto? Data)> LoginAsync(UserLoginDto dto)
        {
            var email = dto.Email.Trim().ToLower();
            var user = await _context.Users
                .Include(u => u.UserType)
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .FirstOrDefaultAsync(u => u.Email.ToLower() == email && (u.IsDeleted == null || u.IsDeleted == false));

            if (user == null || !VerifyAndUpgradePassword(user, dto.Password, out var needsSave))
            {
                return (false, "Invalid email or password.", null);
            }

            if (needsSave)
            {
                await _context.SaveChangesAsync();
            }

            if (!user.IsActive)
            {
                return (false, "Your account is deactivated. Please contact an administrator.", null);
            }

            var userTypeName = user.UserType?.UserTypeName ?? "Student";
            var userRoles = user.UserRoles
                .Where(ur => ur.Role != null)
                .Select(ur => ur.Role!.RoleName)
                .ToList();

            if (!userRoles.Contains(userTypeName, StringComparer.OrdinalIgnoreCase))
            {
                userRoles.Add(userTypeName);
            }

            var token = _tokenServices.GenerateToken(user.Email, user.UserID, userTypeName, userRoles);

            var responseDto = new LoginResponseDto
            {
                Token = token,
                UserID = user.UserID,
                FullName = user.FullName,
                Email = user.Email,
                UserTypeID = user.UserTypeID,
                UserTypeName = userTypeName,
                Roles = userRoles,
                User = new UserDto
                {
                    UserID = user.UserID,
                    UserTypeID = user.UserTypeID,
                    UserTypeName = userTypeName,
                    FullName = user.FullName,
                    UserCode = user.UserCode,
                    Email = user.Email,
                    MobileNumber = user.MobileNumber,
                    ProfilePicturePath = user.ProfilePicturePath,
                    IsActive = user.IsActive
                }
            };

            return (true, "Login successful", responseDto);
        }

        public async Task<(bool Success, string Message)> ChangePasswordAsync(int userId, ChangePasswordDto dto)
        {
            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                return (false, "User not found.");
            }

            if (!VerifyAndUpgradePassword(user, dto.CurrentPassword, out _))
            {
                return (false, "Current password is incorrect.");
            }

            user.Password = _passwordHasher.HashPassword(user, dto.NewPassword);
            await _context.SaveChangesAsync();

            return (true, "Password changed successfully.");
        }

        private bool VerifyAndUpgradePassword(SpmUser user, string providedPassword, out bool upgraded)
        {
            upgraded = false;
            try
            {
                var result = _passwordHasher.VerifyHashedPassword(user, user.Password, providedPassword);
                if (result == PasswordVerificationResult.Success)
                {
                    return true;
                }
                if (result == PasswordVerificationResult.SuccessRehashNeeded)
                {
                    user.Password = _passwordHasher.HashPassword(user, providedPassword);
                    upgraded = true;
                    return true;
                }
            }
            catch (FormatException)
            {
            }

            if (!user.Password.StartsWith("AQAAAA") && user.Password == providedPassword)
            {
                user.Password = _passwordHasher.HashPassword(user, providedPassword);
                upgraded = true;
                return true;
            }

            return false;
        }
    }
}
