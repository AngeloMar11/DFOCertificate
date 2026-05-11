import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd1-lesson-04',
  domainId: 'd1',
  title: 'Lifecycle Services (LCS) y gestión de entornos',
  order: 4,
  xpReward: 10,
  estimatedMinutes: 8,
  content: [
    {
      type: 'text',
      content: 'Microsoft Dynamics Lifecycle Services (LCS) es el portal de gestión del ciclo de vida de proyectos D365 F&O. Desde LCS se administran entornos, se despliegan actualizaciones, se gestionan bases de código y se monitorea la salud del sistema.',
    },
    {
      type: 'text',
      content: 'Los tipos de entornos en un proyecto D365 típico son:',
    },
    {
      type: 'code',
      content: '// Tipos de entorno en LCS\n// Development (DEV)\n//   → Máquina virtual con Visual Studio\n//   → Uso individual del developer\n//   → Se puede hacer RDP directo\n\n// Build (BUILD)\n//   → Compila automáticamente el código del repositorio\n//   → Genera el Deployable Package\n//   → Conectado a Azure DevOps pipelines\n\n// Sandbox (UAT/TEST)\n//   → Entorno compartido para pruebas\n//   → Datos de prueba o copia de producción\n//   → Despliegue de paquetes desde LCS\n\n// Production (PROD)\n//   → Entorno de producción del cliente\n//   → Solo Microsoft puede hacer cambios de infraestructura\n//   → Despliegues programados con ventana de mantenimiento',
    },
    {
      type: 'tip',
      content: 'El Deployable Package (.axscd o .zip) es el artefacto que se genera en Build y se despliega en Sandbox y Producción. Nunca se despliega código fuente directamente.',
    },
    {
      type: 'text',
      content: 'LCS también administra: Asset Library (paquetes, bases de datos, licencias), Business Process Modeler (BPM), el panel de diagnóstico y monitoreo, y las solicitudes de servicio al soporte de Microsoft.',
    },
    {
      type: 'warning',
      content: 'Los despliegues a producción requieren aprobación y se ejecutan en ventanas de mantenimiento. Planifica con tiempo suficiente — mínimo 5 días hábiles de anticipación según las políticas de Microsoft.',
    },
  ],
  quiz: [
    {
      id: 'd1-l04-q01',
      question: '¿Qué es un Deployable Package en D365 F&O?',
      options: [
        'El código fuente comprimido del proyecto',
        'El artefacto compilado que se despliega en Sandbox y Producción',
        'Un backup de la base de datos de producción',
        'El instalador de Visual Studio Tools',
      ],
      correctIndex: 1,
      explanation: 'Un Deployable Package es el artefacto compilado (.axscd/.zip) generado por el entorno de Build. Es lo que se sube a LCS Asset Library y se despliega en entornos de prueba y producción.',
      difficulty: 'easy',
    },
    {
      id: 'd1-l04-q02',
      question: '¿Desde qué entorno se genera el Deployable Package en un flujo estándar?',
      options: ['Entorno de Development (DEV)', 'Entorno de Build', 'Entorno de Sandbox', 'Entorno de Producción'],
      correctIndex: 1,
      explanation: 'El entorno de Build está configurado con pipelines de Azure DevOps. Al hacer merge al branch principal, el pipeline compila el código y genera automáticamente el Deployable Package.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l04-q03',
      question: '¿Cuál es el tiempo mínimo recomendado de anticipación para planificar un despliegue a producción?',
      options: ['24 horas', '2 días hábiles', '5 días hábiles', '2 semanas'],
      correctIndex: 2,
      explanation: 'Microsoft recomienda al menos 5 días hábiles de anticipación para despliegues a producción. Los despliegues se ejecutan en ventanas de mantenimiento programadas y requieren aprobación previa.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l04-q04',
      question: '¿Para qué sirve el Asset Library en LCS?',
      options: [
        'Únicamente para almacenar licencias de suscripción de usuario',
        'Para ejecutar diagnósticos y pruebas de rendimiento del entorno',
        'Para almacenar paquetes de despliegue, bases de datos, licencias y otros artefactos del proyecto',
        'Para gestionar los usuarios y roles del entorno de producción',
      ],
      correctIndex: 2,
      explanation: 'El Asset Library en LCS es el repositorio central de artefactos del proyecto: deployable packages, database backups, licencias, modelos de procesos de negocio (BPM) y otros recursos que se usan durante el ciclo de vida del proyecto.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l04-q05',
      question: '¿A qué tier corresponde un entorno de Sandbox para UAT en D365 F&O?',
      options: [
        'Tier 1 — entorno single-box de desarrollo y prueba individual',
        'Tier 2 o superior — entorno multi-box para pruebas de aceptación',
        'Tier 0 — entorno local del developer',
        'Tier 5 — reservado exclusivamente para producción',
      ],
      correctIndex: 1,
      explanation: 'Los entornos Tier 1 son single-box (desarrollo/prueba individual). Los entornos Tier 2+ son multi-box y se usan para UAT, pruebas de rendimiento y preparación para producción. Cada Enterprise offer incluye al menos un Tier 2 por defecto.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l04-q06',
      question: '¿Cuál es la diferencia entre un Cloud-Hosted y un Microsoft-Managed Environment?',
      options: [
        'En Cloud-Hosted el cliente paga su suscripción Azure; en Managed es infraestructura de Microsoft incluida en la licencia',
        'No hay diferencia, son términos equivalentes en la documentación',
        'Cloud-Hosted es gestionado por Microsoft; Managed lo administra el cliente directamente',
        'Cloud-Hosted es exclusivo para producción; Managed solo para desarrollo',
      ],
      correctIndex: 0,
      explanation: 'Cloud-Hosted Environment usa la suscripción de Azure del cliente (el cliente paga el Azure). Microsoft-Managed Environment usa infraestructura de Microsoft y viene incluido en la licencia de D365. El tipo Cloud-Hosted solo se recomienda para entornos de dev/build, no para producción.',
      difficulty: 'hard',
    },
    {
      id: 'd1-l04-q07',
      question: '¿Cuál es la función principal de Azure DevOps en un proyecto D365 F&O?',
      options: [
        'Gestionar las licencias de usuario y suscripciones',
        'Monitorear el rendimiento del entorno en producción',
        'Controlar versiones del código fuente y automatizar el proceso de build',
        'Administrar las ventanas de mantenimiento de despliegues',
      ],
      correctIndex: 2,
      explanation: 'Azure DevOps se usa principalmente para source control (Git o TFVC) y para automatizar el build pipeline. El entorno de Build de D365 se conecta a Azure DevOps para compilar el código y generar automáticamente el Deployable Package.',
      difficulty: 'medium',
    },
    {
      id: 'd1-l04-q08',
      question: 'A partir de febrero de 2026, ¿qué herramienta reemplaza a LCS para nuevos clientes de D365 F&O?',
      options: [
        'Azure DevOps Center — el nuevo portal unificado de Microsoft',
        'Microsoft 365 Admin Center',
        'Dynamics 365 Implementation Portal',
        'Power Platform Admin Center',
      ],
      correctIndex: 3,
      explanation: 'Según la documentación oficial, a partir de febrero de 2026 los nuevos clientes deben usar el Power Platform Admin Center en lugar de LCS para gestionar sus proyectos de D365 Finance, Supply Chain Management y Project Operations.',
      difficulty: 'hard',
    },
  ],
}

export default lesson
