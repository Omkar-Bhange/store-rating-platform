import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaBox, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye,
  FaSearch,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaDollarSign,
  FaTag,
  FaImage,
  FaCamera,
  FaClock,
  FaChartBar,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaEllipsisV,
  FaDownload,
  FaUpload
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';

// Mock data
const mockProducts = [
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'High-performance laptop for professionals',
    price: 1299.99,
    stock: 45,
    category: 'Electronics',
    status: 'active',
    image: '💻',
    createdAt: '2024-01-15T10:30:00',
    sales: 128,
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with long battery life',
    price: 29.99,
    stock: 120,
    category: 'Accessories',
    status: 'active',
    image: '🖱️',
    createdAt: '2024-02-20T14:15:00',
    sales: 256,
    rating: 4.5,
  },
  {
    id: 3,
    name: 'Coffee Maker',
    description: 'Premium coffee maker with built-in grinder',
    price: 89.99,
    stock: 0,
    category: 'Home & Kitchen',
    status: 'out-of-stock',
    image: '☕',
    createdAt: '2024-03-10T09:45:00',
    sales: 67,
    rating: 4.2,
  },
  {
    id: 4,
    name: 'Book Collection',
    description: 'Complete set of classic novels',
    price: 45.99,
    stock: 34,
    category: 'Books',
    status: 'active',
    image: '📚',
    createdAt: '2024-04-05T16:20:00',
    sales: 89,
    rating: 4.7,
  },
  {
    id: 5,
    name: 'Fitness Tracker',
    description: 'Advanced fitness tracker with heart rate monitor',
    price: 199.99,
    stock: 78,
    category: 'Electronics',
    status: 'active',
    image: '⌚',
    createdAt: '2024-05-12T11:30:00',
    sales: 156,
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness',
    price: 39.99,
    stock: 56,
    category: 'Home & Kitchen',
    status: 'draft',
    image: '💡',
    createdAt: '2024-06-18T08:45:00',
    sales: 34,
    rating: 4.0,
  },
  {
    id: 7,
    name: 'Water Bottle',
    description: 'Insulated stainless steel water bottle',
    price: 24.99,
    stock: 200,
    category: 'Accessories',
    status: 'active',
    image: '🧴',
    createdAt: '2024-07-22T13:10:00',
    sales: 312,
    rating: 4.9,
  },
  {
    id: 8,
    name: 'Smart TV 55"',
    description: '4K Smart TV with streaming apps',
    price: 699.99,
    stock: 12,
    category: 'Electronics',
    status: 'active',
    image: '📺',
    createdAt: '2024-08-15T15:30:00',
    sales: 45,
    rating: 4.4,
  },
];

const OwnerProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProducts(mockProducts);
        setFilteredProducts(mockProducts);
      } catch (error) {
        toast.error('Failed to load products');
      } finally {
        setIsLoading(false);
      }
    };
    loadProducts();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedStatus) {
      result = result.filter(p => p.status === selectedStatus);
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

    setFilteredProducts(result);
    setCurrentPage(1);
  }, [products, searchQuery, selectedCategory, selectedStatus, sortField, sortDirection]);

  // Get unique categories
  const categories = [...new Set(products.map(p => p.category))];

  // Calculate statistics
  const getStats = () => {
    const total = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const active = products.filter(p => p.status === 'active').length;
    const outOfStock = products.filter(p => p.status === 'out-of-stock').length;
    const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
    return { total, totalValue, active, outOfStock, totalSales };
  };

  const stats = getStats();

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle product actions
  const handleAddProduct = () => {
    setModalMode('add');
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setModalMode('edit');
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleViewProduct = (product) => {
    setModalMode('view');
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (product) => {
    setDeleteTarget(product);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProducts(products.filter(p => p.id !== deleteTarget.id));
      toast.success(`Product ${deleteTarget.name} deleted successfully`);
    } catch (error) {
      toast.error('Failed to delete product');
    } finally {
      setIsConfirmOpen(false);
      setDeleteTarget(null);
    }
  };

  const handleSaveProduct = async (productData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (modalMode === 'add') {
        const newProduct = {
          id: products.length + 1,
          ...productData,
          createdAt: new Date().toISOString(),
          sales: 0,
          rating: 0,
        };
        setProducts([...products, newProduct]);
        toast.success('Product added successfully');
      } else {
        setProducts(products.map(p => p.id === productData.id ? productData : p));
        toast.success('Product updated successfully');
      }
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  // Status options
  const statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Active', value: 'active' },
    { label: 'Draft', value: 'draft' },
    { label: 'Out of Stock', value: 'out-of-stock' },
  ];

  // Table columns
  const columns = [
    {
      header: 'Product',
      accessor: 'name',
      sortable: true,
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-2xl">
            {item.image}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.category}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Price',
      accessor: 'price',
      sortable: true,
      render: (value) => (
        <span className="font-semibold text-gray-900 dark:text-white">
          ${value.toFixed(2)}
        </span>
      ),
    },
    {
      header: 'Stock',
      accessor: 'stock',
      sortable: true,
      render: (value) => {
        const isLowStock = value > 0 && value <= 10;
        const isOutOfStock = value === 0;
        return (
          <div className="flex items-center gap-2">
            <span className={`font-medium ${
              isOutOfStock ? 'text-red-500' : 
              isLowStock ? 'text-yellow-500' : 
              'text-green-500'
            }`}>
              {value}
            </span>
            {isLowStock && (
              <span className="text-xs text-yellow-500">
                <FaExclamationTriangle size={12} />
              </span>
            )}
            {isOutOfStock && (
              <span className="text-xs text-red-500">(Out of Stock)</span>
            )}
          </div>
        );
      },
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (value) => {
        const statusConfigs = {
          active: {
            color: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
            icon: <FaCheckCircle size={12} />,
          },
          draft: {
            color: 'bg-gray-100 dark:bg-gray-700/20 text-gray-700 dark:text-gray-400',
            icon: <FaClock size={12} />,
          },
          'out-of-stock': {
            color: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
            icon: <FaTimesCircle size={12} />,
          },
        };
        const config = statusConfigs[value] || statusConfigs.draft;
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full capitalize ${config.color}`}>
            {config.icon}
            {value === 'out-of-stock' ? 'Out of Stock' : value}
          </span>
        );
      },
    },
    {
      header: 'Sales',
      accessor: 'sales',
      sortable: true,
      render: (value) => (
        <span className="font-medium text-gray-900 dark:text-white">{value}</span>
      ),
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
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewProduct(item);
            }}
            className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition-colors"
            title="View"
          >
            <FaEye size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditProduct(item);
            }}
            className="p-1.5 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 transition-colors"
            title="Edit"
          >
            <FaEdit size={14} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteProduct(item);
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your store's product catalog
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FaDownload />}
            onClick={() => toast.info('Exporting products...')}
          >
            Export
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddProduct}
            leftIcon={<FaPlus />}
          >
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Products</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</h3>
            </div>
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/20">
              <FaBox className="text-blue-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Inventory Value</p>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                ${stats.totalValue.toFixed(0)}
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
              <p className="text-sm text-gray-500 dark:text-gray-400">Active</p>
              <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">
                {stats.active}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/20">
              <FaCheckCircle className="text-green-500" />
            </div>
          </div>
        </Card>
        <Card variant="glass" padding="md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Sales</p>
              <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {stats.totalSales}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/20">
              <FaChartBar className="text-purple-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by name, description, or category..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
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
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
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
            {(searchQuery || selectedCategory || selectedStatus) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setSelectedStatus('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Products Table */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading products..." />
        </div>
      ) : currentProducts.length === 0 ? (
        <EmptyState
          icon="box"
          title="No products found"
          description={searchQuery || selectedCategory || selectedStatus
            ? "No products match your search criteria. Try adjusting your filters."
            : "You haven't added any products yet. Start adding your first product."
          }
          actionLabel={searchQuery || selectedCategory || selectedStatus ? "Clear Filters" : "Add Product"}
          onAction={() => {
            if (searchQuery || selectedCategory || selectedStatus) {
              setSearchQuery('');
              setSelectedCategory('');
              setSelectedStatus('');
            } else {
              handleAddProduct();
            }
          }}
        />
      ) : (
        <>
          <Table
            columns={columns}
            data={currentProducts}
            keyField="id"
            onRowClick={handleViewProduct}
            striped
            hoverable
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredProducts.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            pageSizeOptions={[5, 10, 20, 50]}
          />
        </>
      )}

      {/* Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={modalMode}
        product={selectedProduct}
        onSave={handleSaveProduct}
      />

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={confirmDelete}
        title={deleteTarget?.name ? `Delete Product: ${deleteTarget.name}` : 'Delete Product'}
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        variant="danger"
        confirmLabel="Delete"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

// Product Modal Component
const ProductModal = ({ isOpen, onClose, mode, product, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    status: 'draft',
    image: '📦',
  });

  useEffect(() => {
    if (product && mode !== 'add') {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price || 0,
        stock: product.stock || 0,
        category: product.category || '',
        status: product.status || 'draft',
        image: product.image || '📦',
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: 0,
        stock: 0,
        category: '',
        status: 'draft',
        image: '📦',
      });
    }
  }, [product, mode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const isViewMode = mode === 'view';
  const title = mode === 'add' ? 'Add Product' : mode === 'edit' ? 'Edit Product' : 'Product Details';

  const categories = ['Electronics', 'Accessories', 'Home & Kitchen', 'Books', 'Clothing', 'Other'];
  const statusOptions = [
    { label: 'Draft', value: 'draft' },
    { label: 'Active', value: 'active' },
    { label: 'Out of Stock', value: 'out-of-stock' },
  ];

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
            <Button variant="primary" size="md" type="submit" form="productForm">
              {mode === 'add' ? 'Add Product' : 'Save Changes'}
            </Button>
          </div>
        )
      }
    >
      {isViewMode ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
            <div className="text-5xl">{product?.image}</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{product?.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product?.category}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${
                  product?.status === 'active' ? 'bg-green-100 text-green-700' :
                  product?.status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {product?.status === 'out-of-stock' ? 'Out of Stock' : product?.status}
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  ${product?.price?.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Stock: {product?.stock}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
            <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300">{product?.description || 'No description'}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <p className="text-xs text-gray-500 dark:text-gray-400">Sales</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{product?.sales || 0}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <p className="text-xs text-gray-500 dark:text-gray-400">Rating</p>
              <p className="text-lg font-semibold text-yellow-500">{product?.rating?.toFixed(1) || 'N/A'}</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl col-span-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Created</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {new Date(product?.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <form id="productForm" onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
            <div className="text-center">
              <div className="text-6xl mb-2">{formData.image || '📦'}</div>
              <button
                type="button"
                onClick={() => {
                  const emojis = ['💻', '📱', '🖥️', '⌚', '📚', '☕', '🧴', '💡', '📺', '🎧', '📷', '🎮'];
                  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
                  setFormData(prev => ({ ...prev, image: randomEmoji }));
                }}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                <FaCamera className="inline mr-1" size={14} />
                Change Icon
              </button>
            </div>
          </div>

          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />

          <Input
            label="Description"
            name="description"
            type="textarea"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows={3}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Price ($)"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
            <Input
              label="Stock"
              name="stock"
              type="number"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              required
            />
          </div>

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
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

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
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default OwnerProducts;