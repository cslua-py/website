import express from "express";
import mongoose from "mongoose";
import { SLUG_PATTERN, compareMembers, normalizeMember } from "../../client/src/data/memberSchema.js";
import { UnavailableError, mongoMembers } from "./member-store.js";

// What the API shows of a member: the public shape the site uses (normalizeMember, decision 27)
// and nothing of Mongo's own fields (_id, __v, timestamps). Photos arrive in Phase 4, so
// `photo` is null for now and the site keeps taking them from the repo by slug.
const toPublic = (doc) => normalizeMember(doc.slug, doc);

const notFound = (req, res) => res.status(404).json({ error: "not_found" });

export function createApp({ members = mongoMembers } = {}) {
  const app = express();
  app.disable("x-powered-by");

  // 200 when the database answers, 503 otherwise, so a host can use it as its health check.
  app.get("/api/health", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({ ok: connected, db: connected ? "connected" : "disconnected" });
  });

  app.get("/api/team", async (req, res) => {
    const docs = await members.list();
    res.json(docs.map(toPublic).sort(compareMembers));
  });

  app.get("/api/team/:slug", async (req, res) => {
    const { slug } = req.params;
    // A slug that cannot exist is refused before the database is asked.
    const doc = SLUG_PATTERN.test(slug) ? await members.get(slug) : null;
    if (!doc) return notFound(req, res);
    res.json(toPublic(doc));
  });

  app.use("/api", notFound);

  // Express 5 sends the errors of async routes here. Nothing of the error reaches the client.
  // eslint-disable-next-line no-unused-vars
  app.use((error, req, res, next) => {
    if (error instanceof UnavailableError) return res.status(503).json({ error: "unavailable" });
    console.error(error);
    res.status(500).json({ error: "server_error" });
  });

  return app;
}
