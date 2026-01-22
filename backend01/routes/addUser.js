import express from 'express';
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI not defined');

let client = new MongoClient(uri);
let clientPromise = client.connect();

router.post('/addUser', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  try {
    const client = await clientPromise;
    const db = client.db(); // DB from URI
    const users = db.collection('users');

    // Check if email already exists
    let exists = await users.findOne({ email });

    if (!exists) {
      // Insert only if new
      const result = await users.insertOne({ email, createdAt: new Date() });
      exists = { _id: result.insertedId, email };
    }

    // Return success always
    return res.status(200).json({ message: 'Login successful', user: exists });
  } catch (err) {
    console.error('MongoDB Error:', err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

export default router;
