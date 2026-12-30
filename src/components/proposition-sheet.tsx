import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View, type AccessibilityProps } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { STAMP_DONE_MS, STAMP_IMPACT_MS } from '@/components/scrutin-stamp';

import { GlossaryText } from '@/components/glossary-text';
import { PageVeil } from '@/components/page-veil';
import { SweepText } from '@/components/sweep-text';
import { ThemeMark } from '@/components/theme-mark';
import { Colors, MarginWidth, Numeric, Radius, Spacing, themeAccent, Type, type MarkerId } from '@/constants/theme';
import { readableOn } from '@/lib/color';
import type { Proposition, Thematique } from '@/schemas/dataset';
import { useTutoTarget } from '@/store/tuto-store';

interface PropositionSheetProps {
  /** Une proposition (titre, citation), ou un scrutin ou une question commune présentés de la même façon (question seule). */
  proposition: Pick<Proposition, 'ref' | 'thematiqueId' | 'titre'> & { description?: string };
  kind?: 'Proposition' | 'Scrutin' | 'Question commune';
  /** Scrutin : chambre et année, à droite de « Scrutin réel ». */
  banner?: string;
  /** Pendant le geste du vote : le surligneur balaie le titre. */
  sweep?: MarkerId;
  /** Scrutin qui arrive : l'en-tête s'imprime au coup de tampon (ScrutinStamp), puis le contour se trace. */
  stamp?: boolean;
  thematique?: Thematique;
  children?: React.ReactNode;
  /** Bas de la feuille, sur toute sa largeur sous la marge : les onglets d'explications. */
  footer?: React.ReactNode;
  /** Toucher un mot souligné du titre ou de la citation ; sans rappel, rien n'est souligné. */
  onWord?: (mot: string) => void;
  /** Gestes sans bouton visible (revenir à la question précédente), portés par le titre pour le lecteur d'écran. */
  titleActions?: Pick<AccessibilityProps, 'accessibilityActions' | 'onAccessibilityAction'>;
  /** Le titre, pour y poser le focus du lecteur d'écran. */
  titleRef?: React.Ref<Text>;
  /** Page qui tourne : la feuille prend un voile d'encre. */
  veil?: SharedValue<number>;
  /** Pendant le tour : coins carrés côté reliure, la page n'est pas une carte qui se retourne. */
  bound?: boolean;
}

type TitleProps = Pick<AccessibilityProps, 'accessibilityActions' | 'onAccessibilityAction'>;

const VERTICAL_LABEL_LENGTH = 220;
const VERTICAL_TOP = Spacing.three + 18 + Spacing.one + 32 + Spacing.two;
// Largeur moyenne d'une capitale à 13 pt espacée : sert à réserver la hauteur du thème vertical.
const CAPS_CHAR_WIDTH = 9;
const CONTOUR_MS = 700;
// Voter : sur téléphone, la sélection native partait dès qu'on glissait la page ; on la garde sur le web, la gomme et les fiches.
export const SHEET_SELECTABLE = Platform.OS === 'web';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

// Petit hémicycle (3 rangs de sièges en demi-cercle) : signe d'un vrai scrutin.
function HemicycleMark({ color }: { color: string }) {
  const seats: [number, number][] = [];
  [
    [5, 4],
    [9, 7],
    [13, 10],
  ].forEach(([r, n]) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI - (Math.PI * i) / (n - 1);
      seats.push([15 + r * Math.cos(a), 15 - r * Math.sin(a)]);
    }
  });
  return (
    <Svg width={30} height={17} viewBox="0 0 30 17">
      {seats.map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} fill={color} />
      ))}
    </Svg>
  );
}

const IMPRINT_MS = 240;

