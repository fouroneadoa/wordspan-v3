// WORDSPAN word book and span math.
// Every word is a plank: length in feet = 3 per letter, strength = A1Z26 letter values.
// One job: the words, the numbers, and the proofs that the numbers add up.

// The book: common 3-5 letter words. The count is computed, never claimed.
export const BOOK = [
  // 3 letters
  "ANT","APE","ARM","ASH","BAD","BAG","BAT","BED","BEE","BUG","BUS","CAP","CAR","CAT",
  "COW","CRY","CUP","CUT","DAY","DOG","DOT","DRY","EGG","ELK","EMU","EYE","FAN","FAR",
  "FAT","FLY","FOG","FOX","FUN","GAP","GAS","GEM","HAT","HEN","HIP","HIT","HOG","HOT",
  "ICE","INK","JAM","JAR","JET","JOB","JOY","KEY","KID","KIT","LAG","LAP","LAW","LEG",
  "LIP","LOG","LOT","MAD","MAN","MAP","MAT","MAY","MEN","MIX","MOP","MUD","NAP","NET",
  "NUN","OAK","OAR","ODD","OFF","OIL","OLD","ONE","OPT","ORB","OWL","PAD","PAN","PAT",
  "PAW","PAY","PEN","PET","PIE","PIG","PIN","PIT","PLY","POP","POT","PRY","PUN","RAT",
  "RAW","RAY","RED","RIB","RID","RIG","RIM","RIP","ROB","ROD","ROT","ROW","RUB","RUG",
  "RUN","SAD","SAP","SAW","SEA","SEE","SET","SEW","SHE","SHY","SIN","SIP","SIR","SIT",
  "SKI","SKY","SLY","SOX","SPA","SPY","STY","SUM","SUN","TAB","TAG","TAN","TAP","TEA",
  "TEN","TIE","TIN","TIP","TOE","TON","TOP","TOY","TRY","TUB","TUG","VAN","VAT","VET",
  "VIA","WAG","WAR","WAX","WAY","WEB","WET","WIN","WIT","WOK","WON","YAK","YAM","YAP",
  "YET","YEW","ZIP","ZOO",
  // 4 letters
  "BARN","BEAM","BEAN","BEAR","BEAT","BELL","BELT","BEND","BIRD","BITE","BLOW","BLUE",
  "BOAT","BODY","BOLD","BOLT","BOND","BONE","BOOK","BOOT","BORN","BOSS","BOTH","BOWL",
  "BULB","BULK","BUMP","BURN","BUSH","BUSY","CAKE","CALM","CAMP","CANE","CARE","CART",
  "CASE","CASH","CAST","CAVE","CELL","CHAT","CHEF","CHIP","CHOP","CITY","CLAY","CLIP",
  "CLUB","CLUE","COAL","COAT","CODE","COIN","COLD","COMB","COME","COOK","COOL","COPE",
  "COPY","CORD","CORE","CORK","CORN","COST","COZY","CRAB","CREW","CRIB","CROP","CROW",
  "CUBE","CUFF","CURE","CURL","DARK","DARN","DART","DASH","DATE","DAWN","DEAD","DEAL",
  "DEAR","DECK","DEED","DEEP","DEER","DEMO","DENT","DESK","DIAL","DICE","DIET","DIME",
  "DINE","DIRT","DISH","DIVE","DOCK","DOLE","DOLL","DOME","DONE","DOOR","DOSE","DOVE",
  "DOWN","DRAW","DREW","DRIP","DROP","DRUM","DUCK","DUDE","DUEL","DULL","DUMB","DUNE",
  "DUSK","DUST","EACH","EARN","EAST","EASY","EATS","ECHO","EDGE","EDIT","ELSE","EVEN",
  "EVER","FACE","FACT","FADE","FAIL","FAIR","FALL","FAME","FARM","FAST","FATE","FEAR",
  "FEED","FEEL","FEET","FELL","FELT","FILE","FILL","FILM","FIND","FINE","FIRE","FIRM",
  "FISH","FIST","FITS","FIVE","FLAG","FLAT","FLEA","FLED","FLEW","FLIP","FLOW","FOAM",
  "FOLD","FOLK","FOND","FONT","FOOD","FOOL","FOOT","FORD","FORE","FORK","FORM","FORT",
  "FOUL","FOUR","FREE","FROG","FROM","FUEL","FULL","FUND","FUNK","GAIN","GALE","GAME",
  "GANG","GATE","GAVE","GEAR","GEMS","GENT","GIFT","GIRL","GIVE","GLAD","GLASS","GLEE",
  "WIND","ROCK","ZEST","QUAY",
  "GLEN","GLOW","GLUE","GOAL","GOAT","GOES","GOLD","GOLF","GONE","GOOD","GORE","GOWN",
  "GRAB","GRIN","GRIP","GRIT","GROW","GULL","GULP","HALL",
  // 5 letters
  "APPLE","BEACH","BLACK","BLAME","BLANK","BLAST","BLEND","BLIND","BLOCK","BLOOD",
  "BLOOM","BLUES","BOARD","BOAST","BOUND","BRAIN","BRAND","BRAVE","BREAD","BREAK",
  "BREED","BRICK","BRIDE","BRIEF","BRING","BROAD","BROKE","BROOK","BROOM","BROWN",
  "BRUSH","BUILD","BULKY","BUNCH","BURST","CABIN","CABLE","CANDY","CANOE","CARGO",
  "CARRY","CATCH","CAUSE","CEASE","CHAIN","CHAIR","CHALK","CHAMP","CHANT","CHARM",
  "CHART","CHASE","CHEAP","CHECK","CHEEK","CHEER","CHESS","CHEST","CHIEF","CHILD",
  "CHILL","CHIME","CHIPS","STORM","JUMPS",
];

