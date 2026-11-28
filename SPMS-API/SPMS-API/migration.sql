IF OBJECT_ID(N'[__EFMigrationsHistory]') IS NULL
BEGIN
    CREATE TABLE [__EFMigrationsHistory] (
        [MigrationId] nvarchar(150) NOT NULL,
        [ProductVersion] nvarchar(32) NOT NULL,
        CONSTRAINT [PK___EFMigrationsHistory] PRIMARY KEY ([MigrationId])
    );
END;
GO

BEGIN TRANSACTION;
IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_ProjectMaster] (
        [ProjectID] int NOT NULL IDENTITY,
        [ProjectTitle] nvarchar(200) NOT NULL,
        [Description] nvarchar(max) NULL,
        CONSTRAINT [PK_SPM_ProjectMaster] PRIMARY KEY ([ProjectID])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_Role] (
        [RoleID] int NOT NULL IDENTITY,
        [RoleName] nvarchar(50) NOT NULL,
        [Description] nvarchar(250) NULL,
        CONSTRAINT [PK_SPM_Role] PRIMARY KEY ([RoleID])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_TaskPriority] (
        [TaskPriorityID] int NOT NULL IDENTITY,
        [TaskPriorityName] nvarchar(20) NOT NULL,
        [TaskPriortyCssClass] nvarchar(20) NOT NULL,
        CONSTRAINT [PK_SPM_TaskPriority] PRIMARY KEY ([TaskPriorityID])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_TaskStatus] (
        [TaskStatusID] int NOT NULL IDENTITY,
        [TaskStatusName] nvarchar(20) NOT NULL,
        [TaskStatusCssClass] nvarchar(100) NOT NULL,
        CONSTRAINT [PK_SPM_TaskStatus] PRIMARY KEY ([TaskStatusID])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_UserType] (
        [UserTypeID] int NOT NULL IDENTITY,
        [UserTypeName] nvarchar(50) NOT NULL,
        [Description] nvarchar(250) NULL,
        CONSTRAINT [PK_SPM_UserType] PRIMARY KEY ([UserTypeID])
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_User] (
        [UserID] int NOT NULL IDENTITY,
        [UserTypeID] int NOT NULL,
        [FullName] nvarchar(150) NOT NULL,
        [UserCode] nvarchar(100) NULL,
        [Email] nvarchar(150) NOT NULL,
        [Password] nvarchar(max) NOT NULL,
        [MobileNumber] nvarchar(15) NOT NULL,
        [ProfilePicturePath] nvarchar(500) NOT NULL,
        [IsActive] bit NOT NULL,
        [IsDeleted] bit NULL,
        CONSTRAINT [PK_SPM_User] PRIMARY KEY ([UserID]),
        CONSTRAINT [FK_SPM_User_SPM_UserType_UserTypeID] FOREIGN KEY ([UserTypeID]) REFERENCES [SPM_UserType] ([UserTypeID]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_ProjectAllocation] (
        [ProjectAllocationID] int NOT NULL IDENTITY,
        [ProjectID] int NOT NULL,
        [StudentID] int NOT NULL,
        [FacultyID] int NOT NULL,
        [AssignedDate] datetime2 NOT NULL,
        [ProjectStartDate] datetime2 NOT NULL,
        [ProjectEndDate] datetime2 NOT NULL,
        [TotalTasksGiven] int NOT NULL,
        [TotalCompletedTasks] int NOT NULL,
        [ProgressPercentage] decimal(5,2) NOT NULL,
        [OverAllGrade] nvarchar(1) NULL,
        CONSTRAINT [PK_SPM_ProjectAllocation] PRIMARY KEY ([ProjectAllocationID]),
        CONSTRAINT [FK_SPM_ProjectAllocation_SPM_ProjectMaster_ProjectID] FOREIGN KEY ([ProjectID]) REFERENCES [SPM_ProjectMaster] ([ProjectID]) ON DELETE NO ACTION,
        CONSTRAINT [FK_SPM_ProjectAllocation_SPM_User_FacultyID] FOREIGN KEY ([FacultyID]) REFERENCES [SPM_User] ([UserID]) ON DELETE NO ACTION,
        CONSTRAINT [FK_SPM_ProjectAllocation_SPM_User_StudentID] FOREIGN KEY ([StudentID]) REFERENCES [SPM_User] ([UserID]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_UserRole] (
        [RolePermissionID] int NOT NULL IDENTITY,
        [RoleID] int NOT NULL,
        [UserID] int NOT NULL,
        CONSTRAINT [PK_SPM_UserRole] PRIMARY KEY ([RolePermissionID]),
        CONSTRAINT [FK_SPM_UserRole_SPM_Role_RoleID] FOREIGN KEY ([RoleID]) REFERENCES [SPM_Role] ([RoleID]) ON DELETE CASCADE,
        CONSTRAINT [FK_SPM_UserRole_SPM_User_UserID] FOREIGN KEY ([UserID]) REFERENCES [SPM_User] ([UserID]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE TABLE [SPM_Task] (
        [TaskID] int NOT NULL IDENTITY,
        [ProjectAllocationID] int NOT NULL,
        [TaskTitle] nvarchar(200) NOT NULL,
        [TaskDescription] nvarchar(max) NULL,
        [TaskStatusID] int NOT NULL,
        [TaskPriorityID] int NOT NULL,
        [AssignedScore] decimal(5,2) NOT NULL,
        [EarnedScore] decimal(5,2) NULL,
        [ProgressPercentage] decimal(5,2) NOT NULL,
        [TaskAssignedDate] datetime2 NOT NULL,
        [TaskStartDate] datetime2 NULL,
        [TaskDueDate] datetime2 NULL,
        [TaskCompletedDate] datetime2 NULL,
        [NextFollowUpDate] datetime2 NULL,
        [FacultyRemarks] nvarchar(500) NULL,
        [StudentRemarks] nvarchar(500) NULL,
        CONSTRAINT [PK_SPM_Task] PRIMARY KEY ([TaskID]),
        CONSTRAINT [FK_SPM_Task_SPM_ProjectAllocation_ProjectAllocationID] FOREIGN KEY ([ProjectAllocationID]) REFERENCES [SPM_ProjectAllocation] ([ProjectAllocationID]) ON DELETE CASCADE,
        CONSTRAINT [FK_SPM_Task_SPM_TaskPriority_TaskPriorityID] FOREIGN KEY ([TaskPriorityID]) REFERENCES [SPM_TaskPriority] ([TaskPriorityID]) ON DELETE NO ACTION,
        CONSTRAINT [FK_SPM_Task_SPM_TaskStatus_TaskStatusID] FOREIGN KEY ([TaskStatusID]) REFERENCES [SPM_TaskStatus] ([TaskStatusID]) ON DELETE NO ACTION
    );
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_ProjectAllocation_FacultyID] ON [SPM_ProjectAllocation] ([FacultyID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_ProjectAllocation_ProjectID] ON [SPM_ProjectAllocation] ([ProjectID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_ProjectAllocation_StudentID] ON [SPM_ProjectAllocation] ([StudentID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_Task_ProjectAllocationID] ON [SPM_Task] ([ProjectAllocationID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_Task_TaskPriorityID] ON [SPM_Task] ([TaskPriorityID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_Task_TaskStatusID] ON [SPM_Task] ([TaskStatusID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE UNIQUE INDEX [IX_SPM_User_Email] ON [SPM_User] ([Email]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_User_UserTypeID] ON [SPM_User] ([UserTypeID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_UserRole_RoleID] ON [SPM_UserRole] ([RoleID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    CREATE INDEX [IX_SPM_UserRole_UserID] ON [SPM_UserRole] ([UserID]);
END;

IF NOT EXISTS (
    SELECT * FROM [__EFMigrationsHistory]
    WHERE [MigrationId] = N'20260720033506_InitialUpdatedSchema'
)
BEGIN
    INSERT INTO [__EFMigrationsHistory] ([MigrationId], [ProductVersion])
    VALUES (N'20260720033506_InitialUpdatedSchema', N'10.0.10');
END;

COMMIT;
GO

