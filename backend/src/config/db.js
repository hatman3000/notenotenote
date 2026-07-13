const dns = require('dns');
const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not set in the environment');
  }

  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
  });

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err.message);
  });

  try {
    await mongoose.connect(uri);
  } catch (err) {
    // Some networks/machines have a system DNS resolver that Node can't
    // reach over raw UDP, which breaks the SRV lookup Atlas connection
    // strings rely on. Retry once against public DNS resolvers.
    if (err.code === 'ECONNREFUSED' || err.syscall === 'querySrv') {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await mongoose.connect(uri);
    } else {
      throw err;
    }
  }
}

module.exports = connectDB;
