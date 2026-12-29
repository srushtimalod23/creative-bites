<<<<<<< HEAD
import app from "../backend/src/app.js";

export default function handler(req, res) {
=======
let app;
let connectDB;

export default async function handler(req, res) {
  if (!app || !connectDB) {
    const appModule = await import("../backend/src/app.js");
    const dbModule = await import("../backend/src/config/db.js");
    app = appModule.default;
    connectDB = dbModule.default;
  }

  await connectDB();
>>>>>>> f8327000e1624119a57fbb697b64985df3065926
  return app(req, res);
}
