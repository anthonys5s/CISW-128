// UPDATE: changes the title and genre of one game.
// The browser calls this at /api/update-item and sends { id: 5, title: "...", genre: "..." }

import { getDatabase } from "@netlify/database";

const db = getDatabase();

export default async function handler(req) {
  const data = await req.json();

  await db.sql`UPDATE items SET title = ${data.title}, genre = ${data.genre} WHERE id = ${data.id}`;

  return Response.json({ message: "Item updated" });
}

export const config = { path: "/api/update-item" };
