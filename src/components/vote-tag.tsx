import { StyleSheet, Text, type StyleProp, type TextStyle } from 'react-native';

import { Numeric, Type } from '@/constants/theme';
import { loiChoice, stackedLabel, voteChoice } from '@/constants/votes';
import type { LoiVoteValue, VoteValue } from '@/lib/scoring';

// Valeur d'un vote en toutes lettres, dans sa couleur d'échelle ; `points` pour le calcul, `stacked` sur deux petites lignes.
export function VoteTag({
  value,
  points = false,
  stacked = false,
  style,
}: {
  value: VoteValue;
  points?: boolean;
  stacked?: boolean;
  style?: StyleProp<TextStyle>;
}) {
  const choice = voteChoice(value);
  if (!choice) {
    return null;
  }
  return (
    <Text style={[Type.labelStrong, Numeric, { color: choice.color }, stacked && styles.stacked, style]}>
      {points ? `${choice.label} ${choice.sign}` : stacked ? stackedLabel(choice) : choice.label}
    </Text>
  );
}

// Vote sur un scrutin, en toutes lettres dans sa couleur d'échelle.
export function LoiVoteTag({ value, style }: { value: LoiVoteValue; style?: StyleProp<TextStyle> }) {
  const choice = loiChoice(value);
  if (!choice) {
    return null;
  }
  return <Text style={[Type.labelStrong, { color: choice.color }, style]}>{choice.label}</Text>;
}

const styles = StyleSheet.create({
  stacked: {
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
  },
});
