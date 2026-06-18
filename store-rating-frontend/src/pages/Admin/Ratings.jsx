import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStar, 
  FaUser, 
  FaStore, 
  FaTrash, 
  FaEye,
  FaFilter,
  FaDownload,
  FaChartBar,
  FaCalendarAlt,
  FaSearch,
  FaExclamationTriangle,
  FaThumbsUp,
  FaThumbsDown,
  FaComment,
  FaEllipsisV
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import RatingStars from '../../components/common/RatingStars';

// Mock data
const mockRatings = [
  {
    id: 1,
    user: 'John Doe',
    userId: 1,
    userEmail: 'john@example.com',
    store: 'Tech Hub',
    storeId: 1,
    rating: 5,
    review: 'Excellent store! Great products and amazing customer service. Highly recommended!',
    date: '2024-12-15T10:30:00',
    helpful: 12,
    unhelpful: 1,
    status: 'approved',
  },
  {
    id: 2,
    user: 'Sarah Smith',
    userId: 2,
    userEmail: 'sarah@example.com',
    store: 'Coffee Shop',
    storeId: 2,
    rating: 4,
    review: 'Great coffee and cozy atmosphere. Perfect for working or meeting friends.',
    date: '2024-12-14T15:45:00',
    helpful: 8,
    unhelpful: 0,
    status: 'approved',
  },
  {
    id: 3,
    user: 'Mike Johnson',
    userId: 3,
    userEmail: 'mike@example.com',
    store: 'Book Store',
    storeId: 3,
    rating: 3,
    review: 'Good selection of books, but prices are a bit high compared to online stores.',
    date: '2024-12-13T09:20:00',
    helpful: 5,
    unhelpful: 2,
    status: 'pending',
  },
  {
    id: 4,
    user: 'Emily Brown',
    userId: 4,
    userEmail: 'emily@example.com',
    store: 'Gym Center',
    storeId: 4,
    rating: 4,
    review: 'Great equipment and friendly staff. Would definitely recommend!',
    date: '2024-12-12T14:10:00',
    helpful: 7,
    unhelpful: 1,
    status: 'approved',
  },
  {
    id: 5,
    user: 'David Wilson',
    userId: 5,
    userEmail: 'david@example.com',
    store: 'Tech Hub',
    storeId: 1,
    rating: 2,
    review: 'Disappointing experience. Product was damaged and customer service was unhelpful.',
    date: '2024-12-11T11:00:00',
    helpful: 3,
    unhelpful: 4,
    status: 'reported',
  },
  {
    id: 6,
    user: 'Lisa Anderson',
    userId: 6,
    userEmail: 'lisa@example.com',
    store: 'Restaurant Deluxe',
    storeId: 5,
    rating: 5,
    review: 'Amazing food! Best restaurant in town. The service was impeccable.',
    date: '2024-12-10T08:30:00',
    helpful: 15,
    unhelpful: 0,
    status: 'approved',
  },
  {
    id: 7,
    user: 'Tom Harris',
    userId: 7,
    userEmail: 'tom@example.com',
    store: 'Coffee Shop',
    storeId: 2,
    rating: 5,
    review: 'Best coffee in Portland! The atmosphere is wonderful and staff are friendly.',
    date: '2024-12-09T16:20:00',
    helpful: 10,
    unhelpful: 1,
    status: 'approved',
  },
  {
    id: 8,
    user: 'Rachel Martinez',
    userId: 8,
    userEmail: 'rachel@example.com',
    store: 'Book Store',
    storeId: 3,
    rating: 3,
    review: 'Average bookstore. Nothing special but gets the job done.',
    date: '2024-12-08T13:45:00',
    helpful: 4,
    unhelpful: 1,
    status: 'rejected',
  },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#f97316', '#ef4444'];

const AdminRatings = () => {
  const [ratings, setRatings] = useState([]);
  const [filteredRatings, setFilteredRatings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [maxRating, setMaxRating] = useState(5);
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load ratings
  useEffect(() => {
    const loadRatings = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRatings(mockRatings);
        setFilteredRatings(mockRatings);
      } catch (error) {
        toast.error('Failed to load ratings');
      } finally {
        setIsLoading(false);
      }
    };
    loadRatings();
  }, []);

  // Filter and sort ratings
  useEffect(() => {
    let result = [...ratings];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.user.toLowerCase().includes(query) ||
        r.store.toLowerCase().includes(query) ||
        r.review?.toLowerCase().includes(query)
      );
    }

    if (selectedStore) {
      result = result.filter(r => r.store === selectedStore);
    }

    if (selectedStatus) {
      result = result.filter(r => r.status === selectedStatus);
    }

    result = result.filter(r => r.rating >= minRating && r.rating <= maxRating);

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

    setFilteredRatings(result);
    setCurrentPage(1);
  }, [ratings, searchQuery, selectedStore, selectedStatus, minRating, maxRating, sortField, sortDirection]);

  // Calculate statistics
  const getStats = () => {
    const total = ratings.length;
    const avgRating = total > 0 ? ratings.reduce((sum, r) => sum + r.rating, 0) / total : 0;
    const pending = ratings.filter(r => r.status === 'pending').length;
    const reported = ratings.filter(r => r.status === 'reported').length;
    return { total, avgRating, pending, reported };
  };

  const stats = getStats();

  // Get store list for filter
  const stores = [...new Set(ratings.map(r => r.store))];

  // Pagination
  const totalPages = Math.ceil(filteredRatings.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentRatings = filteredRatings.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle view rating
  const handleViewRating = (rating) => {
    setSelectedRating(rating);
    setIsModalOpen(true);
  };

  // Handle delete rating
  const handleDeleteRating = (rating) => {
    setDeleteTarget(rating);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setRatings(ratings.filter(r => r.id !== deleteTarget.id));
      toast.success('Rating deleted successfully');
    } catch (error) {
      toast.error('Failed to delete rating');
    } finally {
      setIsConfirmOpen(false);
      setDeleteTarget(null);
    }
  };

  // Handle status update
  const handleStatusUpdate = async (ratingId, newStatus) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setRatings(ratings.map(r => 
        r.id === ratingId ? { ...r, status: newStatus } : r
      ));
      toast.success(`Rating ${newStatus} successfully`);
    } catch (error) {
      toast.error('Failed to update rating status');
    }
  };

  // Handle export
  const handleExport = () => {
    toast.info('Exporting ratings...');
    // Implement export logic
  };

  // Table columns
  const columns = [
    {
      header: 'Rating',
      accessor: 'rating',
      sortable: true,
      render: (value) => (
        <RatingStars 
          rating={value} 
          size="sm" 
          readOnly 
          color="yellow"
        />
      ),
    },
    {
      header: 'User',
      accessor: 'user',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-xs font-semibold">
            {value.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.userEmail}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Store',
      accessor: 'store',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaStore size={14} className="text-gray-400" />
          <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
        </div>
      ),
    },
    {
      header: 'Review',
      accessor: 'review',
      render: (value) => (
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-[200px]">
          {value || 'No review provided'}
        </p>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value, item) => {
        const statusConfigs = {
          approved: {
            color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
            icon: <FaThumbsUp size={12} />,
          },
          pending: {
            color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400',
            icon: <FaExclamationTriangle size={12} />,
          },
          rejected: {
            color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
            icon: <FaThumbsDown size={12} />,
          },
          reported: {
            color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
            icon: <FaExclamationTriangle size={12} />,
          },
        };
        const config = statusConfigs[value] || statusConfigs.pending;
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${config.color}`}>
            {config.icon}
            {value}
          </span>
        );
      },
    },
    {
      header: 'Date',
      accessor: 'date',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaCalendarAlt size={12} className="text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {new Date(value).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_, item) => (
        <div className="flex items-center gap-2">
          {(item.status === 'pending' || item.status === 'reported') && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusUpdate(item.id, 'approved');
                }}
                className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
                title="Approve"
              >
                <FaThumbsUp size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusUpdate(item.id, 'rejected');
                }}
                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                title="Reject"
              >
                <FaThumbsDown size={14} />
              </button>
            </>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewRating(item);
            }}
            className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="View"
          >
            <FaEye size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteRating(item);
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
    { label: 'Approved', value: 'approved' },
    { label: 'Pending', value: 'pending' },
    { label: 'Rejected', value: 'rejected' },
    { label: 'Reported', value: 'reported' },
  ];

  const ratingOptions = [
    { label: 'All Ratings', value: '' },
    { label: '5 Stars', value: '5' },
    { label: '4 Stars', value: '4' },
    { label: '3 Stars', value: '3' },
    { label: '2 Stars', value: '2' },
    { label: '1 Star', value: '1' },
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rating Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage all ratings across the platform
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            leftIcon={<FaDownload />}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Ratings</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaStar className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Average Rating</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.avgRating.toFixed(1)}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/20">
              <FaChartBar className="text-yellow-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending Review</p>
              <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending}</h3>
            </div>
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/20">
              <FaExclamationTriangle className="text-yellow-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Reported</p>
              <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.reported}</h3>
            </div>
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/20">
              <FaExclamationTriangle className="text-red-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by user, store, or review..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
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
              <option value="">All Stores</option>
              {stores.map(store => (
                <option key={store} value={store}>{store}</option>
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
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Rating:</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="
                  px-2 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-700 dark:text-gray-300
                  text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
              >
                {[0, 1, 2, 3, 4].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
              <span className="text-sm text-gray-500 dark:text-gray-400">to</span>
              <select
                value={maxRating}
                onChange={(e) => setMaxRating(Number(e.target.value))}
                className="
                  px-2 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-700 dark:text-gray-300
                  text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
              >
                {[1, 2, 3, 4, 5].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            {(searchQuery || selectedStore || selectedStatus || minRating > 0 || maxRating < 5) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStore('');
                  setSelectedStatus('');
                  setMinRating(0);
                  setMaxRating(5);
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Ratings Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading ratings..." />
        </div>
      ) : currentRatings.length === 0 ? (
        <EmptyState
          icon="star"
          title="No ratings found"
          description={searchQuery || selectedStore || selectedStatus
            ? "No ratings match your search criteria. Try adjusting your filters."
            : "No ratings have been submitted yet."
          }
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedStore('');
            setSelectedStatus('');
            setMinRating(0);
            setMaxRating(5);
          }}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentRatings}
            keyField="id"
            onRowClick={handleViewRating}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredRatings.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* Rating Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Rating Details"
        size="md"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            {selectedRating && selectedRating.status === 'pending' && (
              <>
                <Button
                  variant="success"
                  size="md"
                  onClick={() => {
                    handleStatusUpdate(selectedRating.id, 'approved');
                    setIsModalOpen(false);
                  }}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  size="md"
                  onClick={() => {
                    handleStatusUpdate(selectedRating.id, 'rejected');
                    setIsModalOpen(false);
                  }}
                >
                  Reject
                </Button>
              </>
            )}
          </div>
        }
      >
        {selectedRating && (
          <div className="space-y-4">
            {/* Rating Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold text-lg">
                  {selectedRating.user.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedRating.user}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{selectedRating.userEmail}</p>
                </div>
              </div>
              <div className="text-right">
                <RatingStars rating={selectedRating.rating} size="md" readOnly />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {new Date(selectedRating.date).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Store Info */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                  <FaStore size={16} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedRating.store}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Status: <span className={`capitalize ${selectedRating.status === 'approved' ? 'text-green-500' : selectedRating.status === 'pending' ? 'text-yellow-500' : 'text-red-500'}`}>
                      {selectedRating.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Review */}
            {selectedRating.review && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Review</h4>
                <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <p className="text-gray-700 dark:text-gray-300">{selectedRating.review}</p>
                </div>
              </div>
            )}

            {/* Helpful Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-xl text-center">
                <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                  <FaThumbsUp />
                  <span className="font-semibold">{selectedRating.helpful}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Helpful</p>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl text-center">
                <div className="flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
                  <FaThumbsDown />
                  <span className="font-semibold">{selectedRating.unhelpful}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Not Helpful</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Rating"
        message={`Are you sure you want to delete this rating from "${deleteTarget?.user}"? This action cannot be undone.`}
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

export default AdminRatings;