// Encre de tampon : bord bas irrégulier qui bave d'un ou deux points, et quelques manques dans l'aplat.
function StampInk() {
  const [ink, setInk] = useState<{
    width: number;
    height: number;
    edge: string;
    voids: { x: number; y: number; r: number }[];
  } | null>(null);
  // Tiré une fois à la mise en page : la même empreinte tant que la feuille reste.
  const draw = (width: number, height: number) => {
    let edge = `M0 ${height}`;
    for (let x = 0; x <= width; x += 5) {
      edge += `L${x} ${(height + Math.random() * 2.2).toFixed(1)}`;
    }
    edge += `L${width} ${height - 1}L0 ${height - 1}Z`;
    const voids = Array.from({ length: Math.round(width / 40) }, () => ({
      x: Math.random() * width,
      y: 3 + Math.random() * (height - 6),
      r: 0.5 + Math.random() * 0.9,
    }));
    setInk({ width, height, edge, voids });
  };
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (!ink || ink.width !== width || ink.height !== height) {
          draw(width, height);
        }
      }}
    >
      {ink && (
        <Svg width={ink.width} height={ink.height + 3} style={styles.inkLayer}>
          <Path d={ink.edge} fill={Colors.ink} />
          {ink.voids.map((v, i) => (
            <Circle key={i} cx={v.x} cy={v.y} r={v.r} fill={Colors.paper} opacity={0.35} />
          ))}
        </Svg>
      )}
    </View>
  );
}

// Contour d'encre tracé une fois à l'arrivée du scrutin, puis gardé.
function Contour({ delay = 0 }: { delay?: number }) {
  const reducedMotion = useReducedMotion();
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const progress = useSharedValue(reducedMotion ? 1 : 0);
  useEffect(() => {
    if (size && !reducedMotion) {
      progress.value = withDelay(delay, withTiming(1, { duration: CONTOUR_MS, easing: Easing.out(Easing.cubic) }));
    }
  }, [size, reducedMotion, progress, delay]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} onLayout={(e) => setSize(e.nativeEvent.layout)}>
      {size && (
        <Svg width={size.width} height={size.height}>
          <ContourRect width={size.width} height={size.height} progress={progress} />
        </Svg>
      )}
    </View>
  );
}

// Monté une fois la taille connue : Reanimated fige la valeur initiale au premier rendu.
function ContourRect({ width, height, progress }: { width: number; height: number; progress: SharedValue<number> }) {
  const perimeter = 2 * (width + height);
  const animatedProps = useAnimatedProps(() => ({ strokeDashoffset: perimeter * (1 - progress.value) }));
  return (
    <AnimatedRect
      x={0.5}
      y={0.5}
      width={width - 1}
      height={height - 1}
      rx={Radius.large}
      fill="none"
      stroke={Colors.graphite}
      strokeWidth={1}
      strokeDasharray={[perimeter, perimeter]}
      animatedProps={animatedProps}
    />
  );
}

