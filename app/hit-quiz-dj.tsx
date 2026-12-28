import React, { useState } from "react";
import { Linking, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WebSeo } from "../src/components/WebSeo";
import { GAMES } from "../src/games/catalog";
import { HIT_QUIZ_SONGS, spotifySearchUrl } from "../src/games/hit-quiz/data";
import { useI18n } from "../src/lib/i18n";
import { Screen, TextField, TopBar } from "../src/ui/components";
import { colors, radius, space, type, withAlpha } from "../src/ui/theme";

const GAME = GAMES.hitQuiz;
const ACCENT = GAME.accent;

const COPY = {
  en: {
    title: "Hit Quiz – DJ",
    intro: "Keep this page on a phone the others can't see. When the TV shows a song number, tap that number here: Spotify opens with the song, and you press play.",
    find: "Song number",
    findPlaceholder: "e.g. 12",
    open: "Open in Spotify",
    none: "No song has that number.",
  },
  sv: {
    title: "Hit Quiz – DJ",
    intro: "Ha den här sidan i en mobil som de andra inte ser. När tv:n visar ett låtnummer trycker du på det numret här: Spotify öppnas med låten och du trycker på play.",
    find: "Låtnummer",
    findPlaceholder: "t.ex. 12",
    open: "Öppna i Spotify",
    none: "Ingen låt har det numret.",
  },
};

/** The DJ's cheat sheet: which song belongs to which number, with a link that opens it in Spotify. */
export default function HitQuizDjScreen() {
  const { language } = useI18n();
  const copy = COPY[language];
  const [query, setQuery] = useState("");
  const wanted = query.trim();
  const songs = wanted ? HIT_QUIZ_SONGS.filter((song) => String(song.number) === wanted) : HIT_QUIZ_SONGS;

  return (
    <Screen topBar={<TopBar title={copy.title} backHref={GAME.href} />} keepKeyboard>
      <WebSeo title={`${copy.title} | Picklo`} description={copy.intro} path="/hit-quiz-dj" robots="noindex,follow" share="hit-quiz" />
      <Text style={[type.small, { color: colors.textMuted }]}>{copy.intro}</Text>
      <TextField label={copy.find} value={query} onChangeText={(text) => setQuery(text.replace(/[^0-9]/g, "").slice(0, 3))} placeholder={copy.findPlaceholder} keyboardType="number-pad" inputMode="numeric" accent={ACCENT} maxLength={3} />
      {songs.length === 0 ? <Text style={[type.small, { color: colors.warning }]}>{copy.none}</Text> : null}
      <View style={{ gap: space.sm }}>
        {songs.map((song) => (
          <Pressable
            key={song.id}
            accessibilityRole="link"
            accessibilityLabel={`${song.number}. ${song.artist} – ${song.title}. ${copy.open}`}
            onPress={() => Linking.openURL(spotifySearchUrl(song)).catch(() => undefined)}
            style={{ flexDirection: "row", alignItems: "center", gap: space.md, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }}
          >
            <View style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: withAlpha(ACCENT, 0.18) }}>
              <Text style={{ color: ACCENT, fontWeight: "900", fontSize: 20 }}>{song.number}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text numberOfLines={2} style={{ color: colors.text, fontSize: 16, lineHeight: 21, fontWeight: "800" }}>{song.title}</Text>
              <Text numberOfLines={1} style={{ color: colors.textMuted, fontSize: 14, lineHeight: 19 }}>{song.artist}</Text>
            </View>
            <Ionicons name="play-circle" size={34} color="#1DB954" />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
