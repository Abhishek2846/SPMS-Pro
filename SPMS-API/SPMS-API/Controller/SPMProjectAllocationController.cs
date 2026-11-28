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
    [Authorize]
    public class SPMProjectAllocationController : ControllerBase
    {
        private readonly IProjectService _projectService;
        private readonly IValidator<ProjectAllocationDto> _validator;

        public SPMProjectAllocationController(IProjectService projectService, IValidator<ProjectAllocationDto> validator)
        {
            _projectService = projectService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<ProjectAllocationDto>>>> GetProjectAllocations()
        {
            var role = User.FindFirst("userType")?.Value ?? User.FindFirst(ClaimTypes.Role)?.Value;
            var userIdClaim = User.FindFirst("userId")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            int? userId = int.TryParse(userIdClaim, out var uid) ? uid : null;

            var projectAllocations = await _projectService.GetAllProjectAllocationsAsync(userId, role);
            return Ok(new ApiResponse<IEnumerable<ProjectAllocationDto>>
            {
                Success = true,
                Message = "Project Allocations Retrieved Successfully",
                Data = projectAllocations
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<ProjectAllocationDto>>> GetProjectAllocationByID(int id)
        {
            var dto = await _projectService.GetProjectAllocationByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<ProjectAllocationDto>
                {
                    Success = false,
                    Message = "Project Allocation not found"
                });
            }

            return Ok(new ApiResponse<ProjectAllocationDto>
            {
                Success = true,
                Message = "Project Allocation Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectAllocationDto>>> CreateProjectAllocation([FromBody] ProjectAllocationDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<ProjectAllocationDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _projectService.CreateProjectAllocationAsync(dto);
            return CreatedAtAction(nameof(GetProjectAllocationByID), new { id = responseDto.ProjectAllocationID }, new ApiResponse<ProjectAllocationDto>
            {
                Success = true,
                Message = "Project Allocation Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectAllocationDto>>> UpdateProjectAllocation(int id, [FromBody] ProjectAllocationDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<ProjectAllocationDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _projectService.UpdateProjectAllocationAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<ProjectAllocationDto>
                {
                    Success = false,
                    Message = "Project Allocation not found"
                });
            }

            return Ok(new ApiResponse<ProjectAllocationDto>
            {
                Success = true,
                Message = "Project Allocation Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectAllocationDto>>> DeleteProjectAllocation(int id)
        {
            var responseDto = await _projectService.DeleteProjectAllocationAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<ProjectAllocationDto>
                {
                    Success = false,
                    Message = "Project Allocation not found"
                });
            }

            return Ok(new ApiResponse<ProjectAllocationDto>
            {
                Success = true,
                Message = "Project Allocation Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
