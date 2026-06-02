# NoteFlow — Definición de la idea

## Problema que resuelve

Las apps de notas existentes son demasiado complejas, están orientadas a equipos o mezclan demasiados conceptos en una sola interfaz. El usuario doméstico necesita un lugar limpio donde capturar tres cosas muy distintas: texto libre, listas de tareas cotidianas e ideas sueltas con etiquetas. NoteFlow separa estos tres flujos de forma clara, sin fricción y sin curva de aprendizaje.

## Usuario objetivo

**Perfil:** Persona adulta de uso personal general — lleva su día a día desde el móvil y necesita capturar cosas rápido: lo que tiene que comprar, una idea que se le ocurrió, una nota sobre algo que pasó.

**Contexto de uso diario:**
- Añade items a la lista de la compra mientras desayuna.
- Apunta una idea de regalo que se le ocurrió por la calle.
- Escribe una nota rápida sobre algo que quiere recordar.
- Revisa sus tareas pendientes antes de dormir.

**Lo que más valora:** velocidad de captura, claridad visual y que las cosas estén donde las dejó (persistencia fiable).

---

## Funcionalidades principales — v1

| # | Funcionalidad | Descripción |
|---|---------------|-------------|
| 1 | **Notas de texto** | Crear, editar y eliminar notas con título y cuerpo de texto libre. |
| 2 | **Checklists** | Listas de tareas con items marcables. Progreso visual con barra. |
| 3 | **Ideas con etiquetas** | Notas cortas con color de fondo y etiquetas para clasificar. |
| 4 | **Navegación por pestañas** | Tres secciones separadas (Notas, Tareas, Ideas) accesibles desde la barra inferior. |
| 5 | **Crear nota nueva** | Modal unificado que adapta el formulario según el tipo seleccionado. |
| 6 | **Vista de detalle** | Pantalla individual por nota con opción de editar y eliminar. |
| 7 | **Persistencia local** | Los datos se guardan en el dispositivo con AsyncStorage y sobreviven al cierre de la app. |
| 8 | **Tema claro/oscuro manual** | El usuario elige el tema desde ajustes. La preferencia se persiste entre sesiones. En el primer arranque se usa el tema del sistema como valor inicial. |
| 9 | **Estado vacío** | Cada pestaña muestra un mensaje orientativo cuando no hay contenido. |
| 10 | **Búsqueda** | Filtrado en tiempo real dentro de cada pestaña. |

---

## Funcionalidades opcionales — futuras versiones

- **Archivar en lugar de eliminar** — con pestaña de archivadas recuperable.
- **Notificaciones / recordatorios** — vincular una fecha a una nota o checklist.
- **Sincronización en la nube** — para acceder desde varios dispositivos.
- **Exportar a PDF o texto plano** — para compartir notas fuera de la app.
- **Carpetas o cuadernos** — agrupar notas dentro de cada sección.
- **Imágenes adjuntas** — añadir foto a una nota desde la galería o cámara.
- **Widget en pantalla de inicio** — mostrar últimas notas o tareas pendientes.
- **Animaciones de entrada/salida** — con Reanimated para transiciones más fluidas.
- **Ordenación y filtrado avanzado** — por fecha, etiqueta, color o estado de completado.
