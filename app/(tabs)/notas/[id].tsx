import { useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, useTheme, IconButton } from 'react-native-paper';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useNotesStore } from '../../../store/notesStore';
import { spacing } from '../../../constants/theme';

export default function NotaDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const navigation = useNavigation();
  const { notes, deleteNote } = useNotesStore();

  const note = notes.find((n) => n.id === id);

  useEffect(() => {
    if (note) {
      navigation.setOptions({ title: note.title });
    }
  }, [note]);

  if (!note) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text>Nota no encontrada</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert(
      'Eliminar nota',
      '¿Estás seguro de que quieres eliminar esta nota?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            deleteNote(id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text
          variant="headlineSmall"
          style={[styles.title, { color: theme.colors.onBackground }]}
        >
          {note.title}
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
        {note.updatedAt
          ? `Actualizada: ${new Date(note.updatedAt).toLocaleDateString('es-ES')}`
          : ''}
      </Text>
      <Text
        variant="bodyLarge"
        style={{ color: theme.colors.onBackground }}
      >
        {note.content}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
});