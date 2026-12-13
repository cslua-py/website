import express from "express";
import mongoose from "mongoose";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");

  // 200 when the database answers, 503 otherwise, so a host can use it as its health check.
  app.get("/api/health", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({ ok: connected, db: connected ? "connected" : "disconnected" });
  });

  return app;
}
