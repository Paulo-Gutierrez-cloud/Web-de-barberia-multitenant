-- Migration 006: Add notes field to bookings
-- The notes column already exists in the initial schema (001_initial_schema.sql)
-- This migration only updates sample data

COMMENT ON COLUMN bookings.notes IS 'Observaciones o comentarios del cliente para la cita';

-- Update sample booking with a note
UPDATE bookings 
SET notes = 'Preferencia por corte degradado'
WHERE id IN (
  SELECT id 
  FROM bookings 
  WHERE tenant_id = '00000000-0000-0000-0000-000000000001'
  LIMIT 1
);
