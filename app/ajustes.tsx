import { View, StyleSheet } from 'react-native';
import { Text, Switch, useTheme, Divider, List } from 'react-native-paper';
import { useNotesStore } from '../store/notesStore';
import { spacing } from '../constants/theme';

export default function Ajustes() {
  const theme = useTheme();
  const { theme: themeMode, setTheme } = useNotesStore();

  const isDark = themeMode === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <List.Section>
        <List.Subheader style={{ color: theme.colors.primary }}>
          Apariencia
        </List.Subheader>
        <Divider />
        <List.Item
          title="Tema oscuro"
          description="Cambia entre tema claro y oscuro"
          titleStyle={{ color: theme.colors.onBackground }}
          descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
          left={(props) => (
            <List.Icon
              {...props}
              icon={isDark ? 'weather-night' : 'weather-sunny'}
              color={theme.colors.primary}
            />
          )}
          right={() => (
            <Switch
              value={isDark}
              onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
              color={theme.colors.primary}
            />
          )}
        />
        <Divider />
      </List.Section>

      <Text
        variant="bodySmall"
        style={[styles.version, { color: theme.colors.onSurfaceVariant }]}
      >
        NoteFlow v1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  version: {
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});