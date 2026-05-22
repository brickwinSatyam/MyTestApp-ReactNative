/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  Button,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

type RouteName = 'Home' | 'CounterA' | 'CounterB' | 'About';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [route, setRoute] = useState<RouteName>('Home');
  const [counts, setCounts] = useState({ a: 0, b: 0 });

  const go = (r: RouteName) => setRoute(r);
  const increment = (which: 'a' | 'b') =>
    setCounts((c) => ({ ...c, [which]: c[which] + 1 }));

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      {route !== 'Home' && (
        <View style={screenStyles.header}>
          <TouchableOpacity onPress={() => go('Home')} style={screenStyles.backButton}>
            <Text style={screenStyles.backText}>◀ Back</Text>
          </TouchableOpacity>
          <Text style={screenStyles.headerTitle}>{route}</Text>
        </View>
      )}

      {route === 'Home' && <HomeScreen onNavigate={go} counts={counts} />}
      {route === 'CounterA' && (
        <CounterScreen
          name="Counter A"
          value={counts.a}
          onIncrement={() => increment('a')}
        />
      )}
      {route === 'CounterB' && (
        <CounterScreen
          name="Counter B"
          value={counts.b}
          onIncrement={() => increment('b')}
        />
      )}
      {route === 'About' && <AboutScreen />}
    </View>
  );
}

function HomeScreen({
  onNavigate,
  counts,
}: {
  onNavigate: (r: RouteName) => void;
  counts: { a: number; b: number };
}) {
  return (
    <View style={screenStyles.screen}>
      <Text style={screenStyles.title}>Test Pages</Text>
      <View style={screenStyles.buttonRow}>
        <Button title={`Open Counter A (${counts.a})`} onPress={() => onNavigate('CounterA')} />
      </View>
      <View style={screenStyles.buttonRow}>
        <Button title={`Open Counter B (${counts.b})`} onPress={() => onNavigate('CounterB')} />
      </View>
      <View style={screenStyles.buttonRow}>
        <Button title="About" onPress={() => onNavigate('About')} />
      </View>
    </View>
  );
}

function CounterScreen({
  name,
  value,
  onIncrement,
}: {
  name: string;
  value: number;
  onIncrement: () => void;
}) {
  return (
    <View style={screenStyles.screen}>
      <Text style={screenStyles.title}>{name}</Text>
      <Text style={screenStyles.counter}>{value}</Text>
      <View style={screenStyles.buttonRow}>
        <Button title="Increment" onPress={onIncrement} />
      </View>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={screenStyles.screen}>
      <Text style={screenStyles.title}>About</Text>
      <Text style={screenStyles.paragraph}>Simple test app with in-app navigation and counters.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const screenStyles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  counter: { fontSize: 48, fontWeight: '700', marginVertical: 16 },
  buttonRow: { width: '100%', marginVertical: 6 },
  paragraph: { fontSize: 16, textAlign: 'center' },
  header: { height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderColor: '#ddd' },
  backButton: { padding: 8 },
  backText: { fontSize: 16, color: '#007aff' },
  headerTitle: { fontSize: 18, fontWeight: '600', marginLeft: 8 },
});

export default App;
