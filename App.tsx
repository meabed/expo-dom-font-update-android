import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import * as Updates from 'expo-updates';
import { StyleSheet, Text, View } from 'react-native';

import FontDom from './components/font-dom';

export default function App() {
  // Loading the font natively makes the release build embed the .ttf in the APK's res/raw.
  const [fontsLoaded] = useFonts({ Manrope_400Regular });
  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.native}>Native text: this line is Manrope</Text>
      <Text style={styles.meta}>isEmbeddedLaunch: {String(Updates.isEmbeddedLaunch)}</Text>
      <Text style={styles.meta}>updateId: {Updates.updateId ?? 'none'}</Text>
      <FontDom dom={{ matchContents: true }} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 80, paddingHorizontal: 16 },
  native: { fontFamily: 'Manrope_400Regular', fontSize: 20, marginBottom: 8 },
  meta: { fontFamily: 'monospace', fontSize: 12 },
});
