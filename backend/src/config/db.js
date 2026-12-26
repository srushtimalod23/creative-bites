import mongoose from "mongoose";

const STATE_LABELS = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

let listenersRegistered = false;

export const getDBStatus = () => {
  return STATE_LABELS[mongoose.connection.readyState] || "disconnected";
};

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on("error", (err) => {
    console.error(`[Database Error] MongoDB connection error: ${err.message}`);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("[Database Warning] MongoDB disconnected.");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("[Database] MongoDB reconnected.");
  });
};

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restaurants";
  registerConnectionListeners();

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log(
      `[Database] MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`
    );
    return conn;
  } catch (error) {
    console.error(`[Database Error] Failed to connect to MongoDB: ${error.message}`);
    console.warn(
      "[Database Warning] Server will continue running, but database features may be unavailable."
    );
    return null;
  }
};

export default connectDB;
