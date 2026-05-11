import type { Domain } from '@/types'

export const MB500_DOMAINS: Domain[] = [
  { id: 'd1', name: 'Plan, Arquitectura y Diseño de Soluciones', weight: '10-15%', color: '#2563EB', lessonCount: 5 },
  { id: 'd2', name: 'Aplicar Herramientas de Desarrollo',        weight: '10-15%', color: '#D97706', lessonCount: 3 },
  { id: 'd3', name: 'Diseñar y Desarrollar Elementos AOT',       weight: '20-25%', color: '#059669', lessonCount: 3 },
  { id: 'd4', name: 'Desarrollar y Probar Código',               weight: '20-25%', color: '#7C3AED', lessonCount: 3 },
  { id: 'd5', name: 'Implementar y Administrar Soluciones',      weight: '25-30%', color: '#DC2626', lessonCount: 3 },
]

export const DOMAIN_THEMES: Record<string, {
  gradient: string
  tint: string
  text: string
  emoji: string
  gradientColors: [string, string]
}> = {
  d1: {
    gradient: 'linear-gradient(145deg, #1E3A8A, #1D4ED8)',
    tint: '#EFF6FF',
    text: '#1D4ED8',
    emoji: '\u{1F9ED}',
    gradientColors: ['#1E3A8A', '#1D4ED8'],
  },
  d2: {
    gradient: 'linear-gradient(145deg, #78350F, #B45309)',
    tint: '#FFFBEB',
    text: '#B45309',
    emoji: '\u{1F6E0}\u{FE0F}',
    gradientColors: ['#78350F', '#B45309'],
  },
  d3: {
    gradient: 'linear-gradient(145deg, #064E3B, #047857)',
    tint: '#ECFDF5',
    text: '#047857',
    emoji: '\u{1F9F1}',
    gradientColors: ['#064E3B', '#047857'],
  },
  d4: {
    gradient: 'linear-gradient(145deg, #3B0764, #5B21B6)',
    tint: '#F5F3FF',
    text: '#5B21B6',
    emoji: '\u{26A1}',
    gradientColors: ['#3B0764', '#5B21B6'],
  },
  d5: {
    gradient: 'linear-gradient(145deg, #7F1D1D, #B91C1C)',
    tint: '#FFF1F2',
    text: '#B91C1C',
    emoji: '\u{1F680}',
    gradientColors: ['#7F1D1D', '#B91C1C'],
  },
}

export const MB500_CERT = {
  code: 'MB-500',
  name: 'Finance and Operations Apps Developer',
  totalLessons: 50,
  totalQuestions: 200,
}
