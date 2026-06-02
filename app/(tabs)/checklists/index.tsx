import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB, useTheme, ProgressBar, Searchbar } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useNotesStore } from '../../../store/notesStore';
import { ChecklistNote } from '../../../types';
import { spacing } from '../../../constants/theme';

export default function ChecklistsScreen() {
  const checklists = useNotesStore((state) => state.checklists);
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const filtered = checklists.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  const getProgress = (checklist: ChecklistNote) => {
    if (checklist.items.length === 0) return 0;
    const completed = checklist.items.filter((i) => i.isCompleted).length;
    return completed / checklist.items.length;
  };

  const renderItem = ({ item }: { item: ChecklistNote }) => {
    const progress = getProgress(item);
    const completed = item.items.filter((i) => i.isCompleted).length;

    return (
      <View
        onTouchEnd={() => router.push(`/checklists/${item.id}`)}
        style={[
          styles.card,
          { backgroundColor: theme.colors.surfaceVariant },
        ]}
      >
        <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
          {item.title}
        </Text>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
          {completed} de {item.items.length} completadas
        </Text>
        <ProgressBar
          progress={progress}
          color={theme.colors.primary}
          style={styles.progress}
        />
      </View>
    );
  };

  const EmptyState = () => (
    <View style={styles.empty}>
      <Text variant="headlineSmall">
        {query ? '🔍' : '✅'}
      </Text>
      <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Sin resultados' : 'No tienes tareas todavía'}
      </Text>
      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Prueba con otro término' : 'Pulsa el botón + para crear una lista'}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Buscar tareas..."
        value={query}
        onChangeText={setQuery}
        style={[styles.search, { backgroundColor: theme.colors.surfaceVariant }]}
        inputStyle={{ color: theme.colors.onSurface }}
        iconColor={theme.colors.onSurfaceVariant}
      />
      <FlashList
        data={filtered}
        renderItem={renderItem}
        estimatedItemSize={100}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={EmptyState}
      />
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => router.push('/nueva-nota')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  search: {
    margin: spacing.md,
    marginBottom: 0,
    borderRadius: 12,
  },
  list: {
    padding: spacing.md,
  },
  card: {
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  progress: {
    borderRadius: 4,
    marginTop: spacing.xs,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingTop: 120,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
  },
});