import mongoose from "mongoose";
import { Member } from "./models/Member.js";

// Raised when the database cannot answer, so the API can say 503 instead of 500.
export class UnavailableError extends Error {
  constructor() {
    super("database not connected");
    this.name = "UnavailableError";
  }
}

const connected = () => {
  if (mongoose.connection.readyState !== 1) throw new UnavailableError();
};

// Where the API reads members from. createApp takes anything with these two methods, so the
// tests use an in-memory one and need no database. Documents come back as the database holds
// them (with Mongo's own fields): the API decides what is public.
export const mongoMembers = {
  async list() {
    connected();
    return Member.find().lean();
  },
  async get(slug) {
    connected();
    return Member.findOne({ slug }).lean();
  },
};
