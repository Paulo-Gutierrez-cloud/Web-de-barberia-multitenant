-- SEED DATA FOR TESTING
-- This creates a demo barbershop with sample data

-- Insert demo tenant
INSERT INTO tenants (id, subdomain, business_name, slug, status)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'demo',
  'Barbería Demo',
  'demo',
  'active'
);

-- Insert barbershop settings
INSERT INTO barbershop_settings (tenant_id, description, address, phone, email, primary_color, secondary_color)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'La mejor barbería de la ciudad. Estilo y calidad en cada corte.',
  'Av. Principal 123, Centro',
  '+56 9 1234 5678',
  'contacto@barberiademo.cl',
  '#1a1a1a',
  '#d4af37'
);

-- Insert barbers
INSERT INTO barbers (tenant_id, name, bio, is_active, display_order)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'Juan Pérez', 'Barbero profesional con 10 años de experiencia', true, 1),
  ('00000000-0000-0000-0000-000000000001', 'Pedro González', 'Especialista en cortes modernos y clásicos', true, 2);

-- Insert services
INSERT INTO services (tenant_id, name, description, duration_minutes, price, is_active, display_order)
VALUES
  ('00000000-0000-0000-0000-000000000001', 'Corte Clásico', 'Corte tradicional con tijera y máquina', 30, 15000, true, 1),
  ('00000000-0000-0000-0000-000000000001', 'Corte + Barba', 'Corte de pelo y arreglo de barba completo', 45, 25000, true, 2),
  ('00000000-0000-0000-0000-000000000001', 'Afeitado Clásico', 'Afeitado tradicional con navaja', 20, 10000, true, 3),
  ('00000000-0000-0000-0000-000000000001', 'Corte Niño', 'Corte especial para niños', 25, 12000, true, 4);
