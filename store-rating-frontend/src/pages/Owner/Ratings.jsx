import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStar, 
  FaUser, 
  FaEnvelope, 
  FaCalendarAlt,
  FaSearch,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaReply,
  FaEye,
  FaDownload,
  FaThumbsUp,
  FaThumbsDown,
  FaComment,
  FaClock,
  FaChartBar,
  FaEllipsisV,
  FaCheckCircle,
  FaTimesCircle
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
const mockRatings = [
  {
    id: 1,
    user: 'John Doe',
    email: 'john@example.com',
    rating: 5,
    date: '2024-12-15T10:30:00',
    review: 'Excellent service! Highly recommend this store. The staff was very friendly and helpful.',
    helpful: 12,
    unhelpful: 1,
    replied: true,
    reply: 'Thank you for your kind words, John! We appreciate your support.',
    replyDate: '2024-12-15T16:30:00',
  },
  {
    id: 2,
    user: 'Sarah Smith',
    email: 'sarah@example.com',
    rating: 4,
    date: '2024-12-14T15:45:00',
    review: 'Great experience overall. The product quality is excellent.',
    helpful: 8,
    unhelpful: 0,
    replied: false,
    reply: null,
    replyDate: null,
  },
  {
    id: 3,
    user: 'Mike Johnson',
    email: 'mike@example.com',
    rating: 3,
    date: '2024-12-13T09:20:00',
    review: 'Good but could be better. Customer service was average.',
    helpful: 5,
    unhelpful: 2,
    replied: false,
    reply: null,
    replyDate: null,
  },
  {
    id: 4,
    user: 'Emily Brown',
    email: 'emily@example.com',
    rating: 5,
    date: '2024-12-12T14:10:00',
    review: 'Absolutely amazing! Will definitely come again. Best store in town!',
    helpful: 15,
    unhelpful: 0,
    replied: true,
    reply: 'We\'re thrilled to hear that, Emily! Looking forward to seeing you again.',
    replyDate: '2024-12-13T09:00:00',
  },
  {
    id: 5,
    user: 'David Wilson',
    email: 'david@example.com',
    rating: 4,
    date: '2024-12-11T11:00:00',
    review: 'Very satisfied with the service. Will recommend to friends.',
    helpful: 7,
    unhelpful: 1,
    replied: false,
    reply: null,
    replyDate: null,
  },
  {
    id: 6,
    user: 'Lisa Anderson',
    email: 'lisa@example.com',
    rating: 5,
    date: '2024-12-10T08:30:00',
    review: 'Best store in town! Amazing products and excellent customer service.',
    helpful: 20,
    unhelpful: 0,
    replied: true,
    reply: 'Thank you for the wonderful review, Lisa! We strive to provide the best service.',
    replyDate: '2024-12-10T12:00:00',
  },
  {
    id: 7,
    user: 'Tom Harris',
    email: 'tom@example.com',
    rating: 3,
    date: '2024-12-09T16:20:00',
    review: 'Average experience. Expected better quality for the price.',
    helpful: 3,
    unhelpful: 2,
    replied: false,
    reply: null,
    replyDate: null,
  },
  {
    id: 8,
    user: 'Rachel Martinez',
    email: 'rachel@example.com',
    rating: 4,
    date: '2024-12-08T13:45:00',
    review: 'Good quality and friendly staff. Will visit again.',
    helpful: 9,
    unhelpful: 0,
    replied: false,
    reply: null,
    replyDate: null,
  },
];

