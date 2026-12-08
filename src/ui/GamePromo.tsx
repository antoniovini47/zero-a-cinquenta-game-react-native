import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { track } from '../analytics';
import { fonts, palette, radius } from '../theme';

const ESQUADRAO_URL =
  'https://play.google.com/store/apps/details?id=com.rotech.esquadraoz&referrer=utm_source%3Dzeroacinquenta%26utm_medium%3Dcross_promo';

export function GamePromo() {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel="Abrir o jogo Esquadrão Z na Play Store"
      onPress={() => {
        track('cross_promo', { target: 'esquadraoz' });
        Linking.openURL(ESQUADRAO_URL);
      }}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={require('../../assets/images/promo/esquadrao-z.png')} style={styles.icon} />
      <View style={styles.text}>
        <Text style={styles.title}>Esquadrão Z: Horda Zumbi</Text>
        <Text style={styles.caption}>Nosso jogo grátis de tiro contra a horda</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={palette.inkMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: radius.md, borderWidth: 1, borderColor: palette.border },
  pressed: { opacity: 0.75 },
  icon: { width: 44, height: 44, borderRadius: 10 },
  text: { flex: 1, gap: 2 },
  title: { fontFamily: fonts.extraBold, fontSize: 15, color: palette.ink },
  caption: { fontFamily: fonts.bold, fontSize: 13, color: palette.inkMuted },
});
