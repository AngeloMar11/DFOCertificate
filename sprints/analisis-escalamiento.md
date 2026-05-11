# Análisis y Plan de Escalamiento — D365 Cert Academy

> Fecha: 2026-05-05 | Autor: Angelo Martinez + Claude
> Objetivo: Evaluar estado actual de ambas apps, planificar para 2 personas, proyectar crecimiento.

---

## 1. ESTADO ACTUAL — DIAGNÓSTICO

### 1.1 Web App (Next.js 15)

| Aspecto | Estado | Nota |
|---------|--------|------|
| **Dashboard** | ✅ Funcional | Hero, dominios, progreso, WhatsApp widget |
| **Domain view** | ✅ Funcional | Lista de lecciones con estados |
| **Lesson flow** | ✅ Funcional | Reading → Quiz → Done/Failed |
| **Quiz engine** | ✅ Funcional | Shuffle, rotación diaria 3/8, retry si <2/3 |
| **Gamificación** | ✅ Funcional | XP, niveles, hearts con regen, streaks |
| **Contenido** | ⚠️ Parcial | Solo D1 (5 lecciones × 8 preguntas = 40 preguntas). D2-D5 vacíos |
| **AI Tutor** | ❌ Stub | Ruta existe pero retorna `{ message: '' }` |
| **Quiz standalone** | ❌ Stub | `<div>Quiz {id}</div>` |
| **Stats** | ❌ No existe | Ruta planeada pero no implementada |
| **WhatsApp** | ⚠️ Parcial | CallMeBot implementado, no confirmado funcionando |
| **Auth/Usuarios** | ❌ No existe | Todo en localStorage, usuario único |
| **Tests** | ❌ No hay | Ni unitarios ni E2E |

**Componentes usados vs scaffolded:**
- ✅ Usados: QuizCard, OptionButton, FeedbackBar, XpPopup, ProgressHeader, DomainMap, LessonCard, WhatsAppWidget
- ⚠️ Scaffolded (vacíos o no integrados): Button, Card, Input, Badge, Modal, HeartBar, LevelBadge, StreakBadge, ProgressBar, AiTutorChat, McpSearch

**Dependencia innecesaria:** `twilio` está en package.json pero ya no se usa (se cambió a CallMeBot vía fetch).

### 1.2 Android App (Kotlin + Compose)

| Aspecto | Estado | Nota |
|---------|--------|------|
| **Estructura Gradle** | ✅ Creada | Version catalog, ObjectBox, Hilt, Compose |
| **Data layer** | ✅ Creada | ObjectBox entities, ProgressRepository |
| **Content system** | ✅ Creada | ContentLoader + 5 JSON lessons |
| **Dashboard** | ✅ Creada | Replica visual de la web |
| **Domain screen** | ✅ Creada | Lista de lecciones con progreso |
| **Lesson screen** | ✅ Creada | 4 fases: Reading, Quiz, Done, Failed |
| **Gamificación** | ✅ Creada | Mismas reglas que web (GameRules.kt) |
| **Compilación** | ⚠️ No verificada | Creado por código, no se ha abierto en Android Studio |
| **Auth/Usuarios** | ❌ No existe | ObjectBox local, usuario único |
| **Tests** | ❌ No hay | |

### 1.3 Paridad Web ↔ Android

| Feature | Web | Android |
|---------|-----|---------|
| Dashboard + hero | ✅ | ✅ |
| Domain map | ✅ | ✅ |
| Lesson reading | ✅ | ✅ |
| Quiz (shuffle + daily) | ✅ | ✅ |
| Failed/retry | ✅ | ✅ |
| Done + XP popup | ✅ | ✅ |
| Hearts + regen | ✅ | ✅ |
| Streaks | ✅ | ✅ |
| WhatsApp widget | ✅ | ❌ |
| AI Tutor | ❌ stub | ❌ |
| Animations | ✅ CSS | ❌ Sin Compose animations |

---

## 2. ANÁLISIS PARA 2 PERSONAS

### 2.1 ¿Qué cambia al pasar de 1 a 2 usuarios?

El cambio más grande NO es técnico — es de **identidad de datos**. Con un solo usuario, `localStorage` y ObjectBox local son perfectos. Con dos usuarios en diferentes dispositivos, necesitás:

1. **Identificar quién es quién** → Autenticación
2. **Separar datos** → Cada progreso es independiente
3. **Elegir dónde viven los datos** → Local-first con sync, o cloud-first

### 2.2 Opciones de arquitectura para multi-usuario

#### Opción A: "Cada quien en su dispositivo" (Mínimo esfuerzo)