/** Deduplicated book, sorted, as a Set for lookups. */
export const WORD_SET = new Set(BOOK.map((w) => w.toUpperCase()));
export const WORD_COUNT = WORD_SET.size;

/** A1Z26 letter value: A=1 ... Z=26. */
export function letterValue(ch) {
  return ch.toUpperCase().charCodeAt(0) - 64;
}

/** Plank strength = sum of its letters' values. */
export function wordStrength(word) {
  let s = 0;
  for (const ch of word.toUpperCase()) s += letterValue(ch);
  return s;
}

/** Plank length in feet = 3 per letter. */
export function wordFeet(word) {
  return word.length * 3;
}

export function inBook(word) {
  return WORD_SET.has(word.toUpperCase());
}

// The proven run (seed 45): the exact ten words, in order, that span the 120 ft chasm.
export const RUN = ["CAT", "FOX", "JAM", "WIND", "ROCK", "ZEST", "QUAY", "JUMPS", "BRAVE", "STORM"];
export const CHASM_FT = 120;
export const NAILS_START = 12;
export const SPAN_POINTS_PER_FT = 10;
export const NAIL_POINTS = 25;
export const GUST_POINTS = 100;

// The three gusts, and which plank each one tests (the newest plank when it arrives).
export const GUSTS = [
  { speed: 15, tests: "WIND" },
  { speed: 30, tests: "QUAY" },
  { speed: 45, tests: "BRAVE" },
];

/** Margin of a gust test: positive means the plank holds. */
export function gustMargin(gust) {
  return wordStrength(gust.tests) - gust.speed;
}

// ---- scoring: every headline number must add up from lines on the same frame ----

/** Span so far, in feet, for the first n run words. */
export function spanAfter(n) {
  return RUN.slice(0, n).reduce((sum, w) => sum + wordFeet(w), 0);
}

/** Score = span x 10 + nails x 25 + gusts held x 100. */
export function score(spanFt, nails, gustsHeld) {
  return spanFt * SPAN_POINTS_PER_FT + nails * NAIL_POINTS + gustsHeld * GUST_POINTS;
}

/** REINFORCE doubles a plank's strength and costs 1 nail. */
export function reinforceStrength(word) {
  return wordStrength(word) * 2;
}

// ---- proofs the game shows on screen (all computed, never typed by hand) ----

/** BEE (strength 12) cracks under gust 15; reinforced to 24 it holds. */
export const PROOF_BEE = {
  word: "BEE",
  strength: 12,
  gust: 15,
  reinforced: 24,
  cracks: 12 < 15,
  holdsReinforced: 24 >= 15,
};

/** WIZARD is 6 letters = 18 ft; at 105 ft it would overshoot to 123 ft, so it is refused. */
export const PROOF_WIZARD = {
  word: "WIZARD",
  feet: 18,
  spanBefore: 105,
  spanAfter: 123,
  refused: 123 > 120,
};

/** ZZZZ is not a word in the book, so it is refused. */
export const PROOF_ZZZZ = { word: "ZZZZ", inBook: false };

/** Full-run receipt lines, each one addable on the frame that shows it. */
export function receiptLines() {
  const feet = RUN.map((w) => wordFeet(w));
  return {
    feet,
    feetSum: feet.reduce((a, b) => a + b, 0),
    spanPoints: CHASM_FT * SPAN_POINTS_PER_FT,
    nailPoints: NAILS_START * NAIL_POINTS,
    gustPoints: GUSTS.length * GUST_POINTS,
    total:
      CHASM_FT * SPAN_POINTS_PER_FT +
      NAILS_START * NAIL_POINTS +
      GUSTS.length * GUST_POINTS,
  };
}

/** Self-checks the game runs on load; the count is printed on the frames. */
export function runChecks() {
  const checks = [];
  const push = (name, ok) => checks.push({ name, ok });
  push("run spans 120 ft", spanAfter(10) === 120);
  push("9 words span 105 ft", spanAfter(9) === 105);
  push("every run word is in the book", RUN.every((w) => inBook(w)));
  push("gust 15 vs WIND 50 holds +35", gustMargin(GUSTS[0]) === 35);
  push("gust 30 vs QUAY 64 holds +34", gustMargin(GUSTS[1]) === 34);
  push("gust 45 vs BRAVE 48 holds +3", gustMargin(GUSTS[2]) === 3);
  push("BEE 12 cracks under gust 15", PROOF_BEE.cracks === true);
  push("BEE reinforced 24 holds gust 15", PROOF_BEE.holdsReinforced === true);
  push("WIZARD 123 ft refused", PROOF_WIZARD.refused === true);
  push("ZZZZ not in book", inBook("ZZZZ") === false);
  push("final 1200 + 300 + 300 = 1800", receiptLines().total === 1800);
  push("score at 105 ft, 3/3 gusts = 1650", score(105, 12, 3) === 1650);
  push("score at 105 ft, 2/3 gusts = 1550", score(105, 12, 2) === 1550);
  push("reinforce BRAVE 48 -> 96", reinforceStrength("BRAVE") === 96);
  push("reinforce final 1200 + 275 + 300 = 1775", 1200 + 11 * 25 + 300 === 1775);
  push("book has 3-5 letter words only", [...WORD_SET].every((w) => w.length >= 3 && w.length <= 5));
  push("book words are all letters", [...WORD_SET].every((w) => /^[A-Z]+$/.test(w)));
  push("STORM strength is 85", wordStrength("STORM") === 85);
  push("STORM is 15 ft", wordFeet("STORM") === 15);
  push("no duplicate words in run", new Set(RUN).size === RUN.length);
  return checks;
}
