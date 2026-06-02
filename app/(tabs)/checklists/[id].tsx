import { useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, useTheme, IconButton, Checkbox } from 'react-native-paper';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useNotesStore } from '../../../store/notesStore';
import { spacing } from '../../../constants/theme';

export default function ChecklistDetalle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const navigation = useNavigation();
  const { checklists, deleteChecklist, toggleChecklistItem } = useNotesStore();

  const checklist = checklists.find((c) => c.id === id);

  useEffect(() => {
    if (checklist) {
      navigation.setOptions({ title: checklist.title });
    }
  }, [checklist]);

  if (!checklist) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text>Lista no encontrada</Text>
      </View>
    );
  }

  const handleToggle = (itemId: string) => {
    toggleChecklistItem(id, itemId);

    const updated = checklist.items.map((i) =>
      i.id === itemId ? { ...i, isCompleted: !i.isCompleted } : i
    );
    const allCompleted = updated.every((i) => i.isCompleted);
    if (allCompleted) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar lista',
      '¿Estás seguro de que quieres eliminar esta lista?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            deleteChecklist(id);
            router.back();
          },
        },
      ]
    );
  };

  const completed = checklist.items.filter((i) => i.isCompleted).length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text
          variant="headlineSmall"
          style={[styles.title, { color: theme.colors.onBackground }]}
        >
          {checklist.title}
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
        {completed} de {checklist.items.length} completadas
      </Text>

      {checklist.items.map((item) => (
        <View
          key={item.id}
          style={[
            styles.item,
            { backgroundColor: theme.colors.surfaceVariant },
          ]}
        >
          <Checkbox
            status={item.isCompleted ? 'checked' : 'unchecked'}
            onPress={() => handleToggle(item.id)}
            color={theme.colors.primary}
          />
          <Text
            variant="bodyLarge"
            style={{
              color: item.isCompleted
                ? theme.colors.onSurfaceVariant
                : theme.colors.onSurface,
              textDecorationLine: item.isCompleted ? 'line-through' : 'none',
              flex: 1,
            }}
          >
            {item.text}
          </Text>
        </View>
      ))}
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
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: spacing.sm,
    paddingRight: spacing.md,
  },
});