```
Usuario 1 → Web → localStorage propio
Usuario 2 → Web → localStorage propio (otro browser/PC)
```

**Esfuerzo:** CERO cambios. Ya funciona así. Cada browser tiene su propio localStorage.

**Limitación:** Sin acceso cruzado. Si el usuario 2 abre la app en otro dispositivo, pierde su progreso. No hay visibilidad del otro usuario.

#### Opción B: "Autenticación ligera + Supabase" (Recomendada para crecer)

```
                    ┌─────────────────┐
                    │   Supabase      │
                    │  ┌───────────┐  │
                    │  │ Auth      │  │ ← Google/GitHub OAuth
                    │  │ Postgres  │  │ ← progress, quiz_attempts
                    │  │ RLS       │  │ ← user_id filter automático
                    │  └───────────┘  │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
         Web (Next.js)  Android (Kotlin)  Futuro iOS
```

**Cambios en Web:**
- Agregar `@supabase/ssr` (ya planeado en el stack original)
- Login page con OAuth (Google o magic link)
- Migrar `localStorage` → tabla `progress` en Supabase con `user_id`
- Row Level Security: cada usuario solo ve sus datos

**Cambios en Android:**
- Agregar Supabase Kotlin SDK
- Pantalla de login
- Migrar ObjectBox → Supabase REST o mantener ObjectBox como cache con sync

**Esfuerzo:** ~20-25 horas para ambas plataformas
**Beneficio:** Escalable a N usuarios, progreso sincronizado, datos centralizados

#### Opción C: "Backend propio" (Overkill para 2 personas)

No recomendada. Supabase ya ofrece Auth + DB + API automática + RLS.

### 2.3 Recomendación

**Para 2 personas ahora:** Opción A funciona. Cada quien usa su browser/dispositivo.

**Para crecer:** Opción B. Implementar Supabase Auth + migrar la capa de persistencia es el camino más corto a multi-usuario real.

---

## 3. PROYECCIÓN DE CRECIMIENTO

### 3.1 Fases de crecimiento

```
Fase 0 (ahora)     → 1 usuario, local, 5 lecciones D1
Fase 1 (2 pers.)   → 2 usuarios, puede ser local o con Supabase
Fase 2 (5-20)      → Supabase obligatorio, leaderboard, progreso compartido
Fase 3 (20-100)    → SaaS: suscripción, múltiples certificaciones, tutor IA
Fase 4 (100+)      → Monetización, contenido premium, marketplace de cursos
```

### 3.2 Plan técnico por fase

#### Fase 1 — 2 personas (Sprint inmediato, ~15h)

| Tarea | Horas | Prioridad |
|-------|-------|-----------|
| Completar contenido D1 (5→10 lecciones) | 4h | P0 |
| Iniciar contenido D2 (5 lecciones) | 3h | P0 |
| Compilar y testear Android en device real | 2h | P0 |
| Pantalla de Stats (XP, streak, badges, gráfico) | 3h | P1 |
| Eliminar Twilio de package.json | 0.1h | P1 |
| Fix: componentes scaffolded → implementar o eliminar | 2h | P2 |
| Verificar WhatsApp (CallMeBot o alternativa) | 1h | P2 |

#### Fase 2 — 5-20 personas (~30h)

| Tarea | Horas | Prioridad |
|-------|-------|-----------|
| Integrar Supabase Auth (Google OAuth) | 4h | P0 |
| Migrar `localStorage` → Supabase `progress` table | 4h | P0 |
| RLS policies (user_id based) | 2h | P0 |
| Android: Supabase Kotlin SDK + login screen | 4h | P0 |
| Leaderboard (ranking XP entre usuarios) | 4h | P1 |
| AI Tutor: implementar Claude API chat | 6h | P1 |
| Completar 50 lecciones (5 dominios × 10) | 8h | P1 |

#### Fase 3 — 20-100 personas (~40h)

| Tarea | Horas | Prioridad |
|-------|-------|-----------|
| Suscripción (Stripe o MercadoPago) | 8h | P0 |
| Modelo freemium: D1 gratis, D2-D5 premium | 4h | P0 |
| Dashboard admin: métricas de uso por usuario | 6h | P1 |
| Exámenes simulacro (mock exam timer) | 6h | P1 |
| Múltiples certificaciones (MB-300, MB-310) | 8h | P1 |
| Push notifications (recordatorios de estudio) | 4h | P2 |
| PWA install prompt para web | 2h | P2 |
| SEO + landing page pública | 3h | P2 |

---

## 4. MODELO DE DATOS ESCALABLE

