import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd3-lesson-01',
  domainId: 'd3',
  title: 'Tablas, EDTs y Enumeraciones',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'Los elementos AOT de datos son la base del modelo de D365 F&O. Las tablas almacenan datos en SQL Server, los Extended Data Types (EDTs) definen tipos reutilizables con propiedades compartidas, y las enumeraciones (enums) definen listas de valores fijos. En el modelo de extensibilidad, ninguno de estos elementos se modifica directamente — se extienden.',
    },
    {
      type: 'tip',
      content: 'Una extensión de tabla (table extension) es un objeto AOT separado que vive en tu modelo y agrega campos o modifica propiedades permitidas de la tabla base. Nunca modifica la tabla original. Nombre convención: NombreTabla.NombreModelo (ej: CustTable.MyExtension).',
    },
    {
      type: 'text',
      content: 'Propiedades que SÍ puedes modificar en una extensión de tabla:\n• Created By, Created Date Time\n• Modified By, Modified Date Time\n• Country Region Codes\n• Preview Part Ref, Form Ref\n\nPropiedades que NO puedes modificar (están en la tabla base):\n• Primary index, Clustered index\n• Table group, Configuration key\n• Cache lookup, Save data per company',
    },
    {
      type: 'code',
      content: '// EDT Extension — solo puedes AUMENTAR el tamaño, nunca disminuirlo\n// Solo puedes modificar EDTs raíz (root), no los derivados\n\n// Ejemplo: extender WeightBase para 6 decimales de precisión\n// 1. AOT → Data Types → Extended Data Types → WeightBase\n// 2. Clic derecho → Create Extension → en tu modelo\n// 3. Modifica: DecimalPlaces = 6, Label = "Weight (high precision)"\n\n// Propiedades modificables en una EDT Extension:\n// - Label\n// - String size (solo aumentar)\n// - Form help\n// No: Alignment, IsExtensible, Extends',
    },
    {
      type: 'warning',
      content: 'Para extender una enumeración base (base enum), NO uses overlayering. El método correcto es: crear una extensión de la enumeración en tu modelo y agregar los nuevos valores. En el código que valida la enumeración, usa un post-handler que compare por valor de enumeración (no por integer), ya que los valores enteros pueden cambiar.',
    },
    {
      type: 'text',
      content: 'El OnDelete en relaciones de tabla define el comportamiento al eliminar un registro padre:\n• Cascade — elimina automáticamente los registros hijo\n• Restricted — impide eliminar el padre si existen hijos\n• CascadeRestricted — híbrido\n• None — no aplica ninguna acción automática\n\nLa propiedad OnDelete se configura en la relación de la tabla HIJO, no en la tabla padre.',
    },
    {
      type: 'example',
      content: 'Escenario: EmplTable (padre) → EmplBankAccount (hijo)\nRequerimiento: Al eliminar un empleado, eliminar automáticamente su cuenta bancaria.\nSolución: En EmplBankAccount, en la relación con EmplTable → OnDelete = Cascade\n\nRequerimiento inverso: No poder eliminar el empleado si tiene cuentas bancarias.\nSolución: En EmplBankAccount → OnDelete = Restricted',
    },
  ],
  quiz: [
    {
      id: 'd3-l01-q01',
      question: 'Tienes una enumeración truckStatus. Necesitas extenderla con los valores Quarantine e InTransit y modificar el código de validación del switch. Solución: Agregar un post-handler que valide usando el valor de enumeración (enumeration value). ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 0,
      explanation: 'Usar el valor de enumeración (enum member) en un post-handler es la forma correcta de extender validación de switch sin overlayering.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q02',
      question: 'Tienes una enumeración truckStatus. Solución: Agregar un post-handler que valide usando el valor entero (integer value) de la enumeración. ¿Cumple el objetivo?',
      options: ['Sí', 'No'],
      correctIndex: 1,
      explanation: 'Los valores enteros de una enumeración pueden cambiar. El enfoque correcto es usar el valor de enumeración (enum member), no su representación entera.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q03',
      question: 'Necesitas almacenar pesos con hasta 4 decimales de precisión usando un EDT estándar. ¿Cuál EDT debes extender?',
      options: ['Weight', 'MarkupValue', 'WeightBase', 'AmountMST'],
      correctIndex: 2,
      explanation: 'Weight solo soporta 2 decimales por defecto. Extendiendo WeightBase puedes configurar hasta 6 decimales de precisión.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q04',
      question: '¿Cuál propiedad NO puedes modificar en una extensión de tabla?',
      options: ['Created By', 'Modified Date Time', 'Country Region Codes', 'Clustered index'],
      correctIndex: 3,
      explanation: 'El índice clustered está definido en la tabla base y no puede modificarse vía extensión. Solo puedes modificar: CreatedBy, CreatedDateTime, ModifiedBy, ModifiedDateTime, Country Region Codes, Preview Part Ref, Form Ref.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q05',
      question: 'Al crear una extensión de EDT, ¿qué operación con String Size está permitida?',
      options: [
        'Solo disminuir el tamaño para optimizar almacenamiento',
        'Solo aumentar el tamaño respecto al EDT base',
        'Aumentar o disminuir libremente',
        'No se puede modificar String Size en extensiones de EDT',
      ],
      correctIndex: 1,
      explanation: 'En una extensión de EDT, String size solo puede aumentarse. Nunca puede disminuirse para preservar datos existentes.',
      difficulty: 'easy',
    },
    {
      id: 'd3-l01-q06',
      question: 'Cuando se elimina un empleado de EmplTable, debes eliminar automáticamente sus registros en EmplBankAccount. ¿Qué OnDelete debes configurar en la relación de EmplBankAccount?',
      options: ['None', 'Cascade', 'Restricted', 'CascadeRestricted'],
      correctIndex: 1,
      explanation: 'OnDelete = Cascade en la tabla hijo hace que sus registros se eliminen automáticamente cuando se elimina el padre.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q07',
      question: 'Necesitas asegurarte de que los registros de Table1 no puedan eliminarse si Table2 tiene registros relacionados. ¿Qué valor de OnDelete usas?',
      options: ['None', 'Cascade', 'Cascade + Restricted', 'Restricted'],
      correctIndex: 3,
      explanation: 'Restricted evita la eliminación del registro padre cuando existen registros hijo. El sistema muestra una advertencia antes de permitir la operación.',
      difficulty: 'medium',
    },
    {
      id: 'd3-l01-q08',
      question: 'Tienes EDTs: AccountBase (raíz) y AccountId (deriva de AccountBase). ¿Cuál operación es posible mediante extensión?',
      options: [
        'Crear extensión de AccountBase y disminuir el field size',
        'Crear extensión de AccountId y aumentar el field size',
        'Crear EDT derivado de AccountId y disminuir el field size',
        'Crear extensión de AccountBase y modificar la propiedad Form Help',
      ],
      correctIndex: 3,
      explanation: 'Form Help es una de las propiedades modificables via extensión. No puedes disminuir el tamaño, ni modificar un EDT derivado (AccountId) directamente.',
      difficulty: 'hard',
    },
  ],
}

export default lesson
