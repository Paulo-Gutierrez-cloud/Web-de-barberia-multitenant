-- Migration 004: Enhance barbers table with profile information
-- Add fields for specialties and experience (photo_url and bio already exist)

ALTER TABLE barbers ADD COLUMN specialties TEXT[];
ALTER TABLE barbers ADD COLUMN years_experience INTEGER DEFAULT 0;

-- Update existing barbers with sample data
UPDATE barbers 
SET 
  photo_url = 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
  bio = 'Barbero profesional especializado en cortes clásicos y modernos.',
  specialties = ARRAY['Cortes clásicos', 'Fade', 'Barba'],
  years_experience = 5
WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

COMMENT ON COLUMN barbers.photo_url IS 'URL de la foto del barbero';
COMMENT ON COLUMN barbers.bio IS 'Biografía breve del barbero';
COMMENT ON COLUMN barbers.specialties IS 'Array de especialidades del barbero';
COMMENT ON COLUMN barbers.years_experience IS 'Años de experiencia del barbero';
