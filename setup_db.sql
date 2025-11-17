-- Create database
CREATE DATABASE kanji_learning;

-- Create user
CREATE USER kanji_user WITH PASSWORD 'kanji_pass';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE kanji_learning TO kanji_user;

-- Connect to the database to grant schema privileges
\c kanji_learning

-- Grant privileges on the public schema
GRANT ALL ON SCHEMA public TO kanji_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO kanji_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO kanji_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO kanji_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO kanji_user;
