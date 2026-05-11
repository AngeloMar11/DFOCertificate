import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd5-lesson-02',
  domainId: 'd5',
  title: 'Gestión de Datos y Entidades',
  order: 2,
  xpReward: 10,
  estimatedMinutes: 9,
  content: [
    {
      type: 'text',
      content: 'Las Data Entities (entidades de datos) son abstracciones de tablas o vistas que exponen datos del sistema para integraciones externas, importaciones masivas y el Excel add-in. Una entidad puede combinar datos de múltiples tablas en una vista plana. Se configuran en el AOT bajo Data Model → Data Entities.',
    },
    {
      type: 'tip',
      content: 'Propiedades clave de una data entity según su uso:\n• IsPublic = true → expone la entidad a OData/Excel add-in\n• SupportsChangeTracking = true → habilita el rastreo de cambios para BYOD\n• DataManagement → export/import en el workspace de Data Management\n\nDespués de agregar un campo a una entidad, siempre ejecuta: Generate mapping + Validate para asegurar disponibilidad en data transfer.',
    },
    {
      type: 'code',
      content: '// Data Management Workspace — flujo de importación:\n// 1. Ir al workspace Data Management en D365\n// 2. Click en tile Import\n// 3. Especificar nombre del job y categoría\n// 4. Seleccionar Source Data Format (Excel, CSV, XML)\n// 5. Seleccionar target entity\n// 6. Importar el archivo fuente al proyecto\n// 7. Ejecutar el import job\n\n// Para configurar change tracking en BYOD:\n// Entity → Change tracking → options:\n// - Entire entity    → trackea todos los campos\n// - Primary table    → solo la tabla principal\n// - Custom query     → query específico para campos/filtros exactos\n// - Disable          → sin tracking',
    },
    {
      type: 'text',
      content: 'Change Tracking permite a D365 F&O identificar qué registros han cambiado desde la última exportación a BYOD (Bring Your Own Database). Las opciones son:\n• Entire entity — rastrea toda la entidad (simple pero costoso)\n• Primary table — solo la tabla principal de la entidad\n• Custom query — escribe un query personalizado para rastrear campos o condiciones específicas (la más flexible)\n• Disable — sin tracking',
    },
    {
      type: 'warning',
      content: 'Al agregar una nueva columna a una data entity existente en producción, NO es suficiente con agregar el campo — debes regenerar el mapping y validar la entidad. Si no, la columna no aparecerá en la actividad de transferencia de datos y las importaciones/exportaciones ignorarán el campo.',
    },
    {
      type: 'example',
      content: 'Migración de clientes desde sistema legacy:\n\n1. Crear Import project en Data Management workspace\n2. Especificar categoría del proyecto\n3. Seleccionar Source Data Format: Excel\n4. Seleccionar target entity: CustCustomerV3Entity\n5. Importar el archivo Excel al proyecto\n6. Ejecutar el import job\n7. Validar errores en el log del job\n\nPara Excel integration: la entidad debe tener IsPublic = true para que aparezca en el Excel add-in de Office.',
    },
  ],
  quiz: [
    {
      id: 'd5-l02-q01',
      question: 'Creas una BYOD entity con 4 tablas. Necesitas configurar change tracking para campos específicos. ¿Qué opción habilitas?',
      options: ['Custom query', 'Entire entity', 'Entity export', 'Primary table'],
      correctIndex: 0,
      explanation: 'Custom query permite especificar exactamente qué campos y condiciones rastrear, ofreciendo la mayor flexibilidad para change tracking granular.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l02-q02',
      question: 'Necesitas rastrear cambios solo para información de encabezados de ventas (sales headers) usando data entities. ¿Qué opción de change tracking usas?',
      options: ['Enable primary table', 'Disable change tracking', 'Enable entire entity', 'Enable custom query'],
      correctIndex: 3,
      explanation: 'Enable custom query permite escribir un query que apunte específicamente a la tabla de encabezados de ventas, rastreando solo esa información.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l02-q03',
      question: 'Agregas una nueva columna a la entidad VendVendorV2Entity. Para que el campo esté disponible en actividades de transferencia de datos, ¿qué dos acciones realizas?',
      options: [
        'Seleccionar Modify target mapping en Entity list page',
        'Seleccionar Generate mapping en el formulario Mapping details',
        'Seleccionar Entity structure en la página de Entity',
        'Seleccionar Validate en Entity list page',
      ],
      correctIndex: 1,
      explanation: 'Generate mapping actualiza el mapeo de campos de la entidad y Validate confirma que la estructura es correcta. Ambos son necesarios después de agregar un campo.',
      difficulty: 'hard',
    },
    {
      id: 'd5-l02-q04',
      question: 'Necesitas implementar la integración de Excel para el formulario Vendor Exclusion List. ¿Qué dos opciones puedes usar para importar datos?',
      options: [
        'Data entity + Data management import job',
        'Data entity + Entity store',
        'Data entity + Bring your own database (BYOD)',
        'Public data entity + Excel add-in',
      ],
      correctIndex: 3,
      explanation: 'Entity store permite reporting en near real-time. El Excel add-in usa entidades públicas (IsPublic = true) para permitir edición directa desde Excel.',
      difficulty: 'hard',
    },
    {
      id: 'd5-l02-q05',
      question: 'Un desarrollador tiene un entorno cloud-based D365 Finance y necesita acceder a datos para crear reportes Power BI para el negocio. ¿Qué debe usar?',
      options: ['Aggregate measurements', 'DirectQuery', 'Analysis Cubes', 'Entity store'],
      correctIndex: 3,
      explanation: 'Entity Store es el almacén de datos operacional optimizado para Power BI en entornos cloud de D365 Finance, habilitando reportes en near real-time.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l02-q06',
      question: '¿Cuál es la diferencia entre change tracking "Entire entity" y "Custom query"?',
      options: [
        'Son idénticos en comportamiento',
        'Entire entity trackea todos los campos de todas las tablas; Custom query permite especificar campos y condiciones exactas',
        'Custom query es más lento porque usa SQL dinámico',
        'Entire entity solo funciona en entornos sandbox',
      ],
      correctIndex: 1,
      explanation: 'Entire entity rastrea todas las tablas y campos de la entidad (costoso para entidades grandes). Custom query permite granularidad específica: qué tablas, qué campos, qué filtros.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l02-q07',
      question: 'En el Data Management workspace, ¿cuál es el orden correcto para importar datos de clientes desde un sistema legacy?',
      options: [
        'Crear import project → especificar categoría → seleccionar source format → seleccionar entity target → importar archivo',
        'Seleccionar entity → importar archivo → especificar categoría → ejecutar job',
        'Crear mapping → validate entity → import data → crear project',
        'Subir archivo → seleccionar categoría → build project → run import',
      ],
      correctIndex: 0,
      explanation: 'El orden es: crear el proyecto de importación → categoría → formato fuente → entidad destino → importar el archivo fuente. Este es el flujo del Data Management workspace.',
      difficulty: 'medium',
    },
    {
      id: 'd5-l02-q08',
      question: '¿Qué propiedad de una data entity debes habilitar para que sea accesible desde el Excel add-in de Office?',
      options: [
        'SupportsChangeTracking = true',
        'IsPublic = true',
        'DataManagement = enabled',
        'ExcelEnabled = true',
      ],
      correctIndex: 1,
      explanation: 'IsPublic = true expone la entidad a OData y al Excel add-in. Sin esta propiedad, la entidad solo está disponible para importación/exportación en el Data Management workspace.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
