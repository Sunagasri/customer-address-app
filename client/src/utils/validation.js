export const validateCustomer = (customer) => {
  const errors = {};
  
  if (!customer.first_name.trim()) {
    errors.first_name = 'First name is required';
  }
  
  if (!customer.last_name.trim()) {
    errors.last_name = 'Last name is required';
  }
  
  if (!customer.phone_number.trim()) {
    errors.phone_number = 'Phone number is required';
  } else if (!/^\d{10}$/.test(customer.phone_number)) {
    errors.phone_number = 'Phone number must be 10 digits';
  }
  
  if (customer.email && !/\S+@\S+\.\S+/.test(customer.email)) {
    errors.email = 'Email is invalid';
  }
  
  return errors;
};

export const validateAddress = (address) => {
  const errors = {};
  
  if (!address.address_line1.trim()) {
    errors.address_line1 = 'Address line 1 is required';
  }
  
  if (!address.city.trim()) {
    errors.city = 'City is required';
  }
  
  if (!address.state.trim()) {
    errors.state = 'State is required';
  }
  
  if (!address.pin_code.trim()) {
    errors.pin_code = 'PIN code is required';
  } else if (!/^\d{6}$/.test(address.pin_code)) {
    errors.pin_code = 'PIN code must be 6 digits';
  }
  
  return errors;
};