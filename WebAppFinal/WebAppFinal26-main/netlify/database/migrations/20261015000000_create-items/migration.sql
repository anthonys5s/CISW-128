-- This creates the "items" table in the database.
-- Each game gets an id number (made automatically), a title, and a genre.

CREATE TABLE items (
  id    SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  genre TEXT NOT NULL
);
