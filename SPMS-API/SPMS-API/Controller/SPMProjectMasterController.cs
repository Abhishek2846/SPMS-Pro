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
    public class SPMProjectMasterController : ControllerBase
    {
        private readonly IProjectService _projectService;
        private readonly IValidator<ProjectMasterDto> _validator;

        public SPMProjectMasterController(IProjectService projectService, IValidator<ProjectMasterDto> validator)
        {
            _projectService = projectService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<ProjectMasterDto>>>> GetProjectMasters()
        {
            var projectMasters = await _projectService.GetAllProjectMastersAsync();
            return Ok(new ApiResponse<IEnumerable<ProjectMasterDto>>
            {
                Success = true,
                Message = "Project Masters Retrieved Successfully",
                Data = projectMasters
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<ProjectMasterDto>>> GetProjectMasterByID(int id)
        {
            var dto = await _projectService.GetProjectMasterByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<ProjectMasterDto>
                {
                    Success = false,
                    Message = "Project Master not found"
                });
            }

            return Ok(new ApiResponse<ProjectMasterDto>
            {
                Success = true,
                Message = "Project Master Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectMasterDto>>> CreateProjectMaster([FromBody] ProjectMasterDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<ProjectMasterDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _projectService.CreateProjectMasterAsync(dto);
            return CreatedAtAction(nameof(GetProjectMasterByID), new { id = responseDto.ProjectID }, new ApiResponse<ProjectMasterDto>
            {
                Success = true,
                Message = "Project Master Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectMasterDto>>> UpdateProjectMaster(int id, [FromBody] ProjectMasterDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<ProjectMasterDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _projectService.UpdateProjectMasterAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<ProjectMasterDto>
                {
                    Success = false,
                    Message = "Project Master not found"
                });
            }

            return Ok(new ApiResponse<ProjectMasterDto>
            {
                Success = true,
                Message = "Project Master Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<ProjectMasterDto>>> DeleteProjectMaster(int id)
        {
            var responseDto = await _projectService.DeleteProjectMasterAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<ProjectMasterDto>
                {
                    Success = false,
                    Message = "Project Master not found"
                });
            }

            return Ok(new ApiResponse<ProjectMasterDto>
            {
                Success = true,
                Message = "Project Master Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
