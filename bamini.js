/**
 * bamini.js — Bamini to Unicode Tamil conversion engine
 * Ported from open-tamil Python library (Ezhil Language Foundation)
 * https://github.com/Ezhil-Language-Foundation/open-tamil
 *
 * Key feature: words that appear to be genuine English are preserved as-is.
 */

// ============================================================
//  Bamini → UTF-8 character map
//  Order matters: longer/more-specific patterns must come first
// ============================================================
const BAMINI_MAP = [
  // ---- ளி (special combo first) ----
  ["sp",  "ளி"],
  // ---- ரி / ரீ ----
  ["hp",  "ரி"],
  ["hP",  "ரீ"],
  ["uP",  "ரீ"],
  ["u;",  "ர்"],
  ["h;",  "ர்"],
  ["H",   "ர்"],

  // ---- க ----
  ["nfs", "கௌ"],
  ["Nfh", "கோ"],
  ["nfh", "கொ"],
  ["fh",  "கா"],
  ["fp",  "கி"],
  ["fP",  "கீ"],
  ["F",   "கு"],
  ["$",   "கூ"],
  ["nf",  "கெ"],
  ["Nf",  "கே"],
  ["if",  "கை"],
  ["f;",  "க்"],
  ["f",   "க"],

  // ---- ங ----
  ["nqs", "ஙௌ"],
  ["Nqh", "ஙோ"],
  ["nqh", "ஙொ"],
  ["qh",  "ஙா"],
  ["qp",  "ஙி"],
  ["qP",  "ஙீ"],
  ["nq",  "ஙெ"],
  ["Nq",  "ஙே"],
  ["iq",  "ஙை"],
  ["q;",  "ங்"],
  ["q",   "ங"],

  // ---- ச ----
  ["nrs", "சௌ"],
  ["Nrh", "சோ"],
  ["nrh", "சொ"],
  ["rh",  "சா"],
  ["rp",  "சி"],
  ["rP",  "சீ"],
  ["R",   "சு"],
  ["#",   "சூ"],
  ["nr",  "செ"],
  ["Nr",  "சே"],
  ["ir",  "சை"],
  ["r;",  "ச்"],
  ["r",   "ச"],

  // ---- ஜ ----
  ["n[s", "ஜௌ"],
  ["N[h", "ஜோ"],
  ["n[h", "ஜொ"],
  ["[h",  "ஜா"],
  ["[p",  "ஜி"],
  ["[P",  "ஜீ"],
  ["[{",  "ஜு"],
  ["[_",  "ஜூ"],
  ["n[",  "ஜெ"],
  ["N[",  "ஜே"],
  ["i[",  "ஜை"],
  ["[;",  "ஜ்"],
  ["[",   "ஜ"],

  // ---- ஞ ----
  ["nQs", "ஞௌ"],
  ["NQh", "ஞோ"],
  ["nQh", "ஞொ"],
  ["Qh",  "ஞா"],
  ["Qp",  "ஞி"],
  ["QP",  "ஞீ"],
  ["nQ",  "ஞெ"],
  ["NQ",  "ஞே"],
  ["iQ",  "ஞை"],
  ["Q;",  "ஞ்"],
  ["Q",   "ஞ"],

  // ---- ட ----
  ["nls", "டௌ"],
  ["Nlh", "டோ"],
  ["nlh", "டொ"],
  ["lp",  "டி"],
  ["lP",  "டீ"],
  ["lh",  "டா"],
  ["b",   "டி"],
  ["B",   "டீ"],
  ["L",   "டு"],
  ["^",   "டூ"],
  ["nl",  "டெ"],
  ["Nl",  "டே"],
  ["il",  "டை"],
  ["l;",  "ட்"],
  ["l",   "ட"],

  // ---- ண ----
  ["nzs", "ணௌ"],
  ["Nzh", "ணோ"],
  ["nzh", "ணொ"],
  ["zh",  "ணா"],
  ["zp",  "ணி"],
  ["zP",  "ணீ"],
  ["Zh",  "ணூ"],
  ["Z}",  "ணூ"],
  ["nz",  "ணெ"],
  ["Nz",  "ணே"],
  ["iz",  "ணை"],
  ["z;",  "ண்"],
  ["Z",   "ணு"],
  ["z",   "ண"],

  // ---- த ----
  ["njs", "தௌ"],
  ["Njh", "தோ"],
  ["njh", "தொ"],
  ["jh",  "தா"],
  ["jp",  "தி"],
  ["jP",  "தீ"],
  ["Jh",  "தூ"],
  ["J}",  "தூ"],
  ["J",   "து"],
  ["nj",  "தெ"],
  ["Nj",  "தே"],
  ["ij",  "தை"],
  ["j;",  "த்"],
  ["j",   "த"],

  // ---- ந ----
  ["nes", "நௌ"],
  ["Neh", "நோ"],
  ["neh", "நொ"],
  ["eh",  "நா"],
  ["ep",  "நி"],
  ["eP",  "நீ"],
  ["E}",  "நூ"],
  ["Eh",  "நூ"],
  ["E",   "நு"],
  ["ne",  "நெ"],
  ["Ne",  "நே"],
  ["ie",  "நை"],
  ["e;",  "ந்"],
  ["e",   "ந"],

  // ---- ன ----
  ["nds", "னௌ"],
  ["Ndh", "னோ"],
  ["ndh", "னொ"],
  ["dh",  "னா"],
  ["dp",  "னி"],
  ["dP",  "னீ"],
  ["D}",  "னூ"],
  ["Dh",  "னூ"],
  ["D",   "னு"],
  ["nd",  "னெ"],
  ["Nd",  "னே"],
  ["id",  "னை"],
  ["d;",  "ன்"],
  ["d",   "ன"],

  // ---- ப ----
  ["ngs", "பௌ"],
  ["Ngh", "போ"],
  ["ngh", "பொ"],
  ["gh",  "பா"],
  ["gp",  "பி"],
  ["gP",  "பீ"],
  ["G+",  "பூ"],
  ["G",   "பு"],
  ["ng",  "பெ"],
  ["Ng",  "பே"],
  ["ig",  "பை"],
  ["g;",  "ப்"],
  ["g",   "ப"],

  // ---- ம ----
  ["nks", "மௌ"],
  ["Nkh", "மோ"],
  ["nkh", "மொ"],
  ["kh",  "மா"],
  ["kp",  "மி"],
  ["kP",  "மீ"],
  ["K",   "மு"],
  ["%",   "மூ"],
  ["nk",  "மெ"],
  ["Nk",  "மே"],
  ["ik",  "மை"],
  ["k;",  "ம்"],
  ["k",   "ம"],

  // ---- ய ----
  ["nas", "யௌ"],
  ["Nah", "யோ"],
  ["nah", "யொ"],
  ["ah",  "யா"],
  ["ap",  "யி"],
  ["aP",  "யீ"],
  ["A+",  "யூ"],
  ["A",   "யு"],
  ["na",  "யெ"],
  ["Na",  "யே"],
  ["ia",  "யை"],
  ["a;",  "ய்"],
  ["a",   "ய"],

  // ---- ர ----
  ["nus", "ரௌ"],
  ["Nuh", "ரோ"],
  ["nuh", "ரொ"],
  ["uh",  "ரா"],
  ["up",  "ரி"],
  ["U",   "ரு"],
  ["&",   "ரூ"],
  ["nu",  "ரெ"],
  ["Nu",  "ரே"],
  ["iu",  "ரை"],
  ["u",   "ர"],

  // ---- ல ----
  ["nys", "லௌ"],
  ["Nyh", "லோ"],
  ["nyh", "லொ"],
  ["yh",  "லா"],
  ["yp",  "லி"],
  ["yP",  "லீ"],
  ["Yh",  "லூ"],
  ["Y}",  "லூ"],
  ["Y",   "லு"],
  ["ny",  "லெ"],
  ["Ny",  "லே"],
  ["iy",  "லை"],
  ["y;",  "ல்"],
  ["y",   "ல"],

  // ---- ள ----
  ["nss", "ளௌ"],
  ["Nsh", "ளோ"],
  ["nsh", "ளொ"],
  ["sh",  "ளா"],
  ["sP",  "ளீ"],
  ["Sh",  "ளூ"],
  ["S",   "ளு"],
  ["ns",  "ளெ"],
  ["Ns",  "ளே"],
  ["is",  "ளை"],
  ["s;",  "ள்"],
  ["s",   "ள"],

  // ---- வ ----
  ["ntt", "வௌ"],
  ["Nth", "வோ"],
  ["nth", "வொ"],
  ["th",  "வா"],
  ["tp",  "வி"],
  ["tP",  "வீ"],
  ["T",   "வு"],
  ["nt",  "வெ"],
  ["Nt",  "வே"],
  ["it",  "வை"],
  ["t;",  "வ்"],
  ["t",   "வ"],

  // ---- ழ ----
  ["noo", "ழௌ"],
  ["Noh", "ழோ"],
  ["noh", "ழொ"],
  ["oh",  "ழா"],
  ["op",  "ழி"],
  ["oP",  "ழீ"],
  ["*",   "ழூ"],
  ["O",   "ழு"],
  ["no",  "ழெ"],
  ["No",  "ழே"],
  ["io",  "ழை"],
  ["o;",  "ழ்"],
  ["o",   "ழ"],

  // ---- ற ----
  ["nws", "றௌ"],
  ["Nwh", "றோ"],
  ["nwh", "றொ"],
  ["wh",  "றா"],
  ["wp",  "றி"],
  ["wP",  "றீ"],
  ["Wh",  "றூ"],
  ["W}",  "றூ"],
  ["W",   "று"],
  ["nw",  "றெ"],
  ["Nw",  "றே"],
  ["iw",  "றை"],
  ["w;",  "ற்"],
  ["w",   "ற"],

  // ---- ஹ ----
  ["n``", "ஹௌ"],
  ["N`h", "ஹோ"],
  ["n`h", "ஹொ"],
  ["`h",  "ஹா"],
  ["`p",  "ஹி"],
  ["`P",  "ஹீ"],
  ["n`",  "ஹெ"],
  ["N`",  "ஹே"],
  ["i`",  "ஹை"],
  ["`;",  "ஹ்"],
  ["`",   "ஹ"],

  // ---- ஷ ----
  ["n\\s","ஷௌ"],
  ["N\\h","ஷோ"],
  ["n\\h","ஷொ"],
  ["\\h", "ஷா"],
  ["\\p", "ஷி"],
  ["\\P", "ஷீ"],
  ["n\\", "ஷெ"],
  ["N\\", "ஷே"],
  ["i\\", "ஷை"],
  ["\\;", "ஷ்"],
  ["\\",  "ஷ"],

  // ---- ஸ ----
  ["n]s", "ஸௌ"],
  ["N]h", "ஸோ"],
  ["n]h", "ஸொ"],
  ["]h",  "ஸா"],
  ["]p",  "ஸி"],
  ["]P",  "ஸீ"],
  ["n]",  "ஸெ"],
  ["N]",  "ஸே"],
  ["i]",  "ஸை"],
  ["];",  "ஸ்"],
  ["]",   "ஸ"],

  // ---- vowels ----
  ["m",   "அ"],
  ["M",   "ஆ"],
  [",",   "இ"],
  ["<",   "ஈ"],
  ["c",   "உ"],
  ["C",   "ஊ"],
  ["v",   "எ"],
  ["V",   "ஏ"],
  ["I",   "ஐ"],
  ["x",   "ஒ"],
  ["X",   "ஓ"],
  ["xs",  "ஔ"],
  ["/",   "ஃ"],
  ["=",   "ஸ்ரீ"],
  [">",   ","],
  ["+",   "10"],
  ["\u2013", "-"],
];

