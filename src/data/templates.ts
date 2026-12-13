import type { ITemplate, TNounKind } from '@/types/data';

/** Anything can be "bella", "rossa", "mia"... */
const ANY_KIND: TNounKind[] = [
  'person',
  'animal',
  'food',
  'drink',
  'toy',
  'music',
  'reading',
  'clothes',
  'thing',
  'vehicle',
  'plant',
  'nature',
  'place',
  'body',
];

/** Things that can be "a casa" or "in cucina" (not the sea or the sun). */
/**
 * Not people or animals: "La palla non è rossa" is fine, "Zoe non è bella"
 * is unkind.
 */
const NOT_ALIVE: TNounKind[] = ANY_KIND.filter(
  (kind) => kind !== 'person' && kind !== 'animal',
);

/**
 * What can be liked: never a person ("A Teo non piace la nonna" no), never a
 * place ("Mi piacciono i miei cinema" no).
 */
const LIKABLE: TNounKind[] = ANY_KIND.filter(
  (kind) => kind !== 'person' && kind !== 'body' && kind !== 'place',
);

/** People and animals: "Pippo e il gatto" yes, "il museo e la favola" no. */
const ALIVE: TNounKind[] = ['person', 'animal'];

const CAN_BE_SOMEWHERE: TNounKind[] = [
  'person',
  'animal',
  'food',
  'drink',
  'toy',
  'music',
  'reading',
  'clothes',
  'thing',
  'vehicle',
  'plant',
];

/**
 * Sentence templates. The generator fills each slot with words that only use
 * the chosen letters, respecting agreement and meaning.
 * Sentences with 2-4 words go to the "Frasi" level, 5-7 words to "Frasi lunghe":
 * the same template can produce sentences for both levels.
 */
