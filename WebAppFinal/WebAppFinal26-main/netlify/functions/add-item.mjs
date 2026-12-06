// CREATE: adds a new game to the database.
// The browser calls this at /api/add-item and sends { title: "...", genre: "..." }

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();

  await db.sql`INSERT INTO items (title, genre) VALUES (${data.title}, ${data.genre})`;

  return Response.json({ message: "Item added" });
}

export const config = { path: "/api/add-item" };
