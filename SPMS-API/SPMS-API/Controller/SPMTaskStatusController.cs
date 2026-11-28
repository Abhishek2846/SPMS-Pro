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
    public class SPMTaskStatusController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IValidator<TaskStatusDto> _validator;

        public SPMTaskStatusController(ITaskService taskService, IValidator<TaskStatusDto> validator)
        {
            _taskService = taskService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<TaskStatusDto>>>> GetTaskStatuses()
        {
            var taskStatuses = await _taskService.GetAllTaskStatusesAsync();
            return Ok(new ApiResponse<IEnumerable<TaskStatusDto>>
            {
                Success = true,
                Message = "Task Statuses Retrieved Successfully",
                Data = taskStatuses
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<TaskStatusDto>>> GetTaskStatusByID(int id)
        {
            var dto = await _taskService.GetTaskStatusByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<TaskStatusDto>
                {
                    Success = false,
                    Message = "Task Status not found"
                });
            }

            return Ok(new ApiResponse<TaskStatusDto>
            {
                Success = true,
                Message = "Task Status Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskStatusDto>>> CreateTaskStatus([FromBody] TaskStatusDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskStatusDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.CreateTaskStatusAsync(dto);
            return CreatedAtAction(nameof(GetTaskStatusByID), new { id = responseDto.TaskStatusID }, new ApiResponse<TaskStatusDto>
            {
                Success = true,
                Message = "Task Status Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskStatusDto>>> UpdateTaskStatus(int id, [FromBody] TaskStatusDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskStatusDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.UpdateTaskStatusAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskStatusDto>
                {
                    Success = false,
                    Message = "Task Status not found"
                });
            }

            return Ok(new ApiResponse<TaskStatusDto>
            {
                Success = true,
                Message = "Task Status Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskStatusDto>>> DeleteTaskStatus(int id)
        {
            var responseDto = await _taskService.DeleteTaskStatusAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskStatusDto>
                {
                    Success = false,
                    Message = "Task Status not found"
                });
            }

            return Ok(new ApiResponse<TaskStatusDto>
            {
                Success = true,
                Message = "Task Status Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