export const TEMPLATES: ITemplate[] = [
  // Subject + verb + object
  {
    id: 'svo',
    pattern: '[soggetto] [verbo] [oggetto]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'pvo',
    pattern: 'io/tu/lui/lei/noi/voi [verbo] [oggetto]',
    slots: [
      { slot: 'pronoun' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'vo',
    pattern: '[verbo 1a/2a persona] [oggetto]',
    slots: [
      { slot: 'implicit' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'scv',
    pattern: '[soggetto] mi/ti/ci/vi [verbo]',
    slots: [
      { slot: 'subject' },
      { slot: 'clitic' },
      { slot: 'verb', use: 'transitive' },
    ],
  },
  {
    id: 'cv',
    pattern: 'mi/ti/ci/vi [verbo 1a/2a persona]',
    slots: [
      { slot: 'implicit' },
      { slot: 'clitic' },
      { slot: 'verb', use: 'transitive' },
    ],
  },
  {
    id: 'svoo',
    pattern: '[soggetto] [verbo] [oggetto] e [oggetto]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'word', text: 'e' },
      { slot: 'object' },
    ],
  },
  {
    id: 'svoOr',
    pattern: '[soggetto] [verbo] [oggetto] o [oggetto]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'word', text: 'o' },
      { slot: 'object' },
    ],
  },
  {
    id: 'voo',
    pattern: '[verbo 1a/2a persona] [oggetto] o [oggetto]',
    slots: [
      { slot: 'implicit' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'word', text: 'o' },
      { slot: 'object' },
    ],
  },
  {
    id: 'ssvo',
    pattern: '[soggetto] e [soggetto] [verbo plurale] [oggetto]',
    slots: [
      { slot: 'subject', number: 's' },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'psvo',
    pattern: 'io/tu e [soggetto] [verbo plurale] [oggetto]',
    slots: [
      { slot: 'pronoun', persons: [1, 2], numbers: ['s'] },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'sNotVo',
    pattern: '[soggetto] non [verbo] [oggetto]',
    slots: [
      { slot: 'subject' },
      { slot: 'word', text: 'non' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
    ],
  },
  {
    id: 'svoPlace',
    pattern: '[soggetto] [verbo] [oggetto] [luogo]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'place' },
    ],
  },
  {
    id: 'svoWith',
    pattern: '[soggetto] [verbo] [oggetto] con [persona]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'with', kinds: ['person'] },
    ],
  },

  {
    id: 'svoTime',
    pattern: '[soggetto] [verbo] [oggetto] oggi/domani...',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'transitive' },
      { slot: 'object' },
      { slot: 'adverb', tags: ['time'] },
    ],
  },

  // Verbs without object
  {
    id: 'sv',
    pattern: '[soggetto] [verbo]',
    slots: [{ slot: 'subject' }, { slot: 'verb', use: 'intransitive' }],
  },
  {
    id: 'pv',
    pattern: 'io/tu/lui/lei/noi/voi [verbo]',
    weight: 0.3,
    slots: [{ slot: 'pronoun' }, { slot: 'verb', use: 'intransitive' }],
  },
  {
    id: 'sva',
    pattern: '[soggetto] [verbo] [avverbio]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'intransitive' },
      { slot: 'adverb', tags: ['manner', 'time', 'frequency', 'place'] },
    ],
  },
  {
    id: 'sNotV',
    pattern: '[soggetto] non [verbo]',
    slots: [
      { slot: 'subject' },
      { slot: 'word', text: 'non' },
      { slot: 'verb', use: 'intransitive' },
    ],
  },
  {
    id: 'ssva',
    pattern: '[soggetto] e [soggetto] [verbo plurale] insieme/sempre...',
    slots: [
      { slot: 'subject', number: 's' },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true },
      { slot: 'verb', use: 'intransitive' },
      { slot: 'adverb', tags: ['together', 'manner', 'time', 'frequency'] },
    ],
  },
  {
    id: 'sWith',
    pattern: '[soggetto] [verbo] con [compagno]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'with' },
      { slot: 'with' },
    ],
  },
  {
    id: 'pWith',
    pattern: 'io/tu/lui/lei [verbo] con [compagno]',
    slots: [
      { slot: 'pronoun', numbers: ['s'] },
      { slot: 'verb', use: 'with' },
      { slot: 'with' },
    ],
  },

  {
    id: 'psv',
    pattern: 'io/tu e [soggetto] [verbo plurale]',
    slots: [
      { slot: 'pronoun', persons: [1, 2], numbers: ['s'] },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true },
      { slot: 'verb', use: 'intransitive' },
    ],
  },
  {
    id: 'psva',
    pattern: 'io/tu e [soggetto] [verbo plurale] insieme/sempre...',
    slots: [
      { slot: 'pronoun', persons: [1, 2], numbers: ['s'] },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true },
      { slot: 'verb', use: 'intransitive' },
      { slot: 'adverb', tags: ['together', 'manner', 'time', 'frequency'] },
    ],
  },

  // Places
  {
    id: 'sMotion',
    pattern: '[soggetto] va/sta/torna [luogo]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'motion' },
      { slot: 'place' },
    ],
  },
  {
    id: 'vMotion',
    pattern: 'vado/vai... [luogo]',
    slots: [
      { slot: 'implicit' },
      { slot: 'verb', use: 'motion' },
      { slot: 'place' },
    ],
  },
  {
    id: 'sMotionWith',
    pattern: '[soggetto] va [luogo] con [persona]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'motion' },
      { slot: 'place' },
      { slot: 'with', kinds: ['person'] },
    ],
  },
  {
    id: 'sCopPlace',
    pattern: '[soggetto] è [luogo]',
    slots: [
      { slot: 'subject', kinds: CAN_BE_SOMEWHERE },
      { slot: 'copula' },
      { slot: 'place' },
    ],
  },
  {
    id: 'pCopPlace',
    pattern: 'io/tu/lui/lei/noi/voi sono/sei... [luogo]',
    slots: [{ slot: 'pronoun' }, { slot: 'copula' }, { slot: 'place' }],
  },

  {
    id: 'svPlace',
    pattern: '[soggetto] [verbo] [luogo]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'intransitive' },
      { slot: 'place' },
    ],
  },
  {
    id: 'pvPlace',
    pattern: 'io/tu/lui/lei/noi/voi [verbo] [luogo]',
    slots: [
      { slot: 'pronoun' },
      { slot: 'verb', use: 'intransitive' },
      { slot: 'place' },
    ],
  },
  {
    id: 'ssCopPlace',
    pattern: '[soggetto] e [soggetto] sono [luogo]',
    slots: [
      { slot: 'subject', number: 's', kinds: CAN_BE_SOMEWHERE },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true, kinds: CAN_BE_SOMEWHERE },
      { slot: 'copula' },
      { slot: 'place' },
    ],
  },
  {
    id: 'sCopAdv',
    pattern: '[soggetto] è qui/qua/lì/là/giù',
    slots: [
      { slot: 'subject', kinds: CAN_BE_SOMEWHERE },
      { slot: 'copula' },
      { slot: 'adverb', tags: ['place', 'position'] },
    ],
  },
  {
    id: 'ssCopAdv',
    pattern: '[soggetto] e [soggetto] sono qui/qua/lì/là/giù',
    slots: [
      { slot: 'subject', number: 's', kinds: CAN_BE_SOMEWHERE },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true, kinds: CAN_BE_SOMEWHERE },
      { slot: 'copula' },
      { slot: 'adverb', tags: ['place', 'position'] },
    ],
  },
  {
    id: 'pCopAdv',
    pattern: 'io/tu/lui/lei/noi/voi sono/sei... qui/qua/lì/là/giù',
    weight: 0.3,
    slots: [
      { slot: 'pronoun' },
      { slot: 'copula' },
      { slot: 'adverb', tags: ['place', 'position'] },
    ],
  },

  // "Essere" + adjective or noun
  {
    id: 'sCopAdj',
    pattern: '[soggetto] è [aggettivo concordato]',
    slots: [
      { slot: 'subject', kinds: ANY_KIND },
      { slot: 'copula' },
      { slot: 'predicate' },
    ],
  },
  {
    id: 'pCopAdj',
    pattern: 'io/tu/lui/lei/noi/voi sono/sei... [aggettivo]',
    weight: 0.3,
    slots: [{ slot: 'pronoun' }, { slot: 'copula' }, { slot: 'predicate' }],
  },
  {
    id: 'ssCopAdj',
    pattern: '[soggetto] e [soggetto] sono [aggettivo plurale]',
    slots: [
      { slot: 'subject', number: 's', kinds: ANY_KIND },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true, kinds: ANY_KIND },
      { slot: 'copula' },
      { slot: 'predicate' },
    ],
  },
  {
    id: 'sCopIsA',
    pattern: '[soggetto] è un/una [categoria]',
    slots: [
      { slot: 'subject', kinds: ANY_KIND },
      { slot: 'copula' },
      { slot: 'isA' },
    ],
  },

  {
    id: 'sNotCopAdj',
    pattern: '[cosa] non è [aggettivo]',
    slots: [
      { slot: 'subject', kinds: NOT_ALIVE },
      { slot: 'word', text: 'non' },
      { slot: 'copula' },
      { slot: 'predicate', qualifying: true },
    ],
  },
  {
    id: 'sCopAdjAdj',
    pattern: '[soggetto] è [aggettivo] e [aggettivo]',
    slots: [
      { slot: 'subject', kinds: ANY_KIND },
      { slot: 'copula' },
      { slot: 'predicate', qualifying: true },
      { slot: 'word', text: 'e' },
      { slot: 'predicate', qualifying: true },
    ],
  },

  // Greetings and cheers
  {
    id: 'greet',
    pattern: 'ciao/ehi... [nome]',
    weight: 0.3,
    slots: [{ slot: 'greeting' }, { slot: 'vocative' }],
  },
  {
    id: 'ecco',
    pattern: 'ecco [nome]',
    weight: 0.3,
    slots: [{ slot: 'word', text: 'ecco' }, { slot: 'noun' }],
  },

  // Reflexive verbs: "Il gatto si lava", "Mi vesto"
  {
    id: 'sr',
    pattern: '[soggetto] si [verbo]',
    slots: [{ slot: 'subject' }, { slot: 'verb', use: 'reflexive' }],
  },
  {
    id: 'pr',
    pattern: 'io/tu/lui/lei/noi/voi mi/ti/si/ci/vi [verbo]',
    slots: [{ slot: 'pronoun' }, { slot: 'verb', use: 'reflexive' }],
  },
  {
    id: 'ir',
    pattern: 'mi/ti/ci/vi [verbo 1a/2a persona]',
    slots: [{ slot: 'implicit' }, { slot: 'verb', use: 'reflexive' }],
  },
  {
    id: 'srNot',
    pattern: '[soggetto] non si [verbo]',
    slots: [
      { slot: 'subject' },
      { slot: 'word', text: 'non' },
      { slot: 'verb', use: 'reflexive' },
    ],
  },
  {
    id: 'srPlace',
    pattern: '[soggetto] si [verbo] [luogo]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'reflexive' },
      { slot: 'place' },
    ],
  },
  {
    id: 'srTime',
    pattern: '[soggetto] si [verbo] [avverbio di tempo]',
    slots: [
      { slot: 'subject' },
      { slot: 'verb', use: 'reflexive' },
      { slot: 'adverb', tags: ['time'] },
    ],
  },

  // "piace": "Mi piace la pappa", "A Teo piacciono le mele"
  {
    id: 'like',
    pattern: 'mi/gli/a [persona] piace [cosa]',
    slots: [{ slot: 'experiencer' }, { slot: 'liked', kinds: LIKABLE }],
  },
  {
    id: 'likeNot',
    pattern: 'non mi piace [cosa] / a [persona] non piace [cosa]',
    slots: [
      { slot: 'experiencer', negative: true },
      { slot: 'liked', kinds: LIKABLE },
    ],
  },

  // Weather: no subject ("Oggi piove", "Nevica in montagna")
  {
    id: 'wTime',
    pattern: '[avverbio di tempo] piove',
    weight: 0.3,
    slots: [
      { slot: 'adverb', tags: ['time'] },
      { slot: 'verb', use: 'weather' },
    ],
  },
  {
    id: 'wNot',
    pattern: 'non piove',
    weight: 0.3,
    slots: [
      { slot: 'word', text: 'non' },
      { slot: 'verb', use: 'weather' },
    ],
  },
  {
    id: 'wAnd',
    pattern: 'piove e tuona',
    weight: 0.3,
    slots: [
      { slot: 'verb', use: 'weather' },
      { slot: 'word', text: 'e' },
      { slot: 'verb', use: 'weather' },
    ],
  },
  {
    id: 'wPlace',
    pattern: 'piove [luogo aperto]',
    weight: 0.3,
    slots: [
      { slot: 'verb', use: 'weather' },
      { slot: 'place', outdoor: true },
    ],
  },
  {
    id: 'wTimePlace',
    pattern: '[avverbio di tempo] piove [luogo aperto]',
    weight: 0.3,
    slots: [
      { slot: 'adverb', tags: ['time'] },
      { slot: 'verb', use: 'weather' },
      { slot: 'place', outdoor: true },
    ],
  },

  // Nouns only: the first reading with letters that give no verb
  {
    id: 'nounPair',
    pattern: '[persona/animale] e [persona/animale]',
    slots: [
      { slot: 'subject', number: 's', kinds: ALIVE },
      { slot: 'word', text: 'e' },
      { slot: 'subject', number: 's', join: true, kinds: ALIVE },
    ],
  },
];
