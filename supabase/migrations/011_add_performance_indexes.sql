-- Migration 011: Add Performance Indexes
-- This migration adds composite indexes to improve query performance

-- Bookings: Optimize queries by tenant_id, booking_date, and start_time
-- Used in: dashboard, availability API, booking creation
CREATE INDEX IF NOT EXISTS idx_bookings_tenant_date_time 
ON bookings(tenant_id, booking_date, start_time);

-- Bookings: Optimize queries by barber_id and date
-- Used in: availability API, barber schedule
CREATE INDEX IF NOT EXISTS idx_bookings_barber_date 
ON bookings(barber_id, booking_date, start_time);

-- Gallery: Optimize filtering by tenant and gender category
-- Used in: gallery page with filters
CREATE INDEX IF NOT EXISTS idx_gallery_tenant_gender 
ON gallery_images(tenant_id, gender_category);

-- Services: Optimize queries by tenant, active status, and display order
-- Used in: homepage, services page, booking wizard
CREATE INDEX IF NOT EXISTS idx_services_tenant_active_order 
ON services(tenant_id, is_active, display_order);

-- Barbers: Optimize queries by tenant, active status, and display order
-- Used in: homepage, booking wizard, team page
CREATE INDEX IF NOT EXISTS idx_barbers_tenant_active_order 
ON barbers(tenant_id, is_active, display_order);

-- Tenants: Optimize subdomain lookup (most common in middleware)
CREATE INDEX IF NOT EXISTS idx_tenants_subdomain_status 
ON tenants(subdomain, status);

-- Tenants: Optimize custom domain lookup
CREATE INDEX IF NOT EXISTS idx_tenants_custom_domain_status 
ON tenants(custom_domain, status);

-- Tenants: Optimize slug lookup (localhost development)
CREATE INDEX IF NOT EXISTS idx_tenants_slug_status 
ON tenants(slug, status);

-- Add comments for documentation
COMMENT ON INDEX idx_bookings_tenant_date_time IS 'Composite index for booking queries by tenant, date, and time';
COMMENT ON INDEX idx_bookings_barber_date IS 'Composite index for barber availability queries';
COMMENT ON INDEX idx_gallery_tenant_gender IS 'Composite index for gallery filtering';
COMMENT ON INDEX idx_services_tenant_active_order IS 'Composite index for service listing queries';
COMMENT ON INDEX idx_barbers_tenant_active_order IS 'Composite index for barber listing queries';
COMMENT ON INDEX idx_tenants_subdomain_status IS 'Composite index for subdomain tenant lookup';
COMMENT ON INDEX idx_tenants_custom_domain_status IS 'Composite index for custom domain tenant lookup';
COMMENT ON INDEX idx_tenants_slug_status IS 'Composite index for slug tenant lookup';

-- Analyze tables to update statistics
ANALYZE bookings;
ANALYZE gallery_images;
ANALYZE services;
ANALYZE barbers;
ANALYZE tenants;
