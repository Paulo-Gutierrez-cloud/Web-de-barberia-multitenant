# Barbershop Booking Platform

Plataforma multi-tenant de reservas para barberías construida con Astro, Supabase y Vercel.

## 🚀 Stack Tecnológico

- **Frontend**: Astro + React
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **Email**: Resend
- **Styling**: CSS Variables (theming personalizado)

## 📋 Características

### Plan Básico ($25/mes)
- ✅ Landing page profesional personalizada
- ✅ Sistema de reservas online
- ✅ Gestión de servicios y barberos
- ✅ Calendario de disponibilidad
- ✅ Notificaciones por email
- ✅ Panel de administración básico
- ✅ Dominio personalizado
- ✅ Responsive design

### Plan Premium ($70/mes) - Próximamente
- 🤖 Chatbot con IA (MCP)
- 📊 Asistente IA para el dueño
- 🎯 Recomendaciones inteligentes
- 💬 Integración WhatsApp

## 🛠️ Setup del Proyecto

### 1. Clonar e Instalar Dependencias

```bash
cd barbershop-platform
npm install
```

### 2. Configurar Supabase

1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a **SQL Editor** y ejecuta las migraciones:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_data.sql`

4. Obtén tus credenciales:
   - Ve a **Settings** → **API**
   - Copia `Project URL` y `anon public key`

### 3. Configurar Resend (Email)

1. Crea una cuenta en [Resend](https://resend.com)
2. Verifica tu dominio (o usa el dominio de testing)
3. Genera una API key en **API Keys**

### 4. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:

```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_ANON_KEY=tu_anon_key_aqui
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui
RESEND_API_KEY=re_tu_api_key_aqui
```

### 5. Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:4321?tenant=demo](http://localhost:4321?tenant=demo)

> **Nota**: En desarrollo local, usa el parámetro `?tenant=demo` para cargar el tenant de prueba.

## 📁 Estructura del Proyecto

```
barbershop-platform/
├── src/
│   ├── components/          # Componentes Astro y React
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── ServiceCard.astro
│   │   └── BookingForm.tsx  # Formulario de reservas (React)
│   ├── layouts/
│   │   └── Layout.astro     # Layout base con theming
│   ├── pages/
│   │   ├── index.astro      # Home page
│   │   ├── servicios.astro  # Página de servicios
│   │   ├── galeria.astro    # Galería de fotos
│   │   ├── reservar.astro   # Página de reservas
│   │   └── api/
│   │       ├── availability.ts  # API: Check disponibilidad
│   │       └── bookings.ts      # API: Crear reserva
│   ├── middleware.ts        # Resolución de tenants
│   ├── lib/
│   │   ├── supabase.ts      # Cliente Supabase
│   │   ├── email.ts         # Servicio de emails
│   │   └── utils.ts         # Funciones utilitarias
│   └── styles/
│       └── global.css       # Estilos globales + variables CSS
├── supabase/
│   └── migrations/          # Migraciones de base de datos
│       ├── 001_initial_schema.sql
│       └── 002_seed_data.sql
├── public/
│   └── tenants/             # Assets por tenant
├── astro.config.mjs
├── package.json
└── .env.example
```

## 🗄️ Esquema de Base de Datos

### Tablas Principales

- **tenants**: Información de cada barbería (multi-tenant)
- **barbershop_settings**: Configuración y branding por barbería
- **barbers**: Barberos de cada barbería
- **services**: Servicios ofrecidos
- **bookings**: Reservas de clientes
- **blocked_times**: Horarios bloqueados

### Características de Seguridad

- ✅ Row-Level Security (RLS) habilitado
- ✅ Constraint de exclusión para prevenir doble-reservas
- ✅ Aislamiento de datos por tenant

## 🚀 Deployment en Vercel

### 1. Conectar Repositorio

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin tu-repositorio.git
git push -u origin main
```

### 2. Importar en Vercel

1. Ve a [Vercel](https://vercel.com)
2. Click en **Import Project**
3. Selecciona tu repositorio
4. Configura las variables de entorno:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`

### 3. Deploy

Vercel automáticamente detectará Astro y desplegará tu proyecto.

## 🌐 Configurar Multi-Tenant

### Opción 1: Subdominios de Vercel (Gratis)

Cada barbería tendrá: `barberia-nombre.vercel.app`

1. En Supabase, crea un nuevo tenant:
```sql
INSERT INTO tenants (subdomain, business_name, slug)
VALUES ('barberia-centro', 'Barbería Centro', 'barberia-centro');
```

2. Accede a: `https://barberia-centro.vercel.app`

### Opción 2: Dominios Personalizados

1. En Vercel, ve a **Settings** → **Domains**
2. Agrega el dominio: `www.barberiacentro.com`
3. Configura DNS según instrucciones de Vercel
4. En Supabase, actualiza el tenant:
```sql
UPDATE tenants 
SET custom_domain = 'www.barberiacentro.com'
WHERE subdomain = 'barberia-centro';
```

## 🎨 Personalización por Tenant

Cada barbería puede personalizar:

- **Colores**: `primary_color`, `secondary_color`
- **Logo**: `logo_url`
- **Imagen Hero**: `hero_image_url`
- **Descripción**: `description`
- **Horarios**: `business_hours` (JSON)
- **Galería**: `gallery_images` (array de URLs)

Edita en Supabase:

```sql
UPDATE barbershop_settings
SET 
  primary_color = '#2c3e50',
  secondary_color = '#e74c3c',
  logo_url = 'https://tu-cdn.com/logo.png'
WHERE tenant_id = 'tu-tenant-id';
```

## 📧 Configurar Emails

### Resend Setup

1. Verifica tu dominio en Resend
2. Actualiza `src/lib/email.ts`:
```typescript
from: 'Reservas <reservas@tudominio.com>'
```

### Plantilla de Email

Edita la plantilla en `src/lib/email.ts` → función `sendBookingConfirmation()`

## 🧪 Testing

### Crear una Reserva de Prueba

1. Ve a `/reservar`
2. Selecciona servicio, barbero, fecha y hora
3. Completa tus datos
4. Click en "Confirmar Reserva"

### Verificar en Supabase

```sql
SELECT * FROM bookings ORDER BY created_at DESC LIMIT 10;
```

## 📊 Próximas Características

- [ ] Panel de administración completo
- [ ] Autenticación para barberos
- [ ] Estadísticas y analytics
- [ ] Exportar reservas a CSV
- [ ] Notificaciones SMS
- [ ] Plan Premium con IA (MCP)

## 🐛 Troubleshooting

### Error: "Barbershop not found"
- Verifica que el tenant existe en la tabla `tenants`
- En local, usa `?tenant=demo` en la URL

### Error: "Este horario ya no está disponible"
- El constraint de base de datos está funcionando correctamente
- Otro usuario reservó ese horario primero

### Emails no se envían
- Verifica que `RESEND_API_KEY` está configurado
- Revisa los logs de Vercel para errores

## 📝 Licencia

MIT

## 🤝 Soporte

Para soporte, contacta a: tu@email.com
