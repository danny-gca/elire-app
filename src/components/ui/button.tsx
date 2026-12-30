import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, type GestureResponderEvent, type StyleProp, type ViewStyle } from 'react-native';
import type { DerivedValue, SharedValue } from 'react-native-reanimated';

import { CountdownFill } from '@/components/countdown-fill';
import { Colors, Markers, MinTarget, Radius, Spacing, Type, type Marker } from '@/constants/theme';
import { useVotesStore } from '@/store/votes-store';

type Variant = 'primary' | 'secondary' | 'quiet' | 'danger';

interface ButtonProps {
  label: string;
  onPress: (e: GestureResponderEvent) => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  /** Temps restant avant que l'action parte seule (de 1 à 0), montré par un fond qui se retire. */
  countdown?: SharedValue<number> | DerivedValue<number>;
}

interface VariantColors {
  bg: string;
  pressedBg: string;
  fg: string;
  border: string;
  countdown: string;
}

const VARIANTS: Record<Exclude<Variant, 'primary'>, VariantColors> = {
  secondary: {
    bg: Colors.sheet,
    pressedBg: Colors.pressed,
    fg: Colors.ink,
    border: Colors.graphite,
    countdown: Colors.ruleSoft,
  },
  quiet: {
    bg: 'transparent',
    pressedBg: Colors.pressed,
    fg: Colors.ink,
    border: 'transparent',
    countdown: Colors.ruleSoft,
  },
  danger: {
    bg: Colors.negativeSoft,
    pressedBg: Colors.negativePressed,
    fg: Colors.negative,
    border: Colors.negative,
    countdown: Colors.negativePressed,
  },
};

// L'action principale prend le surligneur du lecteur ; sous un compte à rebours, la couleur se retire sur son fond clair.
function primaryColors(marker: Marker, counting: boolean): VariantColors {
  return {
    bg: counting ? marker.pale : marker.solid,
    pressedBg: marker.pressed,
    fg: Colors.ink,
    border: counting ? marker.solid : 'transparent',
    countdown: marker.solid,
  };
}

export function Button({
  label,
  onPress,
  variant = 'secondary',
  icon,
  disabled,
  accessibilityHint,
  style,
  countdown,
}: ButtonProps) {
  const marker = useVotesStore((s) => s.marker);
  const v = variant === 'primary' ? primaryColors(Markers[marker], !!countdown) : VARIANTS[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        countdown && styles.clip,
        { backgroundColor: pressed ? v.pressedBg : v.bg, borderColor: v.border, opacity: disabled ? 0.45 : 1 },
        style,
      ]}
    >
      {countdown && <CountdownFill remaining={countdown} color={v.countdown} />}
      {icon && <Ionicons name={icon} size={18} color={v.fg} />}
      <Text style={[Type.bodyStrong, { color: v.fg }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: MinTarget,
    paddingHorizontal: Spacing.two,
    borderRadius: Radius.medium,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  clip: {
    overflow: 'hidden',
  },
});
