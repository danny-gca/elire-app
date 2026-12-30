import { Colors, Markers, ThematicColors } from '@/constants/theme';
import { LOI_CHOICES, UNSURE_CHOICE, VOTE_CHOICES } from '@/constants/votes';
import { contrast, readableOn } from '@/lib/color';

const AA = 4.5;

describe('lisibilité des boutons teintés', () => {
  it.each([...VOTE_CHOICES, UNSURE_CHOICE, ...LOI_CHOICES])('$label se lit sur son fond', ({ color, tint }) => {
    expect(contrast(color, tint)).toBeGreaterThanOrEqual(AA);
  });

  it.each(Object.values(Markers))(
    'bouton principal $label : encre lisible, au repos, à l’appui et en décompte',
    (m) => {
      for (const fond of [m.solid, m.pressed, m.pale]) {
        expect(contrast(Colors.ink, fond)).toBeGreaterThanOrEqual(AA);
      }
    },
  );

  it.each(Object.entries(ThematicColors))('marge %s : numéro et thème lisibles', (_, { accent, tint }) => {
    expect(contrast(readableOn(accent, tint), tint)).toBeGreaterThanOrEqual(AA);
  });
});

describe('échelle symétrique', () => {
  it('ne pousse vers aucun côté : points opposés et libellés en miroir', () => {
    expect(VOTE_CHOICES.map((c) => c.value)).toEqual([-2, -1, 1, 2]);
    expect(VOTE_CHOICES.every((c) => c.label.endsWith(' d’accord'))).toBe(true);
  });
});