// La feuille du cahier : marge à la couleur du thème (numéro, thème) et corps de la proposition.
export function PropositionSheet({
  proposition,
  kind = 'Proposition',
  banner,
  sweep,
  stamp = false,
  thematique,
  children,
  footer,
  onWord,
  titleActions,
  titleRef,
  veil,
  bound = false,
}: PropositionSheetProps) {
  // Web : le titre reçoit le focus après un retour (tabIndex -1, hors de l'ordre de tabulation).
  const titleProps = {
    ...titleActions,
    ...(Platform.OS === 'web' ? { tabIndex: -1, dataSet: { focusTitle: '' } } : null),
  } as TitleProps;
  const scrutin = kind === 'Scrutin';
  const reducedMotion = useReducedMotion();
  const stamped = stamp && !reducedMotion;
  // L'empreinte du tampon : l'en-tête se pose d'un coup, encore un peu gonflé d'encre (valeur animée, sans toucher à la mise en page).
  const imprint = useSharedValue(stamped ? 0 : 1);
  useEffect(() => {
    if (stamped) {
      imprint.value = withDelay(
        STAMP_IMPACT_MS,
        withTiming(1, { duration: IMPRINT_MS, easing: Easing.out(Easing.quad) }),
      );
    }
  }, [stamped, imprint]);
  const imprintStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, imprint.value * 3),
    transform: [{ scale: 1.05 - 0.05 * imprint.value }],
  }));
  const theme = themeAccent(proposition.thematiqueId);
  const marginInk = { color: readableOn(theme.accent, theme.tint) };
  const bannerTarget = useTutoTarget('scrutin-entete');
  const row = (
    <View
      style={[
        styles.row,
        thematique && { minHeight: VERTICAL_TOP + thematique.titre.length * CAPS_CHAR_WIDTH + Spacing.three },
      ]}
    >
      <View
        style={[styles.margin, { backgroundColor: theme.tint, borderRightColor: theme.accent }]}
        accessible
        accessibilityLabel={`${kind} ${proposition.ref}, thème ${thematique?.titre ?? ''}`}
      >
        <Text style={[Type.label, Numeric, styles.ref, marginInk]} numberOfLines={1} adjustsFontSizeToFit>
          {proposition.ref}
        </Text>
        <ThemeMark thematiqueId={proposition.thematiqueId} />
        {thematique && (
          <View style={styles.verticalBox} pointerEvents="none">
            <Text style={[Type.caps, styles.verticalText, marginInk]} numberOfLines={1}>
              {thematique.titre}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.body}>
        {/* Pendant le geste du vote, le surligneur balaie le titre : plus de mots soulignés. */}
        {sweep ? (
          <SweepText
            marker={sweep}
            style={[Type.display, styles.title]}
            selectable={SHEET_SELECTABLE}
            actions={titleProps}
            textRef={titleRef}
          >
            {proposition.titre}
          </SweepText>
        ) : (
          <GlossaryText
            style={[Type.display, styles.title]}
            onWord={onWord}
            accessibilityRole="header"
            selectable={SHEET_SELECTABLE}
            actions={titleProps}
            textRef={titleRef}
          >
            {proposition.titre}
          </GlossaryText>
        )}
        {proposition.description ? (
          <GlossaryText style={[Type.body, styles.description]} onWord={onWord} selectable={SHEET_SELECTABLE}>
            {proposition.description}
          </GlossaryText>
        ) : null}
        {children}
      </View>
    </View>
  );
  if (!scrutin) {
    return (
      <View style={[styles.sheet, bound && styles.bound]}>
        {row}
        {footer}
        <PageVeil turn={veil} bound={bound} />
      </View>
    );
  }
  // Un vrai scrutin se distingue d'une proposition : en-tête encre à l'hémicycle et contour tracé ; la salle est dans le fond de Voter.
  return (
    <View style={[styles.sheet, bound && styles.bound]}>
      <Animated.View {...bannerTarget} style={[styles.banner, imprintStyle]}>
        <StampInk />
        <HemicycleMark color={Colors.paper} />
        <Text style={[Type.caps, styles.bannerTitle]}>Scrutin réel</Text>
        {banner && (
          <Text style={[Type.label, Numeric, styles.bannerMeta]} numberOfLines={1}>
            {banner}
          </Text>
        )}
      </Animated.View>
      {row}
      {footer}
      <Contour delay={stamped ? STAMP_DONE_MS : 0} />
      <PageVeil turn={veil} bound={bound} />
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: Colors.sheet,
    borderRadius: Radius.large,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.rule,
    overflow: 'hidden',
  },
  bound: {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  row: {
    flexDirection: 'row',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.two,
    paddingVertical: 12,
    backgroundColor: Colors.ink,
    zIndex: 1,
  },
  // Le bord qui bave dépasse sous l'en-tête.
  inkLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  bannerTitle: {
    color: Colors.paper,
  },
  bannerMeta: {
    flex: 1,
    textAlign: 'right',
    color: Colors.rule,
  },
  ink: {
    color: Colors.ink,
  },
  margin: {
    width: MarginWidth,
    borderRightWidth: 1,
    alignItems: 'center',
    paddingTop: Spacing.three,
    gap: Spacing.one,
  },
  // Six signes (P-1531) sur une ligne dans 48 pt.
  ref: {
    letterSpacing: -0.3,
  },
  verticalBox: {
    position: 'absolute',
    top: VERTICAL_TOP + VERTICAL_LABEL_LENGTH / 2 - 9,
    left: MarginWidth / 2 - VERTICAL_LABEL_LENGTH / 2,
    width: VERTICAL_LABEL_LENGTH,
    height: 18,
    transform: [{ rotate: '-90deg' }],
  },
  verticalText: {
    textAlign: 'right',
  },
  body: {
    flex: 1,
    padding: Spacing.three,
    paddingLeft: Spacing.two,
    gap: Spacing.two,
  },
  title: {
    color: Colors.ink,
  },
  description: {
    color: Colors.inkSoft,
  },
});
