# NoteFlow 📝

App móvil de notas personales construida con React Native y Expo.

## ¿Qué es NoteFlow?

NoteFlow es una app para capturar y organizar tres tipos de contenido:

- **Notas** — texto libre con título y cuerpo
- **Tareas** — checklists con progreso visual
- **Ideas** — notas rápidas con color y etiquetas

## Gestión del proyecto

Tablero Trello: [https://trello.com/b/qCICMDzx/noteflow](https://trello.com/b/qCICMDzx/noteflow)

## Stack

- React Native + Expo SDK 56
- TypeScript
- Expo Router v3 (navegación basada en archivos)
- React Native Paper (Material Design 3)
- Zustand (estado global)
- AsyncStorage (persistencia local)
- FlashList (listas de alto rendimiento)
- Zod (validación de formularios)

## Funcionalidades

- Crear, ver y eliminar los tres tipos de notas
- Búsqueda en tiempo real en cada sección
- Tema claro/oscuro manual persistido entre sesiones
- Feedback táctil al completar tareas
- Datos guardados localmente en el dispositivo

## Estructura del proyecto

noteflow/
├── app/                    # Rutas (Expo Router)
│   ├── (tabs)/             # Navegación por pestañas
│   │   ├── notas/          # Pantallas de notas
│   │   ├── checklists/     # Pantallas de tareas
│   │   └── ideas/          # Pantallas de ideas
│   ├── ajustes.tsx         # Pantalla de ajustes
│   └── nueva-nota.tsx      # Modal de creación
├── store/                  # Estado global (Zustand)
├── types/                  # Interfaces TypeScript
├── constants/              # Tokens de diseño
└── docs/                   # Documentación del proyecto

## Documentación

- [Definición de la idea](docs/idea.md)
- [Configuración de IA](docs/ai-setup.md)
- [Teoría de React Native](docs/react-native-teoria.md)
- [Gestión del proyecto](docs/project-management.md)

## Instalación

```bash
git clone https://github.com/joshepmozo-cell/noteflow.git
cd noteflow
npm install --legacy-peer-deps
npx expo start
```

Escanea el QR con Expo Go para ver la app en tu móvil.