import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DB_FILE = path.resolve('db.json');

class LocalDB {
  constructor() {
    this.data = { users: [], properties: [] };
    this.init();
  }

  init() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf8');
        this.data = JSON.parse(fileContent);
        // Ensure standard structure
        if (!this.data.users) this.data.users = [];
        if (!this.data.properties) this.data.properties = [];
      } else {
        this.save();
      }
    } catch (error) {
      console.error('Failed to initialize local JSON DB, resetting structure:', error);
      this.save();
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (error) {
      console.error('Failed to save data to local JSON DB:', error);
    }
  }

  // Generic Find
  find(collectionName, query = {}) {
    let list = this.data[collectionName] || [];
    
    // Apply filters
    return list.filter(item => {
      for (const [key, value] of Object.entries(query)) {
        // Deep checks or object comparisons (like nested city/country)
        if (key === 'location.city' && item.location) {
          if (typeof value === 'object' && value.$regex) {
            const regex = new RegExp(value.$regex, value.$options || 'i');
            if (!regex.test(item.location.city)) return false;
          } else if (item.location.city.toLowerCase() !== value.toLowerCase()) {
            return false;
          }
        } else if (key === 'price' && typeof value === 'object') {
          // Range check e.g. price: { $gte: 100, $lte: 500 }
          const price = Number(item.price);
          if (value.$gte !== undefined && price < Number(value.$gte)) return false;
          if (value.$lte !== undefined && price > Number(value.$lte)) return false;
        } else if (item[key] !== value) {
          return false;
        }
      }
      return true;
    });
  }

  findOne(collectionName, query = {}) {
    const results = this.find(collectionName, query);
    return results.length > 0 ? { ...results[0] } : null;
  }

  findById(collectionName, id) {
    return this.findOne(collectionName, { _id: id });
  }

  create(collectionName, doc) {
    const newDoc = {
      _id: crypto.randomUUID(),
      ...doc,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    if (!this.data[collectionName]) {
      this.data[collectionName] = [];
    }
    
    this.data[collectionName].push(newDoc);
    this.save();
    return { ...newDoc };
  }

  findByIdAndUpdate(collectionName, id, updateData) {
    const list = this.data[collectionName] || [];
    const index = list.findIndex(item => item._id === id);
    if (index === -1) return null;

    // Handle Mongoose-like $set operations if any, otherwise standard merge
    const current = list[index];
    const updated = {
      ...current,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    list[index] = updated;
    this.save();
    return { ...updated };
  }

  findByIdAndDelete(collectionName, id) {
    const list = this.data[collectionName] || [];
    const index = list.findIndex(item => item._id === id);
    if (index === -1) return null;

    const [deleted] = list.splice(index, 1);
    this.save();
    return deleted;
  }
}

export const dbJson = new LocalDB();
