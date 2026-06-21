import User from '../models/User.js';
import { dbJson } from './dbJson.js';
import { getDbMode } from '../config/db.js';

export const userRepository = {
  async findByEmail(email) {
    if (getDbMode() === 'mongodb') {
      return await User.findOne({ email: email.toLowerCase() });
    } else {
      return dbJson.findOne('users', { email: email.toLowerCase() });
    }
  },

  async findByUsername(username) {
    if (getDbMode() === 'mongodb') {
      return await User.findOne({ username });
    } else {
      return dbJson.findOne('users', { username });
    }
  },

  async findById(id) {
    if (getDbMode() === 'mongodb') {
      return await User.findById(id);
    } else {
      return dbJson.findById('users', id);
    }
  },

  async create(userData) {
    if (getDbMode() === 'mongodb') {
      const user = new User(userData);
      return await user.save();
    } else {
      return dbJson.create('users', userData);
    }
  },

  async findByIdAndUpdate(id, updateData) {
    if (getDbMode() === 'mongodb') {
      // return the updated document
      return await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    } else {
      return dbJson.findByIdAndUpdate('users', id, updateData);
    }
  }
};
