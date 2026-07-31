import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiUsers, FiRefreshCcw } from "react-icons/fi";
import SEO from "../../components/common/SEO";
import Loader from "../../components/ui/Loader";
import AdminSettingsTabs from "../../components/admin/settings/AdminSettingsTabs";
import UsersTable from "../../components/admin/userManagement/UsersTable";
import UserModal from "../../components/admin/userManagement/UserModal";
import RolesGrid from "../../components/admin/userManagement/RolesGrid";
import RoleModal from "../../components/admin/userManagement/RoleModal";
import PermissionMatrixCard from "../../components/admin/userManagement/PermissionMatrixCard";
import ActiveSessionsTable from "../../components/admin/userManagement/ActiveSessionsTable";
import ActivityLogsTimeline from "../../components/admin/userManagement/ActivityLogsTimeline";
import {
  fetchUsers,
  updateUserAsync,
  deleteUserAsync,
  toggleUserStatusAsync,
  fetchRoles,
  createRoleAsync,
  updateRoleAsync,
  deleteRoleAsync,
  updatePermissionsAsync,
  fetchActivityLogs,
  fetchSessions,
  logoutSessionAsync,
  selectUsers,
  selectRoles,
  selectSessions,
  selectActivityLogs,
  selectUserManagementLoading,
} from "../../redux/slices/userManagementSlice";

const AdminUserManagementPage = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);
  const roles = useSelector(selectRoles);
  const sessions = useSelector(selectSessions);
  const activityLogs = useSelector(selectActivityLogs);
  const loading = useSelector(selectUserManagementLoading);

  // Selected state for Modals & Permission Matrix
  const [selectedRoleForMatrix, setSelectedRoleForMatrix] = useState(null);

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userSaving, setUserSaving] = useState(false);

  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [roleSaving, setRoleSaving] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchRoles());
    dispatch(fetchActivityLogs());
    dispatch(fetchSessions());
  }, [dispatch]);

  useEffect(() => {
    if (roles.length > 0 && !selectedRoleForMatrix) {
      setSelectedRoleForMatrix(roles[0]);
    }
  }, [roles, selectedRoleForMatrix]);

  // User Actions
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsUserModalOpen(true);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user account?")) {
      dispatch(deleteUserAsync(id));
    }
  };

  const handleToggleUserStatus = (id, statusData) => {
    dispatch(toggleUserStatusAsync({ id, statusData }));
  };

  const handleUserModalSubmit = async (userData) => {
    if (!selectedUser) return;
    setUserSaving(true);
    await dispatch(updateUserAsync({ id: selectedUser._id, userData }));
    setUserSaving(false);
    setIsUserModalOpen(false);
  };

  // Role Actions
  const handleAddRole = () => {
    setSelectedRole(null);
    setIsRoleModalOpen(true);
  };

  const handleEditRole = (role) => {
    setSelectedRole(role);
    setIsRoleModalOpen(true);
  };

  const handleDeleteRole = (id) => {
    if (window.confirm("Are you sure you want to delete this custom role?")) {
      dispatch(deleteRoleAsync(id));
    }
  };

  const handleRoleModalSubmit = async (roleData) => {
    setRoleSaving(true);
    if (selectedRole) {
      await dispatch(updateRoleAsync({ id: selectedRole._id, roleData }));
    } else {
      await dispatch(createRoleAsync(roleData));
    }
    setRoleSaving(false);
    setIsRoleModalOpen(false);
  };

  // Permissions Matrix
  const handleSavePermissions = (roleId, permissionsData) => {
    dispatch(updatePermissionsAsync({ roleId, permissionsData }));
  };

  // Session Logout
  const handleLogoutSession = (sessionId) => {
    dispatch(logoutSessionAsync(sessionId));
  };

  return (
    <div className="space-y-8 pb-16 font-sans">
      <SEO title="User & Role Management — Admin Dashboard" description="Manage user accounts, RBAC custom roles, permission matrix, active sessions, and audit logs." />

      {/* Top Admin Settings Navigation Tabs */}
      <AdminSettingsTabs />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-ink flex items-center gap-3">
            <FiUsers className="text-ink" /> Admin User, Role & Access Control Management
          </h1>
          <p className="text-muted text-sm mt-1">
            Manage customer accounts, staff roles, granular RBAC permission matrix, active device sessions, and audit logs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            dispatch(fetchUsers());
            dispatch(fetchRoles());
            dispatch(fetchActivityLogs());
            dispatch(fetchSessions());
          }}
          className="btn-outline text-xs py-3 px-6 shrink-0"
        >
          <FiRefreshCcw size={14} /> Refresh Data
        </button>
      </div>

      {loading && !users.length ? (
        <div className="space-y-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-48 bg-paper border border-line animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Section 1: Users Table */}
          <UsersTable
            users={users}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onToggleStatus={handleToggleUserStatus}
          />

          {/* Section 2: Roles Grid */}
          <RolesGrid
            roles={roles}
            onAddRole={handleAddRole}
            onEditRole={handleEditRole}
            onDeleteRole={handleDeleteRole}
            onSelectRoleForMatrix={(r) => setSelectedRoleForMatrix(r)}
            selectedRoleForMatrix={selectedRoleForMatrix}
          />

          {/* Section 3: Permission Matrix Card */}
          <PermissionMatrixCard
            selectedRole={selectedRoleForMatrix}
            onSavePermissions={handleSavePermissions}
          />

          {/* Section 4: Active Device Sessions */}
          <ActiveSessionsTable
            sessions={sessions}
            onLogoutSession={handleLogoutSession}
          />

          {/* Section 5: Real-time Activity Timeline Audit Logs */}
          <ActivityLogsTimeline logs={activityLogs} />
        </div>
      )}

      {/* User Edit Modal */}
      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSubmit={handleUserModalSubmit}
        user={selectedUser}
        roles={roles}
        loading={userSaving}
      />

      {/* Role Add/Edit Modal */}
      <RoleModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        onSubmit={handleRoleModalSubmit}
        role={selectedRole}
        loading={roleSaving}
      />
    </div>
  );
};

export default AdminUserManagementPage;
