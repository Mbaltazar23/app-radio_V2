import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import { useRadioPlayer } from './src/hooks/useRadioPlayer';
import { getBackground, getSession } from './src/services/storage';
import { SessionUser } from './src/types';

export default function App() {
  const { isPlaying, toggleRadio } = useRadioPlayer();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [backgroundUri, setBackgroundUri] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      const savedUser = await getSession();
      const savedBackground = await getBackground();

      setUser(savedUser);
      setBackgroundUri(savedBackground);
      setLoading(false);
    };

    init();
  }, []);

  if (loading) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.loader}>
          <ActivityIndicator size="large" color="#ffffff" />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'right', 'bottom', 'left']}>
        <HomeScreen
          user={user}
          backgroundUri={backgroundUri}
          isPlaying={isPlaying}
          onToggleRadio={toggleRadio}
          onLoginSuccess={setUser}
          onLogout={() => setUser(null)}
          onBackgroundChanged={setBackgroundUri}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loader: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
});