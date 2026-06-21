import { propertyRepository } from '../repositories/propertyRepository.js';

export const createProperty = async (req, res) => {
  const { title, description, price, location, type, imageUrls } = req.body;

  try {
    const propertyData = {
      title,
      description,
      price: Number(price),
      location,
      type,
      imageUrls: imageUrls || [],
      author: req.user.id
    };

    const newProperty = await propertyRepository.create(propertyData);
    return res.status(201).json(newProperty);
  } catch (error) {
    console.error('Create property error:', error);
    return res.status(500).json({ message: 'Server error creating property listing' });
  }
};

export const getProperties = async (req, res) => {
  const { city, minPrice, maxPrice, type } = req.query;

  try {
    const filters = {};
    if (city) filters.city = city.trim();
    if (minPrice !== undefined) filters.minPrice = Number(minPrice);
    if (maxPrice !== undefined) filters.maxPrice = Number(maxPrice);
    if (type) filters.type = type;

    const properties = await propertyRepository.find(filters);
    return res.status(200).json(properties);
  } catch (error) {
    console.error('Fetch properties error:', error);
    return res.status(500).json({ message: 'Server error retrieving properties' });
  }
};

export const getMyProperties = async (req, res) => {
  try {
    const properties = await propertyRepository.find({ author: req.user.id });
    return res.status(200).json(properties);
  } catch (error) {
    console.error('Fetch my properties error:', error);
    return res.status(500).json({ message: 'Server error retrieving your listings' });
  }
};

export const getPropertyById = async (req, res) => {
  const { id } = req.params;

  try {
    const property = await propertyRepository.findById(id);
    if (!property) {
      return res.status(404).json({ message: 'Property listing not found' });
    }
    return res.status(200).json(property);
  } catch (error) {
    console.error('Fetch property by ID error:', error);
    return res.status(500).json({ message: 'Server error retrieving property listing' });
  }
};

export const updateProperty = async (req, res) => {
  const { id } = req.params;
  const { title, description, price, location, type, imageUrls } = req.body;

  try {
    const property = await propertyRepository.findById(id);
    if (!property) {
      return res.status(404).json({ message: 'Property listing not found' });
    }

    // Determine the author's ID string (handles both populated object and plain ID cases)
    const authorId = property.author && (property.author._id || property.author).toString();

    // Secure Route Guard: Verify that the current user is the listing author
    if (authorId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You cannot modify listings authored by others' });
    }

    const updateData = {
      title,
      description,
      price: Number(price),
      location,
      type,
      imageUrls: imageUrls || []
    };

    const updatedProperty = await propertyRepository.findByIdAndUpdate(id, updateData);
    return res.status(200).json(updatedProperty);
  } catch (error) {
    console.error('Update property error:', error);
    return res.status(500).json({ message: 'Server error updating property listing' });
  }
};

export const deleteProperty = async (req, res) => {
  const { id } = req.params;

  try {
    const property = await propertyRepository.findById(id);
    if (!property) {
      return res.status(404).json({ message: 'Property listing not found' });
    }

    // Determine the author's ID string (handles both populated object and plain ID cases)
    const authorId = property.author && (property.author._id || property.author).toString();

    // Secure Route Guard: Verify that the current user is the listing author
    if (authorId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: You cannot delete listings authored by others' });
    }

    await propertyRepository.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Property listing deleted successfully' });
  } catch (error) {
    console.error('Delete property error:', error);
    return res.status(500).json({ message: 'Server error deleting property listing' });
  }
};
