import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStar, 
  FaUser, 
  FaEnvelope, 
  FaCalendarAlt,
  FaSearch,
  FaFilter,
  FaReply,
  FaEye,
  FaDownload,
  FaThumbsUp,
  FaThumbsDown,
  FaComment,
  FaClock,
  FaChartBar,
  FaCheckCircle,
  FaTimesCircle,
  FaTrash,
  FaEllipsisV,
  FaQuoteLeft,
  FaQuoteRight
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import RatingStars from '../../components/common/RatingStars';
import Input from '../../components/common/Input';
import ConfirmDialog from '../../components/common/ConfirmDialog';

// Mock data
const mockReviews = [
  {
    id: 1,
    user: 'John Doe',
    email: 'john@example.com',
    rating: 5,
    date: '2024-12-15T10:30:00',
    review: 'Excellent service! Highly recommend this store. The staff was very friendly and helpful. The product quality is outstanding.',
    helpful: 12,
    unhelpful: 1,
    replied: true,
    reply: 'Thank you for your kind words, John! We appreciate your support and look forward to serving you again.',
    replyDate: '2024-12-15T16:30:00',
    status: 'approved',
  },
  {
    id: 2,
    user: 'Sarah Smith',
    email: 'sarah@example.com',
    rating: 4,
    date: '2024-12-14T15:45:00',
    review: 'Great experience overall. The product quality is excellent and the delivery was fast.',
    helpful: 8,
    unhelpful: 0,
    replied: false,
    reply: null,
    replyDate: null,
    status: 'approved',
  },
  {
    id: 3,
    user: 'Mike Johnson',
    email: 'mike@example.com',
    rating: 3,
    date: '2024-12-13T09:20:00',
    review: 'Good but could be better. Customer service was average and the wait time was a bit long.',
    helpful: 5,
    unhelpful: 2,
    replied: false,
    reply: null,
    replyDate: null,
    status: 'pending',
  },
  {
    id: 4,
    user: 'Emily Brown',
    email: 'emily@example.com',
    rating: 5,
    date: '2024-12-12T14:10:00',
    review: 'Absolutely amazing! Will definitely come again. Best store in town! The staff went above and beyond.',
    helpful: 15,
    unhelpful: 0,
    replied: true,
    reply: "We're thrilled to hear that, Emily! Looking forward to seeing you again soon.",
    replyDate: '2024-12-13T09:00:00',
    status: 'approved',
  },
  {
    id: 5,
    user: 'David Wilson',
    email: 'david@example.com',
    rating: 4,
    date: '2024-12-11T11:00:00',
    review: 'Very satisfied with the service. Will recommend to friends and family.',
    helpful: 7,
    unhelpful: 1,
    replied: false,
    reply: null,
    replyDate: null,
    status: 'approved',
  },
  {
    id: 6,
    user: 'Lisa Anderson',
    email: 'lisa@example.com',
    rating: 5,
    date: '2024-12-10T08:30:00',
    review: 'Best store in town! Amazing products and excellent customer service. Highly recommend!',
    helpful: 20,
    unhelpful: 0,
    replied: true,
    reply: 'Thank you for the wonderful review, Lisa! We strive to provide the best service possible.',
    replyDate: '2024-12-10T12:00:00',
    status: 'approved',
  },
  {
    id: 7,
    user: 'Tom Harris',
    email: 'tom@example.com',
    rating: 3,
    date: '2024-12-09T16:20:00',
    review: 'Average experience. Expected better quality for the price. Not sure if I would return.',
    helpful: 3,
    unhelpful: 2,
    replied: false,
    reply: null,
    replyDate: null,
    status: 'reported',
  },
  {
    id: 8,
    user: 'Rachel Martinez',
    email: 'rachel@example.com',
    rating: 4,
    date: '2024-12-08T13:45:00',
    review: 'Good quality and friendly staff. Will visit again. The atmosphere is very welcoming.',
    helpful: 9,
    unhelpful: 0,
    replied: false,
    reply: null,
    replyDate: null,
    status: 'approved',
  },
];

const OwnerReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedReview, setSelectedReview] = useState(null);
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load reviews
  useEffect(() => {
    const loadReviews = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setReviews(mockReviews);
        setFilteredReviews(mockReviews);
      } catch (error) {
        toast.error('Failed to load reviews');
      } finally {
        setIsLoading(false);
      }
    };
    loadReviews();
  }, []);

  // Filter and sort reviews
  useEffect(() => {
    let result = [...reviews];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(r =>
        r.user.toLowerCase().includes(query) ||
        r.email.toLowerCase().includes(query) ||
        r.review.toLowerCase().includes(query)
      );
    }

    if (selectedRating) {
      result = result.filter(r => r.rating === parseInt(selectedRating));
    }

    if (selectedStatus) {
      result = result.filter(r => r.status === selectedStatus);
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

    setFilteredReviews(result);
    setCurrentPage(1);
  }, [reviews, searchQuery, selectedRating, selectedStatus, sortField, sortDirection]);

  // Calculate statistics
  const getStats = () => {
    const total = reviews.length;
    const avgRating = total > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / total : 0;
    const replied = reviews.filter(r => r.replied).length;
    const pending = reviews.filter(r => r.status === 'pending').length;
    const reported = reviews.filter(r => r.status === 'reported').length;
    return { total, avgRating, replied, pending, reported };
  };

  const stats = getStats();

  // Pagination
  const totalPages = Math.ceil(filteredReviews.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentReviews = filteredReviews.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle reply
  const handleReply = (review) => {
    setSelectedReview(review);
    setReplyText(review.reply || '');
    setIsReplyModalOpen(true);
  };

  const submitReply = async () => {
    if (!replyText.trim()) {
      toast.warning('Please enter a reply');
      return;
    }

    setIsSubmittingReply(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setReviews(reviews.map(r =>
        r.id === selectedReview.id
          ? { 
              ...r, 
              reply: replyText.trim(), 
              replied: true, 
              replyDate: new Date().toISOString() 
            }
          : r
      ));
      toast.success('Reply submitted successfully');
      setIsReplyModalOpen(false);
    } catch (error) {
      toast.error('Failed to submit reply');
    } finally {
      setIsSubmittingReply(false);
    }
  };

  // Handle view
  const handleView = (review) => {
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  // Handle delete
  const handleDelete = (review) => {
    setDeleteTarget(review);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setReviews(reviews.filter(r => r.id !== deleteTarget.id));
      toast.success('Review deleted successfully');
    } catch (error) {
      toast.error('Failed to delete review');
    } finally {
      setIsConfirmOpen(false);
      setDeleteTarget(null);
    }
  };

  // Handle status update
  const handleStatusUpdate = async (reviewId, newStatus) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setReviews(reviews.map(r => 
        r.id === reviewId ? { ...r, status: newStatus } : r
      ));
      toast.success(`Review ${newStatus} successfully`);
    } catch (error) {
      toast.error('Failed to update review status');
    }
  };

  // Handle export
  const handleExport = () => {
    toast.info('Exporting reviews...');
    // Implement CSV export logic
  };

  // Table columns
  const columns = [
    {
      header: 'Customer',
      accessor: 'user',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-xs font-semibold">
            {value.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Rating',
      accessor: 'rating',
      sortable: true,
      render: (value) => (
        <RatingStars rating={value} size="sm" readOnly />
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
      render: (value) => {
        const statusConfigs = {
          approved: {
            color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
            icon: <FaCheckCircle size={12} />,
            label: 'Approved',
          },
          pending: {
            color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400',
            icon: <FaClock size={12} />,
            label: 'Pending',
          },
          reported: {
            color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
            icon: <FaTimesCircle size={12} />,
            label: 'Reported',
          },
        };
        const config = statusConfigs[value] || statusConfigs.pending;
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full ${config.color}`}>
            {config.icon}
            {config.label}
          </span>
        );
      },
    },
    {
      header: 'Replied',
      accessor: 'replied',
      render: (value) => (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full ${
          value 
            ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' 
            : 'bg-gray-100 dark:bg-gray-700/20 text-gray-600 dark:text-gray-400'
        }`}>
          {value ? <FaComment size={12} /> : <FaClock size={12} />}
          {value ? 'Replied' : 'Pending'}
        </span>
      ),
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
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleView(item);
            }}
            className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="View"
          >
            <FaEye size={14} />
          </button>
          {!item.replied && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleReply(item);
              }}
              className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
              title="Reply"
            >
              <FaReply size={14} />
            </button>
          )}
          {item.status === 'pending' && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusUpdate(item.id, 'approved');
                }}
                className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
                title="Approve"
              >
                <FaCheckCircle size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusUpdate(item.id, 'reported');
                }}
                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                title="Report"
              >
                <FaTimesCircle size={14} />
              </button>
            </>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(item);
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
  const ratingOptions = [
    { label: 'All Ratings', value: '' },
    { label: '5 Stars', value: '5' },
    { label: '4 Stars', value: '4' },
    { label: '3 Stars', value: '3' },
    { label: '2 Stars', value: '2' },
    { label: '1 Star', value: '1' },
  ];

  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Approved', value: 'approved' },
    { label: 'Pending', value: 'pending' },
    { label: 'Reported', value: 'reported' },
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customer Reviews</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            View and manage all customer reviews for your store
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
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Reviews</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaComment className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Avg Rating</p>
              <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.avgRating.toFixed(1)}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/20">
              <FaStar className="text-yellow-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Replied</p>
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {stats.replied}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaReply className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
              <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                {stats.pending}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/20">
              <FaClock className="text-yellow-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Reported</p>
              <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.reported}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-red-100 dark:bg-red-900/20">
              <FaTimesCircle className="text-red-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by customer, email, or review content..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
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
              {ratingOptions.map(option => (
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
            {(searchQuery || selectedRating || selectedStatus) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRating('');
                  setSelectedStatus('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Reviews Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading reviews..." />
        </div>
      ) : currentReviews.length === 0 ? (
        <EmptyState
          icon="comment"
          title="No reviews found"
          description={searchQuery || selectedRating || selectedStatus
            ? "No reviews match your search criteria. Try adjusting your filters."
            : "No customer reviews have been submitted for your store yet."
          }
          actionLabel="Share Your Store"
          onAction={() => toast.info('Share your store link with customers to get reviews')}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentReviews}
            keyField="id"
            onRowClick={handleView}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredReviews.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* Reply Modal */}
      <Modal
        isOpen={isReplyModalOpen}
        onClose={() => setIsReplyModalOpen(false)}
        title="Reply to Review"
        size="md"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={() => setIsReplyModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={submitReply}
              isLoading={isSubmittingReply}
              disabled={isSubmittingReply || !replyText.trim()}
            >
              Send Reply
            </Button>
          </div>
        }
      >
        {selectedReview && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold">
                    {selectedReview.user.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{selectedReview.user}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedReview.email}</p>
                  </div>
                </div>
                <RatingStars rating={selectedReview.rating} size="sm" readOnly />
              </div>
              <div className="mt-3 flex items-start gap-2">
                <FaQuoteLeft size={14} className="text-gray-400 flex-shrink-0 mt-1" />
                <p className="text-gray-700 dark:text-gray-300 italic">
                  {selectedReview.review}
                </p>
                <FaQuoteRight size={14} className="text-gray-400 flex-shrink-0 self-end" />
              </div>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {new Date(selectedReview.date).toLocaleString()}
              </p>
            </div>

            <Input
              label="Your Reply"
              type="textarea"
              placeholder="Write your reply to this review..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={4}
              required
            />

            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p className="font-medium">💡 Tips for writing a great reply:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-xs">
                <li>Thank the reviewer for their feedback</li>
                <li>Address any specific points they mentioned</li>
                <li>Keep it professional and friendly</li>
                <li>Show appreciation for their business</li>
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* View Review Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Review Details"
        size="md"
        footer={
          <div className="flex items-center gap-3">
            {selectedReview && !selectedReview.replied && (
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleReply(selectedReview);
                }}
              >
                <FaReply className="mr-2" size={14} />
                Reply
              </Button>
            )}
            <Button variant="ghost" size="md" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
          </div>
        }
      >
        {selectedReview && (
          <div className="space-y-4">
            {/* User Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold text-lg">
                  {selectedReview.user.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedReview.user}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{selectedReview.email}</p>
                </div>
              </div>
              <div className="text-right">
                <RatingStars rating={selectedReview.rating} size="md" readOnly />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {new Date(selectedReview.date).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Review */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <div className="flex items-start gap-2">
                <FaQuoteLeft size={16} className="text-gray-400 flex-shrink-0 mt-1" />
                <p className="text-gray-700 dark:text-gray-300 italic">
                  {selectedReview.review}
                </p>
                <FaQuoteRight size={16} className="text-gray-400 flex-shrink-0 self-end" />
              </div>
            </div>

            {/* Status and Helpful Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full mt-1 ${
                  selectedReview.status === 'approved' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : selectedReview.status === 'pending'
                    ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                    : 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                }`}>
                  {selectedReview.status === 'approved' && <FaCheckCircle size={12} />}
                  {selectedReview.status === 'pending' && <FaClock size={12} />}
                  {selectedReview.status === 'reported' && <FaTimesCircle size={12} />}
                  {selectedReview.status}
                </span>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-xl text-center">
                <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                  <FaThumbsUp />
                  <span className="font-semibold">{selectedReview.helpful}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Helpful</p>
              </div>
              <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl text-center">
                <div className="flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
                  <FaThumbsDown />
                  <span className="font-semibold">{selectedReview.unhelpful}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Not Helpful</p>
              </div>
            </div>

            {/* Reply Section */}
            {selectedReview.replied && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <FaReply />
                  <span>Your Reply</span>
                  <span className="text-xs text-gray-400">
                    {new Date(selectedReview.replyDate).toLocaleString()}
                  </span>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-gray-700 dark:text-gray-300">{selectedReview.reply}</p>
                </div>
              </div>
            )}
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
        title="Delete Review"
        message={`Are you sure you want to delete this review from "${deleteTarget?.user}"? This action cannot be undone.`}
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

export default OwnerReviews;