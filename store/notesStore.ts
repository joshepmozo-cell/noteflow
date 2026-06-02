import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note, ChecklistNote, IdeaNote, ThemeMode } from '../types';

// ─── Tipos del store ──────────────────────────────────────────────────────────

interface NotesStore {
  // Datos
  notes: Note[];
  checklists: ChecklistNote[];
  ideas: IdeaNote[];

  // Tema
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;

  // Hidratación
  _hasHydrated: boolean;
  setHydrated: (value: boolean) => void;

  // Acciones de notas
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;

  // Acciones de checklists
  addChecklist: (checklist: ChecklistNote) => void;
  deleteChecklist: (id: string) => void;
  toggleChecklistItem: (checklistId: string, itemId: string) => void;

  // Acciones de ideas
  addIdea: (idea: IdeaNote) => void;
  deleteIdea: (id: string) => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useNotesStore = create<NotesStore>()(
  persist(
    (set) => ({
      // Estado inicial
      notes: [],
      checklists: [],
      ideas: [],
      theme: 'light',
      _hasHydrated: false,

      // Tema
      setTheme: (theme) => set({ theme }),
      setHydrated: (value) => set({ _hasHydrated: value }),

      // Notas
      addNote: (note) =>
        set((state) => ({ notes: [note, ...state.notes] })),
      deleteNote: (id) =>
        set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),
      updateNote: (id, updates) =>
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id ? { ...n, ...updates, updatedAt: new Date() } : n
          ),
        })),

      // Checklists
      addChecklist: (checklist) =>
        set((state) => ({ checklists: [checklist, ...state.checklists] })),
      deleteChecklist: (id) =>
        set((state) => ({
          checklists: state.checklists.filter((c) => c.id !== id),
        })),
      toggleChecklistItem: (checklistId, itemId) =>
        set((state) => ({
          checklists: state.checklists.map((c) =>
            c.id !== checklistId
              ? c
              : {
                  ...c,
                  items: c.items.map((i) =>
                    i.id === itemId ? { ...i, isCompleted: !i.isCompleted } : i
                  ),
                }
          ),
        })),

      // Ideas
      addIdea: (idea) =>
        set((state) => ({ ideas: [idea, ...state.ideas] })),
      deleteIdea: (id) =>
        set((state) => ({ ideas: state.ideas.filter((i) => i.id !== id) })),
    }),
    {
      name: 'noteflow-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);