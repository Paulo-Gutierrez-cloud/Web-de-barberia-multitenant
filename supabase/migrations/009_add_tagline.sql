-- Add tagline to barbershop_settings
ALTER TABLE barbershop_settings
ADD COLUMN IF NOT EXISTS tagline TEXT;

-- Update demo tenant with sample tagline
UPDATE barbershop_settings
SET tagline = 'Estilo y tradición desde 2010'
WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Add comment
COMMENT ON COLUMN barbershop_settings.tagline IS 'Barbershop tagline/slogan displayed in Hero section';
