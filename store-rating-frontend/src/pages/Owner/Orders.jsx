import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaBox, 
  FaUser, 
  FaEnvelope, 
  FaCalendarAlt,
  FaSearch,
  FaFilter,
  FaEye,
  FaDownload,
  FaClock,
  FaChartBar,
  FaCheckCircle,
  FaTimesCircle,
  FaTruck,
  FaPackage,
  FaShoppingCart,
  FaDollarSign,
  FaMapMarkerAlt,
  FaPhone,
  FaEdit,
  FaEllipsisV,
  FaClipboardList,
  FaPrint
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
import Input from '../../components/common/Input';
import ConfirmDialog from '../../components/common/ConfirmDialog';

// Mock data
const mockOrders = [
  {
    id: 'ORD-001',
    customer: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, San Francisco, CA 94105',
    items: [
      { name: 'Laptop Pro', quantity: 1, price: 1299.99 },
      { name: 'Wireless Mouse', quantity: 2, price: 29.99 },
    ],
    total: 1359.97,
    status: 'delivered',
    paymentMethod: 'Credit Card',
    orderDate: '2024-12-15T10:30:00',
    deliveryDate: '2024-12-18T14:30:00',
    notes: 'Leave at front door',
  },
  {
    id: 'ORD-002',
    customer: 'Sarah Smith',
    email: 'sarah@example.com',
    phone: '+1 (555) 234-5678',
    address: '456 Oak Ave, Portland, OR 97201',
    items: [
      { name: 'Coffee Maker', quantity: 1, price: 89.99 },
      { name: 'Coffee Beans', quantity: 3, price: 15.99 },
    ],
    total: 137.96,
    status: 'shipped',
    paymentMethod: 'PayPal',
    orderDate: '2024-12-14T15:45:00',
    deliveryDate: '2024-12-20T10:00:00',
    notes: null,
  },
  {
    id: 'ORD-003',
    customer: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1 (555) 345-6789',
    address: '789 Elm St, Austin, TX 78701',
    items: [
      { name: 'Book Collection', quantity: 1, price: 45.99 },
      { name: 'Bookmark Set', quantity: 2, price: 5.99 },
    ],
    total: 57.97,
    status: 'processing',
    paymentMethod: 'Credit Card',
    orderDate: '2024-12-13T09:20:00',
    deliveryDate: null,
    notes: 'Gift wrapping required',
  },
  {
    id: 'ORD-004',
    customer: 'Emily Brown',
    email: 'emily@example.com',
    phone: '+1 (555) 456-7890',
    address: '321 Pine St, Denver, CO 80202',
    items: [
      { name: 'Fitness Tracker', quantity: 1, price: 199.99 },
      { name: 'Water Bottle', quantity: 2, price: 24.99 },
    ],
    total: 249.97,
    status: 'pending',
    paymentMethod: 'Debit Card',
    orderDate: '2024-12-12T14:10:00',
    deliveryDate: null,
    notes: null,
  },
  {
    id: 'ORD-005',
    customer: 'David Wilson',
    email: 'david@example.com',
    phone: '+1 (555) 567-8901',
    address: '654 Maple Dr, Miami, FL 33101',
    items: [
      { name: 'Smart TV 55"', quantity: 1, price: 699.99 },
    ],
    total: 699.99,
    status: 'cancelled',
    paymentMethod: 'Credit Card',
    orderDate: '2024-12-11T11:00:00',
    deliveryDate: null,
    notes: 'Customer cancelled',
  },
  {
    id: 'ORD-006',
    customer: 'Lisa Anderson',
    email: 'lisa@example.com',
    phone: '+1 (555) 678-9012',
    address: '987 Broadway, New York, NY 10001',
    items: [
      { name: 'Wireless Headphones', quantity: 2, price: 149.99 },
      { name: 'Phone Case', quantity: 1, price: 29.99 },
    ],
    total: 329.97,
    status: 'delivered',
    paymentMethod: 'PayPal',
    orderDate: '2024-12-10T08:30:00',
    deliveryDate: '2024-12-14T16:00:00',
    notes: 'Leave with concierge',
  },
  {
    id: 'ORD-007',
    customer: 'Tom Harris',
    email: 'tom@example.com',
    phone: '+1 (555) 789-0123',
    address: '159 Oak St, Chicago, IL 60601',
    items: [
      { name: 'Desk Lamp', quantity: 1, price: 39.99 },
      { name: 'Office Chair', quantity: 1, price: 249.99 },
    ],
    total: 289.98,
    status: 'shipped',
    paymentMethod: 'Credit Card',
    orderDate: '2024-12-09T16:20:00',
    deliveryDate: '2024-12-19T12:00:00',
    notes: null,
  },
  {
    id: 'ORD-008',
    customer: 'Rachel Martinez',
    email: 'rachel@example.com',
    phone: '+1 (555) 890-1234',
    address: '753 Pine St, Seattle, WA 98101',
    items: [
      { name: 'Coffee Table', quantity: 1, price: 299.99 },
    ],
    total: 299.99,
    status: 'processing',
    paymentMethod: 'Debit Card',
    orderDate: '2024-12-08T13:45:00',
    deliveryDate: null,
    notes: 'Deliver between 2-4 PM',
  },
];

const OwnerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortField, setSortField] = useState('orderDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  // Load orders
  useEffect(() => {
    const loadOrders = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setOrders(mockOrders);
        setFilteredOrders(mockOrders);
      } catch (error) {
        toast.error('Failed to load orders');
      } finally {
        setIsLoading(false);
      }
    };
    loadOrders();
  }, []);

  // Filter and sort orders
  useEffect(() => {
    let result = [...orders];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(o =>
        o.customer.toLowerCase().includes(query) ||
        o.email.toLowerCase().includes(query) ||
        o.id.toLowerCase().includes(query)
      );
    }

    if (selectedStatus) {
      result = result.filter(o => o.status === selectedStatus);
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

    setFilteredOrders(result);
    setCurrentPage(1);
  }, [orders, searchQuery, selectedStatus, sortField, sortDirection]);

  // Calculate statistics
  const getStats = () => {
    const total = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pending = orders.filter(o => o.status === 'pending').length;
    const processing = orders.filter(o => o.status === 'processing').length;
    const shipped = orders.filter(o => o.status === 'shipped').length;
    const delivered = orders.filter(o => o.status === 'delivered').length;
    const cancelled = orders.filter(o => o.status === 'cancelled').length;
    return { total, totalRevenue, pending, processing, shipped, delivered, cancelled };
  };

  const stats = getStats();

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle view order
  const handleView = (order) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  };

  // Handle status update
  const handleStatusUpdate = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setIsStatusModalOpen(true);
  };

  const submitStatusUpdate = async () => {
    if (!selectedOrder || !newStatus) return;

    setIsUpdatingStatus(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOrders(orders.map(o =>
        o.id === selectedOrder.id
          ? { ...o, status: newStatus, deliveryDate: newStatus === 'delivered' ? new Date().toISOString() : o.deliveryDate }
          : o
      ));
      toast.success(`Order status updated to ${newStatus}`);
      setIsStatusModalOpen(false);
    } catch (error) {
      toast.error('Failed to update order status');
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  // Handle delete order
  const handleDelete = (order) => {
    setSelectedOrder(order);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedOrder) return;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setOrders(orders.filter(o => o.id !== selectedOrder.id));
      toast.success('Order deleted successfully');
    } catch (error) {
      toast.error('Failed to delete order');
    } finally {
      setIsConfirmOpen(false);
      setSelectedOrder(null);
    }
  };

  // Handle export
  const handleExport = () => {
    toast.info('Exporting orders...');
    // Implement CSV export logic
  };

  // Status color mapping
  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400',
        icon: <FaClock size={12} />,
      },
      processing: {
        color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
        icon: <FaPackage size={12} />,
      },
      shipped: {
        color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400',
        icon: <FaTruck size={12} />,
      },
      delivered: {
        color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
        icon: <FaCheckCircle size={12} />,
      },
      cancelled: {
        color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
        icon: <FaTimesCircle size={12} />,
      },
    };
    return configs[status] || configs.pending;
  };

  // Status options for filter and update
  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Pending', value: 'pending' },
    { label: 'Processing', value: 'processing' },
    { label: 'Shipped', value: 'shipped' },
    { label: 'Delivered', value: 'delivered' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  // Table columns
  const columns = [
    {
      header: 'Order ID',
      accessor: 'id',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm font-medium text-gray-900 dark:text-white">
          {value}
        </span>
      ),
    },
    {
      header: 'Customer',
      accessor: 'customer',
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
      header: 'Total',
      accessor: 'total',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-gray-900 dark:text-white">
          ${value.toFixed(2)}
        </span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value) => {
        const config = getStatusConfig(value);
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${config.color}`}>
            {config.icon}
            {value}
          </span>
        );
      },
    },
    {
      header: 'Order Date',
      accessor: 'orderDate',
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
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStatusUpdate(item);
            }}
            className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20 text-green-600 dark:text-green-400 transition-colors"
            title="Update Status"
          >
            <FaEdit size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(item);
            }}
            className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
            title="Delete"
          >
            <FaTimesCircle size={14} />
          </button>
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Order Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            View and manage all customer orders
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
          <Button
            variant="primary"
            size="sm"
            leftIcon={<FaClipboardList />}
          >
            Create Order
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaShoppingCart className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Revenue</p>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${stats.totalRevenue.toFixed(0)}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/20">
              <FaDollarSign className="text-green-500" />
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
              <p className="text-sm text-gray-500 dark:text-gray-400">Processing</p>
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {stats.processing}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaPackage className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Shipped</p>
              <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.shipped}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/20">
              <FaTruck className="text-purple-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Delivered</p>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.delivered}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/20">
              <FaCheckCircle className="text-green-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by order ID, customer, or email..."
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
            {(searchQuery || selectedStatus) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStatus('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading orders..." />
        </div>
      ) : currentOrders.length === 0 ? (
        <EmptyState
          icon="box"
          title="No orders found"
          description={searchQuery || selectedStatus
            ? "No orders match your search criteria. Try adjusting your filters."
            : "No orders have been placed yet."
          }
          actionLabel="View Products"
          onAction={() => toast.info('Browse your product catalog')}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentOrders}
            keyField="id"
            onRowClick={handleView}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredOrders.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* View Order Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title={`Order ${selectedOrder?.id}`}
        size="lg"
        footer={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="md"
              leftIcon={<FaPrint />}
              onClick={() => toast.info('Printing order...')}
            >
              Print
            </Button>
            <Button variant="ghost" size="md" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
          </div>
        }
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Order Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Order Date</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date(selectedOrder.orderDate).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusConfig(selectedOrder.status).color}`}>
                  {getStatusConfig(selectedOrder.status).icon}
                  {selectedOrder.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Payment Method</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {selectedOrder.paymentMethod}
                </p>
              </div>
              {selectedOrder.deliveryDate && (
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Delivery Date</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {new Date(selectedOrder.deliveryDate).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>

            {/* Customer Info */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Customer Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <FaUser className="text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedOrder.customer}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{selectedOrder.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <FaPhone className="text-gray-400" />
                  <p className="text-sm text-gray-900 dark:text-white">{selectedOrder.phone}</p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl sm:col-span-2">
                  <FaMapMarkerAlt className="text-gray-400" />
                  <p className="text-sm text-gray-900 dark:text-white">{selectedOrder.address}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Order Items
              </h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FaBox className="text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Total */}
            <div className="flex justify-end">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl min-w-[200px]">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-sm text-gray-900 dark:text-white">
                    ${selectedOrder.total.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Shipping</span>
                  <span className="text-sm text-gray-900 dark:text-white">$0.00</span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-base font-semibold text-gray-900 dark:text-white">Total</span>
                  <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    ${selectedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedOrder.notes && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes
                </h4>
                <p className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-sm text-gray-600 dark:text-gray-400">
                  {selectedOrder.notes}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Update Status Modal */}
      <Modal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        title="Update Order Status"
        size="sm"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={() => setIsStatusModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={submitStatusUpdate}
              isLoading={isUpdatingStatus}
              disabled={isUpdatingStatus}
            >
              Update Status
            </Button>
          </div>
        }
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <p className="text-sm text-gray-500 dark:text-gray-400">Order</p>
              <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.id}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Customer</p>
              <p className="font-medium text-gray-900 dark:text-white">{selectedOrder.customer}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Current Status</p>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusConfig(selectedOrder.status).color}`}>
                {getStatusConfig(selectedOrder.status).icon}
                {selectedOrder.status}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                New Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="
                  w-full px-4 py-2.5
                  rounded-lg
                  border border-gray-300 dark:border-gray-600
                  bg-white dark:bg-gray-800
                  text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500/50
                "
              >
                {statusOptions.filter(opt => opt.value).map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </Modal>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setSelectedOrder(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Order"
        message={`Are you sure you want to delete order ${selectedOrder?.id}? This action cannot be undone.`}
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

export default OwnerOrders;