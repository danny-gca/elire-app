import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Colors, Radius, Spacing, Type } from '@/constants/theme';
import { useVotesStore } from '@/store/votes-store';

// En tête de Voter, seulement si une migration a effacé des votes ; « Compris » ou le premier vote le ferme pour de bon.
export function QuestionsChangedNote() {
  const questionsChanged = useVotesStore((s) => s.questionsChanged);
  const dismissQuestionsChanged = useVotesStore((s) => s.dismissQuestionsChanged);
  if (!questionsChanged) {
    return null;
  }
  return (
    <View style={styles.notice} accessibilityLiveRegion="polite">
      <Text style={[Type.body, styles.ink]}>Les propositions ont changé, vos votes ont été réinitialisés.</Text>
      <Button label="Compris" onPress={dismissQuestionsChanged} />
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    gap: Spacing.two,
    marginBottom: Spacing.two,
    padding: Spacing.two,
    backgroundColor: Colors.sheet,
    borderRadius: Radius.large,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.rule,
  },
  ink: {
    color: Colors.ink,
  },
});
