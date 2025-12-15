// Mock authentication handlers for frontend-only showcase

export const mockLogin = async (email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email && password) {
    return {
      success: true,
      message: 'Login successful!',
      user: { email, name: email.split('@')[0] }
    };
  }
  
  return {
    success: false,
    message: 'Invalid credentials'
  };
};

export const mockSignup = async (name, email, password) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (name && email && password) {
    return {
      success: true,
      message: 'Account created successfully!',
      user: { email, name }
    };
  }
  
  return {
    success: false,
    message: 'Please fill all fields'
  };
};
