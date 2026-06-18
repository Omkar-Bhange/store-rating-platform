import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaStore,
  FaUser,
  FaMapMarkerAlt,
  FaStar,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaEllipsisV,
  FaDownload,
  FaUpload,
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaCalendarAlt,
  FaUserCheck,
  FaUserTimes,
  FaExclamationTriangle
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
import RatingStars from '../../components/common/RatingStars';
import adminService from "../../services/adminService";
// Mock data


const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedStores, setSelectedStores] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedStore, setSelectedStore] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load stores
  useEffect(() => {
    const loadStores = async () => {
      setIsLoading(true);

      try {
        const stores =
          await adminService.getStores();

        setStores(stores);
        setFilteredStores(stores);

      } catch (error) {
        toast.error(
          "Failed to load stores"
        );
      } finally {
        setIsLoading(false);
      }
    };
    loadStores();
  }, []);

  // Filter and sort stores
  useEffect(() => {
    let result = [...stores];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(store =>
        store.name.toLowerCase().includes(query) ||
        store.address.toLowerCase().includes(query) ||
        store.owner.toLowerCase().includes(query)
      );
    }

    if (selectedStatus) {
      result = result.filter(store => store.status === selectedStatus);
    }

    if (selectedCategory) {
      result = result.filter(store => store.category === selectedCategory);
    }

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

    setFilteredStores(result);
    setCurrentPage(1);
  }, [stores, searchQuery, selectedStatus, selectedCategory, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredStores.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentStores = filteredStores.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle store actions
  const handleAddStore = () => {
    setModalMode('add');
    setSelectedStore(null);
    setIsModalOpen(true);
  };



  const handleEditStore = (store) => {
    setModalMode('edit');
    setSelectedStore(store);
    setIsModalOpen(true);
  };

  const handleViewStore = (store) => {
    setModalMode('view');
    setSelectedStore(store);
    setIsModalOpen(true);
  };

  const handleDeleteStore = (store) => {
    setDeleteTarget(store);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      await adminService.deleteStore(
        deleteTarget.id
      );

      setStores(prev =>
        prev.filter(
          store =>
            store.id !== deleteTarget.id
        )
      );

      toast.success(
        "Store deleted successfully"
      );
      toast.success(`Store ${deleteTarget.name} deleted successfully`);
    } catch (error) {
      toast.error('Failed to delete store');
    } finally {
      setIsConfirmOpen(false);
      setDeleteTarget(null);
    }
  };

  const handleSaveStore = async (storeData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      if (modalMode === "add") {

        const payload = {
          name: storeData.name,
          email: storeData.email,
          address: storeData.address,
        };

        const savedStore =
          await adminService.createStore(payload);

        setStores(prev => [
          ...prev,
          savedStore
        ]);

        toast.success(
          "Store created successfully"
        );

      } else {

        const updatedStore =
          await adminService.updateStore(
            storeData.id,
            storeData
          );

        setStores(prev =>
          prev.map(store =>
            store.id === updatedStore.id
              ? updatedStore
              : store
          )
        );

        toast.success(
          "Store updated successfully"
        );
      }
      setIsModalOpen(false);
    } catch (error) {
      console.log(
        "STORE ERROR:",
        error.response?.data
      );

      toast.error(
        error.response?.data?.message ||
        "Failed to save store"
      );
    }
  };

  const handleStatusChange = async (storeId, newStatus) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (newStatus === "approved") {

        await adminService.approveStore(
          storeId
        );

      } else {

        await adminService.rejectStore(
          storeId
        );
      }

      await loadStores();

      toast.success(
        `Store ${newStatus}`
      );
      toast.success(`Store status updated to ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update store status');
    }
  };

  const handleToggleActive = async (storeId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setStores(stores.map(s =>
        s.id === storeId ? { ...s, isActive: !s.isActive } : s
      ));
      toast.success('Store status toggled successfully');
    } catch (error) {
      toast.error('Failed to toggle store status');
    }
  };

  // Bulk actions
  const handleBulkAction = (action) => {
    if (selectedStores.length === 0) {
      toast.warning('Please select stores first');
      return;
    }

    if (action === 'delete') {
      setDeleteTarget({ bulk: true, ids: selectedStores });
      setIsConfirmOpen(true);
    } else if (action === 'approve') {
      setStores(stores.map(s =>
        selectedStores.includes(s.id) ? { ...s, status: 'approved', isActive: true } : s
      ));
      toast.success(`${selectedStores.length} stores approved`);
      setSelectedStores([]);
    } else if (action === 'reject') {
      setStores(stores.map(s =>
        selectedStores.includes(s.id) ? { ...s, status: 'rejected', isActive: false } : s
      ));
      toast.success(`${selectedStores.length} stores rejected`);
      setSelectedStores([]);
    }
  };

  // Table columns
  const columns = [
    {
      header: 'Store',
      accessor: 'name',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white">
            <FaStore size={16} />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{item.category}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Owner',
      accessor: 'owner',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaUser size={14} className="text-gray-400" />
          <span className="text-gray-700 dark:text-gray-300">{value}</span>
        </div>
      ),
    },
    {
      header: 'Location',
      accessor: 'address',
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt size={14} className="text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-[150px]">
            {value}
          </span>
        </div>
      ),
    },
    {
      header: 'Rating',
      accessor: 'rating',
      sortable: true,
      render: (value, item) => (
        <div className="flex flex-col">
          <RatingStars
            rating={value}
            size="sm"
            readOnly
            color="yellow"
          />
          <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {item.totalRatings} reviews
          </span>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value, item) => {
        const statusConfigs = {
          pending: {
            color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400',
            icon: <FaClock size={12} />,
          },
          approved: {
            color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
            icon: <FaCheckCircle size={12} />,
          },
          rejected: {
            color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
            icon: <FaTimesCircle size={12} />,
          },
        };
        const config = statusConfigs[value] || statusConfigs.pending;
        return (
          <div className="space-y-1">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${config.color}`}>
              {config.icon}
              {value}
            </span>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium ${item.isActive ? 'text-green-500' : 'text-red-500'}`}>
                {item.isActive ? 'Active' : 'Inactive'}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleActive(item.id);
                }}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                Toggle
              </button>
            </div>
          </div>
        );
      },
    },
    {
      header: 'Created',
      accessor: 'createdAt',
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {new Date(value).toLocaleDateString()}
        </span>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, item) => (
        <div className="flex items-center gap-2">
          {item.status === 'pending' && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusChange(item.id, 'approved');
                }}
                className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
                title="Approve"
              >
                <FaCheckCircle size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusChange(item.id, 'rejected');
                }}
                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                title="Reject"
              >
                <FaTimesCircle size={14} />
              </button>
            </>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewStore(item);
            }}
            className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="View"
          >
            <FaEye size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditStore(item);
            }}
            className="p-1.5 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 transition-colors"
            title="Edit"
          >
            <FaEdit size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteStore(item);
            }}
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
  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
  ];

  const categoryOptions = [
    { label: 'All Categories', value: '' },
    { label: 'Technology', value: 'Technology' },
    { label: 'Food & Beverage', value: 'Food & Beverage' },
    { label: 'Retail', value: 'Retail' },
    { label: 'Fitness', value: 'Fitness' },
    { label: 'Entertainment', value: 'Entertainment' },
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Store Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage all stores across the platform
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FaDownload />}
          >
            Export
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddStore}
            leftIcon={<FaPlus />}
          >
            Add Store
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by name, address, or owner..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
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
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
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
              {categoryOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {(searchQuery || selectedStatus || selectedCategory) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('');
                  setSelectedCategory('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Bulk Actions */}
      {selectedStores.length > 0 && (
        <Card variant="glass" padding="md" className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="text-sm text-blue-700 dark:text-blue-300">
              {selectedStores.length} store(s) selected
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="success"
                size="sm"
                onClick={() => handleBulkAction('approve')}
              >
                Approve
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleBulkAction('reject')}
              >
                Reject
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
                onClick={() => setSelectedStores([])}
              >
                Clear
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Stores Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading stores..." />
        </div>
      ) : currentStores.length === 0 ? (
        <EmptyState
          icon="store"
          title="No stores found"
          description={searchQuery || selectedStatus || selectedCategory
            ? "No stores match your search criteria. Try adjusting your filters."
            : "No stores have been added yet. Start by adding your first store."
          }
          actionLabel={searchQuery || selectedStatus || selectedCategory ? "Clear Filters" : "Add Store"}
          onAction={() => {
            if (searchQuery || selectedStatus || selectedCategory) {
              setSearchQuery('');
              setSelectedStatus('');
              setSelectedCategory('');
            } else {
              handleAddStore();
            }
          }}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentStores}
            keyField="id"
            isSelectable
            selectedKeys={selectedStores}
            onSelectChange={setSelectedStores}
            onRowClick={handleViewStore}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredStores.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* Store Modal */}
      <StoreModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
        store={selectedStore}
        onSave={handleSaveStore}
      />

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title={deleteTarget?.bulk ? 'Delete Selected Stores' : 'Delete Store'}
        message={deleteTarget?.bulk
          ? `Are you sure you want to delete ${deleteTarget.ids.length} selected stores? This action cannot be undone.`
          : `Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`
        }
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

// Store Modal Component
const StoreModal = ({ isOpen, onClose, mode, store, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    category: '',
    phone: '',
    email: '',
    website: '',
    description: '',
    owner: '',
    ownerId: '',
    status: 'pending',
    isActive: false,
  });

  useEffect(() => {
    if (store && mode !== 'add') {
      setFormData(store);
    } else {
      setFormData({
        name: '',
        address: '',
        category: '',
        phone: '',
        email: '',
        website: '',
        description: '',
        owner: '',
        ownerId: '',
        status: 'pending',
        isActive: false,
      });
    }
  }, [store, mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isViewMode = mode === 'view';
  const title = mode === 'add' ? 'Add Store' : mode === 'edit' ? 'Edit Store' : 'Store Details';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="lg"
      footer={
        !isViewMode && (
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" size="md" type="submit" form="storeForm">
              {mode === 'add' ? 'Add Store' : 'Save Changes'}
            </Button>
          </div>
        )
      }
    >
      {isViewMode ? (
        <div className="space-y-4">
          {/* Store Header */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-2xl">
              <FaStore size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{store?.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{store?.address}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${store?.status === 'approved' ? 'bg-green-100 text-green-700' :
                  store?.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                  {store?.status}
                </span>
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${store?.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                  {store?.isActive ? 'Active' : 'Inactive'}
                </span>
                <RatingStars rating={store?.rating || 0} size="sm" readOnly />
              </div>
            </div>
          </div>

          {/* Store Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Category</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.category}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Owner</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.owner}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.phone}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.email}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg col-span-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Website</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.website}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-lg col-span-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Description</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{store?.description}</p>
            </div>
          </div>
        </div>
      ) : (
        <form id="storeForm" onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Store Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter store name"
            required
          />
          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter store address"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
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
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Food & Beverage">Food & Beverage</option>
                <option value="Retail">Retail</option>
                <option value="Fitness">Fitness</option>
                <option value="Entertainment">Entertainment</option>
              </select>
            </div>
            <Input
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
            <Input
              label="Website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="Enter website URL"
            />
          </div>
          <Input
            label="Description"
            name="description"
            type="textarea"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter store description"
            rows={3}
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Status
              </label>
              <select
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
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Active Status
              </label>
              <select
                name="isActive"
                value={formData.isActive}
                onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === 'true' }))}
                className="
                  w-full px-4 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default AdminStores;