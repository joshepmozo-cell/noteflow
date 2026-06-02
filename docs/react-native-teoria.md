# React Native — Teoría del proyecto NoteFlow

## Índice

1. [React Native vs App Nativa](#1-react-native-vs-app-nativa)
2. [El Metro Bundler](#2-el-metro-bundler)
3. [Expo Go vs Development Build](#3-expo-go-vs-development-build)
4. [Sistemas de diseño](#4-sistemas-de-diseño)
5. [Navegación: Tabs, Stack y Modales](#5-navegación-tabs-stack-y-modales)
6. [Modelado de datos con TypeScript](#6-modelado-de-datos-con-typescript)
7. [Gestión de estado](#7-gestión-de-estado)
8. [Rendimiento en listas](#8-rendimiento-en-listas)

---

## 1. React Native vs App Nativa

### ¿Qué es React Native?

React Native es un framework que permite escribir interfaces móviles en JavaScript/TypeScript usando una sintaxis similar a React, pero **sin generar HTML ni usar un WebView**. En su lugar, cada componente React Native (`<View>`, `<Text>`, `<ScrollView>`) se traduce a un componente nativo real del sistema operativo.

Esto lo diferencia radicalmente de soluciones como Ionic o Capacitor, donde la UI vive dentro de un navegador embebido y simplemente se disfraza de app nativa.

### Cómo funciona la renderización

React Native tiene dos hilos principales que deben comunicarse:

```
┌─────────────────────────┐        ┌─────────────────────────┐
│      JS Thread          │        │      UI Thread (nativo) │
│                         │        │                         │
│  Tu código React        │◄──────►│  Componentes del SO     │
│  Lógica de negocio      │ Bridge │  Animaciones nativas    │
│  Zustand store          │        │  Gestos del sistema     │
└─────────────────────────┘        └─────────────────────────┘
```

El **JS Thread** ejecuta toda la lógica de la aplicación: tu código React, el store de Zustand, las validaciones de Zod, etc.

El **UI Thread** es el hilo nativo del sistema operativo, donde se renderizan realmente los componentes. En iOS serán `UIView`, `UILabel`, etc. En Android serán `View`, `TextView`, etc.

La comunicación entre ambos hilos se hace a través del **Bridge** (arquitectura legacy) o de **JSI** (JavaScript Interface, arquitectura moderna que usa Expo SDK 50+). JSI elimina la serialización JSON del Bridge y permite llamadas síncronas entre JS y el código nativo, lo que mejora significativamente el rendimiento.

### Consecuencia práctica clave

**Si el JS Thread se bloquea, la interfaz se congela.** Esto ocurre cuando ejecutas operaciones pesadas de forma síncrona en el hilo principal: filtros complejos sobre arrays grandes, parseo de JSON masivo, cálculos intensivos, etc.

En NoteFlow esto se mitiga de varias formas:
- FlashList recicla componentes sin bloquear el JS Thread.
- Zustand no provoca re-renders innecesarios.
- Las operaciones de AsyncStorage son siempre asíncronas (`await`).

### React Native vs app nativa pura

| Aspecto | App nativa (Swift/Kotlin) | React Native |
|---------|--------------------------|--------------|
| Lenguaje | Swift / Kotlin | TypeScript |
| UI | Componentes del SO directamente | Componentes RN → SO |
| Rendimiento máximo | ✅ Total | ✅ Muy alto (con JSI) |
| Código compartido iOS/Android | ❌ | ✅ ~90% |
| Acceso a APIs nativas | ✅ Total | ✅ Con módulos nativos |
| Curva de aprendizaje | Alta (dos lenguajes) | Media (JS/TS) |
| Tiempo de desarrollo | Alto | Medio |

Para NoteFlow, React Native es la elección correcta: no necesitamos el rendimiento máximo de una app nativa pura, pero sí queremos una UI fluida con aspecto nativo en iOS y Android desde una sola base de código.

---

## 2. El Metro Bundler

### Qué es Metro

Metro es el bundler de JavaScript diseñado específicamente para React Native. Su función es tomar todos los archivos `.ts`, `.tsx`, imágenes y assets del proyecto, resolver las dependencias entre ellos, y empaquetar todo en un único bundle de JS que el dispositivo puede ejecutar.

Es el equivalente a webpack o Vite en el mundo web, pero optimizado para el entorno móvil.

### Cómo funciona

```
Tu código fuente          Metro                    Dispositivo/Simulador
─────────────────         ─────────────────        ─────────────────────
app/(tabs)/               1. Resolve              Bundle JS único
  notas/index.tsx   ───►  2. Transform      ───►  + Assets empaquetados
components/               3. Serialize             + Source maps
store/
types/
```

**Fase Resolve:** Metro construye el grafo de dependencias del proyecto. Parte del entry point (`expo-router/entry`) y sigue todos los `import` recursivamente hasta tener el mapa completo del código.

**Fase Transform:** Cada archivo pasa por Babel, que convierte TypeScript a JavaScript compatible con el motor JS del dispositivo (Hermes en Expo). Aquí también se procesan decoradores, JSX, etc.

**Fase Serialize:** El grafo transformado se serializa en el bundle final. En desarrollo se sirve desde un servidor local; en producción se genera un archivo estático.

### Fast Refresh

Metro incluye **Fast Refresh**, que detecta cambios en los archivos y actualiza el componente modificado en el dispositivo sin perder el estado de la app. Es más potente que el Hot Reload clásico:

- Si modificas un componente hoja (sin estado propio), se actualiza instantáneamente.
- Si modificas un componente con estado local, intenta preservarlo.
- Si modificas el store de Zustand o los tipos, recarga el módulo afectado.

### Por qué importa en NoteFlow

Expo Router usa Metro para el sistema de rutas basado en archivos. Cuando creas `app/(tabs)/notas/[id].tsx`, Metro detecta el archivo nuevo y lo añade al grafo de dependencias automáticamente. No hay configuración manual de rutas.

---

## 3. Expo Go vs Development Build

### Expo Go

Expo Go es una app publicada en App Store y Google Play que contiene un entorno de ejecución de React Native precompilado. Para usarla, escaneas un QR con tu móvil y tu app se carga directamente desde el servidor Metro que corre en tu ordenador.

**Ventajas:**
- Cero tiempo de setup: no necesitas Xcode ni Android Studio.
- Inmediato: escaneas el QR y en segundos estás viendo tu app.
- Perfecto para aprender y para prototipos rápidos.

**Limitaciones críticas:**
- Solo soporta los módulos nativos que Expo Go lleva preinstalados.
- No puedes añadir módulos nativos de terceros (cámara personalizada, biometría, notificaciones push con configuración propia, etc.).
- La versión de Expo SDK que soporta puede quedarse desactualizada.
- No es válido para enviar a producción.

### Development Build

Un Development Build es un binario propio de tu aplicación (`.ipa` para iOS, `.apk` para Android) compilado específicamente para tu proyecto. Incluye exactamente los módulos nativos que tú necesitas, ni más ni menos.

Se genera con **EAS Build** (Expo Application Services), el servicio de CI/CD en la nube de Expo:

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Autenticarse
eas login

# Configurar el proyecto
eas build:configure

# Generar un Development Build para simulador iOS
eas build --profile development --platform ios
```

**Por qué en proyectos reales siempre se usa Development Build:**

1. **Control total sobre módulos nativos:** puedes añadir cualquier librería con código nativo.
2. **Configuración real de la app:** bundle identifier, permisos, splash screen, íconos configurados exactamente como irán a producción.
3. **Paridad con producción:** lo que pruebas es casi idéntico a lo que publicarás.
4. **Sin sorpresas en el release:** no descubres incompatibilidades al intentar publicar.

### Cuándo usar cada uno en NoteFlow

| Situación | Expo Go | Development Build |
|-----------|---------|-------------------|
| Primeras fases, solo UI | ✅ | — |
| Integrando AsyncStorage | ✅ | — |
| Añadiendo expo-haptics | ✅ (incluido) | — |
| Notificaciones push | ❌ | ✅ |
| Biometría / Face ID | ❌ | ✅ |
| Preparando el release | ❌ | ✅ |

Para NoteFlow v1, Expo Go es suficiente durante el desarrollo. En cuanto se añadan funcionalidades opcionales como notificaciones, se necesitará un Development Build.

---

## 4. Sistemas de diseño

### Opciones evaluadas

#### Gluestack UI

Gluestack UI es una librería de componentes con una filosofía de configuración similar a Tailwind CSS. Define los estilos mediante utility props directamente en el JSX:

```tsx
<Box bg="$backgroundDark900" p="$4" rounded="$lg">
  <Text color="$textLight100" fontSize="$lg">Nota</Text>
</Box>
```

**Puntos fuertes:**
- Altamente personalizable desde el nivel de tokens.
- Ideal para identidades visuales únicas que no parezcan "Material".
- Excelente soporte para dark mode con tokens semánticos.
- Compatible con NativeWind (Tailwind en React Native).

**Puntos débiles:**
- Curva de aprendizaje mayor: hay que aprender el sistema de tokens.
- Los componentes base son más primitivos; hay que construir más desde cero.
- Documentación más dispersa.

#### React Native Paper ✅ — Elegido para NoteFlow

React Native Paper es la implementación oficial de **Material Design 3** para React Native. Ofrece componentes completos y pulidos listos para usar: `Card`, `FAB`, `Chip`, `TextInput`, `ProgressBar`, `Appbar`, etc.

```tsx
<Card>
  <Card.Title title="Lista de la compra" subtitle="3 de 7 completados" />
  <Card.Content>
    <ProgressBar progress={0.43} />
  </Card.Content>
</Card>
```

**Por qué es la elección correcta para NoteFlow:**

1. **Usuario objetivo:** uso personal general en móvil. Material Design 3 es el lenguaje visual que los usuarios de Android ya conocen, y en iOS también resulta familiar y limpio.

2. **Velocidad de desarrollo:** los componentes como `FAB` (botón flotante de acción), `Chip` (para etiquetas de ideas) y `ProgressBar` (para checklists) cubren exactamente los casos de uso de NoteFlow sin necesidad de construirlos desde cero.

3. **Theming integrado:** Paper tiene soporte nativo para temas claro/oscuro con un sistema de tokens coherente. La preferencia manual de tema en NoteFlow se implementa directamente con su `Provider`:

```tsx
// app/_layout.tsx
const { theme } = useSettingsStore();

return (
  <PaperProvider theme={theme === 'dark' ? darkTheme : lightTheme}>
    <Stack />
  </PaperProvider>
);
```

4. **Consistencia garantizada:** todos los componentes siguen las mismas especificaciones de espaciado, elevación y tipografía, lo que reduce las decisiones de diseño ad-hoc.

**Cuándo Gluestack sería mejor:** si el proyecto tuviera una identidad visual muy específica y diferenciada (una marca, un producto con diseño propio) donde Material Design sería un lastre. Para una app de notas personales, la familiaridad de Material es una ventaja.

---

## 5. Navegación: Tabs, Stack y Modales

### Expo Router y el sistema de archivos

Expo Router convierte la estructura de carpetas de `app/` directamente en rutas navegables. No hay un archivo de configuración de rutas: **la jerarquía de archivos es la jerarquía de navegación**.

```
app/
├── _layout.tsx          → Root layout (providers globales)
├── nueva-nota.tsx       → Ruta modal: /nueva-nota
└── (tabs)/
    ├── _layout.tsx      → Tab navigator
    ├── notas/
    │   ├── index.tsx    → /notas
    │   └── [id].tsx     → /notas/123
    ├── checklists/
    │   ├── index.tsx    → /checklists
    │   └── [id].tsx     → /checklists/456
    └── ideas/
        ├── index.tsx    → /ideas
        └── [id].tsx     → /ideas/789
```

### Navegación por pestañas (Tabs)

Las pestañas son la navegación principal de NoteFlow. El usuario ve siempre la barra inferior con Notas, Tareas e Ideas, y puede saltar entre secciones sin perder el estado de cada una.

```tsx
// app/(tabs)/_layout.tsx
<Tabs screenOptions={{ tabBarActiveTintColor: theme.colors.primary }}>
  <Tabs.Screen
    name="notas"
    options={{
      title: 'Notas',
      tabBarIcon: ({ color }) => <MaterialCommunityIcons name="note-text" color={color} />,
    }}
  />
  <Tabs.Screen name="checklists" options={{ title: 'Tareas', ... }} />
  <Tabs.Screen name="ideas" options={{ title: 'Ideas', ... }} />
</Tabs>
```

**Cuándo usar Tabs:** cuando las secciones son del mismo nivel jerárquico y el usuario necesita cambiar entre ellas frecuentemente. En NoteFlow, Notas, Tareas e Ideas son paralelas y equivalentes — ninguna está "dentro" de otra.

### Navegación por pila (Stack)

El Stack se usa para la navegación en profundidad: ir del listado al detalle de una nota. La pantalla de detalle se apila sobre la lista y el usuario puede volver con el botón de retroceso (hardware en Android, gesto de swipe en iOS).

```tsx
// La ruta app/(tabs)/notas/[id].tsx se accede con:
router.push(`/notas/${nota.id}`);

// Y se lee el parámetro con:
const { id } = useLocalSearchParams();
```

**Cuándo usar Stack:** cuando hay una relación padre-hijo entre pantallas. Lista → Detalle es el caso canónico. El Stack preserva el historial de navegación y gestiona automáticamente el botón de retroceso.

### Modales

El modal de creación (`app/nueva-nota.tsx`) aparece sobre la pantalla actual sin reemplazarla. Visualmente comunica que es una acción temporal: el usuario está creando algo nuevo y volverá donde estaba.

```tsx
// En root _layout.tsx
<Stack>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Screen
    name="nueva-nota"
    options={{ presentation: 'modal', title: 'Nueva nota' }}
  />
</Stack>

// Para abrirlo desde cualquier pantalla:
router.push('/nueva-nota');
```

**Cuándo usar Modal:** para acciones de creación, formularios rápidos o confirmaciones que no merecen una pantalla completa en el historial de navegación. La diferencia con Stack es semántica y visual: el modal implica "completa esto y vuelve", el Stack implica "avanza a un nivel más profundo".

### Resumen de decisiones en NoteFlow

| Patrón | Dónde se usa | Por qué |
|--------|-------------|---------|
| Tabs | Notas / Tareas / Ideas | Secciones paralelas de igual jerarquía |
| Stack | Lista → Detalle de nota | Navegación en profundidad con retroceso |
| Modal | Crear nueva nota | Acción temporal, el usuario vuelve al origen |

---

## 6. Modelado de datos con TypeScript

### Interfaces base

Todas las notas comparten una estructura común definida en `types/index.ts`:

```typescript
interface BaseNote {
  id: string;           // UUID generado con crypto.randomUUID()
  title: string;
  createdAt: Date;
  updatedAt: Date;
}
```

Cada tipo de nota extiende `BaseNote` añadiendo sus campos específicos:

```typescript
interface Note extends BaseNote {
  content: string;          // Texto libre
}

interface ChecklistNote extends BaseNote {
  items: ChecklistItem[];   // Array de tareas
}

interface IdeaNote extends BaseNote {
  tags: string[];           // Etiquetas
  color: string;            // Color de fondo (hex)
}

interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}
```

### El tipo unión AnyNote

```typescript
type AnyNote = Note | ChecklistNote | IdeaNote;
```

`AnyNote` permite escribir funciones genéricas que acepten cualquier tipo de nota. Por ejemplo, una función de búsqueda que filtre por título:

```typescript
function searchNotes(notes: AnyNote[], query: string): AnyNote[] {
  return notes.filter(note =>
    note.title.toLowerCase().includes(query.toLowerCase())
  );
}
```

### Type Guards

El problema con los tipos unión es que en tiempo de ejecución TypeScript ya no existe — el código compilado es JavaScript puro. Para saber qué tipo concreto tiene una variable `AnyNote`, usamos **type guards**.

Un type guard es una expresión que en tiempo de ejecución devuelve `true` o `false` y le indica a TypeScript qué tipo tiene la variable dentro de ese bloque:

```typescript
// Type guard para ChecklistNote
function isChecklist(note: AnyNote): note is ChecklistNote {
  return 'items' in note;
}

// Type guard para IdeaNote
function isIdea(note: AnyNote): note is IdeaNote {
  return 'tags' in note;
}

// Uso en un componente:
function NoteCard({ note }: { note: AnyNote }) {
  if (isChecklist(note)) {
    // TypeScript sabe aquí que note es ChecklistNote
    return <ChecklistCard note={note} />;
  }
  if (isIdea(note)) {
    // TypeScript sabe aquí que note es IdeaNote
    return <IdeaCard note={note} />;
  }
  // TypeScript sabe aquí que note es Note
  return <TextNoteCard note={note} />;
}
```

La expresión `'items' in note` devuelve `true` si el objeto `note` tiene una propiedad llamada `items`. Como solo `ChecklistNote` tiene esa propiedad en nuestro modelo, es un discriminador fiable.

---

## 7. Gestión de estado

### Comparativa: useState, Context API y Zustand

#### useState

El hook más básico de React. Gestiona estado local de un componente. Cuando el estado cambia, solo se re-renderiza ese componente y sus hijos.

```typescript
const [title, setTitle] = useState('');
```

**Cuándo usarlo en NoteFlow:** estado efímero de formularios (el texto que el usuario está escribiendo), estado de UI local (si un menú está abierto), toggle de un checkbox individual antes de persistir.

**Limitación:** no sirve para compartir estado entre componentes no relacionados. Si la lista de notas necesita actualizarse cuando el modal de creación guarda una nota nueva, useState solo no es suficiente.

#### Context API

El mecanismo de React para pasar datos a través del árbol de componentes sin prop drilling. Requiere crear un contexto, un provider y consumir el valor con `useContext`.

```typescript
const NotesContext = createContext<NotesStore | null>(null);

// En el árbol:
<NotesContext.Provider value={store}>
  <App />
</NotesContext.Provider>

// En cualquier componente hijo:
const store = useContext(NotesContext);
```

**Problema crítico:** cuando el valor del contexto cambia, **todos los componentes que lo consumen se re-renderizan**, aunque solo hayan cambiado notas que ese componente no muestra. En NoteFlow, si se añade una idea nueva, la pestaña de Notas (que no muestra ideas) se re-renderizaría igualmente.

#### Zustand ✅ — Elegido para NoteFlow

Zustand es una librería de gestión de estado mínima y sin boilerplate. El estado vive fuera del árbol de React y los componentes se suscriben solo a las partes del store que necesitan.

```typescript
// Solo se re-renderiza cuando notes cambia, no cuando checklists o ideas cambian
const notes = useNotesStore(state => state.notes);

// Solo se suscribe a la acción, nunca provoca re-render
const addNote = useNotesStore(state => state.addNote);
```

**Ventajas sobre Context API en NoteFlow:**

1. **Re-renders selectivos:** un componente de la pestaña Notas solo se re-renderiza cuando `notes` cambia, no cuando cambia `checklists` o `ideas`.

2. **Sin providers anidados:** no hay que envolver el árbol de componentes. El store es accesible desde cualquier componente con el hook.

3. **Middleware persist:** integración directa con AsyncStorage para persistir el estado sin código adicional.

4. **DevTools:** compatible con Redux DevTools para inspeccionar el estado en tiempo de desarrollo.

```
Comparativa de re-renders al añadir una idea nueva:

Context API:   NotasScreen re-renders ✗  ChecklistsScreen re-renders ✗  IdeasScreen re-renders ✓
Zustand:       NotasScreen re-renders ✗  ChecklistsScreen re-renders ✗  IdeasScreen re-renders ✓
```

Con Zustand solo IdeasScreen se re-renderiza porque es la única suscrita a `state.ideas`.

### Rehidratación del store

Cuando la app arranca, Zustand necesita leer el estado guardado en AsyncStorage antes de que los componentes intenten usarlo. Este proceso se llama **rehidratación**.

```typescript
export const useNotesStore = create<NotesStore>()(
  persist(
    (set) => ({ notes: [], checklists: [], ideas: [], theme: 'light', /* acciones */ }),
    {
      name: 'noteflow-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        // Se ejecuta cuando la rehidratación termina
        state?.setHydrated(true);
      },
    }
  )
);
```

Durante la rehidratación, el store tiene los valores iniciales vacíos (`notes: []`). Si un componente renderiza antes de que AsyncStorage haya respondido, mostrará una lista vacía brevemente antes de mostrar los datos reales. Para evitar este flash, se añade un campo `_hasHydrated: boolean` al store y se muestra un `ActivityIndicator` mientras es `false`.

---

## 8. Rendimiento en listas

### El problema de FlatList

`FlatList` es el componente estándar de React Native para listas largas. Implementa virtualización: solo renderiza los elementos visibles en pantalla más un buffer pequeño fuera de pantalla.

Sin embargo, FlatList tiene un problema conocido con el reciclaje de componentes. Cuando el usuario hace scroll rápido, React Native no recicla los componentes existentes con suficiente agresividad — en su lugar, desmonta los que salen de pantalla y monta nuevos. Esto provoca:

- **Pantallas en blanco** durante el scroll rápido (el componente se desmontó antes de que el nuevo pudiera montarse).
- **Caídas de FPS** en dispositivos de gama media-baja.
- **Consumo de memoria** mayor por el ciclo constante de mount/unmount.

### FlashList: reciclaje agresivo

`@shopify/flash-list` de Shopify resuelve este problema con un sistema de reciclaje más agresivo. En lugar de desmontar componentes al salir del viewport, los **reutiliza** cambiando solo sus props con los datos del siguiente elemento.

```
FlatList:        [A] [B] [C]  →  scroll  →  [D(nuevo)] [E(nuevo)] [F(nuevo)]
                                              ↑ mount    ↑ mount    ↑ mount

FlashList:       [A] [B] [C]  →  scroll  →  [A→D] [B→E] [C→F]
                                              ↑ recycle  ↑ recycle  ↑ recycle
```

### estimatedItemSize

La propiedad más importante de FlashList es `estimatedItemSize`. Le indica cuántos píxeles ocupa cada elemento antes de renderizarlo, lo que permite calcular el layout de la lista completa sin haber montado todos los componentes.

```tsx
<FlashList
  data={notes}
  renderItem={({ item }) => <NoteCard note={item} />}
  estimatedItemSize={88}  // Altura estimada de NoteCard en px
  keyExtractor={(item) => item.id}
/>
```

**Cuanto más preciso sea el valor, mejor el rendimiento.** Si el valor real difiere mucho del estimado, FlashList tendrá que recalcular posiciones durante el scroll, causando saltos. Para calcularlo: renderiza un elemento en un `ScrollView`, mide su altura con `onLayout` y usa ese valor.

### Componentes de tarjeta en NoteFlow

Cada tipo de nota tiene su propio componente de tarjeta con información y layout adaptados:

**NoteCard** — muestra título, los primeros ~100 caracteres del contenido y la fecha de última modificación.

**ChecklistCard** — muestra título, el contador "X de Y completados" y una `ProgressBar` de React Native Paper que visualiza el porcentaje.

**IdeaCard** — muestra título, las etiquetas como `Chip` components y usa el campo `color` como fondo de la tarjeta para identificación visual inmediata.

Los tres componentes tienen alturas relativamente consistentes dentro de su tipo, lo que hace que `estimatedItemSize` sea especialmente efectivo en NoteFlow.