const OwnerRatings = () => {
  const [ratings, setRatings] = useState([]);
  const [filteredRatings, setFilteredRatings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRating, setSelectedRating] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [maxRating, setMaxRating] = useState(5);
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const [showRepliedOnly, setShowRepliedOnly] = useState(false);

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
        r.email.toLowerCase().includes(query) ||
        r.review?.toLowerCase().includes(query)
      );
    }

    if (showRepliedOnly) {
      result = result.filter(r => r.replied);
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
  }, [ratings, searchQuery, showRepliedOnly, minRating, maxRating, sortField, sortDirection]);

  // Calculate statistics
  const getStats = () => {
    const total = ratings.length;
    const avgRating = total > 0 ? ratings.reduce((sum, r) => sum + r.rating, 0) / total : 0;
    const replied = ratings.filter(r => r.replied).length;
    const helpfulTotal = ratings.reduce((sum, r) => sum + r.helpful, 0);
    return { total, avgRating, replied, helpfulTotal };
  };

  const stats = getStats();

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

  // Handle reply
  const handleReply = (rating) => {
    setSelectedRating(rating);
    setReplyText(rating.reply || '');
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
      setRatings(ratings.map(r =>
        r.id === selectedRating.id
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
  const handleView = (rating) => {
    setSelectedRating(rating);
    setIsViewModalOpen(true);
  };

  // Handle export
  const handleExport = () => {
    toast.info('Exporting ratings...');
    // Implement CSV export logic
  };

  // Table columns
  const columns = [
    {
      header: 'User',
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
      accessor: 'replied',
      render: (value) => (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full ${
          value 
            ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
            : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
        }`}>
          {value ? <FaCheckCircle size={12} /> : <FaClock size={12} />}
          {value ? 'Replied' : 'Pending'}
        </span>
      ),
    },
    {
      header: 'Helpful',
      accessor: 'helpful',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
            <FaThumbsUp size={12} />
            <span className="text-sm">{value}</span>
          </div>
          <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
            <FaThumbsDown size={12} />
            <span className="text-sm">{item.unhelpful}</span>
          </div>
        </div>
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
        </div>
      ),
    },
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ratings Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            View and manage all ratings for your store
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
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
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
              <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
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
              <p className="text-sm text-gray-500 dark:text-gray-400">Replied</p>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.replied}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/20">
              <FaComment className="text-green-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Helpful Votes</p>
              <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.helpfulTotal}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/20">
              <FaThumbsUp className="text-purple-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by user, email, or review..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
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
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showRepliedOnly}
                onChange={(e) => setShowRepliedOnly(e.target.checked)}
                className="
                  w-4 h-4
                  rounded
                  border-gray-300 dark:border-gray-600
                  text-blue-600
                  focus:ring-2 focus:ring-blue-500
                  cursor-pointer
                "
              />
              Show Replied Only
            </label>
            {(searchQuery || showRepliedOnly || minRating > 0 || maxRating < 5) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setShowRepliedOnly(false);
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
          description={searchQuery || showRepliedOnly
            ? "No ratings match your search criteria. Try adjusting your filters."
            : "No ratings have been submitted for your store yet."
          }
          actionLabel="Share Your Store"
          onAction={() => toast.info('Share your store link with customers')}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentRatings}
            keyField="id"
            onRowClick={handleView}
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
        {selectedRating && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold">
                    {selectedRating.user.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{selectedRating.user}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{selectedRating.email}</p>
                  </div>
                </div>
                <RatingStars rating={selectedRating.rating} size="sm" readOnly />
              </div>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                "{selectedRating.review}"
              </p>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {new Date(selectedRating.date).toLocaleString()}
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
              <p>💡 Tips for writing a great reply:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-xs">
                <li>Thank the reviewer for their feedback</li>
                <li>Address any specific points they mentioned</li>
                <li>Keep it professional and friendly</li>
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* View Rating Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Rating Details"
        size="md"
        footer={
          <div className="flex items-center gap-3">
            {selectedRating && !selectedRating.replied && (
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setIsViewModalOpen(false);
                  handleReply(selectedRating);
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
        {selectedRating && (
          <div className="space-y-4">
            {/* User Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold text-lg">
                  {selectedRating.user.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedRating.user}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{selectedRating.email}</p>
                </div>
              </div>
              <div className="text-right">
                <RatingStars rating={selectedRating.rating} size="md" readOnly />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {new Date(selectedRating.date).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Review */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <p className="text-gray-700 dark:text-gray-300">{selectedRating.review}</p>
            </div>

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

            {/* Reply Section */}
            {selectedRating.replied && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <FaReply />
                  <span>Your Reply</span>
                  <span className="text-xs text-gray-400">
                    {new Date(selectedRating.replyDate).toLocaleString()}
                  </span>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800">
                  <p className="text-gray-700 dark:text-gray-300">{selectedRating.reply}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </motion.div>
  );
};

export default OwnerRatings;