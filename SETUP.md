# Guía de Setup Rápido

## 1. Configurar Supabase

### Crear Proyecto
1. Ve a [supabase.com](https://supabase.com)
2. Click en "New Project"
3. Nombre: `barbershop-platform`
4. Contraseña: (guarda esta contraseña)
5. Región: South America (São Paulo)

### Ejecutar Migraciones
1. Ve a **SQL Editor**
2. Click en "New Query"
3. Copia y pega el contenido de `supabase/migrations/001_initial_schema.sql`
4. Click en "Run"
5. Repite con `supabase/migrations/002_seed_data.sql`

### Obtener Credenciales
1. Ve a **Settings** → **API**
2. Copia:
   - `Project URL` → SUPABASE_URL
   - `anon public` → SUPABASE_ANON_KEY
   - `service_role` → SUPABASE_SERVICE_ROLE_KEY

## 2. Configurar Resend (Opcional para MVP)

1. Ve a [resend.com](https://resend.com)
2. Crea cuenta
3. Ve a **API Keys**
4. Click en "Create API Key"
5. Copia la key → RESEND_API_KEY

> **Nota**: Puedes omitir esto para testing inicial. Los emails simplemente no se enviarán.

## 3. Configurar Variables de Entorno

Crea archivo `.env` en la raíz:

```env
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
RESEND_API_KEY=re_xxxxx  # Opcional
```

## 4. Ejecutar Proyecto

```bash
npm run dev
```

Abre: [http://localhost:4321?tenant=demo](http://localhost:4321?tenant=demo)

## 5. Probar Reserva

1. Ve a `/reservar`
2. Selecciona:
   - Servicio: Corte Clásico
   - Barbero: Juan Pérez
   - Fecha: Mañana
   - Hora: Cualquier slot disponible
3. Completa tus datos
4. Click en "Confirmar Reserva"

## 6. Verificar en Supabase

1. Ve a **Table Editor** → `bookings`
2. Deberías ver tu reserva

## ¡Listo! 🎉

Tu plataforma está funcionando. Ahora puedes:
- Agregar más barberías (tenants)
- Personalizar colores y branding
- Desplegar en Vercel

---

## Troubleshooting

### "Barbershop not found"
Agrega `?tenant=demo` a la URL en localhost

### "Missing Supabase environment variables"
Verifica que el archivo `.env` existe y tiene las variables correctas

### No hay horarios disponibles
Verifica que los `business_hours` en `barbershop_settings` estén correctos