// ============================================================
//  English detection helpers
// ============================================================

/**
 * Returns true if the word appears to be a genuine English word that
 * should NOT be converted through the Bamini map.
 *
 * Strategy (smart mode):
 *   1. If the word already contains Tamil Unicode → pass through unchanged.
 *   2. If the word has non-ASCII bytes (old-style font chars) → it's Bamini.
 *   3. If the word contains ';' → definitely Bamini.
 *   4. Check against a broad English word list first.
 *   5. Fall back to structural heuristics.
 */
function looksLikeEnglish(word, mode) {
  if (mode === 'none') return false;

  // *** Check original word for Bamini markers BEFORE stripping ***
  // Semicolons are a definitive Bamini marker (e.g., f;, j;, k;, MAu;)
  if (word.includes(';')) return false;

  // Strip leading/trailing non-alpha for analysis
  const clean = word.replace(/^[^a-zA-Z\u0B80-\u0BFF]+|[^a-zA-Z\u0B80-\u0BFF]+$/g, '');
  if (!clean) return false;

  // Already has Tamil Unicode → keep as-is
  if (/[\u0B80-\u0BFF]/.test(clean)) return false;

  // Non-ASCII / high-byte → Bamini-font encoding, convert it
  if (/[^\x00-\x7F]/.test(clean)) return false;

  // Dictionary-only mode: strict lookup
  if (mode === 'dictionary') {
    return ENGLISH_WORDS.has(clean.toLowerCase());
  }

  // Smart mode:

  // 1. Check the broad English word list (covers common/medical/legal terms)
  if (ENGLISH_WORDS.has(clean.toLowerCase())) return true;

  // 2. All-uppercase short words are likely English abbreviations (B.A., MD, PhD)
  if (/^[A-Z.]+$/.test(clean) && clean.replace(/\./g,'').length <= 4) return true;

  // 3. Words that are pure ASCII alphabetic - check Bamini structural patterns
  if (/^[a-zA-Z]+$/.test(clean)) {
    const baminiPatterns = [
      // capital + 'h' combos used as vowel elongators in Bamini (Jh, Dh, Eh, Sh, etc.)
      /[JDESYWZLNFRKGTACUOB]h/,
      // Single uppercase letters that are entire Bamini syllables
      // F=கு, R=சு, L=டு, Z=ணு, J=து, D=னு, G=பு, K=மு, A=யு, U=ரு, Y=லு, S=ளு, O=ழு, W=று, T=வு
      /^[FRLZJDGKUYSOWT]$/,
      // Mixed case patterns that are Bamini vowel combos: Nh, Nf, Nr, etc.
      /^N[frlzjegdkaystoqw]/,
      // 'n' lowercase as prefix (ne, nf, nr, etc. — Bamini short-e forms)
      /^n[frlzjegdkaystoqwQq\[\\`\]]/,
      // 'i' prefix (ai vowel form): if, ir, ij, ik, etc.
      /^i[frlzjegdkaystoqwQq\[\\`\]]/,
      // Consecutive consonants: lowercase followed by uppercase (Tamil vowel combos like fp, fP, rp, rP)
      /[a-z][A-Z]/,
    ];
    for (const pat of baminiPatterns) {
      if (pat.test(clean)) return false;
    }
    // Passes Bamini patterns — but only return true if word is plausibly English:
    // Must be >= 3 chars (short combos like 'rf', 'kp' are likely Bamini syllables)
    // OR starts with uppercase (could be a proper noun)
    if (clean.length >= 3 || /^[A-Z]/.test(clean)) return true;
    // Short lowercase 1-2 char combos not in dictionary → likely Bamini
    return false;
  }

  return false;
}

