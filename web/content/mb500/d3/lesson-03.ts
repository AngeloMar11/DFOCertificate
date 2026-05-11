import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd3-lesson-03',
  domainId: 'd3',
  title: 'Seguridad, Reportes y Workspaces',
  order: 3,
  xpReward: 10,
  estimatedMinutes: 11,
  content: [
    {
      type: 'text',
      content: 'El modelo de seguridad de D365 F&O es jerárquico: Permisos → Privilegios → Tareas (Duties) → Roles. Los permisos se asignan a entry points (menú, formulario, servicio), los privilegios agrupan permisos relacionados, las tareas agrupan privilegios por función de negocio, y los roles agrupan tareas para un perfil de usuario.',
    },
    {
      type: 'tip',
      content: 'En extensibilidad, NO creas roles o duties nuevos desde cero para modificar seguridad existente. En su lugar, creas extensiones de roles (role extensions) y extensiones de duties (duty extensions) en tu modelo de extensión. Esto preserva la seguridad base y permite que las actualizaciones de Microsoft no rompan tu configuración.',
    },
    {
      type: 'code',
      content: '// Jerarquía de seguridad D365 F&O:\n// Role (Rol)          ← asignado al usuario\n//   └─ Duty (Tarea)   ← agrupación funcional\n//        └─ Privilege (Privilegio) ← agrupación de permisos\n//             └─ Permission (Permiso) ← acceso a entry point\n//                  Entry Point = MenuItem, Form, Service, Report\n\n// Para dar acceso a un reporte:\n// 1. Crear un Privilege\n// 2. Agregar el Output Menu Item del reporte como Entry Point\n// 3. Agregar el Privilege a un Duty Extension\n// 4. Agregar el Duty Extension al Role apropiado',
    },
    {
      type: 'text',
      content: 'Los reportes SSRS (SQL Server Reporting Services) en D365 F&O se componen de:\n• Report Data Provider (RDP) class — extiende SRSReportDataProviderBase, contiene la lógica de negocio\n• Data Contract class — define los parámetros del reporte (DataContractAttribute)\n• Report Design — definición visual del reporte (.rdl)\n• Controller class — controla el ciclo de vida del reporte\n• Output Menu Item — punto de entrada al reporte',
    },
    {
      type: 'warning',
      content: 'Para extender un reporte estándar SSRS, NO lo modifiques directamente. El método recomendado por Microsoft es duplicar el reporte en tu modelo de extensión y modificar la copia. Esto garantiza que las actualizaciones de Microsoft no sobreescriban tus cambios.',
    },
    {
      type: 'text',
      content: 'Los workspaces son áreas de trabajo que concentran información y acciones relacionadas. Para agregar una lista filtrada a un workspace desde un formulario:\n1. Abre el formulario y aplica los filtros deseados\n2. Pestaña Options → Add to workspace\n3. Selecciona el workspace de destino\n\nLos KPIs requieren Aggregate Measurements (medidas como "Total ventas") y Aggregate Dimensions (dimensiones como "Región") para su definición, y se muestran en workspaces.',
    },
    {
      type: 'example',
      content: 'Para crear un KPI de "ventas totales por región":\n1. Crea un Aggregate Measurement (medida): Total Sales\n2. Crea un Aggregate Dimension (dimensión): Region\n3. Define el KPI vinculando la medida y la dimensión\n4. Crea un tile y vincula el KPI al tile\n5. Agrega el tile al workspace\n\nPara Power BI en producción cloud: usa Entity Store (no DirectQuery ni cubes SSAS)',
    },
  ],
  quiz: [
    {
      id: 'd3-l03-q01',
      question: '¿Cuáles son dos formas válidas de configurar seguridad para un reporte de la Lista de Exclusión de Vendors?',
      options: [
        'Crear un privilege, agregar referencia al output menu item, agregar el privilege al role',
        'Crear un security policy y agregar un output menu item al duty extension',
        'Crear un privilege extension y agregar un output menu item al duty extension y al role extension',
        'Crear un privilege y asignarlo al output menu item. Agregar el privilege al duty extension y el duty al role',
      ],
      correctIndex: 0,
      explanation: 'Asignar privilege directamente a un role es una vía válida. También es válido: privilege → duty extension → role. Las opciones B y C tienen pasos incorrectos.',
      difficulty: 'hard',
    },
    {
      id: 'd3-l03-q02',
      question: 'Creas un KPI. ¿Qué debes hacer para que los usuarios lo vean en la interfaz?',
      options: [
        'Agrega el KPI a un formulario existente',
        'Crea un tile y agrega el KPI al tile',
        'Crea un workspace nuevo y agrega el KPI al workspace',
      ],
      correctIndex: 2,
      explanation: 'Los KPIs deben mostrarse en workspaces. El flujo es: KPI → tile → workspace. No se pueden agregar directamente a formularios.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l03-q03',
      question: 'Necesitas crear un KPI de total de ventas por región. ¿Qué dos objetos debes crear?',
      options: [
        'Dimensión para región + Medida para total de ventas',
        'Dimensión para total de ventas + Vista agregada para región',
        'Vista para región + Medida para región',
        'Dimensión para ventas + Dimensión para región',
      ],
      correctIndex: 0,
      explanation: 'Los KPIs usan medidas (aggregate numbers como Total Sales) y dimensiones (slicers como Region). Necesitas una de cada tipo.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l03-q04',
      question: '¿Cómo inicializas un reporte Power BI embebido en un formulario D365 F&O?',
      options: [
        'addReportControl(formGroupControl)',
        'initializeReportControlInternal(powerBIConfiguration, reportparameters, reportControl, showError)',
        'InitializeReportControl(workspaceName, Formgroup)',
        'deployorUpdateReport(powerBIConfiguration, reportName, resourceName)',
      ],
      correctIndex: 1,
      explanation: 'PBIReportHelper.initializeReportControlInternal es el método correcto para embeber un reporte Power BI (.pbix) en un control de grupo de formulario.',
      difficulty: 'hard',
    },
    {
      id: 'd3-l03-q05',
      question: 'Tienes un entorno cloud-based de D365 Finance y necesitas crear reportes Power BI para el negocio. ¿Qué debes usar?',
      options: [
        'Aggregate measurements',
        'DirectQuery',
        'Analysis Cubes (SSAS)',
        'Entity store',
      ],
      correctIndex: 3,
      explanation: 'Entity Store es el almacén de datos operacional de D365 F&O que habilita reportes Power BI en tiempo casi real para entornos cloud.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l03-q06',
      question: 'Necesitas actualizar un reporte SSRS estándar de CashDisc para agregar un campo nuevo. ¿Qué debes hacer?',
      options: [
        'Personalizar el reporte existente CashDisc con overlayering y agregar el campo',
        'Extender el reporte CashDisc en el modelo de extensión y agregar el campo',
        'Duplicar el reporte CashDisc en el modelo de extensión y agregar el campo',
        'Eliminar el reporte CashDisc y crear uno nuevo',
      ],
      correctIndex: 2,
      explanation: 'Microsoft recomienda duplicar el reporte estándar en tu modelo de extensión y modificar la copia. Esto garantiza que las actualizaciones de Microsoft no sobreescriban los cambios.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l03-q07',
      question: 'Un gerente necesita ver un KPI de total de RAFs por hora en un tile de la UI. ¿Qué dos componentes debes crear?',
      options: [
        'Aggregate dimensions y aggregate measurements',
        'Data entity y TempDB table',
        'Aggregate measurements y data entity',
        'TempDB table y aggregate dimensions',
      ],
      correctIndex: 0,
      explanation: 'Los KPIs requieren aggregate measurements (el valor numérico) y aggregate dimensions (la perspectiva de análisis como tiempo o departamento).',
      difficulty: 'medium',
    },
    {
      id: 'd3-l03-q08',
      question: 'En el modelo de seguridad de D365 F&O, ¿cuál es el orden correcto de jerarquía desde lo más específico a lo más general?',
      options: [
        'Role → Duty → Privilege → Permission',
        'Permission → Privilege → Duty → Role',
        'Duty → Role → Privilege → Permission',
        'Privilege → Role → Duty → Permission',
      ],
      correctIndex: 1,
      explanation: 'La jerarquía de seguridad es: Permission (permiso a entry point) → Privilege (agrupa permisos) → Duty (agrupa privilegios) → Role (asignado al usuario).',
      difficulty: 'medium',
    },
  ],
}

export default lesson
