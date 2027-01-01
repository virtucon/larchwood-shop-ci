CREATE TABLE products (id serial PRIMARY KEY, name text NOT NULL, pence integer NOT NULL);
INSERT INTO products (name, pence) VALUES
  ('Oak chopping board', 2400),
  ('Linen tea towel', 950),
  ('Stoneware mug', 1200);
