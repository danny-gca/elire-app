import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Numeric, Radius, Spacing, Type } from '@/constants/theme';
import { formatDate } from '@/lib/format';
import { prochainTour } from '@/lib/scrutin';

// Le décompte jusqu'au prochain tour, qui ouvre la page pratique ; il disparaît après le second.
export function CountdownCard() {
  const router = useRouter();
  const [now, setNow] = useState(() => new Date());
  // L'app peut rester ouverte plusieurs jours : la date se relit à chaque retour sur l'écran.
  useFocusEffect(useCallback(() => setNow(new Date()), []));
  const tour = prochainTour(now);
  if (!tour) {
    return null;
  }
  return (
    <Pressable
      onPress={() => router.navigate('/preparer-mon-vote')}
      accessibilityRole="link"
      accessibilityLabel={`${tour.titre}, le ${formatDate(tour.date)}. Préparer mon vote`}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: Colors.pressed }]}
    >
      <Ionicons name="calendar-outline" size={20} color={Colors.ink} />
      <View style={styles.text}>
        <Text style={[Type.bodyStrong, Numeric, styles.ink]}>{tour.titre}</Text>
        <Text style={[Type.label, Numeric, styles.muted]}>{formatDate(tour.date)} · Préparer mon vote</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.graphite} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 60,
    marginBottom: Spacing.three,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    backgroundColor: Colors.sheet,
    borderRadius: Radius.large,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.rule,
  },
  text: {
    flex: 1,
  },
  ink: {
    color: Colors.ink,
  },
  muted: {
    color: Colors.graphite,
  },
});
