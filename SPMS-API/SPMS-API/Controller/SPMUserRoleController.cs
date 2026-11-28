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
    [Authorize]
    public class SPMUserRoleController : ControllerBase
    {
        private readonly IRoleService _roleService;
        private readonly IValidator<UserRoleDto> _validator;

        public SPMUserRoleController(IRoleService roleService, IValidator<UserRoleDto> validator)
        {
            _roleService = roleService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<UserRoleDto>>>> GetUserRoles()
        {
            var userRoles = await _roleService.GetAllUserRolesAsync();
            return Ok(new ApiResponse<IEnumerable<UserRoleDto>>
            {
                Success = true,
                Message = "User Roles Retrieved Successfully",
                Data = userRoles
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<UserRoleDto>>> GetUserRoleByID(int id)
        {
            var dto = await _roleService.GetUserRoleByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "User Role not found"
                });
            }

            return Ok(new ApiResponse<UserRoleDto>
            {
                Success = true,
                Message = "User Role Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserRoleDto>>> CreateUserRole([FromBody] UserRoleDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            if (await _roleService.UserRoleExistsAsync(dto.UserID, dto.RoleID))
            {
                return BadRequest(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "This user is already assigned to this role."
                });
            }

            var responseDto = await _roleService.CreateUserRoleAsync(dto);
            return CreatedAtAction(nameof(GetUserRoleByID), new { id = responseDto.RolePermissionID }, new ApiResponse<UserRoleDto>
            {
                Success = true,
                Message = "User Role Assigned Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserRoleDto>>> UpdateUserRole(int id, [FromBody] UserRoleDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            if (await _roleService.UserRoleExistsAsync(dto.UserID, dto.RoleID, id))
            {
                return BadRequest(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "This user is already assigned to this role."
                });
            }

            var responseDto = await _roleService.UpdateUserRoleAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "User Role not found"
                });
            }

            return Ok(new ApiResponse<UserRoleDto>
            {
                Success = true,
                Message = "User Role Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserRoleDto>>> DeleteUserRole(int id)
        {
            var responseDto = await _roleService.DeleteUserRoleAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<UserRoleDto>
                {
                    Success = false,
                    Message = "User Role not found"
                });
            }

            return Ok(new ApiResponse<UserRoleDto>
            {
                Success = true,
                Message = "User Role Revoked Successfully",
                Data = responseDto
            });
        }
    }
}
