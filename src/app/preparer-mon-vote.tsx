import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { ScreenHeader } from '@/components/screen-header';
import { DATES_NOTE, DATES_URL, DEMARCHES, PREMIER_TOUR, SECOND_TOUR } from '@/constants/scrutin';
import { Colors, MinTarget, Numeric, Radius, Spacing, Type } from '@/constants/theme';
import { formatDate } from '@/lib/format';

// Les démarches pour aller voter, liens officiels seulement ; ouverte depuis le décompte du Cahier et le pied de page.
export default function PreparerMonVoteScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.navigate('/cahier'))}
        accessibilityRole="button"
        accessibilityLabel="Retour"
        hitSlop={8}
        style={styles.back}
      >
        <Ionicons name="chevron-back" size={26} color={Colors.ink} />
      </Pressable>
      <ScreenHeader title="Préparer mon vote" note="Les démarches utiles, avec les sites officiels de l’État." />

      <View style={styles.section}>
        <Text style={[Type.bodyStrong, styles.ink]} accessibilityRole="header">
          Les dates
        </Text>
        <Text style={[Type.body, Numeric, styles.ink]}>Premier tour : dimanche {formatDate(PREMIER_TOUR)}</Text>
        <Text style={[Type.body, Numeric, styles.ink]}>Second tour : dimanche {formatDate(SECOND_TOUR)}</Text>
        <Text style={[Type.label, styles.muted]}>{DATES_NOTE}</Text>
        <Liens liens={[{ label: 'Voir les dates officielles', url: DATES_URL }]} />
      </View>
      {DEMARCHES.map((d) => (
        <View key={d.titre} style={styles.section}>
          <Text style={[Type.bodyStrong, styles.ink]} accessibilityRole="header">
            {d.titre}
          </Text>
          {d.paragraphes.map((p) => (
            <Text key={p} style={[Type.body, styles.ink]}>
              {p}
            </Text>
          ))}
          <Liens liens={d.liens} />
        </View>
      ))}
    </Screen>
  );
}

function Liens({ liens }: { liens: { label: string; url: string }[] }) {
  return (
    <View style={styles.liens}>
      {liens.map((l, i) => (
        <Pressable
          key={l.url}
          onPress={() => Linking.openURL(l.url)}
          accessibilityRole="link"
          style={({ pressed }) => [
            styles.lien,
            i > 0 && styles.separateur,
            pressed && { backgroundColor: Colors.pressed },
          ]}
        >
          <Text style={[Type.bodyStrong, styles.ink, styles.grow]}>{l.label}</Text>
          <Ionicons name="open-outline" size={18} color={Colors.graphite} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  back: {
    width: MinTarget,
    height: MinTarget,
    marginLeft: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    gap: Spacing.one,
    marginTop: Spacing.three,
    maxWidth: 640,
  },
  liens: {
    marginTop: Spacing.half,
    backgroundColor: Colors.sheet,
    borderRadius: Radius.large,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.rule,
    overflow: 'hidden',
  },
  lien: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 52,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  separateur: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.rule,
  },
  grow: {
    flex: 1,
  },
  ink: {
    color: Colors.ink,
  },
  muted: {
    color: Colors.graphite,
  },
});
