-- Add social media links and hero carousel images to barbershop_settings
-- Migration: 008_add_social_media.sql
-- Note: facebook_url and instagram_url already exist in initial schema

-- Add new columns for WhatsApp and carousel (facebook_url and instagram_url already exist)
ALTER TABLE barbershop_settings
ADD COLUMN IF NOT EXISTS whatsapp_url TEXT,
ADD COLUMN IF NOT EXISTS hero_images JSONB DEFAULT '[]'::jsonb;

-- Update demo tenant with sample social media links and hero images
UPDATE barbershop_settings
SET 
  facebook_url = 'https://facebook.com/barbershop',
  instagram_url = 'https://instagram.com/barbershop',
  whatsapp_url = 'https://wa.me/56912345678',
  hero_images = '[
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200",
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1200",
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1200",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200"
  ]'::jsonb
WHERE tenant_id = '00000000-0000-0000-0000-000000000001';

-- Add comment
COMMENT ON COLUMN barbershop_settings.hero_images IS 'Array of hero carousel image URLs in JSONB format';
COMMENT ON COLUMN barbershop_settings.facebook_url IS 'Facebook page URL';
COMMENT ON COLUMN barbershop_settings.instagram_url IS 'Instagram profile URL';
COMMENT ON COLUMN barbershop_settings.whatsapp_url IS 'WhatsApp contact URL';
