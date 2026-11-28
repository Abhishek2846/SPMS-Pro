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
    public class SPMRoleController : ControllerBase
    {
        private readonly IRoleService _roleService;
        private readonly IValidator<RoleDto> _validator;

        public SPMRoleController(IRoleService roleService, IValidator<RoleDto> validator)
        {
            _roleService = roleService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<RoleDto>>>> GetRoles()
        {
            var roles = await _roleService.GetAllRolesAsync();
            return Ok(new ApiResponse<IEnumerable<RoleDto>>
            {
                Success = true,
                Message = "Roles Retrieved Successfully",
                Data = roles
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<RoleDto>>> GetRoleByID(int id)
        {
            var dto = await _roleService.GetRoleByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "Role not found"
                });
            }

            return Ok(new ApiResponse<RoleDto>
            {
                Success = true,
                Message = "Role Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<RoleDto>>> CreateRole([FromBody] RoleDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            if (await _roleService.RoleNameExistsAsync(dto.RoleName))
            {
                return BadRequest(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "A role with this name already exists."
                });
            }

            var responseDto = await _roleService.CreateRoleAsync(dto);
            return CreatedAtAction(nameof(GetRoleByID), new { id = responseDto.RoleID }, new ApiResponse<RoleDto>
            {
                Success = true,
                Message = "Role Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<RoleDto>>> UpdateRole(int id, [FromBody] RoleDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            if (await _roleService.RoleNameExistsAsync(dto.RoleName, id))
            {
                return BadRequest(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "A role with this name already exists."
                });
            }

            var responseDto = await _roleService.UpdateRoleAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "Role not found"
                });
            }

            return Ok(new ApiResponse<RoleDto>
            {
                Success = true,
                Message = "Role Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<RoleDto>>> DeleteRole(int id)
        {
            var responseDto = await _roleService.DeleteRoleAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<RoleDto>
                {
                    Success = false,
                    Message = "Role not found"
                });
            }

            return Ok(new ApiResponse<RoleDto>
            {
                Success = true,
                Message = "Role Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
