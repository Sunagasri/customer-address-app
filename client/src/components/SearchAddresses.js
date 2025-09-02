import React, { useState } from 'react';
import { searchAddresses } from '../services/api';

const SearchAddresses = () => {
  const [searchParams, setSearchParams] = useState({
    city: '',
    state: '',
    pin_code: ''
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await searchAddresses(searchParams);
      setResults(response.data.addresses);
    } catch (err) {
      alert('Failed to search addresses');
    }
    setLoading(false);
  };

  const handleClear = () => {
    setSearchParams({ city: '', state: '', pin_code: '' });
    setResults([]);
  };

  return (
    <div>
      <h2>Search Addresses</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <div>
          <label>City: </label>
          <input
            type="text"
            value={searchParams.city}
            onChange={(e) => setSearchParams({ ...searchParams, city: e.target.value })}
          />
        </div>
        <div>
          <label>State: </label>
          <input
            type="text"
            value={searchParams.state}
            onChange={(e) => setSearchParams({ ...searchParams, state: e.target.value })}
          />
        </div>
        <div>
          <label>PIN Code: </label>
          <input
            type="text"
            value={searchParams.pin_code}
            onChange={(e) => setSearchParams({ ...searchParams, pin_code: e.target.value })}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </form>

      {results.length > 0 && (
        <div>
          <h3>Search Results ({results.length})</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>PIN Code</th>
              </tr>
            </thead>
            <tbody>
              {results.map((address) => (
                <tr key={address.id}>
                  <td>{address.first_name} {address.last_name}</td>
                  <td>{address.address_line1}{address.address_line2 && `, ${address.address_line2}`}</td>
                  <td>{address.city}</td>
                  <td>{address.state}</td>
                  <td>{address.pin_code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SearchAddresses;