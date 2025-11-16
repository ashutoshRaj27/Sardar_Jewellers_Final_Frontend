// src/admin/components/AdminProductManagement.tsx
import React, { useEffect, useState } from 'react';
// Removed: import AdminLayout from '../bars/AdminLayout'; // NO LONGER NEEDED HERE

// Define interfaces for GoldMaster and SilverMaster, matching your Java entities
interface GoldMaster {
  srno?: number;
  itemId: number;
  itemName: string;
  weight: number;
  purity: string;
  price: number;
  description?: string;
  category: string;
}

interface SilverMaster {
  srno?: number;
  itemId: number;
  itemName: string;
  weight: number;
  purity: string;
  price: number;
  description?: string;
  category: string;
}

// Common interface for product data to be used in forms
type ProductType = GoldMaster | SilverMaster;

const productCategories = {
  gold: [
    'Gold Ring',
    'Gold Earrings',
    'Gold Necklace',
    'Gold Bracelet',
    'Gold Coin',
    'Gold Bar',
    'Gold Chain',
  ],
  silver: [
    'Silver Ring',
    'Silver Earrings',
    'Silver Anklet',
    'Silver Coin',
    'Silver Utensil',
    'Silver Bracelet',
    'Silver Necklace',
  ],
};

// ProductForm component (assuming this is defined elsewhere or inline, kept for context)
interface ProductFormProps {
  onSubmit: (data: ProductType, type: 'gold' | 'silver') => void;
  onCancel: () => void;
  initialData?: ProductType | null;
  productType: 'gold' | 'silver';
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, onCancel, initialData, productType }) => {
  const [formData, setFormData] = useState<ProductType>(initialData || {
    itemId: 0,
    itemName: '',
    weight: 0,
    purity: '',
    price: 0,
    description: '',
    category: '',
  });

  useEffect(() => {
    setFormData(initialData || {
      itemId: 0,
      itemName: '',
      weight: 0,
      purity: '',
      price: 0,
      description: '',
      category: '',
    });
  }, [initialData, productType]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'weight' || name === 'price' || name === 'itemId') ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData, productType);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mt-4">
      <h2 className="text-2xl font-bold mb-4">{initialData ? 'Edit Product' : 'Add New Product'}</h2>
      {/* Item ID Field */}
      <div className="mb-4">
        <label htmlFor="itemId" className="block text-gray-700 text-sm font-bold mb-2">Item ID:</label>
        <input
          type="number"
          id="itemId"
          name="itemId"
          value={formData.itemId}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          required
        />
      </div>
      {/* Item Name Field */}
      <div className="mb-4">
        <label htmlFor="itemName" className="block text-gray-700 text-sm font-bold mb-2">Item Name:</label>
        <input
          type="text"
          id="itemName"
          name="itemName"
          value={formData.itemName}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          required
        />
      </div>
      {/* Weight Field */}
      <div className="mb-4">
        <label htmlFor="weight" className="block text-gray-700 text-sm font-bold mb-2">Weight (grams):</label>
        <input
          type="number"
          id="weight"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          step="0.01"
          required
        />
      </div>
      {/* Purity Field */}
      <div className="mb-4">
        <label htmlFor="purity" className="block text-gray-700 text-sm font-bold mb-2">Purity:</label>
        <input
          type="text"
          id="purity"
          name="purity"
          value={formData.purity}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          required
        />
      </div>
      {/* Price Field */}
      <div className="mb-4">
        <label htmlFor="price" className="block text-gray-700 text-sm font-bold mb-2">Price:</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          step="0.01"
          required
        />
      </div>
      {/* Category Field (Dropdown) */}
      <div className="mb-4">
        <label htmlFor="category" className="block text-gray-700 text-sm font-bold mb-2">Category:</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          required
        >
          <option value="">Select a category</option>
          {productCategories[productType].map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      {/* Description Field */}
      <div className="mb-6">
        <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">Description (Optional):</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        ></textarea>
      </div>
      {/* Buttons */}
      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          {initialData ? 'Update Product' : 'Add Product'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};


const AdminProductManagement: React.FC = () => {
  const [selectedProductType, setSelectedProductType] = useState<'gold' | 'silver'>('gold');
  const [products, setProducts] = useState<ProductType[]>([]);
  const [message, setMessage] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [showAddEditForm, setShowAddEditForm] = useState<boolean>(false);
  const [currentProduct, setCurrentProduct] = useState<ProductType | null>(null);

  const API_BASE_URL = 'http://localhost:8080/api';

  const fetchProducts = async (type: 'gold' | 'silver') => {
    setMessage('');
    setIsError(false);
    try {
      const endpoint = type === 'gold' ? '/gold' : '/silver';
      const response = await fetch(`<span class="math-inline">\{API\_BASE\_URL\}</span>{endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: ProductType[] = await response.json();
      setProducts(data);
    } catch (error: any) {
      console.error(`Error fetching ${type} products:`, error);
      setMessage(`Failed to fetch ${type} products: ` + error.message);
      setIsError(true);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts(selectedProductType);
  }, [selectedProductType]);

  const handleProductTypeChange = (type: 'gold' | 'silver') => {
    setSelectedProductType(type);
    setShowAddEditForm(false);
    setCurrentProduct(null);
  };

  const handleAddProductClick = () => {
    setCurrentProduct(null); // Clear any existing product data
    setShowAddEditForm(true);
    setMessage('');
    setIsError(false);
  };

  const handleEditProductClick = (product: ProductType) => {
    setCurrentProduct(product);
    setShowAddEditForm(true);
    setMessage('');
    setIsError(false);
  };

  const handleFormSubmit = async (formData: ProductType, type: 'gold' | 'silver') => {
    setMessage('');
    setIsError(false);
    const endpoint = type === 'gold' ? '/gold' : '/silver';
    const method = formData.srno ? 'PUT' : 'POST'; // If srno exists, it's an update

    try {
      const response = await fetch(`<span class="math-inline">\{API\_BASE\_URL\}</span>{endpoint}${formData.srno ? '/' + formData.srno : ''}`, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      setMessage(`Product ${formData.srno ? 'updated' : 'added'} successfully!`);
      setIsError(false);
      setShowAddEditForm(false);
      fetchProducts(selectedProductType); // Refresh list
    } catch (error: any) {
      console.error(`Error ${formData.srno ? 'updating' : 'adding'} product:`, error);
      setMessage(`Failed to ${formData.srno ? 'update' : 'add'} product: ` + error.message);
      setIsError(true);
    }
  };

  const handleDeleteProduct = async (srno: number) => {
    setMessage('');
    setIsError(false);
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;

    const endpoint = selectedProductType === 'gold' ? '/gold' : '/silver';

    try {
      const response = await fetch(`<span class="math-inline">\{API\_BASE\_URL\}</span>{endpoint}/${srno}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      setMessage('Product deleted successfully!');
      setIsError(false);
      fetchProducts(selectedProductType); // Refresh list
    } catch (error: any) {
      console.error('Error deleting product:', error);
      setMessage('Failed to delete product: ' + error.message);
      setIsError(true);
    }
  };


  return (
    // Removed: <AdminLayout> tag here
    <div className="p-8 bg-white rounded-xl shadow-2xl"> {/* This div replaces the main and ensures correct padding */}
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Product Management</h1>

      {/* Product Type Selector */}
      <div className="flex justify-center mb-6 space-x-4">
        <button
          onClick={() => handleProductTypeChange('gold')}
          className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300
            ${selectedProductType === 'gold' ? 'bg-yellow-500 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Gold Products
        </button>
        <button
          onClick={() => handleProductTypeChange('silver')}
          className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300
            ${selectedProductType === 'silver' ? 'bg-gray-400 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
        >
          Silver Products
        </button>
      </div>

      {/* Message Area */}
      {message && (
        <div className={`p-3 rounded-lg text-center font-medium mb-4 ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message}
        </div>
      )}

      {/* Add Product Button (Conditional) */}
      {!showAddEditForm && (
        <div className="flex justify-center mb-6">
          <button
            onClick={handleAddProductClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            Add New {selectedProductType === 'gold' ? 'Gold' : 'Silver'} Product
          </button>
        </div>
      )}

      {/* Product List Table */}
      {!showAddEditForm && products.length > 0 ? (
        <div className="overflow-x-auto bg-white rounded-lg shadow-xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item ID
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Weight
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Purity
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.srno} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.itemId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.itemName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.weight}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.purity}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">₹{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <button
                      onClick={() => handleEditProductClick(product)}
                      className="text-indigo-600 hover:text-indigo-900 mr-3 transform hover:scale-110 transition-transform duration-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.srno!)}
                      className="text-red-600 hover:text-red-900 transform hover:scale-110 transition-transform duration-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : !showAddEditForm && products.length === 0 && !message ? (
          <div className="text-center py-10 text-gray-600 text-lg">
              No products found. Add a new one!
          </div>
      ) : null}


      {/* Add/Edit Product Form */}
      {showAddEditForm && (
        <ProductForm
          onSubmit={handleFormSubmit}
          onCancel={() => setShowAddEditForm(false)}
          initialData={currentProduct}
          productType={selectedProductType}
        />
      )}
    </div>
    // Removed: </AdminLayout> tag here
  );
};

export default AdminProductManagement;