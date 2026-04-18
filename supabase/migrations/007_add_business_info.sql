-- Migration 007: Add business hours and about info to barbershop_settings
-- Enhance tenant settings with operating hours and detailed information

ALTER TABLE barbershop_settings ADD COLUMN hours_monday_friday TEXT DEFAULT '09:00 - 20:00';
ALTER TABLE barbershop_settings ADD COLUMN hours_saturday TEXT DEFAULT '09:00 - 18:00';
ALTER TABLE barbershop_settings ADD COLUMN hours_sunday TEXT DEFAULT 'Cerrado';
ALTER TABLE barbershop_settings ADD COLUMN about_description TEXT;
ALTER TABLE barbershop_settings ADD COLUMN years_experience INTEGER DEFAULT 0;
ALTER TABLE barbershop_settings ADD COLUMN styles_offered TEXT[];

-- Update demo tenant with sample data
UPDATE barbershop_settings
SET 
  hours_monday_friday = '09:00 - 20:00',
  hours_saturday = '09:00 - 18:00',
  hours_sunday = 'Cerrado',
  about_description = 'Somos una barbería moderna con tradición, especializada en cortes clásicos y contemporáneos. Nuestro equipo de barberos profesionales está comprometido con ofrecer un servicio de excelencia y una experiencia única para cada cliente.',
  years_experience = 15,
  styles_offered = ARRAY[
    'Cortes clásicos',
    'Fade y degradados',
    'Cortes modernos',
    'Arreglo de barba',
    'Afeitado tradicional',
    'Cortes infantiles'
  ]
WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

COMMENT ON COLUMN barbershop_settings.hours_monday_friday IS 'Horario de lunes a viernes';
COMMENT ON COLUMN barbershop_settings.hours_saturday IS 'Horario de sábado';
COMMENT ON COLUMN barbershop_settings.hours_sunday IS 'Horario de domingo';
COMMENT ON COLUMN barbershop_settings.about_description IS 'Descripción detallada de la barbería';
COMMENT ON COLUMN barbershop_settings.years_experience IS 'Años de experiencia del negocio';
COMMENT ON COLUMN barbershop_settings.styles_offered IS 'Estilos y servicios que ofrece la barbería';
