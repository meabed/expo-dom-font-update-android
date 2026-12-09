'use dom';

import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Asset } from 'expo-asset';

// The same .ttf the native side loads with useFonts in App.tsx.
const fontUri = Asset.fromModule(Manrope_400Regular).uri;

export default function FontDom(_: { dom?: import('expo/dom').DOMProps }) {
  return (
    <div style={{ padding: 16 }}>
      <style>{`@font-face { font-family: Manrope; src: url(${fontUri}) format('truetype'); }`}</style>
      <p style={{ fontFamily: 'Manrope, monospace', fontSize: 20, margin: 0 }}>DOM component: this line should be Manrope</p>
      <p style={{ fontFamily: 'monospace', fontSize: 12 }}>@font-face src: {fontUri}</p>
    </div>
  );
}