### 4.1 Schema Supabase (PostgreSQL)

```sql
-- Auth viene gratis con Supabase Auth
-- Solo necesitamos estas tablas:

create table profiles (
  id          uuid primary key references auth.users(id),
  display_name text,
  avatar_url   text,
  created_at   timestamptz default now()
);

create table progress (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) not null,
  xp_total        int default 0,
  streak_count    int default 0,
  last_study_date date,
  level           text default 'Aprendiz',
  hearts          int default 5,
  last_heart_regen timestamptz default now(),
  updated_at      timestamptz default now(),
  unique(user_id)
);

create table completed_lessons (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) not null,
  lesson_id   text not null,
  completed_at timestamptz default now(),
  unique(user_id, lesson_id)
);

create table quiz_attempts (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) not null,
  question_id     text not null,
  selected_index  int not null,
  is_correct      boolean not null,
  attempted_at    timestamptz default now()
);

create table earned_badges (
  id        uuid primary key default gen_random_uuid(),
  user_id   uuid references auth.users(id) not null,
  badge_id  text not null,
  earned_at timestamptz default now(),
  unique(user_id, badge_id)
);

-- RLS: cada usuario solo ve sus datos
alter table progress enable row level security;
create policy "Users see own progress"
  on progress for all using (auth.uid() = user_id);

-- Repetir para completed_lessons, quiz_attempts, earned_badges
```

### 4.2 Leaderboard view

```sql
create view leaderboard as
  select
    p.display_name,
    pr.xp_total,
    pr.level,
    pr.streak_count,
    (select count(*) from completed_lessons cl where cl.user_id = pr.user_id) as lessons_done
  from progress pr
  join profiles p on p.id = pr.user_id
  order by pr.xp_total desc;
```

---

## 5. DECISIONES ARQUITECTÓNICAS CLAVE

### 5.1 Contenido: ¿Dónde viven las preguntas?

| Opción | Pros | Contras |
|--------|------|---------|
| **TypeScript/JSON estático** (actual) | Rápido, sin latencia, funciona offline | Hay que redeployar para cambiar contenido |
| **Supabase tabla `lessons`** | Editable sin deploy, compartible entre plataformas | Requiere conexión, más complejidad |
| **CMS headless (Sanity/Strapi)** | UI de edición rica, versionado | Overkill para <100 lecciones |
| **JSON en Supabase Storage** | Compartible, editable, funciona como CDN | Sin UI de edición, manual |

**Recomendación:** Mantener JSON estático hasta Fase 3. En Fase 3, migrar a tabla `lessons` en Supabase para que ambas plataformas consuman la misma fuente y se pueda editar sin deploy.

### 5.2 Sync Web ↔ Android

Con Supabase como backend, ambas apps consumen la misma API REST:
- Web: `@supabase/ssr` con Server Components
- Android: `io.github.jan-tennert.supabase:supabase-kt`

El contenido (lecciones/preguntas) puede seguir siendo estático en cada plataforma (JSON en assets) o migrar a Supabase cuando haya más de 50 lecciones.

### 5.3 Monetización potencial

| Modelo | Cuándo | Detalle |
|--------|--------|---------|
| **Freemium** | Fase 3 | D1 gratis, D2-D5 requieren suscripción |
| **One-time payment** | Fase 3 alternativa | Pago único por certificación ($15-25 USD) |
| **Empresa/Bulk** | Fase 4 | Licencias para equipos de consultoría D365 |
| **Tutor IA premium** | Fase 3 | X consultas gratis/día, ilimitadas con pago |

---

## 6. RIESGOS Y MITIGACIONES

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Contenido desactualizado vs Microsoft Learn | Alto | Vincular cada pregunta a la URL de Microsoft Learn de origen |
| Android no compila | Medio | Abrir en Android Studio y resolver errores antes de más desarrollo |
| Burnout por scope creep | Alto | Mantener regla de 15h/semana, priorizar P0 |
| Preguntas repetitivas con pocos usuarios | Medio | Rotación diaria ya implementada, expandir banco a 15+ por lección |
| Dependencia de Claude API para tutor | Bajo | El core funciona sin IA, tutor es feature adicional |

---

## 7. PRÓXIMOS PASOS INMEDIATOS

1. ✅ Decidir: ¿Fase 1 (local para 2) o directo a Fase 2 (Supabase)?
2. Compilar Android en Android Studio y resolver errores
3. Completar contenido (10 lecciones D1 + 5 lecciones D2)
4. Eliminar dependencia Twilio del package.json
5. Implementar pantalla de Stats
