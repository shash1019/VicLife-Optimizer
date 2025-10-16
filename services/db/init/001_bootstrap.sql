-- Create application role & schema

-- create role
CREATE ROLE viclife_app WITH LOGIN PASSWORD 'devpass';

-- creates a schema and give permission to the viclife_app role
CREATE SCHEMA IF NOT EXISTS viclife AUTHORIZATION viclife_app;

-- create meta table
CREATE TABLE IF NOT EXISTS viclife.app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- update the table 
INSERT INTO viclife.app_meta(key, value)
VALUES ('schema_version', '1')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();