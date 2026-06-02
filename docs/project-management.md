# Gestión del proyecto — NoteFlow

## Tablero Trello

[https://trello.com/b/qCICMDzx/noteflow](https://trello.com/b/qCICMDzx/noteflow)

## Metodología

NoteFlow se desarrolló siguiendo un flujo de trabajo basado en Kanban, con un tablero en Trello que permitió visualizar el estado de cada funcionalidad en todo momento.

### Columnas del tablero

| Columna | Descripción |
|---------|-------------|
| **Pendientes** | Funcionalidades identificadas pero no priorizadas |
| **Todo** | Listas para desarrollar en el sprint actual |
| **En Progreso** | En desarrollo activo |
| **Revisar** | Completadas, pendientes de prueba en dispositivo |
| **Hecho** | Probadas y funcionando correctamente |

## Flujo de trabajo

1. Cada funcionalidad del proyecto se añadió como tarjeta en **Pendientes**
2. Al empezar a trabajar en ella se movió a **En Progreso**
3. Una vez implementada se movió a **Revisar** y se probó en Expo Go
4. Si funcionaba correctamente se movió a **Hecho**

## Funcionalidades y estado

| Funcionalidad | Estado |
|---------------|--------|
| Setup Expo + dependencias | ✅ Hecho |
| Tipos TypeScript | ✅ Hecho |
| Store Zustand + persistencia | ✅ Hecho |
| Navegación Expo Router | ✅ Hecho |
| Pantallas de lista (Notas, Tareas, Ideas) | ✅ Hecho |
| Formulario de creación con Zod | ✅ Hecho |
| Pantallas de detalle + haptics | ✅ Hecho |
| Búsqueda en tiempo real | ✅ Hecho |
| Tema claro/oscuro manual | ✅ Hecho |
| Documentación + README | ✅ Hecho |
| Animaciones con Reanimated | 🔲 Pendiente |
| Archivar notas | 🔲 Pendiente |
| Notificaciones | 🔲 Pendiente |

## Herramientas usadas

- **Trello** — gestión de tareas
- **GitHub** — control de versiones: [https://github.com/joshepmozo-cell/noteflow](https://github.com/joshepmozo-cell/noteflow)
- **VS Code** — editor de código
- **Expo Go** — pruebas en dispositivo real
- **Claude** — asistencia en desarrollo y documentación