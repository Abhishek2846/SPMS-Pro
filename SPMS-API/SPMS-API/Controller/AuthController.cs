using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SPMS_API.DTO;
using SPMS_API.Models;
using SPMS_API.Services;
using System.Security.Claims;

namespace SPMS_API.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IValidator<UserLoginDto> _loginValidator;
        private readonly IValidator<ChangePasswordDto> _changePasswordValidator;

        public AuthController(
            IUserService userService,
            IValidator<UserLoginDto> loginValidator,
            IValidator<ChangePasswordDto> changePasswordValidator)
        {
            _userService = userService;
            _loginValidator = loginValidator;
            _changePasswordValidator = changePasswordValidator;
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<ActionResult<ApiResponse<LoginResponseDto>>> Login([FromBody] UserLoginDto dto)
        {
            var validationResult = await _loginValidator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<LoginResponseDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var (success, message, loginData) = await _userService.LoginAsync(dto);
            if (!success)
            {
                if (message.Contains("deactivated", StringComparison.OrdinalIgnoreCase))
                {
                    return BadRequest(new ApiResponse<LoginResponseDto>
                    {
                        Success = false,
                        Message = message
                    });
                }

                return Unauthorized(new ApiResponse<LoginResponseDto>
                {
                    Success = false,
                    Message = message
                });
            }

            return Ok(new ApiResponse<LoginResponseDto>
            {
                Success = true,
                Message = message,
                Data = loginData
            });
        }

        [HttpGet("me")]
        [Authorize]
        public async Task<ActionResult<ApiResponse<UserDto>>> GetCurrentUser()
        {
            var userIdClaim = User.FindFirst("userId")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
            {
                return Unauthorized(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "Invalid user token claims."
                });
            }

            var user = await _userService.GetUserByIdAsync(userId);
            if (user == null)
            {
                return NotFound(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "User not found."
                });
            }

            return Ok(new ApiResponse<UserDto>
            {
                Success = true,
                Message = "User profile retrieved successfully",
                Data = user
            });
        }

        [HttpPost("change-password")]
        [Authorize]
        public async Task<ActionResult<ApiResponse<object>>> ChangePassword([FromBody] ChangePasswordDto dto)
        {
            var validationResult = await _changePasswordValidator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<object>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var userIdClaim = User.FindFirst("userId")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
            {
                return Unauthorized(new ApiResponse<object>
                {
                    Success = false,
                    Message = "Invalid user token claims."
                });
            }

            var (success, message) = await _userService.ChangePasswordAsync(userId, dto);
            if (!success)
            {
                return BadRequest(new ApiResponse<object>
                {
                    Success = false,
                    Message = message
                });
            }

            return Ok(new ApiResponse<object>
            {
                Success = true,
                Message = message
            });
        }
    }
}
