import { Fragment, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { bhagavadGitaVerses } from '@/services/bhagavad-gita';
import { transliterateDevanagariSyllables } from '@/services/translations';

function getVerseByChapterAndVerse(chapter: number, verse: number) {
  return bhagavadGitaVerses.find(
    (item) => item.chapter === chapter && item.verse === verse,
  );
}

export default function SanskritScreen() {
  const [chapter] = useState(1);
  const [verse] = useState(1);
  const [transliteratedCounter, setTransliteratedCounter] = useState(0);
  const selectedVerse = getVerseByChapterAndVerse(chapter, verse);
  const syllables = useMemo(() => {
    const verseText = selectedVerse?.sanskrit;
    if (!verseText) {
      return [];
    }

    return transliterateDevanagariSyllables(verseText);
  }, [selectedVerse?.sanskrit]);
  const shuffledSyllables = useMemo(
    () => [...syllables].sort(() => Math.random() - 0.5),
    [syllables],
  );

  useEffect(() => {
    setTransliteratedCounter(0);
  }, [selectedVerse?.sanskrit]);

  const handleSyllablePress = (syllable: { syllable: string; iast: string }) => {
    const verseText = selectedVerse?.sanskrit;
    if (!verseText) {
      return;
    }

    if (verseText.startsWith(syllable.syllable, transliteratedCounter)) {
      setTransliteratedCounter((previous) => previous + syllable.syllable.length);
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText type="title">hello sanskrit</ThemedText>
      <View style={styles.verseText}>
        {selectedVerse
          ? (() => {
              let position = 0;
              return selectedVerse.sanskrit.split(/(\s+|[।॥,;:!?()[\]{}]+)/).map((part, index) => {
                if (!part) {
                  return null;
                }
                if (/^\s+$|^[।॥,;:!?()[\]{}]+$/.test(part)) {
                  return <ThemedText key={`sep-${index}`}>{part}</ThemedText>;
                }

                const partStart = position;
                const partEnd = partStart + part.length;
                position = partEnd;

                return (
                  <ThemedText
                    key={`part-${index}`}
                    style={partEnd <= transliteratedCounter ? styles.transliteratedSyllable : undefined}
                  >
                    {part}
                  </ThemedText>
                );
              });
            })()
          : <ThemedText>Verse not found</ThemedText>}
      </View>
      <View style={styles.syllablesContainer}>
        {shuffledSyllables.map((syllable, index) => (
          <Pressable key={`${syllable.iast}-${index}`} onPress={() => handleSyllablePress(syllable)}>
            <ThemedText style={styles.syllableButtonLike}>
              {syllable.iast}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  verseText: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  syllablesContainer: {
    marginTop: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  syllableButtonLike: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  transliteratedSyllable: {
    color: 'green',
  },
});
