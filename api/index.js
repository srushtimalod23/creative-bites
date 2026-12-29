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
  return app(req, res);
}
