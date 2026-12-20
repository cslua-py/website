import mongoose from "mongoose";
import { createApp } from "./app.js";

// All provider settings come from the environment (see .env.example), never from the code.
const { MONGODB_URI, PORT = 3000 } = process.env;

if (!MONGODB_URI) {
  console.error("Falta MONGODB_URI. Copiá server/.env.example a server/.env.local y completalo.");
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10_000 });
} catch (error) {
  console.error(`No se pudo conectar a la base de datos: ${error.message}`);
  process.exit(1);
}

// With no argument, createApp reads the members from the database (member-store.js).
createApp().listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
