import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredUser, getToken, clearSession, loginUser as apiLogin, changePassword as apiChangePassword } from '../api/authApi';
import * as userApi from '../api/userApi';
import * as roleApi from '../api/roleApi';
import * as projectApi from '../api/projectApi';
import * as taskApi from '../api/taskApi';
import * as dashboardApi from '../api/dashboardApi';

const AppContext = createContext();

export function AppProvider({ children }) {

  const [currentUser, setCurrentUser] = useState(() => {
    const stored = getStoredUser();
    if (stored && getToken()) {
      return {
        id: stored.userID,
        userID: stored.userID,
        name: stored.fullName,
        fullName: stored.fullName,
        email: stored.email,
        role: stored.userTypeName || 'Student',
        roles: stored.roles || [],
        userTypeID: stored.userTypeID,
        userTypeName: stored.userTypeName,
        department: 'Computer Science',
        status: 'Active',
        initials: (stored.fullName || 'U')
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
        authLevel: stored.userTypeName === 'Admin' ? 5 : stored.userTypeName === 'Faculty' ? 3 : 1,
        title: stored.userTypeName === 'Admin' ? 'Senior Administrator' : stored.userTypeName === 'Faculty' ? 'Academic Supervisor' : 'Student Scholar'
      };
    }
    return null;
  });
  const [users, setUsers] = useState([]);
  const [userTypes, setUserTypes] = useState([]);
  const [roles, setRoles] = useState([]);
  const [roleUserAssignments, setRoleUserAssignments] = useState([]);
  const [projectMasters, setProjectMasters] = useState([]);
  const [projects, setProjects] = useState([]);
  const [taskStatuses, setTaskStatuses] = useState([]);
  const [taskPriorities, setTaskPriorities] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [accessLogs, setAccessLogs] = useState([]);
  const [apiError, setApiError] = useState(null);
  const [isLoadingApi, setIsLoadingApi] = useState(true);

  const mapApiUserToUI = (apiUser, typeMap = {}) => {
    const roleName = typeMap[apiUser.userTypeID] ||
      (apiUser.userTypeID === 1 ? 'Admin' : apiUser.userTypeID === 2 ? 'Faculty' : 'Student');

    return {
      id: apiUser.userID,
      userID: apiUser.userID,
      userTypeID: apiUser.userTypeID,
      name: apiUser.fullName || '',
      fullName: apiUser.fullName || '',
      userCode: apiUser.userCode || '',
      email: apiUser.email || '',
      mobileNumber: apiUser.mobileNumber || '',
      phone: apiUser.mobileNumber || '',
      profilePicturePath: apiUser.profilePicturePath || '',
      role: roleName,
      department: 'Computer Science',
      status: apiUser.isActive ? 'Active' : 'Inactive',
      isActive: apiUser.isActive !== false,
      isDeleted: apiUser.isDeleted === true,
      initials: (apiUser.fullName || 'User')
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      lastActive: 'API Synced'
    };
  };

  const mapUIUserToApi = (uiUser) => {
    let typeId = uiUser.userTypeID || 3;
    if (uiUser.role === 'Admin') typeId = 1;
    else if (uiUser.role === 'Faculty') typeId = 2;
    else if (uiUser.role === 'Student') typeId = 3;

    const phoneVal = uiUser.mobileNumber || uiUser.phone || '9876543210';

    return {
      userID: Number(uiUser.id || uiUser.userID || 0),
      userTypeID: Number(typeId),
      fullName: uiUser.name || uiUser.fullName || 'New User',
      userCode: uiUser.userCode || `USR${Math.floor(Math.random() * 900) + 100}`,
      email: uiUser.email || '',
      password: uiUser.password || 'Default@123',
      mobileNumber: phoneVal,
      profilePicturePath: uiUser.profilePicturePath || '/images/users/default.png',
      isActive: uiUser.status !== 'Inactive' && uiUser.isActive !== false,
      isDeleted: uiUser.isDeleted === true
    };
  };

  const loadApiData = async () => {
    if (!getToken()) {
      setIsLoadingApi(false);
      return;
    }

    setIsLoadingApi(true);
    setApiError(null);
    try {
      const [
        fetchedUserTypes,
        fetchedUsers,
        fetchedRoles,
        fetchedUserRoles,
        fetchedProjectMasters,
        fetchedProjects,
        fetchedStatuses,
        fetchedPriorities,
        fetchedTasks,
        fetchedSummary
      ] = await Promise.all([
        userApi.getAllUserTypes(),
        userApi.getAllUsers(),
        roleApi.getAllRoles(),
        roleApi.getAllUserRoles(),
        projectApi.getAllProjectMasters(),
        projectApi.getAllProjectAllocations(),
        taskApi.getAllTaskStatuses(),
        taskApi.getAllTaskPriorities(),
        taskApi.getAllTasks(),
        dashboardApi.getDashboardSummary().catch(() => null)
      ]);

      setUserTypes(fetchedUserTypes || []);
      setProjectMasters(fetchedProjectMasters || []);
      setTaskStatuses(fetchedStatuses || []);
      setTaskPriorities(fetchedPriorities || []);
      setDashboardSummary(fetchedSummary);

      const typeMap = {};
      (fetchedUserTypes || []).forEach(ut => {
        typeMap[ut.userTypeID] = ut.userTypeName;
      });

      const mappedUsers = (fetchedUsers || []).map(u => mapApiUserToUI(u, typeMap));
      setUsers(mappedUsers);

      const mappedRoles = (fetchedRoles || []).map(r => ({
        id: r.roleID,
        roleID: r.roleID,
        name: r.roleName,
        roleName: r.roleName,
        description: r.description || '',
        users: 0,
        level: r.roleID === 1 ? 5 : r.roleID === 2 ? 3 : 1,
        color: r.roleID === 1 ? 'violet' : r.roleID === 2 ? 'blue' : 'green',
        permissions: r.roleID === 1 ? 248 : r.roleID === 2 ? 156 : 64
      }));
      setRoles(mappedRoles);

      const mappedUserRoles = (fetchedUserRoles || []).map(ur => {
        const userObj = mappedUsers.find(u => u.id === ur.userID);
        const roleObj = mappedRoles.find(r => r.id === ur.roleID);
        return {
          id: ur.rolePermissionID,
          rolePermissionID: ur.rolePermissionID,
          userId: ur.userID,
          roleId: ur.roleID,
          userName: ur.userFullName || (userObj ? userObj.name : `User #${ur.userID}`),
          userEmail: ur.userEmail || (userObj ? userObj.email : ''),
          roleName: ur.roleName || (roleObj ? roleObj.name : `Role #${ur.roleID}`),
          assignedDate: '2026-07-01',
          status: 'Active'
        };
      });
      setRoleUserAssignments(mappedUserRoles);

      const mappedProjects = (fetchedProjects || []).map(pa => {
        return {
          id: pa.projectAllocationID,
          projectAllocationID: pa.projectAllocationID,
          projectID: pa.projectID,
          name: pa.projectTitle || `Allocated Project #${pa.projectAllocationID}`,
          code: `PRJ-${pa.projectAllocationID}`,
          description: `Database allocated project guided by ${pa.facultyName}`,
          student: pa.studentName || 'Student',
          studentId: pa.studentID,
          supervisor: pa.facultyName || 'Faculty',
          supervisorId: pa.facultyID,
          progress: Number(pa.progressPercentage || 0),
          timeline: {
            start: pa.projectStartDate ? pa.projectStartDate.split('T')[0] : '2026-05-01',
            deadline: pa.projectEndDate ? pa.projectEndDate.split('T')[0] : '2026-07-15'
          },
          status: pa.progressPercentage >= 100 ? 'Completed' : 'In Progress',
          milestones: { completed: pa.totalCompletedTasks || 0, total: pa.totalTasksGiven || 5 },
          budget: '$5,000',
          efficiency: 90,
          team: [
            { name: pa.studentName || 'Student', role: 'Lead Developer', initials: (pa.studentName || 'S').split(' ').map(n => n[0]).join('') },
            { name: pa.facultyName || 'Faculty', role: 'Faculty Advisor', initials: (pa.facultyName || 'F').split(' ').map(n => n[0]).join('') }
          ]
        };
      });
      setProjects(mappedProjects);

      const mappedTasks = (fetchedTasks || []).map(t => {
        const projObj = mappedProjects.find(p => p.id === t.projectAllocationID);
        const studentName = projObj ? projObj.student : 'Student';
        const assigneeObj = {
          name: studentName,
          initials: studentName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        };
        return {
          id: t.taskID,
          projectId: t.projectAllocationID,
          projectName: t.projectTitle || (projObj ? projObj.name : 'Allocated Project'),
          title: t.taskTitle,
          desc: t.taskDescription || '',
          status: t.taskStatusName === 'Ongoing' ? 'In Progress' : t.taskStatusName,
          taskStatusID: t.taskStatusID,
          priority: t.taskPriorityName || 'Moderate',
          taskPriorityID: t.taskPriorityID,
          dueDate: t.taskDueDate ? t.taskDueDate.split('T')[0] : '',
          progress: Number(t.progressPercentage || 0),
          evalScore: Number(t.earnedScore || 0),
          facultyRemarks: t.facultyRemarks || '',
          studentRemarks: t.studentRemarks || '',
          assignee: assigneeObj,
          assignees: [assigneeObj],
          submissions: t.studentRemarks ? [{ name: t.studentRemarks, size: 'Submitted' }] : [],
          comments: t.facultyRemarks ? [{ author: projObj?.supervisor || 'Advisor', text: t.facultyRemarks, time: 'Synced' }] : []
        };
      });
      setTasks(mappedTasks);

    } catch (err) {
      console.warn('Backend API connection warning:', err);
      setApiError(err.message);
    } finally {
      setIsLoadingApi(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      loadApiData();
    } else {
      setIsLoadingApi(false);
    }
  }, [currentUser?.id]);

  const resolveStatusId = (statusLabel) => {
    const normalized = (statusLabel || 'Pending').toLowerCase();
    const matched = taskStatuses.find(s =>
      s.taskStatusName.toLowerCase() === normalized ||
      (normalized === 'in progress' && s.taskStatusName.toLowerCase() === 'ongoing')
    );
    if (matched) return matched.taskStatusID;
    return normalized === 'completed' ? 3 : normalized === 'in progress' ? 2 : 1;
  };

  const resolvePriorityId = (priorityLabel) => {
    const normalized = (priorityLabel || 'Moderate').toLowerCase();
    const matched = taskPriorities.find(p => p.taskPriorityName.toLowerCase() === normalized);
    if (matched) return matched.taskPriorityID;
    return normalized === 'critical' ? 1 : normalized === 'high' ? 2 : normalized === 'moderate' ? 3 : 4;
  };

  const addRole = async (newRole) => {
    const apiPayload = {
      roleName: newRole.name || newRole.roleName,
      description: newRole.description || ''
    };
    const created = await roleApi.createRole(apiPayload);
    const uiRole = {
      id: created.roleID,
      roleID: created.roleID,
      name: created.roleName,
      roleName: created.roleName,
      description: created.description || '',
      users: 0,
      level: 1,
      color: 'blue',
      permissions: 64
    };
    setRoles(prev => [...prev, uiRole]);
    logAudit('Role Created', uiRole.name);
    return uiRole;
  };

  const updateRole = async (id, updatedRole) => {
    const apiPayload = {
      roleID: Number(id),
      roleName: updatedRole.name || updatedRole.roleName,
      description: updatedRole.description || ''
    };
    await roleApi.updateRole(id, apiPayload);
    setRoles(prev => prev.map(r => r.id === Number(id) ? { ...r, ...updatedRole, name: updatedRole.name || r.name } : r));
    logAudit('Role Modified', updatedRole.name || `ID ${id}`);
  };

  const deleteRole = async (id) => {
    const roleToDelete = roles.find(r => r.id === Number(id));
    await roleApi.deleteRole(id);
    setRoles(prev => prev.filter(r => r.id !== Number(id)));
    logAudit('Role Deleted', roleToDelete?.name || `ID ${id}`);
  };

  const addUser = async (newUser) => {
    const exists = users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase());
    if (exists) {
      throw new Error(`Duplicate User Error: A user with email "${newUser.email}" already exists.`);
    }

    const apiPayload = mapUIUserToApi(newUser);
    const createdApiUser = await userApi.createUser(apiPayload);
    const uiUser = mapApiUserToUI(createdApiUser);
    setUsers(prev => [...prev, uiUser]);
    logAudit('User Created', uiUser.name);
    return uiUser;
  };

  const updateUser = async (id, updatedUser) => {
    const exists = users.some(u => u.email.toLowerCase() === updatedUser.email.toLowerCase() && u.id !== Number(id));
    if (exists) {
      throw new Error(`Duplicate User Error: A user with email "${updatedUser.email}" already exists.`);
    }

    const apiPayload = mapUIUserToApi({ ...updatedUser, id });
    await userApi.updateUser(id, apiPayload);
    setUsers(prev => prev.map(u => {
      if (u.id === Number(id)) {
        return {
          ...u,
          ...updatedUser,
          initials: updatedUser.name ? updatedUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : u.initials,
          modified: new Date().toISOString()
        };
      }
      return u;
    }));
    logAudit('User Modified', updatedUser.name || `ID ${id}`);
  };

  const deleteUser = async (id) => {
    const userToDelete = users.find(u => u.id === Number(id));
    await userApi.deleteUser(id);
    setUsers(prev => prev.filter(u => u.id !== Number(id)));
    logAudit('User Deleted', userToDelete?.name || `ID ${id}`);
  };

  const addUserType = async (newType) => {
    const created = await userApi.createUserType(newType);
    setUserTypes(prev => [...prev, created]);
    logAudit('UserType Created', created.userTypeName);
    return created;
  };

  const updateUserType = async (id, updatedType) => {
    await userApi.updateUserType(id, updatedType);
    setUserTypes(prev => prev.map(ut => ut.userTypeID === Number(id) ? { ...ut, ...updatedType } : ut));
    logAudit('UserType Modified', updatedType.userTypeName || `ID ${id}`);
  };

  const deleteUserType = async (id) => {
    await userApi.deleteUserType(id);
    setUserTypes(prev => prev.filter(ut => ut.userTypeID !== Number(id)));
    logAudit('UserType Deleted', `ID ${id}`);
  };

  const assignRoleToUser = async (assignment) => {
    const user = users.find(u => u.id === Number(assignment.userId));
    const role = roles.find(r => r.id === Number(assignment.roleId));

    const apiPayload = {
      roleID: Number(assignment.roleId),
      userID: Number(assignment.userId)
    };
    const created = await roleApi.createUserRole(apiPayload);
    const newAssignment = {
      id: created.rolePermissionID,
      rolePermissionID: created.rolePermissionID,
      userId: Number(assignment.userId),
      userName: user?.name || 'Unknown',
      userEmail: user?.email || '',
      roleId: Number(assignment.roleId),
      roleName: role?.name || 'Unknown',
      assignedDate: new Date().toISOString().split('T')[0],
      status: assignment.status || 'Active',
      notes: assignment.notes || ''
    };

    setRoleUserAssignments(prev => [...prev, newAssignment]);
    logAudit('Role Assigned', `${user?.name} ➜ ${role?.name}`);
    return newAssignment;
  };

  const removeRoleAssignment = async (id) => {
    const assignment = roleUserAssignments.find(a => a.id === Number(id));
    await roleApi.deleteUserRole(id);
    setRoleUserAssignments(prev => prev.filter(a => a.id !== Number(id)));
    logAudit('Role Revoked', `${assignment?.userName} ✖ ${assignment?.roleName}`);
  };

  const updateRoleAssignment = async (id, updatedFields) => {
    const user = users.find(u => u.id === Number(updatedFields.userId));
    const role = roles.find(r => r.id === Number(updatedFields.roleId));

    const apiPayload = {
      rolePermissionID: Number(id),
      roleID: Number(updatedFields.roleId),
      userID: Number(updatedFields.userId)
    };
    await roleApi.updateUserRole(id, apiPayload);
    setRoleUserAssignments(prev => prev.map(a => {
      if (a.id === Number(id)) {
        return {
          ...a,
          userId: Number(updatedFields.userId),
          userName: user?.name || a.userName,
          userEmail: user?.email || a.userEmail,
          roleId: Number(updatedFields.roleId),
          roleName: role?.name || a.roleName,
          status: updatedFields.status || a.status,
          notes: updatedFields.notes !== undefined ? updatedFields.notes : a.notes
        };
      }
      return a;
    }));
    logAudit('Role Assignment Updated', `${user?.name} ➜ ${role?.name}`);
  };

  const addProject = async (newProj) => {
    let projectId = Number(newProj.projectID || 0);
    if (!projectId && newProj.name) {
      const existingMaster = projectMasters.find(pm => pm.projectTitle.toLowerCase() === newProj.name.trim().toLowerCase());
      if (existingMaster) {
        projectId = existingMaster.projectID;
      } else {
        const createdMaster = await projectApi.createProjectMaster({
          projectTitle: newProj.name.trim(),
          description: newProj.description || ''
        });
        projectId = createdMaster.projectID;
      }
    }
    if (!projectId) {
      projectId = projectMasters[0]?.projectID || 1;
    }

    const defaultStudent = users.find(u => u.role === 'Student');
    const defaultFaculty = users.find(u => u.role === 'Faculty');

    const apiPayload = {
      projectID: projectId,
      studentID: Number(newProj.studentId || defaultStudent?.id || 1),
      facultyID: Number(newProj.supervisorId || defaultFaculty?.id || 1),
      projectStartDate: newProj.timeline?.start || new Date().toISOString(),
      projectEndDate: newProj.timeline?.deadline || new Date().toISOString(),
      totalTasksGiven: Number(newProj.milestones?.total || 5),
      overAllGrade: newProj.overAllGrade || 'A'
    };
    const created = await projectApi.createProjectAllocation(apiPayload);
    await loadApiData();
    logAudit('Project Launched', newProj.name);
    return created;
  };

  const updateProject = async (id, updatedProj) => {
    const existing = projects.find(p => p.id === Number(id));
    const apiPayload = {
      projectAllocationID: Number(id),
      projectID: Number(updatedProj.projectID || existing?.projectID || 1),
      studentID: Number(updatedProj.studentId || existing?.studentId || 1),
      facultyID: Number(updatedProj.supervisorId || existing?.supervisorId || 1),
      projectStartDate: updatedProj.timeline?.start || existing?.timeline?.start || new Date().toISOString(),
      projectEndDate: updatedProj.timeline?.deadline || existing?.timeline?.deadline || new Date().toISOString(),
      totalTasksGiven: Number(updatedProj.milestones?.total ?? existing?.milestones?.total ?? 5),
      totalCompletedTasks: Number(updatedProj.milestones?.completed ?? existing?.milestones?.completed ?? 0),
      progressPercentage: Number(updatedProj.progress ?? existing?.progress ?? 0),
      overAllGrade: updatedProj.overAllGrade || 'A'
    };
    await projectApi.updateProjectAllocation(id, apiPayload);
    await loadApiData();
    logAudit('Project Modified', updatedProj.name || `ID ${id}`);
  };

  const deleteProject = async (id) => {
    const projToDelete = projects.find(p => p.id === Number(id));
    await projectApi.deleteProjectAllocation(id);
    await loadApiData();
    logAudit('Project Deleted', projToDelete?.name || `ID ${id}`);
  };

  const addTask = async (newTask) => {
    const taskStatusID = resolveStatusId(newTask.status);
    const taskPriorityID = resolvePriorityId(newTask.priority);

    const apiPayload = {
      projectAllocationID: Number(newTask.projectId),
      taskTitle: newTask.title,
      taskDescription: newTask.desc || '',
      taskStatusID: taskStatusID,
      taskPriorityID: taskPriorityID,
      assignedScore: 100,
      earnedScore: newTask.status === 'Completed' ? Number(newTask.evalScore || 90) : null,
      progressPercentage: newTask.status === 'Completed' ? 100 : Number(newTask.progress || 0),
      taskStartDate: new Date().toISOString(),
      taskDueDate: newTask.dueDate || new Date().toISOString(),
      taskCompletedDate: newTask.status === 'Completed' ? new Date().toISOString() : null,
      facultyRemarks: '',
      studentRemarks: ''
    };

    const created = await taskApi.createTask(apiPayload);
    await loadApiData();
    logAudit('Task Created', newTask.title);
    return created;
  };

  const updateTask = async (id, updatedFields) => {
    const existing = tasks.find(t => t.id === Number(id));
    const statusLabel = updatedFields.status ?? existing?.status ?? 'Pending';
    const priorityLabel = updatedFields.priority ?? existing?.priority ?? 'Moderate';
    const taskStatusID = resolveStatusId(statusLabel);
    const taskPriorityID = resolvePriorityId(priorityLabel);

    const apiPayload = {
      taskID: Number(id),
      projectAllocationID: Number(updatedFields.projectId ?? existing?.projectId ?? 1),
      taskTitle: updatedFields.title ?? existing?.title ?? '',
      taskDescription: updatedFields.desc ?? existing?.desc ?? '',
      taskStatusID: taskStatusID,
      taskPriorityID: taskPriorityID,
      assignedScore: 100,
      earnedScore: statusLabel === 'Completed' ? Number(updatedFields.evalScore ?? existing?.evalScore ?? 90) : null,
      progressPercentage: statusLabel === 'Completed' ? 100 : Number(updatedFields.progress ?? existing?.progress ?? 0),
      taskStartDate: new Date().toISOString(),
      taskDueDate: updatedFields.dueDate || existing?.dueDate || new Date().toISOString(),
      taskCompletedDate: statusLabel === 'Completed' ? new Date().toISOString() : null,
      facultyRemarks: updatedFields.facultyRemarks ?? existing?.facultyRemarks ?? '',
      studentRemarks: updatedFields.studentRemarks ?? existing?.studentRemarks ?? ''
    };
    await taskApi.updateTask(id, apiPayload);
    await loadApiData();
    logAudit('Task Updated', updatedFields.title || existing?.title || `ID ${id}`);
  };

  const deleteTask = async (id) => {
    const taskToDelete = tasks.find(t => t.id === Number(id));
    if (!taskToDelete) return;
    await taskApi.deleteTask(id);
    await loadApiData();
    logAudit('Task Deleted', taskToDelete.title);
  };

  const addCommentToTask = async (taskId, commentText) => {
    await updateTask(taskId, { facultyRemarks: commentText });
  };

  const addSubmissionToTask = async (taskId, fileName) => {
    await updateTask(taskId, { studentRemarks: fileName });
  };

  const login = async (email, password) => {
    const loginData = await apiLogin(email, password);

    const userSession = {
      id: loginData.userID,
      userID: loginData.userID,
      name: loginData.fullName,
      fullName: loginData.fullName,
      email: loginData.email,
      role: loginData.userTypeName || 'Student',
      roles: loginData.roles || [],
      userTypeID: loginData.userTypeID,
      userTypeName: loginData.userTypeName,
      department: 'Computer Science',
      status: 'Active',
      initials: (loginData.fullName || 'U')
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      authLevel: loginData.userTypeName === 'Admin' ? 5 : loginData.userTypeName === 'Faculty' ? 3 : 1,
      title: loginData.userTypeName === 'Admin' ? 'Senior Administrator' : loginData.userTypeName === 'Faculty' ? 'Academic Supervisor' : 'Student Scholar'
    };

    setCurrentUser(userSession);
    logAudit('User Login', userSession.name);
    return userSession;
  };

  const logout = () => {
    clearSession();
    setCurrentUser(null);
    setUsers([]);
    setRoles([]);
    setRoleUserAssignments([]);
    setProjectMasters([]);
    setProjects([]);
    setTaskStatuses([]);
    setTaskPriorities([]);
    setTasks([]);
    setDashboardSummary(null);
    setAuditLogs([]);
  };

  const checkPermission = (requiredRole) => {
    if (!currentUser) return false;
    if (currentUser.role === 'Admin') return true;
    if (requiredRole === 'Faculty' && currentUser.role === 'Faculty') return true;
    if (requiredRole === 'Student' && currentUser.role === 'Student') return true;
    return false;
  };

  const logAudit = (eventType, targetName) => {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    setAuditLogs(prev => [
      {
        id: prev.length ? Math.max(...prev.map(l => l.id)) + 1 : 1,
        timestamp,
        actor: currentUser?.name || 'System',
        event: eventType,
        target: targetName,
        status: 'Success'
      },
      ...prev
    ]);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      userTypes,
      roles,
      roleUserAssignments,
      projectMasters,
      projects,
      taskStatuses,
      taskPriorities,
      tasks,
      dashboardSummary,
      auditLogs,
      accessLogs,
      isLoadingApi,
      apiError,
      reloadApiData: loadApiData,

      addRole,
      updateRole,
      deleteRole,
      addUser,
      updateUser,
      deleteUser,
      addUserType,
      updateUserType,
      deleteUserType,
      assignRoleToUser,
      removeRoleAssignment,
      updateRoleAssignment,
      addProject,
      updateProject,
      deleteProject,
      addTask,
      updateTask,
      deleteTask,
      addCommentToTask,
      addSubmissionToTask,
      login,
      logout,
      changePassword: apiChangePassword,
      checkPermission
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
