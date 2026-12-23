import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { showRewarded } from '../ads';
import { track } from '../analytics';
import { drawPrenda, type Prenda } from '../domain/prendas';
import { fonts, palette, radius } from '../theme';
import { PREMIUM } from '../variant';

type Props = { prenda: Prenda | null; onDraw: (prenda: Prenda) => void; previous: Prenda | null };

export function PrendaDraw({ prenda, onDraw, previous }: Props) {
  const [waiting, setWaiting] = useState(false);

  if (prenda) {
    return (
      <View style={styles.card} accessibilityLiveRegion="polite">
        <Text style={styles.label}>Prenda</Text>
        <Text style={styles.prenda}>{prenda}</Text>
      </View>
    );
  }

  function reveal(source: string) {
    track('prenda_shown', { source });
    onDraw(drawPrenda(Math.random, previous));
  }

  function request() {
    if (waiting) return;
    track('prenda_request');
    if (PREMIUM) {
      reveal('premium');
      return;
    }
    setWaiting(true);
    showRewarded((result) => {
      setWaiting(false);
      if (result === 'earned') reveal('video');
      else if (result === 'unavailable') reveal('no_video');
    });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={PREMIUM ? 'Sortear uma prenda' : 'Sortear uma prenda assistindo a um vídeo'}
      onPress={request}
      style={({ pressed }) => [styles.button, (pressed || waiting) && styles.pressed]}>
      <Ionicons name={PREMIUM ? 'dice-outline' : 'play-circle-outline'} size={22} color={palette.open} />
      <View style={styles.text}>
        <Text style={styles.title}>Sortear uma prenda</Text>
        {!PREMIUM && <Text style={styles.caption}>Assista a um vídeo curto</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.md, borderWidth: 1, borderColor: palette.open },
  pressed: { opacity: 0.6 },
  text: { flex: 1 },
  title: { fontFamily: fonts.extraBold, fontSize: 16, color: palette.ink },
  caption: { fontFamily: fonts.bold, fontSize: 13, color: palette.inkMuted },
  card: { gap: 4, padding: 14, borderRadius: radius.md, backgroundColor: palette.closed, borderWidth: 1, borderColor: palette.open },
  label: { fontFamily: fonts.extraBold, fontSize: 13, color: palette.open, textTransform: 'uppercase', letterSpacing: 1 },
  prenda: { fontFamily: fonts.extraBold, fontSize: 18, lineHeight: 25, color: palette.ink },
});
