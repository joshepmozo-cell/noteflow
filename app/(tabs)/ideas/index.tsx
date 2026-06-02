import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB, useTheme, Chip, Searchbar } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useNotesStore } from '../../../store/notesStore';
import { IdeaNote } from '../../../types';
import { spacing } from '../../../constants/theme';

export default function IdeasScreen() {
  const ideas = useNotesStore((state) => state.ideas);
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const filtered = ideas.filter((i) =>
    i.title.toLowerCase().includes(query.toLowerCase()) ||
    i.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const renderItem = ({ item }: { item: IdeaNote }) => (
    <View
      onTouchEnd={() => router.push(`/ideas/${item.id}`)}
      style={[styles.card, { backgroundColor: item.color }]}
    >
      <Text variant="titleMedium" style={{ color: '#1C1B1F' }}>
        {item.title}
      </Text>
      {item.tags.length > 0 && (
        <View style={styles.tags}>
          {item.tags.map((tag) => (
            <Chip
              key={tag}
              compact
              style={styles.chip}
              textStyle={{ fontSize: 11 }}
            >
              {tag}
            </Chip>
          ))}
        </View>
      )}
    </View>
  );

  const EmptyState = () => (
    <View style={styles.empty}>
      <Text variant="headlineSmall">
        {query ? '🔍' : '💡'}
      </Text>
      <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Sin resultados' : 'No tienes ideas todavía'}
      </Text>
      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Prueba con otro término' : 'Pulsa el botón + para capturar una idea'}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Buscar ideas o etiquetas..."
        value={query}
        onChangeText={setQuery}
        style={[styles.search, { backgroundColor: theme.colors.surfaceVariant }]}
        inputStyle={{ color: theme.colors.onSurface }}
        iconColor={theme.colors.onSurfaceVariant}
      />
      <FlashList
        data={filtered}
        renderItem={renderItem}
        estimatedItemSize={96}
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
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  chip: {
    height: 24,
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