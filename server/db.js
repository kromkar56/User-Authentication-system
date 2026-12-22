const mongoose = require('mongoose');

async function connectDB() {
  let uri = process.env.MONGO_URI;

  // No local MongoDB? For development we spin up an in-memory one instead.
  if (!uri) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('MONGO_URI is required in production');
    }
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
    console.log('MONGO_URI not set - using in-memory MongoDB (data is lost on restart)');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

module.exports = connectDB;
