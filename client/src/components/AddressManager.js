import React, { useState, useEffect } from 'react';
import { getCustomerAddresses, createAddress, updateAddress, deleteAddress } from '../services/api';

const AddressManager = ({ customerId }) => {
  // ✅ CORRECT: All hooks must be inside the component function
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [hasOnlyOneAddress, setHasOnlyOneAddress] = useState(false);
  const [formData, setFormData] = useState({
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pin_code: '',
    is_primary: false
  });

  useEffect(() => {
    fetchAddresses();
  }, [customerId]);

  const fetchAddresses = async () => {
    try {
      const response = await getCustomerAddresses(customerId);
      setAddresses(response.data.addresses);
      setHasOnlyOneAddress(response.data.addresses.length === 1);
    } catch (err) {
      alert('Failed to fetch addresses');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, { ...formData, customer_id: customerId });
        alert('Address updated successfully!');
      } else {
        await createAddress({ ...formData, customer_id: customerId });
        alert('Address added successfully!');
      }
      setShowForm(false);
      setEditingAddress(null);
      setFormData({
        address_line1: '',
        address_line2: '',
        city: '',
        state: '',
        pin_code: '',
        is_primary: false
      });
      fetchAddresses();
    } catch (err) {
      alert('Failed to save address');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    setFormData({
      address_line1: address.address_line1,
      address_line2: address.address_line2 || '',
      city: address.city,
      state: address.state,
      pin_code: address.pin_code,
      is_primary: address.is_primary
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await deleteAddress(id);
        alert('Address deleted successfully!');
        fetchAddresses();
      } catch (err) {
        alert('Failed to delete address');
      }
    }
  };

  return (
    <div>
      <h3>Addresses</h3>
      
      {hasOnlyOneAddress && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#d4edda', 
          color: '#155724',
          border: '1px solid #c3e6cb',
          borderRadius: '4px',
          margin: '10px 0'
        }}>
          ✅ This customer has only one address
        </div>
      )}

      {addresses.length > 1 && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#fff3cd', 
          color: '#856404',
          border: '1px solid #ffeeba',
          borderRadius: '4px',
          margin: '10px 0'
        }}>
          ℹ️ This customer has multiple addresses
        </div>
      )}

      <button 
        onClick={() => setShowForm(!showForm)} 
        style={{
          padding: '10px 15px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '15px'
        }}
      >
        {showForm ? 'Cancel' : 'Add New Address'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <h4>{editingAddress ? 'Edit Address' : 'Add New Address'}</h4>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Address Line 1: *</label>
            <input
              type="text"
              name="address_line1"
              value={formData.address_line1}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Address Line 2:</label>
            <input
              type="text"
              name="address_line2"
              value={formData.address_line2}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>City: *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>State: *</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>PIN Code: *</label>
            <input
              type="text"
              name="pin_code"
              value={formData.pin_code}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                name="is_primary"
                checked={formData.is_primary}
                onChange={handleChange}
              />
              Set as primary address
            </label>
          </div>
          
          <button 
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginRight: '10px'
            }}
          >
            {editingAddress ? 'Update Address' : 'Add Address'}
          </button>
          
          <button 
            type="button"
            onClick={() => {
              setShowForm(false);
              setEditingAddress(null);
              setFormData({
                address_line1: '',
                address_line2: '',
                city: '',
                state: '',
                pin_code: '',
                is_primary: false
              });
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div>
        {addresses.map(address => (
          <div key={address.id} style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '5px', margin: '10px 0' }}>
            <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>
              {address.is_primary ? '⭐ Primary Address' : 'Address'}
            </p>
            <p style={{ margin: '5px 0' }}>{address.address_line1}</p>
            {address.address_line2 && <p style={{ margin: '5px 0' }}>{address.address_line2}</p>}
            <p style={{ margin: '5px 0' }}>{address.city}, {address.state} - {address.pin_code}</p>
            
            <div style={{ marginTop: '10px' }}>
              <button 
                onClick={() => handleEdit(address)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#ffc107',
                  color: 'black',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(address.id)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        
        {addresses.length === 0 && !showForm && (
          <p style={{ padding: '20px', textAlign: 'center', color: '#6c757d' }}>
            No addresses found. Add an address using the button above.
          </p>
        )}
      </div>
    </div>
  );
};

export default AddressManager;