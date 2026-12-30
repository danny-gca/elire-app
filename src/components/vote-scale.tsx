import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { ButtonStroke } from '@/components/button-stroke';
import { Colors, Radius, Spacing, Type } from '@/constants/theme';
import { stackedLabel, UNSURE_CHOICE, VOTE_CHOICES, type VoteChoice } from '@/constants/votes';
import type { VoteValue } from '@/lib/scoring';
import { pointOf, type CelebrationPoint } from '@/store/celebration-store';

interface VoteScaleProps {
  value?: VoteValue;
  /** `point` : où le doigt a touché, pour y faire partir une fête. */
  onVote: (value: VoteValue, point?: CelebrationPoint) => void;
  disabled?: boolean;
  /** Geste du vote : trait de surligneur sur le niveau choisi. */
  stroke?: { value: VoteValue; color: string };
}

// Quatre niveaux égaux, chacun sur son fond teinté, puis « Je ne sais pas » à part : ce n'est pas un niveau.
export function VoteScale({ value, onVote, disabled, stroke }: VoteScaleProps) {
  // Sous 360 pt, « Pas du tout » ne tient plus sur une ligne à 14.
  const narrow = useWindowDimensions().width < 360;
  const option = (choice: VoteChoice, wide?: boolean) => {
    const selected = value === choice.value;
    return (
      <Pressable
        key={choice.value}
        onPress={(e) => onVote(choice.value, pointOf(e))}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={choice.label}
        accessibilityHint={wide ? 'Passe la question sans compter dans le score' : undefined}
        // Des boutons, pas des radios : les flèches tournent la page au lieu de passer d'un choix à l'autre.
        accessibilityState={{ selected, disabled: !!disabled }}
        // Web : react-native-web ne lit plus accessibilityState, le choix passe par aria-pressed.
        aria-pressed={selected}
        style={({ pressed }) => [
          styles.option,
          { backgroundColor: choice.tint, borderColor: choice.tint },
          wide && [styles.unsure, { backgroundColor: Colors.sheet, borderColor: Colors.rule }],
          selected && { borderWidth: 2, borderColor: wide ? Colors.ink : choice.color },
          pressed && { borderColor: choice.color },
          stroke?.value === choice.value && styles.stroked,
        ]}
      >
        {stroke?.value === choice.value && <ButtonStroke color={stroke.color} />}
        <Text
          style={[
            Type.labelStrong,
            styles.label,
            narrow && !wide && styles.narrow,
            { color: wide ? Colors.ink : choice.color },
          ]}
          numberOfLines={wide ? 1 : 2}
          adjustsFontSizeToFit
        >
          {wide ? choice.label : stackedLabel(choice)}
        </Text>
      </Pressable>
    );
  };
  return (
    <View style={styles.root} role="group" accessibilityLabel="Votre avis">
      <View style={styles.row}>{VOTE_CHOICES.map((choice) => option(choice))}</View>
      {option(UNSURE_CHOICE, true)}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.one,
  },
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  option: {
    flex: 1,
    minWidth: 0,
    minHeight: 60,
    paddingVertical: Spacing.one,
    borderRadius: Radius.medium,
    // Toujours 2 pt : le choix se borde de sa couleur sans changer de taille.
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Le geste peut dépasser du bouton et passer au-dessus des voisins.
  stroked: {
    overflow: 'visible',
    zIndex: 1,
  },
  unsure: {
    flex: 0,
    borderWidth: 1,
    minHeight: 44,
  },
  label: {
    fontSize: 14,
    textAlign: 'center',
  },
  narrow: {
    fontSize: 12,
  },
});
