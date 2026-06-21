import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Property description is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Property price is required'],
    min: [0, 'Price must be a positive number']
  },
  location: {
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true
    }
  },
  type: {
    type: String,
    required: [true, 'Property type is required'],
    enum: {
      values: ['Apartment', 'House', 'Studio'],
      message: '{VALUE} is not a valid property type'
    }
  },
  imageUrls: {
    type: [String],
    default: []
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Property listing must belong to a user']
  }
}, {
  timestamps: true
});

const Property = mongoose.models.Property || mongoose.model('Property', propertySchema);
export default Property;
