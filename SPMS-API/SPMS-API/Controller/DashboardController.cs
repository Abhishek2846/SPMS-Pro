using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SPMS_API.Data;
using SPMS_API.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SPMS_API.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly SpmDbContext _context;

        public DashboardController(SpmDbContext context)
        {
            _context = context;
        }

        [HttpGet("summary")]
        public async Task<ActionResult<ApiResponse<object>>> GetSummary()
        {
            var tasks = await _context.Tasks
                .Include(t => t.TaskStatus)
                .Select(t => new
                {
                    t.TaskID,
                    t.TaskAssignedDate,
                    t.TaskCompletedDate,
                    t.ProgressPercentage,
                    t.EarnedScore,
                    StatusName = t.TaskStatus != null ? t.TaskStatus.TaskStatusName : string.Empty
                })
                .ToListAsync();

            var days = new[] { "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun" };
            var dayMap = new Dictionary<DayOfWeek, string>
            {
                { DayOfWeek.Monday, "Mon" },
                { DayOfWeek.Tuesday, "Tue" },
                { DayOfWeek.Wednesday, "Wed" },
                { DayOfWeek.Thursday, "Thu" },
                { DayOfWeek.Friday, "Fri" },
                { DayOfWeek.Saturday, "Sat" },
                { DayOfWeek.Sunday, "Sun" }
            };

            var weeklyData = days.Select(d => new
            {
                label = d,
                current = tasks.Count(t => t.TaskCompletedDate.HasValue && dayMap[t.TaskCompletedDate.Value.DayOfWeek] == d),
                previous = tasks.Count(t => dayMap[t.TaskAssignedDate.DayOfWeek] == d)
            }).ToList();

            var months = new[] { "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" };
            var monthlyData = Enumerable.Range(1, 7).Select(m => new
            {
                label = months[m - 1],
                current = tasks.Count(t => t.TaskCompletedDate.HasValue && t.TaskCompletedDate.Value.Month == m),
                previous = tasks.Count(t => t.TaskAssignedDate.Month == m)
            }).ToList();

            var totalProjects = await _context.ProjectAllocations.CountAsync();
            var totalStudents = await _context.Users.Include(u => u.UserType).CountAsync(u => u.UserType != null && u.UserType.UserTypeName == "Student");
            var totalFaculty = await _context.Users.Include(u => u.UserType).CountAsync(u => u.UserType != null && u.UserType.UserTypeName == "Faculty");

            return Ok(new ApiResponse<object>
            {
                Success = true,
                Message = "Dashboard summary retrieved successfully",
                Data = new
                {
                    totalProjects,
                    totalStudents,
                    totalFaculty,
                    totalTasks = tasks.Count,
                    completedTasks = tasks.Count(t => t.StatusName.Equals("Completed", StringComparison.OrdinalIgnoreCase)),
                    weeklyData,
                    monthlyData
                }
            });
        }

        [HttpGet("task1")]
        public async Task<IActionResult> GetTask1()
        {
            var count = await _context.Users
                .Include(u => u.UserType)
                .CountAsync(u => u.UserType != null && u.UserType.UserTypeName == "Student");
            return Ok(new { TotalStudents = count });
        }

        [HttpGet("task2")]
        public async Task<IActionResult> GetTask2()
        {
            var count = await _context.ProjectAllocations
                .Select(pa => pa.FacultyID)
                .Distinct()
                .CountAsync();
            return Ok(new { TotalGuidingFaculty = count });
        }

        [HttpGet("task3")]
        public async Task<IActionResult> GetTask3()
        {
            var count = await _context.ProjectMasters.CountAsync();
            return Ok(new { TotalProjects = count });
        }

        [HttpGet("task4")]
        public async Task<IActionResult> GetTask4()
        {
            var result = await _context.Tasks
                .GroupBy(t => t.TaskStatus != null ? t.TaskStatus.TaskStatusName : "Unknown")
                .Select(g => new
                {
                    Status = g.Key,
                    Tasks = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task5")]
        public async Task<IActionResult> GetTask5()
        {
            var result = await _context.Tasks
                .GroupBy(t => t.TaskPriority != null ? t.TaskPriority.TaskPriorityName : "Unknown")
                .Select(g => new
                {
                    Priority = g.Key,
                    Tasks = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task6")]
        public async Task<IActionResult> GetTask6()
        {
            var result = await _context.ProjectAllocations
                .GroupBy(pa => pa.Faculty != null ? pa.Faculty.FullName : "Unknown")
                .Select(g => new
                {
                    Faculty = g.Key,
                    Projects = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task7")]
        public async Task<IActionResult> GetTask7()
        {
            var result = await _context.Tasks
                .GroupBy(t => t.ProjectAllocation != null && t.ProjectAllocation.Student != null ? t.ProjectAllocation.Student.FullName : "Unknown")
                .Select(g => new
                {
                    Student = g.Key,
                    Tasks = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task8")]
        public async Task<IActionResult> GetTask8()
        {
            var result = await _context.Tasks
                .Where(t => t.EarnedScore != null && t.ProjectAllocation != null && t.ProjectAllocation.Student != null)
                .GroupBy(t => t.ProjectAllocation!.Student!.FullName)
                .Select(g => new
                {
                    Student = g.Key,
                    AvgScore = Math.Round(g.Average(t => (double)(t.EarnedScore ?? 0)), 2)
                })
                .OrderByDescending(x => x.AvgScore)
                .Take(10)
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task9")]
        public async Task<IActionResult> GetTask9()
        {
            var data = await _context.Tasks
                .Where(t => t.ProjectAllocation != null && t.ProjectAllocation.Student != null)
                .GroupBy(t => t.ProjectAllocation!.Student!.FullName)
                .Select(g => new
                {
                    Student = g.Key,
                    TotalTasks = g.Count(),
                    AverageScore = Math.Round(g.Average(t => (double)(t.EarnedScore ?? 0)), 2)
                })
                .OrderBy(x => x.AverageScore)
                .Take(10)
                .ToListAsync();

            var ranked = data.Select((item, idx) => new
            {
                Rank = idx + 1,
                item.Student,
                item.TotalTasks,
                item.AverageScore
            });

            return Ok(ranked);
        }

        [HttpGet("task10")]
        public async Task<IActionResult> GetTask10()
        {
            var today = DateTime.UtcNow;
            var rawTasks = await _context.Tasks
                .Where(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName != "Completed" && t.TaskDueDate != null && t.TaskDueDate < today)
                .Select(t => new
                {
                    t.TaskID,
                    t.TaskTitle,
                    Student = t.ProjectAllocation != null && t.ProjectAllocation.Student != null ? t.ProjectAllocation.Student.FullName : "Unknown",
                    Faculty = t.ProjectAllocation != null && t.ProjectAllocation.Faculty != null ? t.ProjectAllocation.Faculty.FullName : "Unknown",
                    DueDate = t.TaskDueDate
                })
                .ToListAsync();

            var result = rawTasks.Select(t => new
            {
                t.TaskID,
                t.TaskTitle,
                t.Student,
                t.Faculty,
                DueDate = t.DueDate.HasValue ? t.DueDate.Value.ToString("dd-MMM-yyyy") : string.Empty,
                DaysOverdue = t.DueDate.HasValue ? (today - t.DueDate.Value).Days : 0
            });

            return Ok(result);
        }

        [HttpGet("task11")]
        public async Task<IActionResult> GetTask11()
        {
            var today = DateTime.UtcNow;
            var nextWeek = today.AddDays(7);
            var rawTasks = await _context.Tasks
                .Where(t => t.NextFollowUpDate != null && t.NextFollowUpDate >= today && t.NextFollowUpDate <= nextWeek)
                .Select(t => new
                {
                    t.TaskTitle,
                    Student = t.ProjectAllocation != null && t.ProjectAllocation.Student != null ? t.ProjectAllocation.Student.FullName : "Unknown",
                    Faculty = t.ProjectAllocation != null && t.ProjectAllocation.Faculty != null ? t.ProjectAllocation.Faculty.FullName : "Unknown",
                    FollowUpDate = t.NextFollowUpDate
                })
                .ToListAsync();

            var result = rawTasks.Select(t => new
            {
                t.TaskTitle,
                t.Student,
                t.Faculty,
                FollowUpDate = t.FollowUpDate.HasValue ? t.FollowUpDate.Value.ToString("dd-MMM-yyyy") : string.Empty
            });

            return Ok(result);
        }

        [HttpGet("task12")]
        public async Task<IActionResult> GetTask12()
        {
            var result = await _context.ProjectAllocations
                .Where(pa => !string.IsNullOrEmpty(pa.OverAllGrade))
                .GroupBy(pa => pa.OverAllGrade)
                .Select(g => new
                {
                    Grade = g.Key,
                    Students = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task13")]
        public async Task<IActionResult> GetTask13()
        {
            var rawCompletedTasks = await _context.Tasks
                .Where(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName == "Completed" && t.TaskCompletedDate != null)
                .Select(t => new
                {
                    t.TaskCompletedDate
                })
                .ToListAsync();

            var data = rawCompletedTasks
                .GroupBy(t => new { Year = t.TaskCompletedDate!.Value.Year, Month = t.TaskCompletedDate!.Value.Month })
                .Select(g => new
                {
                    g.Key.Year,
                    MonthInt = g.Key.Month,
                    CompletedTasks = g.Count()
                })
                .OrderBy(x => x.Year).ThenBy(x => x.MonthInt)
                .ToList();

            var result = data.Select(x => new
            {
                x.Year,
                Month = System.Globalization.CultureInfo.CurrentCulture.DateTimeFormat.GetMonthName(x.MonthInt),
                x.CompletedTasks
            });

            return Ok(result);
        }

        [HttpGet("task14")]
        public async Task<IActionResult> GetTask14()
        {
            var result = await _context.UserRoles
                .Where(ur => ur.User != null && ur.User.IsActive)
                .GroupBy(ur => ur.Role != null ? ur.Role.RoleName : "Unknown")
                .Select(g => new
                {
                    Role = g.Key,
                    ActiveUsers = g.Count()
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task15")]
        public async Task<IActionResult> GetTask15()
        {
            var result = await _context.UserRoles
                .Select(ur => new
                {
                    Role = ur.Role != null ? ur.Role.RoleName : "Unknown",
                    UserName = ur.User != null ? ur.User.FullName : "Unknown"
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task16")]
        public async Task<IActionResult> GetTask16()
        {
            var result = await _context.UserRoles
                .GroupBy(ur => ur.Role != null ? ur.Role.RoleName : "Unknown")
                .Select(g => new
                {
                    Role = g.Key,
                    TotalUsers = g.Count()
                })
                .Where(x => x.TotalUsers > 10)
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task17")]
        public async Task<IActionResult> GetTask17()
        {
            var result = await _context.UserRoles
                .GroupBy(ur => ur.Role != null ? ur.Role.RoleName : "Unknown")
                .Select(g => new
                {
                    Role = g.Key,
                    TotalUsers = g.Count(),
                    ActiveUsers = g.Count(ur => ur.User != null && ur.User.IsActive),
                    InactiveUsers = g.Count(ur => ur.User == null || !ur.User.IsActive)
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task18")]
        public async Task<IActionResult> GetTask18()
        {
            var today = DateTime.UtcNow;
            var nextWeek = today.AddDays(7);
            var rawTasks = await _context.Tasks
                .Where(t => t.TaskDueDate != null && t.TaskDueDate >= today && t.TaskDueDate <= nextWeek)
                .Select(t => new
                {
                    t.TaskID,
                    t.TaskTitle,
                    Project = t.ProjectAllocation != null && t.ProjectAllocation.Project != null ? t.ProjectAllocation.Project.ProjectTitle : "Unknown",
                    Student = t.ProjectAllocation != null && t.ProjectAllocation.Student != null ? t.ProjectAllocation.Student.FullName : "Unknown",
                    DueDate = t.TaskDueDate
                })
                .ToListAsync();

            var result = rawTasks.Select(t => new
            {
                t.TaskID,
                t.TaskTitle,
                t.Project,
                t.Student,
                DueDate = t.DueDate.HasValue ? t.DueDate.Value.ToString("dd-MMM-yyyy") : string.Empty,
                DaysRemaining = t.DueDate.HasValue ? (t.DueDate.Value - today).Days : 0
            });

            return Ok(result);
        }

        [HttpGet("task19")]
        public async Task<IActionResult> GetTask19()
        {
            var result = await _context.ProjectAllocations
                .Select(pa => new
                {
                    Project = pa.Project != null ? pa.Project.ProjectTitle : "Unknown",
                    Tasks = pa.Tasks.Count(),
                    Completed = pa.Tasks.Count(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName == "Completed"),
                    Pending = pa.Tasks.Count(t => t.TaskStatus == null || t.TaskStatus.TaskStatusName != "Completed"),
                    AvgProgress = pa.Tasks.Any() ? Math.Round(pa.Tasks.Average(t => (double)t.ProgressPercentage), 2) : 0
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task20")]
        public async Task<IActionResult> GetTask20()
        {
            var result = await _context.ProjectAllocations
                .Select(pa => new
                {
                    Project = pa.Project != null ? pa.Project.ProjectTitle : "Unknown",
                    TotalAssignedScore = pa.Tasks.Sum(t => t.AssignedScore),
                    TotalEarnedScore = pa.Tasks.Sum(t => t.EarnedScore ?? 0),
                    ScorePercentage = pa.Tasks.Sum(t => t.AssignedScore) > 0
                        ? Math.Round((double)(pa.Tasks.Sum(t => t.EarnedScore ?? 0) / pa.Tasks.Sum(t => t.AssignedScore)) * 100, 2)
                        : 0
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task21")]
        public async Task<IActionResult> GetTask21()
        {
            var rawAllocations = await _context.ProjectAllocations
                .Select(pa => new
                {
                    ProjectTitle = pa.Project != null ? pa.Project.ProjectTitle : "Unknown",
                    EarnedScores = pa.Tasks.Where(t => t.EarnedScore != null).Select(t => (double)t.EarnedScore!.Value).ToList()
                })
                .ToListAsync();

            var data = rawAllocations
                .Select(pa => new
                {
                    Project = pa.ProjectTitle,
                    AverageScore = pa.EarnedScores.Any() ? Math.Round(pa.EarnedScores.Average(), 2) : 0
                })
                .OrderByDescending(x => x.AverageScore)
                .Take(10)
                .ToList();

            var ranked = data.Select((item, idx) => new
            {
                Rank = idx + 1,
                item.Project,
                item.AverageScore
            });

            return Ok(ranked);
        }

        [HttpGet("task22")]
        public async Task<IActionResult> GetTask22()
        {
            var result = await _context.ProjectAllocations
                .GroupBy(pa => pa.Faculty != null ? pa.Faculty.FullName : "Unknown")
                .Select(g => new
                {
                    Faculty = g.Key,
                    TotalProjects = g.Count(),
                    TotalTasks = g.Sum(pa => pa.Tasks.Count()),
                    AvgProgress = g.Any() ? Math.Round(g.Average(pa => (double)pa.ProgressPercentage), 2) : 0
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task23")]
        public async Task<IActionResult> GetTask23()
        {
            var result = await _context.ProjectAllocations
                .GroupBy(pa => pa.Student != null ? pa.Student.FullName : "Unknown")
                .Select(g => new
                {
                    Student = g.Key,
                    TotalTasks = g.Sum(pa => pa.Tasks.Count()),
                    CompletedTasks = g.Sum(pa => pa.Tasks.Count(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName == "Completed")),
                    PendingTasks = g.Sum(pa => pa.Tasks.Count(t => t.TaskStatus == null || t.TaskStatus.TaskStatusName != "Completed")),
                    AvgScore = g.Any() ? Math.Round(g.Average(pa => pa.Tasks.Any() ? pa.Tasks.Average(t => (double)(t.EarnedScore ?? 0)) : 0), 2) : 0
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task24")]
        public async Task<IActionResult> GetTask24()
        {
            var today = DateTime.UtcNow;
            var result = await _context.ProjectAllocations
                .Where(pa => pa.ProjectEndDate < today && pa.ProgressPercentage < 100)
                .Select(pa => new
                {
                    Project = pa.Project != null ? pa.Project.ProjectTitle : "Unknown",
                    Student = pa.Student != null ? pa.Student.FullName : "Unknown",
                    Faculty = pa.Faculty != null ? pa.Faculty.FullName : "Unknown",
                    EndDate = pa.ProjectEndDate.ToString("dd-MMM-yyyy"),
                    Progress = pa.ProgressPercentage
                })
                .ToListAsync();
            return Ok(result);
        }

        [HttpGet("task25")]
        public async Task<IActionResult> GetTask25()
        {
            var rawCompletedTasks = await _context.Tasks
                .Where(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName == "Completed" && t.TaskCompletedDate != null)
                .Select(t => new
                {
                    t.TaskCompletedDate
                })
                .ToListAsync();

            var result = rawCompletedTasks
                .GroupBy(t => new { Year = t.TaskCompletedDate!.Value.Year, Month = t.TaskCompletedDate!.Value.Month })
                .Select(g => new
                {
                    g.Key.Year,
                    Month = g.Key.Month,
                    CompletedTasks = g.Count()
                })
                .OrderBy(x => x.Year).ThenBy(x => x.Month)
                .ToList();

            return Ok(result);
        }

        [HttpGet("task26")]
        public async Task<IActionResult> GetTask26()
        {
            var data = await _context.ProjectAllocations
                .GroupBy(pa => pa.Faculty != null ? pa.Faculty.FullName : "Unknown")
                .Select(g => new
                {
                    Faculty = g.Key,
                    AvgProgress = g.Any() ? Math.Round(g.Average(pa => (double)pa.ProgressPercentage), 2) : 0
                })
                .OrderByDescending(x => x.AvgProgress)
                .ToListAsync();

            var ranked = data.Select((item, idx) => new
            {
                Rank = idx + 1,
                item.Faculty,
                item.AvgProgress
            });

            return Ok(ranked);
        }

        [HttpGet("task27")]
        public async Task<IActionResult> GetTask27()
        {
            var today = DateTime.UtcNow;
            var result = await _context.ProjectAllocations
                .Select(pa => new
                {
                    Project = pa.Project != null ? pa.Project.ProjectTitle : "Unknown",
                    TotalTasks = pa.Tasks.Count(),
                    Completed = pa.Tasks.Count(t => t.TaskStatus != null && t.TaskStatus.TaskStatusName == "Completed"),
                    Pending = pa.Tasks.Count(t => t.TaskStatus == null || t.TaskStatus.TaskStatusName != "Completed"),
                    Overdue = pa.Tasks.Count(t => (t.TaskStatus == null || t.TaskStatus.TaskStatusName != "Completed") && t.TaskDueDate != null && t.TaskDueDate < today)
                })
                .ToListAsync();
            return Ok(result);
        }
    }
}
