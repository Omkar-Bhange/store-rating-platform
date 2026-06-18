
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adminService from "../../services/adminService";
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaUsers,
  FaUserCog,
  FaUserCheck,
  FaUserTimes,
  FaUser,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaEllipsisV,
  FaDownload,
  FaUpload,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationCircle,
  FaUserShield,
  FaStore,
  FaUserTag
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';

// Mock data


const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'edit', 'view'
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load users
  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      try {
        // Simulate API call
        // await new Promise(resolve => setTimeout(resolve, 1000));
        const response = await adminService.getAllUsers();

        setUsers(response.data || []);
        setFilteredUsers(response.data || []);
      } catch (error) {
        toast.error('Failed to load users');
      } finally {
        setIsLoading(false);
      }
    };
    loadUsers();
  }, []);

  // Filter and sort users
  useEffect(() => {
    let result = [...users];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    }

    // Filter by role
    if (selectedRole) {
      result = result.filter(user => user.role === selectedRole);
    }

    // Filter by status
    if (selectedStatus) {
      result = result.filter(user => user.status === selectedStatus);
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredUsers(result);
    setCurrentPage(1);
  }, [users, searchQuery, selectedRole, selectedStatus, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle user actions
  const handleAddUser = () => {
    setModalMode('add');
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user) => {
    setModalMode('edit');
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleViewUser = (user) => {
    setModalMode('view');
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (user) => {
    setDeleteTarget(user);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      // Simulate API call
      // await new Promise(resolve => setTimeout(resolve, 500));
      await adminService.deleteUser(deleteTarget.id);

      setUsers(prev =>
        prev.filter(u => u.id !== deleteTarget.id)
      );
      toast.success(`User ${deleteTarget.name} deleted successfully`);
    } catch (error) {
      toast.error('Failed to delete user');
    } finally {
      setIsConfirmOpen(false);
      setDeleteTarget(null);
    }
  };

 const handleSaveUser = async (userData) => {
  try {
    console.log("Sending User:", userData);

    const savedUser =
      await adminService.createUser(userData);

    console.log(savedUser);

  } catch (error) {
    console.log(
      "Backend Error:",
      error.response?.data
    );

    toast.error(
      error.response?.data?.message ||
      "Failed to save user"
    );
  }
};
  // Bulk actions
  const handleBulkAction = (action) => {
    if (selectedUsers.length === 0) {
      toast.warning('Please select users first');
      return;
    }

    if (action === 'delete') {
      setDeleteTarget({ bulk: true, ids: selectedUsers });
      setIsConfirmOpen(true);
    } else if (action === 'activate') {
      setUsers(users.map(u =>
        selectedUsers.includes(u.id) ? { ...u, status: 'active' } : u
      ));
      toast.success(`${selectedUsers.length} users activated`);
      setSelectedUsers([]);
    } else if (action === 'suspend') {
      setUsers(users.map(u =>
        selectedUsers.includes(u.id) ? { ...u, status: 'suspended' } : u
      ));
      toast.success(`${selectedUsers.length} users suspended`);
      setSelectedUsers([]);
    }
  };

  // Export users
  const handleExport = () => {
    toast.info('Exporting users...');
    // Implement export logic
  };

  // Table columns
  const columns = [
    {
      header: 'Name',
      accessor: 'name',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold">
            {item.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Role',
      accessor: 'role',
      sortable: true,
      render: (value) => {
        const roleColors = {
          ADMIN: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
          OWNER: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
          USER: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
        };
        return (
          <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${roleColors[value] || roleColors.USER}`}>
            {value}
          </span>
        );
      },
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value) => {
        const statusColors = {
          active: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
          inactive: 'bg-gray-100 dark:bg-gray-700/20 text-gray-700 dark:text-gray-400',
          suspended: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
        };
        const statusIcons = {
          active: <FaUserCheck size={12} />,
          inactive: <FaUserTimes size={12} />,
          suspended: <FaExclamationCircle size={12} />,
        };
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${statusColors[value] || statusColors.inactive}`}>
            {statusIcons[value]}
            {value}
          </span>
        );
      },
    },
    {
      header: 'Stores',
      accessor: 'stores',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-gray-900 dark:text-white">{value}</span>
      ),
    },
    {
      header: 'Ratings',
      accessor: 'ratings',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-gray-900 dark:text-white">{value}</span>
      ),
    },
    {
      header: 'Joined',
      accessor: 'joinedDate',
      sortable: true,
      render: (value) => (
        <span className="text-gray-600 dark:text-gray-400">{value}</span>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, item) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleViewUser(item)}
            className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="View"
          >
            <FaEye size={14} />
          </button>
          <button
            onClick={() => handleEditUser(item)}
            className="p-1.5 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 transition-colors"
            title="Edit"
          >
            <FaEdit size={14} />
          </button>
          <button
            onClick={() => handleDeleteUser(item)}
            className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
            title="Delete"
          >
            <FaTrash size={14} />
          </button>
        </div>
      ),
    },
  ];

  // Filter options
  const roleOptions = [
    { label: 'All Roles', value: '' },
    { label: 'Admin', value: 'ADMIN' },
    { label: 'Store Owner', value: 'OWNER' },
    { label: 'User', value: 'USER' },
  ];

  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Suspended', value: 'suspended' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage all users across the platform
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            leftIcon={<FaDownload />}
          >
            Export
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddUser}
            leftIcon={<FaPlus />}
          >
            Add User
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="
                px-4 py-2.5
                rounded-lg
                border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
              "
            >
              {roleOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="
                px-4 py-2.5
                rounded-lg
                border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
              "
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {(searchQuery || selectedRole || selectedStatus) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRole('');
                  setSelectedStatus('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <Card variant="glass" padding="md" className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="text-sm text-blue-700 dark:text-blue-300">
              {selectedUsers.length} user(s) selected
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="success"
                size="sm"
                onClick={() => handleBulkAction('activate')}
              >
                Activate
              </Button>
              <Button
                variant="warning"
                size="sm"
                onClick={() => handleBulkAction('suspend')}
              >
                Suspend
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleBulkAction('delete')}
              >
                Delete
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedUsers([])}
              >
                Clear
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Users Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading users..." />
        </div>
      ) : currentUsers.length === 0 ? (
        <EmptyState
          icon="users"
          title="No users found"
          description={searchQuery || selectedRole || selectedStatus
            ? "No users match your search criteria. Try adjusting your filters."
            : "No users have been registered yet. Start by adding your first user."
          }
          actionLabel={searchQuery || selectedRole || selectedStatus ? "Clear Filters" : "Add User"}
          onAction={() => {
            if (searchQuery || selectedRole || selectedStatus) {
              setSearchQuery('');
              setSelectedRole('');
              setSelectedStatus('');
            } else {
              handleAddUser();
            }
          }}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentUsers}
            keyField="id"
            isSelectable
            selectedKeys={selectedUsers}
            onSelectChange={setSelectedUsers}
            onRowClick={handleViewUser}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredUsers.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* User Modal (Add/Edit/View) */}
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
        user={selectedUser}
        onSave={handleSaveUser}
      />

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title={deleteTarget?.bulk ? 'Delete Selected Users' : 'Delete User'}
        message={deleteTarget?.bulk
          ? `Are you sure you want to delete ${deleteTarget.ids.length} selected users? This action cannot be undone.`
          : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

// User Modal Component
const UserModal = ({ isOpen, onClose, mode, user, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'USER',
  });

  useEffect(() => {
    if (user && mode !== 'add') {
      setFormData(user);
    } else {
  setFormData({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'USER',
  });
}
  }, [user, mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isViewMode = mode === 'view';
  const title = mode === 'add' ? 'Add User' : mode === 'edit' ? 'Edit User' : 'User Details';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      footer={
        !isViewMode && (
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit" form="userForm">
              {mode === 'add' ? 'Add User' : 'Save Changes'}
            </Button>
          </div>
        )
      }
    >
      {isViewMode ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{user?.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${user?.role === 'admin' ? 'bg-red-100 text-red-700' : user?.role === 'owner' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                  {user?.role}
                </span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${user?.status === 'active' ? 'bg-green-100 text-green-700' : user?.status === 'inactive' ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>
                  {user?.status}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Stores</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{user?.stores || 0}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Ratings</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{user?.ratings || 0}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Joined</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.joinedDate}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Last Active</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {new Date(user?.lastActive).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form id="userForm" onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="
                  w-full px-4 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
                required
              >
                <option value="USER">User</option>
                <option value="OWNER">Store Owner</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Status
              </label>
              {/* <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="
                  w-full px-4 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select> */}
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default Users;