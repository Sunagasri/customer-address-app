import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomerList from './pages/CustomerList';
import CustomerForm from './pages/CustomerForm';
import CustomerDetail from './pages/CustomerDetail';
import Navigation from './components/Navigation';
import './App.css';
import SearchAddresses from './components/SearchAddresses';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<CustomerList />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/customers/new" element={<CustomerForm />} />
            <Route path="/customers/:id" element={<CustomerDetail />} />
            <Route path="/customers/edit/:id" element={<CustomerForm />} />
            <Route path="/search" element={<SearchAddresses />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;