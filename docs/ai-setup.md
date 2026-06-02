# NoteFlow — Configuración de herramientas de IA

## Objetivo de este documento

Registra qué configuración se ha aplicado a cada herramienta de IA usada durante el desarrollo, con qué criterio y qué se espera conseguir con ella. El objetivo es que la IA conozca el proyecto desde el principio y no genere código que contradiga las decisiones de arquitectura.

---

## Stack del proyecto

```
Framework:        React Native + Expo (SDK 52+)
Lenguaje:         TypeScript (strict mode)
Navegación:       Expo Router v3 (file-based)
UI Library:       React Native Paper (Material Design 3)
Estado global:    Zustand con middleware persist
Persistencia:     AsyncStorage
Listas:           @shopify/flash-list
Validación:       Zod
Feedback táctil:  expo-haptics
```

---

## Convenciones de código

| Elemento | Convención |
|----------|------------|
| Componentes | PascalCase (`NoteCard.tsx`) |
| Hooks | camelCase con prefijo `use` (`useNotesStore.ts`) |
| Tipos e interfaces | PascalCase en `types/index.ts` |
| Constantes de tema | camelCase en `constants/theme.ts` |
| Rutas de Expo Router | kebab-case (`nueva-nota.tsx`) |
| Strings de texto visible | En español |
| Comentarios de código | En inglés |

---

## Estructura de carpetas

```
noteflow/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigator
│   │   ├── notas/
│   │   │   ├── index.tsx        # Lista de notas
│   │   │   └── [id].tsx         # Detalle de nota
│   │   ├── checklists/
│   │   │   ├── index.tsx
│   │   │   └── [id].tsx
│   │   └── ideas/
│   │       ├── index.tsx
│   │       └── [id].tsx
│   ├── nueva-nota.tsx            # Modal de creación
│   └── _layout.tsx              # Root layout con providers
├── components/
│   ├── items/
│   │   ├── NoteCard.tsx
│   │   ├── ChecklistCard.tsx
│   │   └── IdeaCard.tsx
│   └── ui/                      # Componentes reutilizables propios
├── store/
│   └── notesStore.ts
├── types/
│   └── index.ts
├── constants/
│   └── theme.ts
└── docs/
```

---

## Restricciones de arquitectura

Estas restricciones deben respetarse siempre. Si una solución las viola, debe descartarse:

1. **No usar Context API para estado global** — solo Zustand.
2. **No usar FlatList** — solo FlashList para todas las listas.
3. **No usar `any` en TypeScript** — usar tipos estrictos o `unknown`.
4. **No mezclar lógica de negocio en componentes UI** — la lógica va en el store o en hooks.
5. **No hardcodear colores** — siempre usar tokens de `constants/theme.ts` o el tema de React Native Paper.
6. **No usar `StyleSheet.create` con valores literales** — referenciar siempre el tema.
7. **El tema lo elige el usuario manualmente** — guardar la preferencia en el store de Zustand (campo `theme: 'light' | 'dark'`) y persistirla con AsyncStorage. No usar `useColorScheme` como fuente de verdad, solo como valor inicial sugerido en el primer arranque.

---

## Cursor — `.cursorrules`

Archivo creado en la raíz del proyecto con el siguiente contenido:

```
# NoteFlow — Cursor Rules

## Project context
React Native app for personal note-taking. Three content types: text notes, checklists, and tagged ideas. Target: adult personal use (home, daily life).

## Stack
- React Native + Expo SDK 52
- TypeScript (strict)
- Expo Router v3 (file-based routing)
- React Native Paper (Material Design 3)
- Zustand + persist middleware
- AsyncStorage
- @shopify/flash-list
- Zod for form validation
- expo-haptics

## Code style
- Functional components only, no class components
- Custom hooks for reusable logic
- Types in types/index.ts, never inline in components
- No `any`, use strict types or generics
- Prefer named exports over default exports (except Expo Router screens)

## Architecture constraints
- State management: Zustand only, no Context API for global state
- Lists: FlashList only, never FlatList
- Colors: always from constants/theme.ts or Paper theme, never hardcoded
- Business logic: belongs in store or custom hooks, not in UI components
- Dark/light theme: user chooses manually; preference stored in Zustand (field `theme: 'light' | 'dark'`) and persisted via AsyncStorage; useColorScheme used only as initial default on first launch

## Naming
- Components: PascalCase
- Hooks: camelCase with `use` prefix
- Files: PascalCase for components, camelCase for hooks/utils
- Routes: kebab-case (Expo Router convention)
- Visible strings: Spanish
- Code comments: English

## Do not suggest
- Class components
- FlatList
- Context API for global state
- Hardcoded color values
- `any` type
- redux, mobx, jotai (Zustand is the choice)
```

---

## Claude — Prompt de sistema persistente

Configurado en Claude.ai → Preferencias de usuario con el siguiente contenido:

```
Proyecto activo: NoteFlow
Stack: React Native + Expo SDK 52, TypeScript strict, Expo Router v3,
React Native Paper, Zustand, AsyncStorage, FlashList, Zod, expo-haptics.

Convenciones:
- Functional components, named exports (excepto screens de Expo Router)
- Tipos en types/index.ts
- Estado global solo en Zustand
- Listas solo con FlashList
- Colores siempre desde constants/theme.ts o el tema de Paper
- Strings visibles en español, comentarios en inglés

Restricciones absolutas: no FlatList, no Context API para estado global,
no any, no colores hardcodeados, no lógica de negocio en componentes UI.
Tema oscuro/claro: el usuario lo elige manualmente. La preferencia se guarda
en Zustand como `theme: 'light' | 'dark'` y se persiste en AsyncStorage.
useColorScheme solo se usa como valor inicial en el primer arranque.
```

---

## Por qué estas configuraciones

**Cursor rules:** Cursor trabaja con el contexto de archivos abiertos. Sin `.cursorrules`, genera código genérico que puede contradecir decisiones ya tomadas (usar FlatList, hardcodear colores, etc.). El archivo le da contexto permanente independiente de qué archivos tenga abiertos.

**Claude system prompt:** Claude no recuerda conversaciones anteriores por defecto. El prompt de sistema asegura que cualquier consulta nueva parte del mismo contexto técnico sin tener que repetirlo. Es especialmente útil para decisiones de arquitectura donde una respuesta "correcta en general" puede ser incorrecta para este proyecto específico.

**Principio común:** Ambas herramientas deben conocer las *restricciones*, no solo el stack. Saber que usas Zustand no es suficiente — la IA debe saber que *no debe sugerir Context API*, no solo que Zustand está instalado.