// Common English words dictionary (for "dictionary" mode AND "smart" mode first-pass)
const ENGLISH_WORDS = new Set([
  // Articles, prepositions, conjunctions
  "a","an","the","and","or","in","of","to","is","was","be","by","for","at","on","as","it","its",
  "this","that","with","have","had","are","were","been","has","will","would","could","should",
  "may","might","can","do","did","does","not","no","yes","but","if","from","into","about","after",
  "before","than","then","when","where","who","which","what","how","all","some","any","more",
  "most","also","up","out","so","she","he","they","we","you","i","my","his","her","our","their",
  "am","me","him","us","them","its","whose","than","while","since","until","unless","though",
  "although","because","whether","both","either","neither","each","every","such","own","same",
  // Medical & healthcare
  "diploma","surgery","medicine","medical","hospital","doctor","patient","treatment","clinic",
  "clinical","diagnosis","diagnose","therapy","therapeutic","disease","disorder","health","care",
  "degree","certificate","certification","licensed","license","board","exam","examination",
  "physician","pharmacy","pharmacist","nursing","nurse","dental","dentist","surgeon","specialist",
  "anatomy","physiology","pathology","pharmacology","biochemistry","microbiology","radiology",
  "orthopedic","pediatric","obstetric","gynecology","cardiology","neurology","oncology",
  "psychiatry","dermatology","ophthalmology","ent","gastroenterology","urology","nephrology",
  "indigenous","indigendus","ayurveda","ayurvedic","siddha","naturopathy","homeopathy","unani",
  "emergency","operation","ward","outpatient","inpatient","prescription","medication","drug",
  "injection","tablet","capsule","dosage","dose","blood","pressure","sugar","test","scan","xray",
  "mri","ecg","usg","lab","laboratory","sample","report","result","normal","abnormal",
  // Academic & professional titles
  "mr","mrs","ms","dr","prof","professor","sir","madam","rev","hon",
  "ba","ma","msc","bsc","bcom","mcom","be","me","mba","mca","bca","phd","md","ms","mbbs",
  "frcs","mrcp","dm","dnb","pg","ug","graduate","postgraduate","undergraduate",
  "diploma","certificate","degree","honours","distinction","first","class","second","third",
  // Common abbreviations
  "vs","etc","eg","ie","vol","pg","sec","ch","ed","no","num","ref","sl","sno",
  "ltd","pvt","inc","corp","co","dept","govt","ministry","org","assoc","assn",
  "approx","approx","est","pop","est","avg","max","min","total","sub","reg",
  // Adjectives, adverbs, common words
  "first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","last",
  "next","new","old","big","small","large","good","bad","high","low","long","short","same",
  "other","many","few","much","such","only","just","very","quite","too","more","most","less",
  "least","best","better","worst","worse","well","fast","slow","late","early","always","never",
  "often","sometimes","usually","generally","especially","particularly","mainly","mostly",
  "already","yet","still","again","also","even","rather","quite","almost","nearly","soon",
  // Nouns (common)
  "year","years","day","days","month","months","time","place","people","person","way","part",
  "work","life","world","school","college","university","institute","board","state","city",
  "india","district","village","town","street","road","area","zone","region","country","nation",
  "government","public","private","office","company","business","service","system","program",
  "project","plan","policy","law","rule","act","section","clause","article","report","form",
  "list","table","chart","graph","figure","number","amount","total","rate","level","point",
  "case","type","kind","group","team","member","staff","employee","officer","director","head",
  "president","secretary","treasurer","chairman","committee","council","board","authority",
  "result","outcome","effect","impact","benefit","purpose","reason","cause","issue","problem",
  "solution","method","process","step","stage","phase","period","term","session","meeting",
  "conference","workshop","seminar","training","course","class","lesson","subject","topic",
  "book","page","chapter","paragraph","sentence","word","language","english","tamil","hindi",
  // Numbers as words
  "one","two","three","four","five","six","seven","eight","nine","ten",
  "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen",
  "twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety","hundred","thousand",
  "million","billion","lakh","crore","rupees","rupee","rs","inr",
  // Months
  "january","february","march","april","may","june","july","august","september","october",
  "november","december","jan","feb","mar","apr","jun","jul","aug","sep","oct","nov","dec",
  // Days
  "monday","tuesday","wednesday","thursday","friday","saturday","sunday",
  "mon","tue","wed","thu","fri","sat","sun",
]);

