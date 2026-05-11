import type { Lesson } from '@/types'

const lesson: Lesson = {
  id: 'd4-lesson-01',
  domainId: 'd4',
  title: 'X++ Fundamentos y Acceso a Datos',
  order: 1,
  xpReward: 10,
  estimatedMinutes: 10,
  content: [
    {
      type: 'text',
      content: 'X++ es el lenguaje de programación orientado a objetos de D365 F&O. Es una extensión de C# con capacidades de SQL embebido (embedded SQL) para acceso a datos directo. El acceso a tablas se hace mediante table buffers (variables del tipo de la tabla) y sentencias select, insert_recordset, update_recordset y delete_from.',
    },
    {
      type: 'tip',
      content: 'X++ es tipado estáticamente. La palabra clave var infiere el tipo del valor asignado — una vez asignado, el tipo no cambia. No puedes hacer: var x = today(); x = "texto"; porque x se infiere como Date. Las operaciones ternarias también deben retornar el mismo tipo en ambas ramas.',
    },
    {
      type: 'code',
      content: '// Embedded SQL en X++ — ejemplos:\nCustTable custTable;\n\n// Select simple\nselect firstonly custTable where custTable.AccountNum == "US-001";\n\n// Select con ordenamiento (índice clustered)\nwhile select custTable order by custTable.AccountNum asc { ... }\n\n// Update en set (1 statement para N registros)\nupdate_recordset custTable\n    setting DeliveryMode = "Air"\n    where custTable.CustGroup == "International";\n\n// Concurrencia\nselect firstonly optimisticLock custTable where ...;\nselect firstonly pessimisticLock custTable where ...;\nselect firstonly forupdate custTable where ...;',
    },
    {
      type: 'text',
      content: 'Modelos de concurrencia en D365 F&O:\n• Optimistic Concurrency Control (OCC) — bloquea el registro solo durante la actualización efectiva. Menor duración del lock, menos recursos. Si hay conflicto al actualizar, lanza una excepción optimistic.\n• Pessimistic Concurrency Control (PCC) — bloquea el registro desde la selección (forupdate/pessimisticLock). Garantiza exclusividad desde el inicio. Mayor duración del lock.',
    },
    {
      type: 'warning',
      content: 'Para actualizar 2 millones de registros, NUNCA hagas un while-select + update individual. Usa update_recordset para operaciones set-based que son procesadas por SQL directamente. Una sentencia update_recordset actualiza todos los registros que cumplen la condición en una sola operación SQL.',
    },
    {
      type: 'example',
      content: 'Atributos importantes en X++:\n\n[SysObsoleteAttribute("Usa el método newMethod() en su lugar", true)]\npublic void oldMethod() { ... }\n// true = falla compilación, false = solo warning\n\n// Info statement — formas válidas de mostrar un entero:\ninfo(int2Str(totalSales));\ninfo(any2Str(totalSales));\ninfo(strFmt("%1", totalSales));\n// No válido: info(totalSales); — requiere conversión a str',
    },
  ],
  quiz: [
    {
      id: 'd4-l01-q01',
      question: 'Necesitas marcar una clase para que la compilación falle si se llama a un método específico. ¿Qué atributo usas?',
      options: ['SysObsoleteAttribute', 'getAttributes', 'SysEntryPointAttribute', 'SysAttribute'],
      correctIndex: 0,
      explanation: 'SysObsoleteAttribute con el segundo parámetro en true causa un error de compilación cuando se llama al método marcado.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l01-q02',
      question: '¿Cuáles son tres ventajas de performance del Optimistic Concurrency Control sobre el Pessimistic?',
      options: [
        'El mismo registro no puede ser seleccionado para update por dos procesos',
        'Los registros se bloquean al ser recuperados de la base de datos',
        'Los registros se bloquean por menos tiempo',
        'Se usan menos recursos para mantener locks durante updates',
      ],
      correctIndex: 2,
      explanation: 'OCC bloquea solo durante la actualización efectiva: menor tiempo de lock, menos recursos, y los registros permanecen disponibles para lectura mientras no se actualizan.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l01-q03',
      question: 'Dos procesos intentan actualizar el mismo registro de cliente al mismo tiempo. Necesitas resolver el problema forzando un modelo de concurrencia específico. ¿Qué Select usas?',
      options: [
        'select firstonly optimisticLock custTable where custTable.AccountNum == "000001"',
        'select firstonly forupdate CustTable where CustTable.AccountNum == "000001"',
        'select firstonly pessimisticLock custTable where CustTable.AccountNum == "000001"',
        'select firstonly firstFast custTable where custTable.AccountNum == "000001"',
      ],
      correctIndex: 2,
      explanation: 'pessimisticLock fuerza el lock pesimista a nivel de sentencia, sobreescribiendo el ConcurrencyModel de la tabla para ese select.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l01-q04',
      question: 'Tienes 2 millones de clientes en el grupo "International". Debes actualizar su DeliveryMode a "Air". ¿Cuál sentencia usas?',
      options: [
        'while select custTable → if group == International → custTable.update()',
        'update_recordset custTable setting DeliveryMode = "Air" where custTable.CustGroup == "International"',
        'SELECT UPDATE CustTable SET DeliveryMode WHERE CustGroup',
        'forEachCustomer → custTable.DeliveryMode = "Air" → ttscommit',
      ],
      correctIndex: 1,
      explanation: 'update_recordset es la sentencia set-based de X++ para actualizar múltiples registros en una sola operación SQL, sin un loop registro por registro.',
      difficulty: 'medium',
    },
    {
      id: 'd4-l01-q05',
      question: '¿Cuáles dos sentencias de X++ con Boolean compilarán sin errores?',
      options: [
        'boolean exprValue; exprValue = (8*6 == 48) ? 1:0; — y — boolean exprValue; exprValue = (8*6 == 48);',
        'boolean exprValue = (8*6 == "48") ? false:true; — y — boolean exprValue = (8*6 == "4") ? Yes:No;',
        'var boolVal = (8*6 == 48) ? "true" : "false"; — y — boolean x = null;',
        'boolean exprValue = 1; — y — boolean exprValue = "Yes";',
      ],
      correctIndex: 0,
      explanation: 'boolean puede asignarse desde ternario que retorna 1/0 o desde una comparación directa. Comparar integer con string es un error de tipo.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l01-q06',
      question: 'Un desarrollador usa la variable tipo var. ¿Qué sentencia pasará la validación del code review?',
      options: [
        'var var1 = systemDateGet(); var1 = var1 ? today() : "No today";',
        'var var1 = true ? 10 : "10"',
        'var var1 = true; var1 = true ? 10 : false;',
        'var var1 = (var1 >= false) ? true : 10;',
      ],
      correctIndex: 0,
      explanation: 'var infiere Date de systemDateGet(). El ternario retorna today() (Date) o "No today" (str). X++ permite esto con conversión implícita Date → str. Las otras opciones mezclan tipos incompatibles.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l01-q07',
      question: '¿Cuál sentencia X++ selecciona todos los registros de FMVehicle ordenados ascendentemente por VehicleId usando el índice clustered?',
      options: [
        'while select FMVehicle order by VehicleId desc',
        'select FMVehicle index hint VehicleIdIdx order by VehicleId asc',
        'while select FMVehicle index VehicleIdIdx order by VehicleId asc',
        'select all FMVehicle sort by VehicleId',
      ],
      correctIndex: 2,
      explanation: 'La cláusula index hint especifica el índice a usar y order by asc garantiza el ordenamiento ascendente. while select itera todos los registros.',
      difficulty: 'hard',
    },
    {
      id: 'd4-l01-q08',
      question: 'En X++, ¿cuáles tres formas son válidas para mostrar el valor de un entero totalSales en un info()?',
      options: [
        'info(totalSales) — directo sin conversión',
        'info(int2Str(totalSales)) — convierte int a str',
        'info(any2Str(totalSales)) — convierte anytype a str',
        'info(strFmt("%1", totalSales)) — usa format string',
      ],
      correctIndex: 1,
      explanation: 'int2Str(), any2Str() y strFmt() son las tres formas válidas para convertir un entero a string en X++. info() requiere un parámetro str, no int.',
      difficulty: 'medium',
    },
  ],
}

export default lesson
