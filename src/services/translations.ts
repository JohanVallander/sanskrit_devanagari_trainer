export const devanagariToIast: Record<string, string> = {
  "अ": "a",
  "आ": "ā",
  "इ": "i",
  "ई": "ī",
  "उ": "u",
  "ऊ": "ū",
  "ऋ": "ṛ",
  "ॠ": "ṝ",
  "ऌ": "ḷ",
  "ॡ": "ḹ",
  "ऍ": "e",
  "ऎ": "e",
  "ए": "e",
  "ऐ": "ai",
  "ऑ": "o",
  "ऒ": "o",
  "ओ": "o",
  "औ": "au",
  "अं": "aṃ",
  "अः": "aḥ",
  "क": "ka",
  "ख": "kha",
  "ग": "ga",
  "घ": "gha",
  "ङ": "ṅa",
  "च": "ca",
  "छ": "cha",
  "ज": "ja",
  "झ": "jha",
  "ञ": "ña",
  "ट": "ṭa",
  "ठ": "ṭha",
  "ड": "ḍa",
  "ढ": "ḍha",
  "ण": "ṇa",
  "त": "ta",
  "थ": "tha",
  "द": "da",
  "ध": "dha",
  "न": "na",
  "प": "pa",
  "फ": "pha",
  "ब": "ba",
  "भ": "bha",
  "म": "ma",
  "य": "ya",
  "र": "ra",
  "ल": "la",
  "व": "va",
  "श": "śa",
  "ष": "ṣa",
  "स": "sa",
  "ह": "ha",
  "ा": "ā",
  "ि": "i",
  "ी": "ī",
  "ु": "u",
  "ू": "ū",
  "ृ": "ṛ",
  "ॄ": "ṝ",
  "ॢ": "ḷ",
  "ॣ": "ḹ",
  "े": "e",
  "ै": "ai",
  "ो": "o",
  "ौ": "au",
  "्": "",
  "ं": "ṃ",
  "ः": "ḥ",
  "ँ": "m̐",
  "ऺ": "ẓ",
  "ऻ": "e",
  "़": "",
  "ॅ": "e",
  "ॆ": "e",
  "ॉ": "o",
  "ॊ": "o",
  "ऽ": "'",
  "।": ".",
  "॥": "..",
  "ॐ": "oṃ",
  "ख़": "kha",
  "ग़": "ga",
  "ज़": "za",
  "ड़": "ṛa",
  "ढ़": "ṛha",
  "फ़": "fa",
  "य़": "ya",
};

const devanagariKeys = Object.keys(devanagariToIast).sort((a, b) => b.length - a.length);

export function transliterateDevanagari(input: string): string {
  let output = "";
  let index = 0;

  while (index < input.length) {
    let matched = false;

    for (const key of devanagariKeys) {
      if (input.startsWith(key, index)) {
        output += devanagariToIast[key];
        index += key.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      output += input[index];
      index += 1;
    }
  }

  return output;
}

export type SanskritSyllable = {
  syllable: string;
  iast: string;
};

function isDevanagariMark(character: string): boolean {
  return /[ािीुूृॄॢॣेैोौंःँ्ऽ़॒॑]/.test(character);
}

function isDevanagariConsonant(character: string): boolean {
  return /[क-हक़-य़]/.test(character) && !isDevanagariMark(character);
}

export function transliterateDevanagariSyllables(input: string): SanskritSyllable[] {
  const syllables: SanskritSyllable[] = [];
  let current = "";

  const flush = () => {
    if (!current) {
      return;
    }

    const iast = transliterateDevanagari(current);
    syllables.push({ syllable: current, iast });
    current = "";
  };

  for (const character of input) {
    if (/\s|[।॥,;:!?()\[\]{}]/.test(character)) {
      flush();
      continue;
    }

    if (!current) {
      current = character;
      continue;
    }

    const previous = current[current.length - 1];

    if (
      isDevanagariConsonant(character) &&
      !isDevanagariMark(previous) &&
      previous !== "" &&
      !/\s/.test(previous)
    ) {
      flush();
    }

    current += character;
  }

  flush();

  return syllables.filter(({ syllable }) => syllable.trim().length > 0);
}
