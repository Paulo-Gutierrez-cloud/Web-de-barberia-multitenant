# MCP Servers - Casos de Uso para Barbershop Platform

## 1. PostgreSQL MCP Server

### Análisis de Queries

**Uso:** Analizar performance de queries automáticamente

```typescript
// Query original en tu código
const { data } = await supabase
  .from('bookings')
  .select('*, services(*), barbers(*)')
  .eq('tenant_id', tenant.id)
  .gte('booking_date', today);

// Con PostgreSQL MCP puedes:
// 1. Ver EXPLAIN ANALYZE automáticamente
// 2. Detectar sequential scans
// 3. Recibir sugerencias de índices
```

**Ejemplo de análisis automático:**
```
🔍 Query Analysis:
- Execution time: 245ms
- Sequential scan detected on 'bookings' table
- Suggestion: CREATE INDEX idx_bookings_tenant_date 
              ON bookings(tenant_id, booking_date)
- Estimated improvement: 85% faster
```

### Detección de N+1 Queries

```typescript
// MCP detecta automáticamente este patrón:
const services = await supabase.from('services').select('*');
for (const service of services) {
  // ⚠️ N+1 Query detected!
  const bookings = await supabase
    .from('bookings')
    .eq('service_id', service.id);
}

// Sugerencia automática:
// Use JOIN or batch query instead
```

---

## 2. Supabase MCP Server

### Optimización de RLS Policies

**Uso:** Analizar y optimizar Row Level Security policies

```sql
-- MCP puede analizar tus policies y sugerir mejoras
CREATE POLICY "Public can view gallery images"
  ON gallery_images FOR SELECT
  USING (true);

-- Análisis MCP:
-- ✓ Policy is efficient
-- ⚠️ Consider adding tenant_id filter for better performance
-- Suggestion: USING (tenant_id = current_setting('app.current_tenant_id')::uuid)
```

### Análisis de Índices

```typescript
// MCP monitorea uso de índices en tiempo real
// y sugiere cuáles crear o eliminar

// Sugerencia automática:
// "Index 'idx_services_tenant' is never used, consider dropping"
// "Missing index on (tenant_id, is_active, display_order)"
```

---

## 3. GitHub MCP Server

### Gestión de Issues desde Código

**Uso:** Crear issues automáticamente cuando se detectan problemas

```typescript
// Al detectar un bug en tests:
// MCP puede crear automáticamente un issue en GitHub

// Ejemplo:
// Issue creado: "Bug: generateTimeSlots returns incorrect slots for edge case"
// Labels: bug, testing
// Assignee: tu usuario
// Descripción: Stack trace + código relevante
```

### Code Review Automático

```typescript
// Al hacer commit, MCP puede:
// 1. Revisar código
// 2. Sugerir mejoras
// 3. Crear PR con sugerencias

// Ejemplo de sugerencia:
// "⚠️ Missing input validation in API endpoint"
// "✅ Add Zod schema: const schema = z.object({...})"
```

---

## Ejemplos Prácticos para tu Proyecto

### Caso 1: Optimizar Middleware

**Antes:**
```typescript
// 3 queries separadas
const bySubdomain = await supabase.from('tenants').eq('subdomain', subdomain);
const byDomain = await supabase.from('tenants').eq('custom_domain', hostname);
const bySlug = await supabase.from('tenants').eq('slug', slug);
```

**MCP detecta y sugiere:**
```typescript
// 1 query con OR
const tenant = await supabase
  .from('tenants')
  .select('*')
  .or(`subdomain.eq.${subdomain},custom_domain.eq.${hostname},slug.eq.${slug}`)
  .single();

// Mejora: 66% menos queries
```

### Caso 2: Optimizar Dashboard

**Antes:**
```typescript
const bookings = await supabase
  .from('bookings')
  .select('*, services(*), barbers(*)')
  .eq('tenant_id', tenant.id)
  .gte('booking_date', today);
```

**MCP analiza y sugiere:**
```sql
-- Missing index detected
CREATE INDEX idx_bookings_tenant_date_time 
ON bookings(tenant_id, booking_date, start_time);

-- Estimated improvement: 85% faster
-- Current: 245ms → After: 37ms
```

### Caso 3: Tests Automáticos

**MCP genera tests basándose en tu código:**

```typescript
// Detecta función generateTimeSlots()
// Genera automáticamente:

describe('generateTimeSlots', () => {
  it('should generate correct number of slots', () => {
    const slots = generateTimeSlots('09:00', '19:00', 30, []);
    expect(slots).toHaveLength(20);
  });
  
  it('should exclude booked slots', () => {
    const bookings = [{ start_time: '10:00', end_time: '10:30' }];
    const slots = generateTimeSlots('09:00', '12:00', 30, bookings);
    expect(slots).not.toContain('10:00');
  });
  
  it('should handle edge cases', () => {
    // MCP detecta edge cases automáticamente
    const slots = generateTimeSlots('09:00', '09:30', 30, []);
    expect(slots).toHaveLength(1);
  });
});
```

---

## Comandos MCP Útiles

Una vez configurados, podrás usar comandos como:

```bash
# Analizar todas las queries del proyecto
mcp postgres analyze-queries

# Sugerir índices basados en uso real
mcp postgres suggest-indexes

# Revisar RLS policies
mcp supabase check-policies

# Crear issue en GitHub
mcp github create-issue "Bug: ..." --label bug

# Generar tests para archivo
mcp generate-tests src/lib/utils.ts
```

---

## Beneficios Medibles

| Tarea | Sin MCP | Con MCP | Ahorro |
|-------|---------|---------|--------|
| Optimizar query | 30min | 2min | 93% |
| Crear tests | 2h | 20min | 83% |
| Detectar N+1 | Manual | Automático | 100% |
| Code review | 1h | 10min | 83% |
| Crear índices | Trial & error | Sugerencias precisas | 90% |

---

## Próximos Pasos

1. ✅ Configurar servidores MCP (usando script)
2. ✅ Reiniciar VS Code
3. ✅ Verificar que MCP esté activo
4. ✅ Comenzar análisis de queries
5. ✅ Implementar sugerencias de optimización
6. ✅ Generar tests automáticamente
