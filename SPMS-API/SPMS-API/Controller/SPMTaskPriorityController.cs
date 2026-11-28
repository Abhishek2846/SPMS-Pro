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
    public class SPMTaskPriorityController : ControllerBase
    {
        private readonly ITaskService _taskService;
        private readonly IValidator<TaskPriorityDto> _validator;

        public SPMTaskPriorityController(ITaskService taskService, IValidator<TaskPriorityDto> validator)
        {
            _taskService = taskService;
            _validator = validator;
        }

        [HttpGet]
        public async Task<ActionResult<ApiResponse<IEnumerable<TaskPriorityDto>>>> GetTaskPriorities()
        {
            var taskPriorities = await _taskService.GetAllTaskPrioritiesAsync();
            return Ok(new ApiResponse<IEnumerable<TaskPriorityDto>>
            {
                Success = true,
                Message = "Task Priorities Retrieved Successfully",
                Data = taskPriorities
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<TaskPriorityDto>>> GetTaskPriorityByID(int id)
        {
            var dto = await _taskService.GetTaskPriorityByIdAsync(id);
            if (dto == null)
            {
                return NotFound(new ApiResponse<TaskPriorityDto>
                {
                    Success = false,
                    Message = "Task Priority not found"
                });
            }

            return Ok(new ApiResponse<TaskPriorityDto>
            {
                Success = true,
                Message = "Task Priority Retrieved Successfully",
                Data = dto
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskPriorityDto>>> CreateTaskPriority([FromBody] TaskPriorityDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskPriorityDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.CreateTaskPriorityAsync(dto);
            return CreatedAtAction(nameof(GetTaskPriorityByID), new { id = responseDto.TaskPriorityID }, new ApiResponse<TaskPriorityDto>
            {
                Success = true,
                Message = "Task Priority Created Successfully",
                Data = responseDto
            });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskPriorityDto>>> UpdateTaskPriority(int id, [FromBody] TaskPriorityDto dto)
        {
            var validationResult = await _validator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(new ApiResponse<TaskPriorityDto>
                {
                    Success = false,
                    Message = "Validation failed",
                    Errors = validationResult.Errors.Select(e => e.ErrorMessage).ToList()
                });
            }

            var responseDto = await _taskService.UpdateTaskPriorityAsync(id, dto);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskPriorityDto>
                {
                    Success = false,
                    Message = "Task Priority not found"
                });
            }

            return Ok(new ApiResponse<TaskPriorityDto>
            {
                Success = true,
                Message = "Task Priority Updated Successfully",
                Data = responseDto
            });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,Administrator")]
        public async Task<ActionResult<ApiResponse<TaskPriorityDto>>> DeleteTaskPriority(int id)
        {
            var responseDto = await _taskService.DeleteTaskPriorityAsync(id);
            if (responseDto == null)
            {
                return NotFound(new ApiResponse<TaskPriorityDto>
                {
                    Success = false,
                    Message = "Task Priority not found"
                });
            }

            return Ok(new ApiResponse<TaskPriorityDto>
            {
                Success = true,
                Message = "Task Priority Deleted Successfully",
                Data = responseDto
            });
        }
    }
}
