# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Estructura del monorepo

```
DFOCertificate/
├── web/              ← App web (Next.js 15 + Tailwind + Framer Motion)
├── android/          ← App móvil (Kotlin + Jetpack Compose + ObjectBox + Hilt)
├── docs/             ← Documentación de referencia (requerimientos, roadmap, diagramas)
├── sprints/          ← Planes técnicos por sprint
└── CLAUDE.md         ← Este archivo
```

---

## Comandos de desarrollo

### Web (Next.js)
```bash
cd web
npm run dev      # servidor local en http://localhost:3000
npm run build    # build de producción
npm run lint     # ESLint
npm run start    # servidor de producción (requiere build previo)
```

### Android (Kotlin)
```
Abrir android/ en Android Studio → Gradle Sync → Run en emulador/dispositivo
```

No hay suite de tests configurada en ninguna de las dos apps. QA es manual.

---

## Arquitectura general

**Dos apps, misma lógica de negocio:**

| Aspecto | Web | Android |
|---------|-----|---------|
| Framework | Next.js 15 (App Router) | Jetpack Compose |
| Estado | `localStorage` (clave `d365_progress`) | ObjectBox (local DB) |
| Contenido | TypeScript en `web/content/mb500/` | JSON en `android/app/src/main/assets/content/` |
| Gamificación | hooks (`useProgress`, `useHearts`, `useStreak`) | ViewModels + `ProgressRepository` |
| Inyección dep. | N/A (hooks directos) | Hilt |
| Styling | Tailwind CSS + design tokens | Material 3 + Compose themes |

**Paridad funcional:** Dashboard → Domain → Lesson (reading → quiz → done/failed). XP, hearts, streaks, levels, shuffle de opciones, rotación diaria de preguntas (3 de 8).

**Sin auth ni backend.** Cada app persiste datos localmente. Para multi-usuario futuro: Supabase Auth + PostgreSQL con RLS.

---

## Web — Detalles (`web/`)

**Path alias:** `@/` → `web/` (configurado en `web/tsconfig.json`)

**Rutas implementadas:**
- `/dashboard` — Hero + dominios + progreso
- `/domain/[id]` — Lista de lecciones del dominio
- `/lesson/[id]` — Lectura + quiz (4 fases: reading, quiz, done, failed)
- `/api/whatsapp` — Proxy a CallMeBot API

**Rutas stub (no implementadas):**
- `/ai-tutor` — Devuelve `<div>AI Tutor</div>`
- `/quiz/[id]` — Devuelve `<div>Quiz {id}</div>`

**Contenido actual:** Solo D1 (5 lecciones × 8 preguntas = 40 preguntas). D2-D5 vacíos.

**Dependencia innecesaria:** `twilio` en package.json — ya no se usa, se migró a CallMeBot.

**Env vars necesarias:** solo `ANTHROPIC_API_KEY` y `NEXT_PUBLIC_APP_URL` (en `web/.env.local`)

---

## Android — Detalles (`android/`)

**Package:** `com.d365cert.academy`

**Capas:**
```
data/           → ObjectBox entities (ProgressEntity, QuizAttemptEntity) + ProgressRepository
domain/         → GameRules (constantes), XpUtils (niveles)
content/        → ContentLoader (lee JSON de assets) + modelos serializables
ui/screens/     → DashboardScreen, DomainScreen, LessonScreen (con ViewModels)
ui/theme/       → Color, Theme, DomainThemes (replica los tokens CSS de la web)
ui/navigation/  → NavHost con rutas: dashboard → domain/{id} → lesson/{id}
di/             → Hilt AppModule
```

**Contenido actual:** Mismo que web — 5 lecciones D1 en JSON (`assets/content/d1/lesson-01..05.json`)

**Estado de compilación:** Creado por código, pendiente verificar en Android Studio.

---

## Reglas de negocio (compartidas)

```
XP: lesson_complete=10, quiz_correct=10, lesson_bonus=20, streak_day=5, domain_complete=100
Niveles: Aprendiz(0) → Dev Junior(50) → Developer(150) → Senior Dev(300) → Arquitecto(500)
Hearts: max=5, pierde 1 por error, regenera 1 cada 4 horas
Quiz: 3 preguntas diarias de pool de 8, shuffle Fisher-Yates, min 2/3 para pasar
```

---

## Contenido MB-500

| Dominio | Nombre | Peso | Lecciones |
|---------|--------|------|-----------|
| D1 | Plan, Arquitectura y Diseño de Soluciones | 10-15% | 5 ✅ |
| D2 | Aplicar Herramientas de Desarrollo | 10-15% | 0 ❌ |
| D3 | Diseñar y Desarrollar Elementos AOT | 20-25% | 0 ❌ |
| D4 | Desarrollar y Probar Código | 20-25% | 0 ❌ |
| D5 | Implementar y Administrar Soluciones | 25-30% | 0 ❌ |

---

## Design tokens (compartidos entre web y Android)

```
primary=#0066CC  accent=#FFB900  success=#22C55E  danger=#EF4444
bg=#F8FAFF  text=#0F172A  muted=#64748B

DOMAIN_THEMES:
  d1: gradient(#1E3A8A→#1D4ED8)  tint=#EFF6FF  text=#1D4ED8
  d2: gradient(#78350F→#B45309)  tint=#FFFBEB  text=#B45309
  d3: gradient(#064E3B→#047857)  tint=#ECFDF5  text=#047857
  d4: gradient(#3B0764→#5B21B6)  tint=#F5F3FF  text=#5B21B6
  d5: gradient(#7F1D1D→#B91C1C)  tint=#FFF1F2  text=#B91C1C
```

---

## Reglas del proyecto

1. TypeScript estricto (`strict: true`) en web
2. Mobile-first en todos los componentes web
3. Sin `console.log` en producción
4. Variables de entorno en `.env.local`, nunca en código
5. Commits descriptivos: `feat:`, `fix:`, `docs:`, `refactor:`
6. Máximo 15h/semana
7. Sin dependencias innecesarias
8. Al agregar contenido: siempre desde Microsoft Learn como fuente

---

## Plan de escalamiento

Documento completo: `sprints/analisis-escalamiento.md`

- **Fase 1 (actual):** 1-2 usuarios, local, expandir contenido
- **Fase 2:** Supabase Auth + PostgreSQL para multi-usuario
- **Fase 3:** Suscripción, mock exams, múltiples certificaciones
- **Fase 4:** Monetización, equipos enterprise

---

*Última actualización: Mayo 2026 — Reorganizado como monorepo (web/ + android/)*
