const mongoose = require('mongoose');

let connectionInstance = null;

const connectDB = async () => {
  if (connectionInstance) {
    return connectionInstance;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    connectionInstance = conn;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return connectionInstance;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;