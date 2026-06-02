// ─── Base ───────────────────────────────────────────────────────────────────
// Es la "plantilla común" de todas las notas. 
// Todo tipo de nota tendrá siempre un id, título y fechas. 
// Se define una vez aquí y los demás tipos la heredan con extends — así no repites estos campos en cada tipo.
export interface BaseNote {
  id: string;
  title: string;
  createdAt: Date; // La fecha y hora exacta en que se creó la nota
  updatedAt: Date; // La fecha y hora de la última modificación. 
}

// ─── Note types ─────────────────────────────────────────────────────────────
// Una nota de texto simple. 
// Hereda los 4 campos de BaseNote y añade solo content — el cuerpo de texto.
export interface Note extends BaseNote {
  content: string;
}
// Una checklist. Cada tarea individual es un ChecklistItem con su texto y si está completada.
// La nota agrupa un array de esos items.
export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface ChecklistNote extends BaseNote {
  items: ChecklistItem[];
}
// Una idea. 
// Añade etiquetas y un color de fondo para identificación visual rápida.
export interface IdeaNote extends BaseNote {
  tags: string[];
  color: string;
}

// ─── Union type ──────────────────────────────────────────────────────────────
// Dice: "una AnyNote puede ser cualquiera de los tres tipos". 
// Sirve para funciones que trabajan con notas sin importar el tipo — como la búsqueda global o el store.
export type AnyNote = Note | ChecklistNote | IdeaNote;

// ─── Type guards ─────────────────────────────────────────────────────────────
//En tiempo de ejecución TypeScript ya no existe — es JavaScript puro. 
// Esta función permite saber en tiempo real qué tipo concreto tiene una nota. 
// Si el objeto tiene la propiedad items, es una checklist. 
// TypeScript usa esto para autocompletar correctamente dentro del bloque if.
export function isChecklist(note: AnyNote): note is ChecklistNote {
  return 'items' in note;
}

export function isIdea(note: AnyNote): note is IdeaNote {
  return 'tags' in note;
}

// ─── Theme ───────────────────────────────────────────────────────────────────
// Define los dos únicos valores válidos para el tema. 
// Si alguien intenta asignar 'blue' o 'system', TypeScript lanza un error en el editor antes de ejecutar nada.
export type ThemeMode = 'light' | 'dark';