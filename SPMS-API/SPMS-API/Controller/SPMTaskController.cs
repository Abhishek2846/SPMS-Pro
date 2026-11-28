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
    public class SPMTaskController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IValidator<TaskDto> _validator;

        public SPMTaskController(ITaskService taskService, IValidator<TaskDto> validator)
        {
            _taskService = taskService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<TaskDto>>>> GetTasks()
        {
            var role = User.FindFirst("userType")?.Value ?? User.FindFirst(ClaimTypes.Role)?.Value;
            var userIdClaim = User.FindFirst("userId")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            int? userId = int.TryParse(userIdClaim, out var uid) ? uid : null;

            var tasks = await _taskService.GetAllTasksAsync(userId, role);
            return Ok(new ApiResponse<IEnumerable<TaskDto>>
            {
                Success = true,
                Message = "Tasks Retrieved Successfully",
                Data = tasks
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<TaskDto>>> GetTaskByID(int id)
        {
            var dto = await _taskService.GetTaskByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<TaskDto>
                {
                    Success = false,
                    Message = "Task not found"
                });
            }

            return Ok(new ApiResponse<TaskDto>
            {
                Success = true,
                Message = "Task Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member,Student")]
        public async Task<ActionResult<ApiResponse<TaskDto>>> CreateTask([FromBody] TaskDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.CreateTaskAsync(dto);
            return CreatedAtAction(nameof(GetTaskByID), new { id = responseDto.TaskID }, new ApiResponse<TaskDto>
            {
                Success = true,
                Message = "Task Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member,Student")]
        public async Task<ActionResult<ApiResponse<TaskDto>>> UpdateTask(int id, [FromBody] TaskDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.UpdateTaskAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskDto>
                {
                    Success = false,
                    Message = "Task not found"
                });
            }

            return Ok(new ApiResponse<TaskDto>
            {
                Success = true,
                Message = "Task Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator,Faculty,Faculty Member")]
        public async Task<ActionResult<ApiResponse<TaskDto>>> DeleteTask(int id)
        {
            var responseDto = await _taskService.DeleteTaskAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskDto>
                {
                    Success = false,
                    Message = "Task not found"
                });
            }

            return Ok(new ApiResponse<TaskDto>
            {
                Success = true,
                Message = "Task Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
