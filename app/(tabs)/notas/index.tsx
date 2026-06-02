import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, FAB, useTheme, Searchbar } from 'react-native-paper';
import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useNotesStore } from '../../../store/notesStore';
import { Note } from '../../../types';
import { spacing } from '../../../constants/theme';

export default function NotasScreen() {
  const notes = useNotesStore((state) => state.notes);
  const theme = useTheme();
  const [query, setQuery] = useState('');

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(query.toLowerCase()) ||
    n.content.toLowerCase().includes(query.toLowerCase())
  );

  const renderItem = ({ item }: { item: Note }) => (
    <View
      onTouchEnd={() => router.push(`/notas/${item.id}`)}
      style={[
        styles.card,
        { backgroundColor: theme.colors.surfaceVariant },
      ]}
    >
      <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
        {item.title}
      </Text>
      <Text
        variant="bodySmall"
        numberOfLines={2}
        style={{ color: theme.colors.onSurfaceVariant }}
      >
        {item.content}
      </Text>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.empty}>
      <Text variant="headlineSmall">
        {query ? '🔍' : '📝'}
      </Text>
      <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Sin resultados' : 'No tienes notas todavía'}
      </Text>
      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
        {query ? 'Prueba con otro término' : 'Pulsa el botón + para crear una'}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Buscar notas..."
        value={query}
        onChangeText={setQuery}
        style={[styles.search, { backgroundColor: theme.colors.surfaceVariant }]}
        inputStyle={{ color: theme.colors.onSurface }}
        iconColor={theme.colors.onSurfaceVariant}
      />
      <FlashList
        data={filtered}
        renderItem={renderItem}
        estimatedItemSize={88}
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