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
    public class SPMUserTypeController : ControllerBase
    {
        private readonly IRoleService _roleService;
        private readonly IValidator<UserTypeDto> _validator;

        public SPMUserTypeController(IRoleService roleService, IValidator<UserTypeDto> validator)
        {
            _roleService = roleService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<UserTypeDto>>>> GetUserTypes()
        {
            var userTypes = await _roleService.GetAllUserTypesAsync();
            return Ok(new ApiResponse<IEnumerable<UserTypeDto>>
            {
                Success = true,
                Message = "UserTypes Retrieved Successfully",
                Data = userTypes
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<UserTypeDto>>> GetUserTypeByID(int id)
        {
            var dto = await _roleService.GetUserTypeByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<UserTypeDto>
                {
                    Success = false,
                    Message = "UserType not found"
                });
            }

            return Ok(new ApiResponse<UserTypeDto>
            {
                Success = true,
                Message = "UserType Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserTypeDto>>> CreateUserType([FromBody] UserTypeDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<UserTypeDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _roleService.CreateUserTypeAsync(dto);
            return CreatedAtAction(nameof(GetUserTypeByID), new { id = responseDto.UserTypeID }, new ApiResponse<UserTypeDto>
            {
                Success = true,
                Message = "UserType Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserTypeDto>>> UpdateUserType(int id, [FromBody] UserTypeDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<UserTypeDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _roleService.UpdateUserTypeAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<UserTypeDto>
                {
                    Success = false,
                    Message = "UserType not found"
                });
            }

            return Ok(new ApiResponse<UserTypeDto>
            {
                Success = true,
                Message = "UserType Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<UserTypeDto>>> DeleteUserType(int id)
        {
            var responseDto = await _roleService.DeleteUserTypeAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<UserTypeDto>
                {
                    Success = false,
                    Message = "UserType not found"
                });
            }

            return Ok(new ApiResponse<UserTypeDto>
            {
                Success = true,
                Message = "UserType Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
