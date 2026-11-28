using SPMS_API.DTO;

namespace SPMS_API.Services
{
    public interface IUserService
    {
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<UserDto?> GetUserByIdAsync(int id);
        Task<UserDto> CreateUserAsync(UserDto dto);
        Task<UserDto?> UpdateUserAsync(int id, UserDto dto);
        Task<UserDto?> DeleteUserAsync(int id);
        Task<bool> EmailExistsAsync(string email, int? excludeUserId = null);
        Task<(bool Success, string Message, LoginResponseDto? Data)> LoginAsync(UserLoginDto dto);
        Task<(bool Success, string Message)> ChangePasswordAsync(int userId, ChangePasswordDto dto);
    }
}
