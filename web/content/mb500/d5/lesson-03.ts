import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd5-lesson-03',
  domainId: 'd5',
  title: 'Ambientes, Monitoreo y Electronic Reporting',
  order: 3,
  xpReward: 10,
  estimatedMinutes: 9,
  content: [
    {
      type: 'text',
      content: 'D365 F&O distingue varios tipos de entornos según su propósito. Los Tier-1 (Developer/Cloud-hosted) tienen Visual Studio instalado. Los Tier-2+ (Standard Acceptance Test / UAT) son entornos multi-caja sin Visual Studio. Producción es el entorno en vivo. LCS gestiona todos los entornos desde una interfaz centralizada.',
    },
    {
      type: 'tip',
      content: 'Herramientas LCS por tipo de entorno:\n• LCS Environment Monitoring → UAT y Producción\n• SQL Insights (Profiler) → UAT y Build (NO disponible en producción directamente)\n• Trace Parser → todos los entornos (el trace se captura localmente)\n• Performance Timer → todos los entornos (URL parameter debug=develop)\n• Activity Monitor → todos los entornos',
    },
    {
      type: 'code',
      content: '// Tipos de despliegue según el escenario:\n\n// Cloud-hosted (Tier-1, developer):\n// → Solo para desarrollo y pruebas de integración básicas\n// → Tiene Visual Studio instalado\n// → Acepta .axpp para importar proyectos\n\n// Standard Acceptance Test / UAT (Tier-2+):\n// → Pruebas de aceptación con datos reales\n// → SIN Visual Studio\n// → Solo acepta Deployment Packages vía LCS\n\n// Production:\n// → El entorno en vivo del cliente\n// → Cambios solo via deployment packages aprobados desde UAT\n// → Microsoft gestiona la infraestructura\n\n// Comparison: on-premises vs cloud\n// Cloud: Microsoft maneja infraestructura, updates automáticos\n// On-premises: cliente controla infraestructura, updates manuales',
    },
    {
      type: 'text',
      content: 'Electronic Reporting (ER) es el framework de D365 F&O para generar documentos de salida (facturas, declaraciones) en formatos configurables sin código X++. Los formatos soportados incluyen XML, JSON, Microsoft Word (.docx), texto delimitado y Excel OOXML. OPENXML y formatos binarios Excel (.xls) NO están soportados por ER.',
    },
    {
      type: 'warning',
      content: 'Electronic Reporting NO soporta OPENXML ni Excel binario (.xls). Los formatos soportados son: XML, JSON, Microsoft Word document, texto delimitado y Excel OOXML (.xlsx). Si ves OPENXML en las opciones del examen, es INCORRECTO para Electronic Reporting.',
    },
    {
      type: 'example',
      content: 'Escenario de Deployment packages del examen:\n\n"Developer hace cambios, los check-in en Azure DevOps. Se debe desplegar al entorno SAT (Standard Acceptance Test)"\n\nPasos correctos:\n1. Azure DevOps: queue a build del branch correspondiente\n2. El build pipeline genera el deployment package\n3. El package se sube al LCS Asset Library\n4. En LCS: entorno SAT → Maintain → Apply Updates\n5. Seleccionar el package del Asset Library\n6. Aplicar el package (demora ~30 min en SAT)\n\nNOTA: Para entornos Tier-1 (Dev), también es válido usar VS → Create Deployment Package',
    },
  ],
  quiz: [
    {
      id: 'd5-l03-q01',
      question: 'Un usuario recibe un error al guardar un documento de electronic reporting. Necesitas verificar que el formato soporta ER. ¿Cuáles tres formatos son válidos para Electronic Reporting?',
      options: ['OPENXML', 'XML', 'JSON', 'Microsoft Word document'],
      correctIndex: 1,
      explanation: 'Electronic Reporting soporta XML, JSON y Microsoft Word. OPENXML no es un formato soportado por el framework ER de D365 F&O.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l03-q02',
      question: 'En LCS, ¿qué herramienta usas para diagnosticar performance en un entorno UAT y en un entorno de Build?',
      options: [
        'Trace Parser — disponible en todos los entornos',
        'Performance Timer — exclusivo para UAT',
        'SQL Insights (SQL Profiler) — disponible en UAT y Build, no en Production directamente',
        'LCS Environment Monitoring — solo en Producción',
      ],
      correctIndex: 2,
      explanation: 'SQL Insights/Profiler está disponible en entornos UAT y Build. LCS Environment Monitoring está disponible en UAT y Producción. Trace Parser funciona en todos los entornos.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l03-q03',
      question: 'Necesitas monitorear performance para un cliente. ¿Qué herramienta LCS usas para el entorno UAT?',
      options: [
        'LCS Environment Monitoring — disponible solo en Producción',
        'LCS Environment Monitoring — disponible en UAT y Producción',
        'SQL Profiler — disponible solo en Development',
        'Azure Monitor — para todos los entornos D365',
      ],
      correctIndex: 1,
      explanation: 'LCS Environment Monitoring está disponible en entornos UAT (User Acceptance Testing) y Producción. No está disponible en Developer/Cloud-hosted environments.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l03-q04',
      question: 'Un developer hace check-in de código en Azure DevOps. Debes desplegar los cambios al entorno Standard Acceptance Test. ¿Cuál es el primer paso?',
      options: [
        'Subir el código fuente directamente al entorno UAT',
        'Hacer build del código en el pipeline de Azure DevOps',
        'Exportar el proyecto como .axpp y aplicarlo en UAT',
        'Crear un snapshot del entorno Dev y restaurarlo en UAT',
      ],
      correctIndex: 1,
      explanation: 'El primer paso es hacer build en el pipeline de DevOps para generar el deployment package. Luego el package se sube al Asset Library y se aplica en LCS.',
      difficulty: 'easy',
    },
    {
      id: 'd5-l03-q05',
      question: '¿Cuál es la diferencia entre un entorno Tier-1 y un entorno Tier-2+ en D365 F&O?',
      options: [
        'Tier-1 es producción; Tier-2 es desarrollo',
        'Tier-1 (Cloud-hosted) tiene Visual Studio instalado; Tier-2+ (UAT/Pre-prod) es multi-caja sin Visual Studio',
        'No hay diferencia técnica, solo de nomenclatura',
        'Tier-2 tiene más capacidad de cómputo que Tier-1',
      ],
      correctIndex: 1,
      explanation: 'Tier-1 (Developer/Cloud-hosted) = VM única con Visual Studio para desarrollo. Tier-2+ = entornos multi-caja sin VS, para UAT y pre-producción. Solo se pueden aplicar deployment packages.',
      difficulty: 'easy',
    },
    {
      id: 'd5-l03-q06',
      question: 'Una compañía necesita desplegar una solución de terceros (deployable package) para procesamiento de tarjetas de crédito. ¿Qué hace el developer para instalarlo?',
      options: [
        'Instalar el .exe del proveedor directamente en el servidor de producción',
        'Subir el deployable package al LCS Asset Library y aplicarlo desde LCS',
        'Copiar los archivos DLL manualmente al directorio de la aplicación',
        'Usar el Package manager de NuGet para instalar la dependencia',
      ],
      correctIndex: 1,
      explanation: 'Toda instalación de soluciones en D365 F&O cloud se hace vía LCS: subir el deployable package al Asset Library y aplicarlo desde el panel de Maintain del entorno.',
      difficulty: 'easy',
    },
    {
      id: 'd5-l03-q07',
      question: 'Para Electronic Reporting, ¿cuáles son formatos de salida válidos?',
      options: [
        'OPENXML, XML, CSV, JSON',
        'XML, JSON, Microsoft Word (.docx), Excel OOXML (.xlsx)',
        'Excel binary (.xls), XML, PDF',
        'Solo XML y JSON son soportados',
      ],
      correctIndex: 1,
      explanation: 'ER soporta: XML, JSON, Microsoft Word (.docx), texto delimitado y Excel OOXML (.xlsx). NO soporta OPENXML, Excel binario (.xls) ni PDF directamente.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l03-q08',
      question: '¿Qué tipo de entorno acepta deployment packages aplicados via LCS Y también acepta importación de proyectos .axpp?',
      options: [
        'Solo los entornos UAT/Tier-2+',
        'Solo los entornos de Producción',
        'Los entornos Cloud-hosted (Tier-1/Developer) con Visual Studio instalado',
        'Todos los entornos sin excepción',
      ],
      correctIndex: 2,
      explanation: 'Los entornos Cloud-hosted (Tier-1) tienen Visual Studio instalado, por lo que aceptan tanto deployment packages via LCS como importación directa de proyectos .axpp.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
