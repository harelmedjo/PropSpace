import { connectDB, setDbMode } from './config/db.js';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import { dbJson } from './repositories/dbJson.js';
import fs from 'fs';
import path from 'path';

// Clean test db file if exists and reset in-memory cache
dbJson.data = { users: [], properties: [] };
dbJson.save();
const dbFile = path.resolve('db.json');
if (fs.existsSync(dbFile)) {
  fs.unlinkSync(dbFile);
}
dbJson.data = { users: [], properties: [] }; // Double check clear in memory

// Set up server for testing
const app = express();
const PORT = 5050;
const BASE_URL = `http://localhost:${PORT}/api`;

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/properties', propertyRoutes);

const runTests = async () => {
  console.log('>>> INITIALIZING BACKEND INTEGRATION TESTS...');
  
  // Set DB mode explicitly to local JSON for consistent sandbox test execution
  setDbMode('json');
  console.log('>>> DB Mode: Forced to JSON Fallback for testing\n');

  const server = app.listen(PORT, async () => {
    console.log(`>>> Test Server listening on port ${PORT}`);
    
    try {
      let tokenA, tokenB, propertyId;
      
      // ==========================================
      // Test 1: User A Registration
      // ==========================================
      console.log('\n--- Test 1: User A Registration ---');
      const regResA = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: 'user_a',
          email: 'a@propspace.com',
          password: 'password123'
        })
      });
      const regDataA = await regResA.json();
      console.log('Status:', regResA.status);
      console.log('Response:', regDataA);
      if (regResA.status !== 201 || !regDataA.token) throw new Error('Test 1 Failed');
      tokenA = regDataA.token;

      // ==========================================
      // Test 2: User B Registration
      // ==========================================
      console.log('\n--- Test 2: User B Registration ---');
      const regResB = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: 'user_b',
          email: 'b@propspace.com',
          password: 'password123'
        })
      });
      const regDataB = await regResB.json();
      console.log('Status:', regResB.status);
      if (regResB.status !== 201) throw new Error('Test 2 Failed');
      tokenB = regDataB.token;

      // ==========================================
      // Test 3: User A Login
      // ==========================================
      console.log('\n--- Test 3: User A Login ---');
      const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'a@propspace.com',
          password: 'password123'
        })
      });
      const loginData = await loginRes.json();
      console.log('Status:', loginRes.status);
      if (loginRes.status !== 200 || !loginData.token) throw new Error('Test 3 Failed');

      // ==========================================
      // Test 4: Fetch User A Profile
      // ==========================================
      console.log('\n--- Test 4: Fetch Profile (Auth Guard) ---');
      const profileRes = await fetch(`${BASE_URL}/users/profile`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${tokenA}` }
      });
      const profileData = await profileRes.json();
      console.log('Status:', profileRes.status);
      console.log('Profile User Name:', profileData.user?.name);
      if (profileRes.status !== 200 || profileData.user?.username !== 'user_a') throw new Error('Test 4 Failed');

      // ==========================================
      // Test 5: Update User A Profile
      // ==========================================
      console.log('\n--- Test 5: Update Profile ---');
      const updateProfileRes = await fetch(`${BASE_URL}/users/profile`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenA}`
        },
        body: JSON.stringify({
          name: 'User A Modified Name',
          phone: '+1-555-0199',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde'
        })
      });
      const updateProfileData = await updateProfileRes.json();
      console.log('Status:', updateProfileRes.status);
      console.log('Updated Name:', updateProfileData.user?.name);
      console.log('Updated Phone:', updateProfileData.user?.phone);
      if (updateProfileRes.status !== 200 || updateProfileData.user?.phone !== '+1-555-0199') throw new Error('Test 5 Failed');

      // ==========================================
      // Test 6: Create Listing (User A)
      // ==========================================
      console.log('\n--- Test 6: Create Property Listing ---');
      const createPropRes = await fetch(`${BASE_URL}/properties`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenA}`
        },
        body: JSON.stringify({
          title: 'Premium Penthouse with City View',
          description: 'A luxurious 3 bedroom penthouse located in the heart of downtown. Fully furnished with smart automation.',
          price: 4500,
          location: {
            city: 'Paris',
            country: 'France'
          },
          type: 'Apartment',
          imageUrls: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688']
        })
      });
      const createPropData = await createPropRes.json();
      console.log('Status:', createPropRes.status);
      console.log('Created Property Title:', createPropData.title);
      console.log('Linked Author:', createPropData.author?.username);
      if (createPropRes.status !== 201 || !createPropData._id) throw new Error('Test 6 Failed');
      propertyId = createPropData._id;

      // ==========================================
      // Test 7: Public Feed with Search Filters
      // ==========================================
      console.log('\n--- Test 7: Public Listings Feed Filter ---');
      // Search city "Paris" and price <= 5000
      const searchRes = await fetch(`${BASE_URL}/properties?city=paris&maxPrice=5000`);
      const searchData = await searchRes.json();
      console.log('Status:', searchRes.status);
      console.log('Matched Properties Count:', searchData.length);
      if (searchRes.status !== 200 || searchData.length !== 1) throw new Error('Test 7 Failed');

      // ==========================================
      // Test 8: Private Listings Feed
      // ==========================================
      console.log('\n--- Test 8: Private listings feed ("My Listings") ---');
      const privateFeedRes = await fetch(`${BASE_URL}/properties/my`, {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${tokenA}` }
      });
      const privateFeedData = await privateFeedRes.json();
      console.log('Status:', privateFeedRes.status);
      console.log('Private listings count:', privateFeedData.length);
      if (privateFeedRes.status !== 200 || privateFeedData.length !== 1) throw new Error('Test 8 Failed');

      // ==========================================
      // Test 9: Secure Route Guard (Unauthorized Edit)
      // ==========================================
      console.log('\n--- Test 9: Unauthorized Edit Block (User B tries to edit User A listing) ---');
      const editCrossRes = await fetch(`${BASE_URL}/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenB}` // User B token
        },
        body: JSON.stringify({
          title: 'Hacked Title By User B',
          description: 'Hacked description details.',
          price: 10,
          location: { city: 'HackedCity', country: 'HackedCountry' },
          type: 'Studio'
        })
      });
      const editCrossData = await editCrossRes.json();
      console.log('Status (Should be 403):', editCrossRes.status);
      console.log('Message:', editCrossData.message);
      if (editCrossRes.status !== 403) throw new Error('Test 9 Failed (Cross-user edit was not blocked!)');

      // ==========================================
      // Test 10: Authorized Edit
      // ==========================================
      console.log('\n--- Test 10: Authorized Edit (User A edits own listing) ---');
      const editSelfRes = await fetch(`${BASE_URL}/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenA}` // User A token
        },
        body: JSON.stringify({
          title: 'Premium Penthouse with City View - Renovated',
          description: 'A luxurious 3 bedroom penthouse located in the heart of downtown. Fully furnished with smart automation.',
          price: 4900,
          location: { city: 'Paris', country: 'France' },
          type: 'Apartment',
          imageUrls: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688']
        })
      });
      const editSelfData = await editSelfRes.json();
      console.log('Status:', editSelfRes.status);
      console.log('Updated Title:', editSelfData.title);
      console.log('Updated Price:', editSelfData.price);
      if (editSelfRes.status !== 200 || editSelfData.price !== 4900) throw new Error('Test 10 Failed');

      // ==========================================
      // Test 11: Security Adjustment (Change Password)
      // ==========================================
      console.log('\n--- Test 11: Change Password (Old password verified first) ---');
      const changePasswordRes = await fetch(`${BASE_URL}/users/security`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${tokenA}`
        },
        body: JSON.stringify({
          oldPassword: 'password123',
          newPassword: 'new_secret_password'
        })
      });
      const changePasswordData = await changePasswordRes.json();
      console.log('Status:', changePasswordRes.status);
      console.log('Message:', changePasswordData.message);
      if (changePasswordRes.status !== 200) throw new Error('Test 11 Failed');

      // ==========================================
      // Test 12: Verify Password Change (Login with new password)
      // ==========================================
      console.log('\n--- Test 12: Verify Login with New Password ---');
      const loginNewRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'a@propspace.com',
          password: 'new_secret_password'
        })
      });
      console.log('Login Status (New Password):', loginNewRes.status);
      if (loginNewRes.status !== 200) throw new Error('Test 12 Failed (Cannot log in with new password!)');

      // ==========================================
      // Test 13: Delete Listing
      // ==========================================
      console.log('\n--- Test 13: Delete Listing ---');
      const deleteRes = await fetch(`${BASE_URL}/properties/${propertyId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${tokenA}` }
      });
      const deleteData = await deleteRes.json();
      console.log('Status:', deleteRes.status);
      console.log('Message:', deleteData.message);
      if (deleteRes.status !== 200) throw new Error('Test 13 Failed');

      // ==========================================
      // Test 14: Verify Public Feed is Empty Again
      // ==========================================
      console.log('\n--- Test 14: Verify Public Feed Post-Deletion ---');
      const finalFeedRes = await fetch(`${BASE_URL}/properties`);
      const finalFeedData = await finalFeedRes.json();
      console.log('Status:', finalFeedRes.status);
      console.log('Final Public Listings Count:', finalFeedData.length);
      if (finalFeedRes.status !== 200 || finalFeedData.length !== 0) throw new Error('Test 14 Failed');

      console.log('\n=============================================');
      console.log('>>> SUCCESS: ALL BACKEND TESTS PASSED!       ');
      console.log('=============================================\n');
      
      server.close();
      process.exit(0);

    } catch (err) {
      console.error('\n=============================================');
      console.error('>>> ERROR: BACKEND TEST SUITE FAILED!');
      console.error('>>> Detail:', err.message);
      console.error('=============================================\n');
      server.close();
      process.exit(1);
    }
  });
};

runTests();
