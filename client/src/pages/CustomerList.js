import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCustomers, deleteCustomer } from '../services/api';

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getCustomers();
      setCustomers(response.data.customers);
    } catch (err) {
      console.error('Fetch customers error:', err);
      setError('Failed to fetch customers. Please make sure the server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await deleteCustomer(id);
        fetchCustomers(); // Refresh the list
        alert('Customer deleted successfully!');
      } catch (err) {
        alert('Failed to delete customer');
      }
    }
  };

  if (loading) return <div>Loading customers...</div>;
  
  if (error) return (
    <div style={{ color: 'red', padding: '20px', border: '1px solid red', borderRadius: '5px' }}>
      <h3>Error</h3>
      <p>{error}</p>
      <button onClick={fetchCustomers}>Try Again</button>
    </div>
  );

  return (
    <div>
      <h1>Customers</h1>
      <button onClick={fetchCustomers} style={{ marginRight: '10px' }}>Refresh</button>
      <Link to="/customers/new" style={{ 
        padding: '10px 15px', 
        backgroundColor: '#007bff', 
        color: 'white', 
        textDecoration: 'none',
        borderRadius: '4px',
        display: 'inline-block',
        marginBottom: '20px'
      }}>
        Add New Customer
      </Link>
      
      {customers.length === 0 ? (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <p>No customers found.</p>
          <p>Add your first customer using the "Add New Customer" button above.</p>
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>ID</th>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>First Name</th>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>Last Name</th>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>Phone Number</th>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>Email</th>
              <th style={{ padding: '10px', border: '1px solid #dee2e6' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>{customer.id}</td>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>{customer.first_name}</td>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>{customer.last_name}</td>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>{customer.phone_number}</td>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>{customer.email || 'N/A'}</td>
                <td style={{ padding: '10px', border: '1px solid #dee2e6' }}>
                  <Link to={`/customers/${customer.id}`} style={{ 
                    padding: '5px 10px', 
                    backgroundColor: '#17a2b8', 
                    color: 'white', 
                    textDecoration: 'none',
                    borderRadius: '3px',
                    marginRight: '5px',
                    display: 'inline-block'
                  }}>
                    View
                  </Link>
                  <Link to={`/customers/edit/${customer.id}`} style={{ 
                    padding: '5px 10px', 
                    backgroundColor: '#ffc107', 
                    color: 'black', 
                    textDecoration: 'none',
                    borderRadius: '3px',
                    marginRight: '5px',
                    display: 'inline-block'
                  }}>
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(customer.id)}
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CustomerList;