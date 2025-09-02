import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createCustomer, updateCustomer, getCustomer } from '../services/api';
import { validateCustomer } from '../utils/validation';

const CustomerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone_number: '',
    email: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      fetchCustomer();
    }
  }, [id]);

  const fetchCustomer = async () => {
    try {
      setFetching(true);
      const response = await getCustomer(id);
      setFormData(response.data.customer);
      setFetching(false);
    } catch (err) {
      alert('Failed to fetch customer data');
      navigate('/customers');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateCustomer(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      if (isEdit) {
        await updateCustomer(id, formData);
        alert('Customer updated successfully!');
      } else {
        await createCustomer(formData);
        alert('Customer created successfully!');
      }
      navigate('/customers');
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to save customer';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div>Loading customer data...</div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>{isEdit ? 'Edit Customer' : 'Add New Customer'}</h1>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            First Name: *
          </label>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: `1px solid ${errors.first_name ? 'red' : '#ccc'}`,
              borderRadius: '4px',
              fontSize: '16px'
            }}
            placeholder="Enter first name"
          />
          {errors.first_name && (
            <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>
              {errors.first_name}
            </div>
          )}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Last Name: *
          </label>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: `1px solid ${errors.last_name ? 'red' : '#ccc'}`,
              borderRadius: '4px',
              fontSize: '16px'
            }}
            placeholder="Enter last name"
          />
          {errors.last_name && (
            <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>
              {errors.last_name}
            </div>
          )}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Phone Number: *
          </label>
          <input
            type="tel"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: `1px solid ${errors.phone_number ? 'red' : '#ccc'}`,
              borderRadius: '4px',
              fontSize: '16px'
            }}
            placeholder="Enter 10-digit phone number"
          />
          {errors.phone_number && (
            <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>
              {errors.phone_number}
            </div>
          )}
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Email:
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: `1px solid ${errors.email ? 'red' : '#ccc'}`,
              borderRadius: '4px',
              fontSize: '16px'
            }}
            placeholder="Enter email address"
          />
          {errors.email && (
            <div style={{ color: 'red', fontSize: '14px', marginTop: '5px' }}>
              {errors.email}
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              padding: '12px 24px', 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              fontSize: '16px',
              fontWeight: 'bold'
            }}
          >
            {loading ? 'Saving...' : (isEdit ? 'Update Customer' : 'Create Customer')}
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate('/customers')}
            style={{ 
              padding: '12px 24px', 
              backgroundColor: '#6c757d', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;