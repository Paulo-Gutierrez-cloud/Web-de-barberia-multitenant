-- Add authentication fields to barbers table
ALTER TABLE barbers ADD COLUMN username TEXT UNIQUE;
ALTER TABLE barbers ADD COLUMN password_hash TEXT;

-- Update existing barbers with default credentials
-- Password: "barbero123" (in production, use proper hashing)
UPDATE barbers 
SET 
  username = LOWER(REPLACE(name, ' ', '')),
  password_hash = 'barbero123'
WHERE username IS NULL;

-- For demo data, set simple passwords
UPDATE barbers 
SET password_hash = 'barbero123'
WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Make username required for new barbers
ALTER TABLE barbers ALTER COLUMN username SET NOT NULL;
