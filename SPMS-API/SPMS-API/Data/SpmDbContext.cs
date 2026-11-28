using Microsoft.EntityFrameworkCore;
using SPMS_API.Models;

namespace SPMS_API.Data;

public class SpmDbContext : DbContext
{
    public SpmDbContext(DbContextOptions<SpmDbContext> options) : base(options)
    {
    }

    public DbSet<SpmRole> Roles => Set<SpmRole>();
    public DbSet<SpmUserType> UserTypes => Set<SpmUserType>();
    public DbSet<SpmUserRole> UserRoles => Set<SpmUserRole>();
    public DbSet<SpmUser> Users => Set<SpmUser>();
    public DbSet<SpmTaskStatus> TaskStatuses => Set<SpmTaskStatus>();
    public DbSet<SpmTaskPriority> TaskPriorities => Set<SpmTaskPriority>();
    public DbSet<SpmProjectMaster> ProjectMasters => Set<SpmProjectMaster>();
    public DbSet<SpmProjectAllocation> ProjectAllocations => Set<SpmProjectAllocation>();
    public DbSet<SpmTask> Tasks => Set<SpmTask>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<SpmUser>().HasQueryFilter(u => u.IsDeleted == false);

        modelBuilder.Entity<SpmUser>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<SpmProjectAllocation>()
            .Property(p => p.ProgressPercentage)
            .HasPrecision(5, 2);

        modelBuilder.Entity<SpmTask>()
            .Property(t => t.AssignedScore)
            .HasPrecision(5, 2);

        modelBuilder.Entity<SpmTask>()
            .Property(t => t.EarnedScore)
            .HasPrecision(5, 2);

        modelBuilder.Entity<SpmTask>()
            .Property(t => t.ProgressPercentage)
            .HasPrecision(5, 2);

        modelBuilder.Entity<SpmUser>()
            .HasOne(u => u.UserType)
            .WithMany(ut => ut.Users)
            .HasForeignKey(u => u.UserTypeID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmUserRole>()
            .HasOne(ur => ur.User)
            .WithMany(u => u.UserRoles)
            .HasForeignKey(ur => ur.UserID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmUserRole>()
            .HasOne(ur => ur.Role)
            .WithMany(r => r.UserRoles)
            .HasForeignKey(ur => ur.RoleID)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<SpmProjectAllocation>()
            .HasOne(pa => pa.Project)
            .WithMany(pm => pm.ProjectAllocations)
            .HasForeignKey(pa => pa.ProjectID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmProjectAllocation>()
            .HasOne(pa => pa.Student)
            .WithMany()
            .HasForeignKey(pa => pa.StudentID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmProjectAllocation>()
            .HasOne(pa => pa.Faculty)
            .WithMany()
            .HasForeignKey(pa => pa.FacultyID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmTask>()
            .HasOne(t => t.ProjectAllocation)
            .WithMany(pa => pa.Tasks)
            .HasForeignKey(t => t.ProjectAllocationID)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<SpmTask>()
            .HasOne(t => t.TaskStatus)
            .WithMany()
            .HasForeignKey(t => t.TaskStatusID)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<SpmTask>()
            .HasOne(t => t.TaskPriority)
            .WithMany()
            .HasForeignKey(t => t.TaskPriorityID)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
