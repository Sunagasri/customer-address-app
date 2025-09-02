import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getCustomer } from '../services/api';
import AddressManager from '../components/AddressManager';

const CustomerDetail = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  const fetchCustomer = async () => {
    try {
      const response = await getCustomer(id);
      setCustomer(response.data.customer);
      setLoading(false);
    } catch (err) {
      alert('Failed to fetch customer details');
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!customer) return <div>Customer not found</div>;

  return (
    <div>
      <h1>Customer Details</h1>
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', marginBottom: '20px' }}>
        <p><strong>ID:</strong> {customer.id}</p>
        <p><strong>First Name:</strong> {customer.first_name}</p>
        <p><strong>Last Name:</strong> {customer.last_name}</p>
        <p><strong>Phone Number:</strong> {customer.phone_number}</p>
        <p><strong>Email:</strong> {customer.email || 'N/A'}</p>
      </div>

      <AddressManager customerId={id} />
    </div>
  );
};

export default CustomerDetail;