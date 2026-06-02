import { useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, useTheme, IconButton, Chip } from 'react-native-paper';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useNotesStore } from '../../../store/notesStore';
import { spacing } from '../../../constants/theme';

export default function IdeaDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const navigation = useNavigation();
  const { ideas, deleteIdea } = useNotesStore();

  const idea = ideas.find((i) => i.id === id);

  useEffect(() => {
    if (idea) {
      navigation.setOptions({ title: idea.title });
    }
  }, [idea]);

  if (!idea) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text>Idea no encontrada</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Eliminar idea',
      '¿Estás seguro de que quieres eliminar esta idea?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            deleteIdea(id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.colorBanner, { backgroundColor: idea.color }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            variant="headlineSmall"
            style={[styles.title, { color: theme.colors.onBackground }]}
          >
            {idea.title}
          </Text>
          <IconButton
            icon="trash-can-outline"
            iconColor={theme.colors.error}
            onPress={handleDelete}
          />
        </View>

        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
        >
          {idea.createdAt
            ? `Creada: ${new Date(idea.createdAt).toLocaleDateString('es-ES')}`
            : ''}
        </Text>

        {idea.tags.length > 0 && (
          <View style={styles.tags}>
            {idea.tags.map((tag) => (
              <Chip key={tag} compact style={styles.chip}>
                {tag}
              </Chip>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  colorBanner: {
    height: 120,
    width: '100%',
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    flex: 1,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    marginBottom: spacing.xs,
  },
});