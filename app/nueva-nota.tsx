import { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme, SegmentedButtons, Chip } from 'react-native-paper';
import { router } from 'expo-router';
import { useNotesStore } from '../store/notesStore';
import { spacing } from '../constants/theme';
import { ideaColors } from '../constants/theme';
import { z } from 'zod';

// ─── Schemas de validación ────────────────────────────────────────────────────

const noteSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  content: z.string().min(1, 'El contenido no puede estar vacío'),
});

const checklistSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
});

const ideaSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
});

// ─── Componente ───────────────────────────────────────────────────────────────

export default function NuevaNota() {
  const theme = useTheme();
  const { addNote, addChecklist, addIdea } = useNotesStore();

  // Tipo de nota seleccionado
  const [type, setType] = useState<'nota' | 'checklist' | 'idea'>('nota');

  // Campos comunes
  const [title, setTitle] = useState('');
  const [titleError, setTitleError] = useState('');

  // Campos de nota
  const [content, setContent] = useState('');
  const [contentError, setContentError] = useState('');

  // Campos de checklist
  const [itemText, setItemText] = useState('');
  const [items, setItems] = useState<string[]>([]);

  // Campos de idea
  const [tags, setTags] = useState<string[]>([]);
  const [tagText, setTagText] = useState('');
  const [selectedColor, setSelectedColor] = useState(ideaColors[0]);

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const addItem = () => {
    if (itemText.trim()) {
      setItems([...items, itemText.trim()]);
      setItemText('');
    }
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const addTag = () => {
    if (tagText.trim() && !tags.includes(tagText.trim())) {
      setTags([...tags, tagText.trim()]);
      setTagText('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleGuardar = () => {
    setTitleError('');
    setContentError('');

    const now = new Date();
    const id = Math.random().toString(36).substring(2, 9);

    if (type === 'nota') {
      const result = noteSchema.safeParse({ title, content });
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        if (errors.title) setTitleError(errors.title[0]);
        if (errors.content) setContentError(errors.content[0]);
        return;
      }
      addNote({ id, title, content, createdAt: now, updatedAt: now });
    }

    if (type === 'checklist') {
      const result = checklistSchema.safeParse({ title });
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        if (errors.title) setTitleError(errors.title[0]);
        return;
      }
      addChecklist({
        id,
        title,
        items: items.map((text, i) => ({
          id: `${id}-${i}`,
          text,
          isCompleted: false,
        })),
        createdAt: now,
        updatedAt: now,
      });
    }

    if (type === 'idea') {
      const result = ideaSchema.safeParse({ title });
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        if (errors.title) setTitleError(errors.title[0]);
        return;
      }
      addIdea({ id, title, tags, color: selectedColor, createdAt: now, updatedAt: now });
    }

    router.back();
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <SegmentedButtons
          value={type}
          onValueChange={(v) => setType(v as 'nota' | 'checklist' | 'idea')}
          buttons={[
            { value: 'nota', label: 'Nota' },
            { value: 'checklist', label: 'Tarea' },
            { value: 'idea', label: 'Idea' },
          ]}
          style={styles.segment}
        />

        <TextInput
          label="Título"
          value={title}
          onChangeText={setTitle}
          error={!!titleError}
          mode="outlined"
        />
        {titleError ? <Text style={styles.error}>{titleError}</Text> : null}

        {type === 'nota' && (
          <>
            <TextInput
              label="Contenido"
              value={content}
              onChangeText={setContent}
              error={!!contentError}
              mode="outlined"
              multiline
              numberOfLines={5}
            />
            {contentError ? <Text style={styles.error}>{contentError}</Text> : null}
          </>
        )}

        {type === 'checklist' && (
          <View style={styles.section}>
            <View style={styles.row}>
              <TextInput
                label="Añadir tarea"
                value={itemText}
                onChangeText={setItemText}
                mode="outlined"
                style={{ flex: 1 }}
                onSubmitEditing={addItem}
              />
              <Button onPress={addItem}>Añadir</Button>
            </View>
            {items.map((item, index) => (
              <Chip
                key={index}
                onClose={() => removeItem(index)}
                style={styles.chip}
              >
                {item}
              </Chip>
            ))}
          </View>
        )}

        {type === 'idea' && (
          <View style={styles.section}>
            <Text variant="labelLarge">Color</Text>
            <View style={styles.colors}>
              {ideaColors.map((color) => (
                <View
                  key={color}
                  onTouchEnd={() => setSelectedColor(color)}
                  style={[
                    styles.colorDot,
                    { backgroundColor: color },
                    selectedColor === color && styles.colorDotSelected,
                  ]}
                />
              ))}
            </View>
            <View style={styles.row}>
              <TextInput
                label="Añadir etiqueta"
                value={tagText}
                onChangeText={setTagText}
                mode="outlined"
                style={{ flex: 1 }}
                onSubmitEditing={addTag}
              />
              <Button onPress={addTag}>Añadir</Button>
            </View>
            <View style={styles.tags}>
              {tags.map((tag) => (
                <Chip key={tag} onClose={() => removeTag(tag)}>
                  {tag}
                </Chip>
              ))}
            </View>
          </View>
        )}

        <Button
          mode="contained"
          onPress={handleGuardar}
          style={styles.button}
        >
          Guardar
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  segment: {
    marginBottom: spacing.sm,
  },
  error: {
    color: '#B3261E',
    fontSize: 12,
    marginTop: -4,
  },
  section: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  colors: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  colorDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorDotSelected: {
    borderWidth: 3,
    borderColor: '#1C1B1F',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    marginBottom: spacing.xs,
  },
  button: {
    marginTop: spacing.md,
  },
});