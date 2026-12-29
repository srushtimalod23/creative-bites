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

const cached =
  globalThis.__loyanoxMongoose ||
  (globalThis.__loyanoxMongoose = { conn: null, promise: null });

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoURI =
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restaurants";
  registerConnectionListeners();

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoURI, {
        serverSelectionTimeoutMS: 8000,
      })
      .then(async (conn) => {
        console.log(
          `[Database] MongoDB Connected: ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`
        );

        // Ensure phone+role unique index ignores empty phone strings (for Google OAuth users)
        try {
          const usersCol = conn.connection.db.collection("users");
          const indexes = await usersCol.indexes();
          const oldPhoneIdx = indexes.find(
            (idx) =>
              idx.name === "phone_1_role_1" && !idx.partialFilterExpression
          );
          if (oldPhoneIdx) {
            await usersCol.dropIndex("phone_1_role_1");
            console.log(
              "[Database] Migrated legacy phone_1_role_1 index for Google OAuth support."
            );
          }
        } catch {
          // Ignore if collection does not exist yet
        }

        return conn;
      })
      .catch((error) => {
        cached.promise = null;
        console.error(
          `[Database Error] Failed to connect to MongoDB: ${error.message}`
        );
        console.warn(
          "[Database Warning] Server will continue running, but database features may be unavailable."
        );
        return null;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export default connectDB;
