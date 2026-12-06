--This creates the "items" table in the database.

CREATE TABLE items (
  id    SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  genre TEXT NOT NULL
);
