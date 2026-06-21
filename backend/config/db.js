import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let dbMode = 'mongodb';

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/propspace';
  try {
    // Set a brief connection timeout to prevent hanging if Mongo service is not running
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log('===================================================');
    console.log('>>> Database Status: Connected to MONGODB (NoSQL)  ');
    console.log('===================================================');
    dbMode = 'mongodb';
  } catch (error) {
    console.log('===================================================');
    console.log('>>> DB WARNING: MongoDB is not running locally.    ');
    console.log('>>> Database Status: Falling back to JSON FILE mode');
    console.log('>>> Full functionality (CRUD/Auth) is preserved.   ');
    console.log('===================================================');
    dbMode = 'json';
  }
};

export const getDbMode = () => dbMode;
export const setDbMode = (mode) => { dbMode = mode; };
