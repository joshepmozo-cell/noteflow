import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { useNotesStore } from '../store/notesStore';
import { lightTheme, darkTheme } from '../constants/theme';

export default function RootLayout() {
  const theme = useNotesStore((state) => state.theme);
  const paperTheme = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="nueva-nota"
          options={{
            presentation: 'modal',
            title: 'Nueva nota',
          }}
        />
        <Stack.Screen
          name="ajustes"
          options={{
            title: 'Ajustes',
            presentation: 'modal',
          }}
        />
      </Stack>
    </PaperProvider>
  );
}