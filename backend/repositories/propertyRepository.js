import Property from '../models/Property.js';
import User from '../models/User.js';
import { dbJson } from './dbJson.js';
import { getDbMode } from '../config/db.js';

// Helper to manually populate author details in JSON mode
const populateAuthorJson = (property) => {
  if (!property) return null;
  const authorId = property.author;
  const author = dbJson.findById('users', authorId);
  if (author) {
    const { password, ...safeAuthor } = author;
    return { ...property, author: safeAuthor };
  }
  return property;
};

export const propertyRepository = {
  async find(filters = {}) {
    const dbMode = getDbMode();
    const query = {};

    // 1. Filter by City
    if (filters.city) {
      if (dbMode === 'mongodb') {
        query['location.city'] = { $regex: filters.city, $options: 'i' };
      } else {
        query['location.city'] = { $regex: filters.city, $options: 'i' };
      }
    }

    // 2. Filter by Price Range
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      query.price = {};
      if (filters.minPrice !== undefined) {
        query.price.$gte = Number(filters.minPrice);
      }
      if (filters.maxPrice !== undefined) {
        query.price.$lte = Number(filters.maxPrice);
      }
    }

    // 3. Filter by Type
    if (filters.type) {
      query.type = filters.type;
    }

    // 4. Filter by Author (Private Feed)
    if (filters.author) {
      query.author = filters.author;
    }

    if (dbMode === 'mongodb') {
      return await Property.find(query)
        .populate('author', 'name username email phone avatar')
        .sort({ createdAt: -1 });
    } else {
      const listings = dbJson.find('properties', query);
      // Sort desc by createdAt
      listings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return listings.map(populateAuthorJson);
    }
  },

  async findById(id) {
    if (getDbMode() === 'mongodb') {
      return await Property.findById(id).populate('author', 'name username email phone avatar');
    } else {
      const property = dbJson.findById('properties', id);
      return populateAuthorJson(property);
    }
  },

  async create(propertyData) {
    if (getDbMode() === 'mongodb') {
      const property = new Property(propertyData);
      const saved = await property.save();
      return await Property.findById(saved._id).populate('author', 'name username email phone avatar');
    } else {
      const newDoc = dbJson.create('properties', propertyData);
      return populateAuthorJson(newDoc);
    }
  },

  async findByIdAndUpdate(id, updateData) {
    if (getDbMode() === 'mongodb') {
      return await Property.findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
        .populate('author', 'name username email phone avatar');
    } else {
      const updated = dbJson.findByIdAndUpdate('properties', id, updateData);
      return populateAuthorJson(updated);
    }
  },

  async findByIdAndDelete(id) {
    if (getDbMode() === 'mongodb') {
      return await Property.findByIdAndDelete(id);
    } else {
      return dbJson.findByIdAndDelete('properties', id);
    }
  }
};
