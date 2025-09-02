import axios from 'axios';

// Use this for development - points to your local backend
const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    if (error.code === 'ECONNREFUSED') {
      alert('Cannot connect to server. Please make sure the backend is running on port 5000.');
    }
    return Promise.reject(error);
  }
);

// Customers API
export const getCustomers = () => api.get('/customers');
export const getCustomer = (id) => api.get(`/customers/${id}`);
export const createCustomer = (customerData) => api.post('/customers', customerData);
export const updateCustomer = (id, customerData) => api.put(`/customers/${id}`, customerData);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);

// Addresses API
export const getCustomerAddresses = (customerId) => api.get(`/addresses/customer/${customerId}`);
export const createAddress = (addressData) => api.post('/addresses', addressData);
export const updateAddress = (id, addressData) => api.put(`/addresses/${id}`, addressData);
export const deleteAddress = (id) => api.delete(`/addresses/${id}`);
export const searchAddresses = (queryParams) => api.get('/addresses/search', { params: queryParams });

export default api;