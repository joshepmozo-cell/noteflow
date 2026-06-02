import { Tabs, router } from 'expo-router';
import { useNotesStore } from '../../store/notesStore';
import { lightTheme, darkTheme } from '../../constants/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { IconButton } from 'react-native-paper';

export default function TabsLayout() {
  const theme = useNotesStore((state) => state.theme);
  const paperTheme = theme === 'dark' ? darkTheme : lightTheme;

  const headerRight = () => (
    <IconButton
      icon="cog-outline"
      iconColor={paperTheme.colors.onSurface}
      onPress={() => router.push('/ajustes')}
    />
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: paperTheme.colors.primary,
        tabBarInactiveTintColor: paperTheme.colors.secondary,
        tabBarStyle: {
          backgroundColor: paperTheme.colors.surface,
        },
        headerStyle: {
          backgroundColor: paperTheme.colors.surface,
        },
        headerTintColor: paperTheme.colors.onSurface,
        headerRight,
      }}
    >
      <Tabs.Screen
        name="notas"
        options={{
          title: 'Notas',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="note-text-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="checklists"
        options={{
          title: 'Tareas',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="checkbox-marked-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="ideas"
        options={{
          title: 'Ideas',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="lightbulb-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="notas/[id]"
        options={{ href: null }}
      />
      <Tabs.Screen
        name="checklists/[id]"
        options={{ href: null }}
      />
      <Tabs.Screen
        name="ideas/[id]"
        options={{ href: null }}
      />
    </Tabs>
  );
}