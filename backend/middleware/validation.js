export const validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email, and password are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address format' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  next();
};

export const validateProfileUpdate = (req, res, next) => {
  const { name, phone } = req.body;
  
  if (name !== undefined && name.trim().length === 0) {
    return res.status(400).json({ message: 'Profile display name cannot be empty' });
  }

  next();
};

export const validatePasswordChange = (req, res, next) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({ message: 'Both old password and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'New password must be at least 6 characters long' });
  }

  if (oldPassword === newPassword) {
    return res.status(400).json({ message: 'New password cannot be the same as your old password' });
  }

  next();
};

export const validateProperty = (req, res, next) => {
  const { title, description, price, location, type } = req.body;

  if (!title || !description || price === undefined || !location || !type) {
    return res.status(400).json({ message: 'Title, description, price, location, and type are required' });
  }

  if (title.trim().length < 5) {
    return res.status(400).json({ message: 'Title must be at least 5 characters long' });
  }

  if (description.trim().length < 10) {
    return res.status(400).json({ message: 'Description must be at least 10 characters long' });
  }

  if (isNaN(price) || Number(price) < 0) {
    return res.status(400).json({ message: 'Price must be a positive number' });
  }

  if (!location.city || location.city.trim().length === 0) {
    return res.status(400).json({ message: 'Location city is required' });
  }

  if (!location.country || location.country.trim().length === 0) {
    return res.status(400).json({ message: 'Location country is required' });
  }

  if (!['Apartment', 'House', 'Studio'].includes(type)) {
    return res.status(400).json({ message: 'Property type must be Apartment, House, or Studio' });
  }

  next();
};
