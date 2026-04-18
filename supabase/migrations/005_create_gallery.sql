-- Migration 005: Create gallery system with filtering
-- Add gallery_images table for storing barbershop photos with metadata

CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE NOT NULL,
  barber_id UUID REFERENCES barbers(id) ON DELETE SET NULL,
  image_url TEXT NOT NULL,
  gender_category TEXT CHECK (gender_category IN ('hombre', 'mujer', 'niño', 'todos')) DEFAULT 'todos',
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_gallery_tenant ON gallery_images(tenant_id);
CREATE INDEX idx_gallery_barber ON gallery_images(barber_id);
CREATE INDEX idx_gallery_gender ON gallery_images(gender_category);

-- Enable Row Level Security
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Gallery images are viewable by tenant
CREATE POLICY "Gallery images are viewable by tenant"
  ON gallery_images FOR SELECT
  USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid);

-- RLS Policy: Gallery images are insertable by authenticated users
CREATE POLICY "Gallery images are insertable by tenant"
  ON gallery_images FOR INSERT
  WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true)::uuid);

-- Trigger for updated_at
CREATE TRIGGER update_gallery_images_updated_at
  BEFORE UPDATE ON gallery_images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample gallery images for demo tenant
INSERT INTO gallery_images (tenant_id, barber_id, image_url, gender_category, description)
SELECT 
  '00000000-0000-0000-0000-000000000001',
  b.id,
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600',
  'hombre',
  'Corte clásico fade'
FROM barbers b
WHERE b.tenant_id = '00000000-0000-0000-0000-000000000001'
LIMIT 1;

INSERT INTO gallery_images (tenant_id, image_url, gender_category, description)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600', 'mujer', 'Corte moderno mujer'),
  ('00000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600', 'niño', 'Corte infantil'),
  ('00000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600', 'hombre', 'Barba y corte');

COMMENT ON TABLE gallery_images IS 'Galería de imágenes de trabajos realizados en la barbería';
COMMENT ON COLUMN gallery_images.gender_category IS 'Categoría de género del cliente en la foto';
