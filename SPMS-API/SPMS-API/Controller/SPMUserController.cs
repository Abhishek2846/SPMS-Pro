using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SPMS_API.DTO;
using SPMS_API.Models;
using SPMS_API.Services;

namespace SPMS_API.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class SPMUserController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IValidator<UserDto> _validator;
        private readonly IValidator<UserLoginDto> _loginValidator;

        public SPMUserController(
            IUserService userService,
            IValidator<UserDto> validator,
            IValidator<UserLoginDto> loginValidator)
        {
            _userService = userService;
            _validator = validator;
            _loginValidator = loginValidator;
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<ActionResult<ApiResponse<LoginResponseDto>>> Login([FromBody] UserLoginDto dto)
        {
            try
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
            catch (Exception ex)
            {
                return BadRequest(new ApiResponse<LoginResponseDto>
                {
                    Success = false,
                    Message = "Error occurred during login",
                    Errors = new List<string> { ex.Message }
                });
            }
        }

        [HttpGet]
        [Authorize]
        public async Task<ActionResult<ApiResponse<IEnumerable<UserDto>>>> GetUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(new ApiResponse<IEnumerable<UserDto>>
            {
                Success = true,
                Message = "Users Retrieved Successfully",
                Data = users
            });
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<ActionResult<ApiResponse<UserDto>>> GetUserByID(int id)
        {
            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
            {
                return NotFound(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "User not found"
                });
            }

            return Ok(new ApiResponse<UserDto>
            {
                Success = true,
                Message = "User Retrieved Successfully",
                Data = user
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserDto>>> CreateUser([FromBody] UserDto dto)
        {
            try
            {
                var validationResult = await _validator.ValidateAsync(dto);
                if (!validationResult.IsValid)
                {
                    return BadRequest(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "Validation failed",
                        Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                    });
                }

                var emailExists = await _userService.EmailExistsAsync(dto.Email);
                if (emailExists)
                {
                    return BadRequest(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "A user with this email already exists."
                    });
                }

                var createdUser = await _userService.CreateUserAsync(dto);

                return CreatedAtAction(nameof(GetUserByID), new { id = createdUser.UserID }, new ApiResponse<UserDto>
                {
                    Success = true,
                    Message = "User Created Successfully",
                    Data = createdUser
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "Error occurred while adding user",
                    Errors = new List<string> { ex.Message }
                });
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserDto>>> UpdateUser(int id, [FromBody] UserDto dto)
        {
            try
            {
                var validationResult = await _validator.ValidateAsync(dto);
                if (!validationResult.IsValid)
                {
                    return BadRequest(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "Validation failed",
                        Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                    });
                }

                var emailExists = await _userService.EmailExistsAsync(dto.Email, id);
                if (emailExists)
                {
                    return BadRequest(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "A user with this email already exists."
                    });
                }

                var updatedUser = await _userService.UpdateUserAsync(id, dto);
                if (updatedUser == null)
                {
                    return NotFound(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "User not found"
                    });
                }

                return Ok(new ApiResponse<UserDto>
                {
                    Success = true,
                    Message = "User Updated Successfully",
                    Data = updatedUser
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "Error occurred while updating user",
                    Errors = new List<string> { ex.Message }
                });
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserDto>>> DeleteUser(int id)
        {
            try
            {
                var deletedUser = await _userService.DeleteUserAsync(id);
                if (deletedUser == null)
                {
                    return NotFound(new ApiResponse<UserDto>
                    {
                        Success = false,
                        Message = "User not found"
                    });
                }

                return Ok(new ApiResponse<UserDto>
                {
                    Success = true,
                    Message = "User Deleted Successfully",
                    Data = deletedUser
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponse<UserDto>
                {
                    Success = false,
                    Message = "Error occurred while deleting user",
                    Errors = new List<string> { ex.Message }
                });
            }
        }
    }
}