// ============================================================
//  Core conversion function
// ============================================================

/**
 * Convert a single Bamini-encoded word to Unicode Tamil.
 * All replacements are applied in map order (longest-first).
 */
function convertBaminiWord(word) {
  let result = word;
  for (const [from, to] of BAMINI_MAP) {
    result = result.split(from).join(to);
  }
  return result;
}

/**
 * Split text into tokens: words and non-word separators (spaces, punctuation etc.)
 * Keeps separators so they can be re-joined exactly.
 */
function tokenize(text) {
  // Split on whitespace boundaries, keeping separators
  return text.split(/(\s+)/);
}

/**
 * Main conversion function.
 *
 * @param {string} inputText   Raw Bamini text (may contain English words)
 * @param {string} engMode     'smart' | 'dictionary' | 'none'
 * @returns {{ output: string, stats: { words, english, tamil } }}
 */
function bamini2unicode(inputText, engMode = 'smart') {
  const tokens = tokenize(inputText);
  let stats = { words: 0, english: 0, tamil: 0 };

  const output = tokens.map(token => {
    // Whitespace / empty tokens → pass through
    if (/^\s*$/.test(token)) return token;

    stats.words++;

    if (looksLikeEnglish(token, engMode)) {
      stats.english++;
      return token; // keep as-is
    }

    const converted = convertBaminiWord(token);
    stats.tamil++;
    return converted;
  });

  return {
    output: output.join(''),
    stats,
  };
}

// Export for app.js
window.BaminiConverter = { bamini2unicode };
