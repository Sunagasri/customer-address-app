import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav style={{ padding: '10px', backgroundColor: '#f0f0f0', marginBottom: '20px' }}>
      <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
      <Link to="/customers" style={{ marginRight: '15px' }}>Customers</Link>
      <Link to="/customers/new" style={{ marginRight: '15px' }}>Add Customer</Link>
      <Link to="/search">Search Addresses</Link>
    </nav>
  );
};

export default Navigation;