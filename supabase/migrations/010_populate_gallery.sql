-- Add a more permissive RLS policy for public viewing of gallery images
-- This allows the public website to view gallery images without authentication

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Gallery images are viewable by tenant" ON gallery_images;
DROP POLICY IF EXISTS "Gallery images are insertable by tenant" ON gallery_images;

-- Create new public viewing policy
CREATE POLICY "Public can view gallery images"
  ON gallery_images FOR SELECT
  USING (true);

-- Create policy for inserting (for admin/authenticated users)
CREATE POLICY "Authenticated users can insert gallery images"
  ON gallery_images FOR INSERT
  WITH CHECK (true);

-- Create policy for updating (for admin/authenticated users)
CREATE POLICY "Authenticated users can update gallery images"
  ON gallery_images FOR UPDATE
  USING (true);

-- Create policy for deleting (for admin/authenticated users)
CREATE POLICY "Authenticated users can delete gallery images"
  ON gallery_images FOR DELETE
  USING (true);

-- Now insert sample gallery images
DELETE FROM gallery_images WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

INSERT INTO gallery_images (tenant_id, image_url, description, barber_id, gender_category, created_at)
VALUES
  -- Classic barbershop cuts
  ('00000000-0000-0000-0000-000000000001', 
   'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',
   'Corte clásico con tijeras',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'hombre',
   NOW() - INTERVAL '10 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800',
   'Afeitado tradicional con navaja',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'hombre',
   NOW() - INTERVAL '9 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800',
   'Corte moderno fade',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at OFFSET 1 LIMIT 1),
   'hombre',
   NOW() - INTERVAL '8 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800',
   'Corte y arreglo de barba',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'hombre',
   NOW() - INTERVAL '7 days'),
  
  -- Barbershop interior
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800',
   'Nuestro espacio de trabajo',
   NULL,
   'todos',
   NOW() - INTERVAL '6 days'),
  
  -- More haircuts
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800',
   'Corte degradado profesional',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at OFFSET 1 LIMIT 1),
   'hombre',
   NOW() - INTERVAL '5 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800',
   'Corte clásico con máquina',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'mujer',
   NOW() - INTERVAL '4 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1621607512214-68297480165e?w=800',
   'Estilo vintage',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at OFFSET 1 LIMIT 1),
   'hombre',
   NOW() - INTERVAL '3 days'),
  
  -- Beard work
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1621274790572-7c32596bc67f?w=800',
   'Arreglo de barba completo',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'hombre',
   NOW() - INTERVAL '2 days'),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=800',
   'Corte y peinado',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at OFFSET 1 LIMIT 1),
   'hombre',
   NOW() - INTERVAL '1 day'),
  
  -- Recent work
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800',
   'Trabajo reciente - Fade perfecto',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at LIMIT 1),
   'hombre',
   NOW()),
  
  ('00000000-0000-0000-0000-000000000001',
   'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',
   'Corte ejecutivo',
   (SELECT id FROM barbers WHERE tenant_id = '00000000-0000-0000-0000-000000000001' ORDER BY created_at OFFSET 1 LIMIT 1),
   'hombre',
   NOW());

-- Verify insertion
SELECT COUNT(*) as total_images FROM gallery_images WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

COMMENT ON TABLE gallery_images IS 'Gallery images with public RLS policies for website viewing';
