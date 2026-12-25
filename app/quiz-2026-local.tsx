import { ShareResultButton } from "../src/components/ShareResultButton";
import React, { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AnimatedEntrance } from "../src/components/AnimatedEntrance";
import { GAMES } from "../src/games/catalog";
import { YEAR_QUIZ_QUESTIONS } from "../src/games/year-quiz/data";
import { LocalScoreboard, LocalTopBar, PlayerNamesEditor, useRememberedPlayerNames } from "../src/games/local/components";
import { localPlayerId, shuffled, useLocalGame } from "../src/games/local/useLocalGame";
import { useI18n, type Language } from "../src/lib/i18n";
import { Button, Card, Chip, Screen, SectionLabel, SegmentedControl } from "../src/ui/components";
import { colors, radius, space, touch, type, withAlpha } from "../src/ui/theme";

const GAME = GAMES.yearQuiz;
const ACCENT = GAME.accent;
const MIN_PLAYERS = 2;
const MAX_PLAYERS = 20;
const ROUND_OPTIONS = ["10", "20", "30"] as const;

type YearQuizLocalGame = {
  players: { id: string; name: string; score: number }[];
  questionIds: string[];
  index: number;
  phase: "question" | "answer";
  closestIds: string[];
};

const COPY = {
  en: {
    title: "Quiz 2026 · one phone",
    setupTitle: "One phone, everyone answers",
    setupBody: "Add the players or teams. Show the phone to everyone or read the question out loud, everyone picks A, B or C, then show the answer.",
    rounds: "Questions",
    start: "Start the game",
    progress: (a: number, b: number) => `Question ${a}/${b}`,
    guessHint: "Each player or team decides on A, B or C. Count to three and say it at the same time.",
    showAnswer: "Show the answer",
    answer: "The answer",
    whoClosest: "Who got it right? Tap everyone who did.",
    next: "Next question",
    finish: "Finish the game",
    scoreboard: "Scoreboard",
    finished: "Game over",
    winner: (names: string) => `Winner: ${names}`,
    playAgain: "Play again – new questions",
    changeSetup: "Change players",
  },
  sv: {
    title: "Quiz 2026 · en telefon",
    setupTitle: "En telefon, alla svarar",
    setupBody: "Lägg till spelarna eller lagen. Visa telefonen för alla eller läs frågan högt, alla väljer A, B eller C och sedan visar ni svaret.",
    rounds: "Frågor",
    start: "Starta spelet",
    progress: (a: number, b: number) => `Fråga ${a}/${b}`,
    guessHint: "Varje spelare eller lag bestämmer sig för A, B eller C. Räkna till tre och säg det samtidigt.",
    showAnswer: "Visa svaret",
    answer: "Rätt svar",
    whoClosest: "Vem hade rätt? Tryck på alla som hade det.",
    next: "Nästa fråga",
    finish: "Avsluta spelet",
    scoreboard: "Poängtavla",
    finished: "Spelet är slut",
    winner: (names: string) => `Vinnare: ${names}`,
    playAgain: "Spela igen – nya frågor",
    changeSetup: "Byt spelare",
  },
} satisfies Record<Language, unknown>;

const QUESTIONS = new Map(YEAR_QUIZ_QUESTIONS.map((question) => [question.id, question]));

const SEEN_KEY = "picklo_quiz2026_seen";

/** Questions this phone has not had come first; earlier ones only fill up when too few are left. */
function pickQuestions(rounds: number, seen: string[]) {
  const ids = shuffled(YEAR_QUIZ_QUESTIONS).map((question) => question.id);
  return [...ids.filter((id) => !seen.includes(id)), ...ids.filter((id) => seen.includes(id))].slice(0, rounds);
}

function newGame(names: string[], questionIds: string[]): YearQuizLocalGame {
  return {
    players: names.map((name, index) => ({ id: localPlayerId(index), name, score: 0 })),
    questionIds,
    index: 0,
    phase: "question",
    closestIds: [],
  };
}

export default function Quiz2026LocalScreen() {
  const { language } = useI18n();
  const copy = COPY[language];
  const { state: game, setState: setGame, loaded } = useLocalGame<YearQuizLocalGame>("quiz-2026");
  const [names, setNames] = useRememberedPlayerNames();
  const [rounds, setRounds] = useState<(typeof ROUND_OPTIONS)[number]>("20");

  // Remembers which questions have been asked on this phone, so "play again" brings new ones.
  const seen = useRef<string[]>([]);
  useEffect(() => {
    AsyncStorage.getItem(SEEN_KEY)
      .then((saved) => {
        const parsed = saved ? (JSON.parse(saved) as unknown) : null;
        if (Array.isArray(parsed)) seen.current = parsed.filter((id) => typeof id === "string");
      })
      .catch(() => undefined);
  }, []);
  const start = (playerNames: string[], count: number) => {
    const ids = pickQuestions(count, seen.current);
    const all = [...new Set([...seen.current, ...ids])];
    // When every question has been asked, start over from this game.
    seen.current = all.length >= YEAR_QUIZ_QUESTIONS.length ? ids : all;
    AsyncStorage.setItem(SEEN_KEY, JSON.stringify(seen.current)).catch(() => undefined);
    setGame(newGame(playerNames, ids));
  };

  const done = !!game && game.index >= game.questionIds.length;
  const topBar = <LocalTopBar title={copy.title} backHref={GAME.href} running={!!game && !done} onQuit={() => setGame(null)} />;

  if (!loaded) return <Screen topBar={topBar}>{null}</Screen>;

  if (!game) {
    return (
      <Screen
        topBar={topBar}
        footer={<Button label={copy.start} icon="play" accent={ACCENT} disabled={names.length < MIN_PLAYERS} onPress={() => start(names, Number(rounds))} />}
      >
        <View style={{ gap: space.xs }}>
          <Text style={[type.title, { color: colors.text }]}>{copy.setupTitle}</Text>
          <Text style={[type.body, { color: colors.textSecondary }]}>{copy.setupBody}</Text>
        </View>
        <PlayerNamesEditor names={names} onChange={setNames} min={MIN_PLAYERS} max={MAX_PLAYERS} accent={ACCENT} />
        <View style={{ gap: space.sm }}>
          <SectionLabel>{copy.rounds}</SectionLabel>
          <SegmentedControl value={rounds} onChange={setRounds} accent={ACCENT} options={ROUND_OPTIONS.map((n) => ({ value: n, label: n }))} />
        </View>
      </Screen>
    );
  }

  const scoreboard = (
    <View style={{ gap: space.sm }}>
      <SectionLabel>{copy.scoreboard}</SectionLabel>
      <LocalScoreboard players={game.players} accent={ACCENT} />
    </View>
  );

  if (done) {
    const top = Math.max(...game.players.map((p) => p.score));
    const winners = game.players.filter((p) => p.score === top);
    return (
      <Screen
        topBar={topBar}
        footer={
          <>
            <Button label={copy.playAgain} icon="refresh" accent={ACCENT} onPress={() => start(game.players.map((p) => p.name), game.questionIds.length)} />
            <Button label={copy.changeSetup} icon="settings-outline" variant="ghost" size="md" onPress={() => setGame(null)} />
          </>
        }
      >
        <AnimatedEntrance enterKey="ended" style={{ gap: space.lg }}>
          <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: space.xl }}>
            <Ionicons name="trophy" size={48} color={ACCENT} />
            <Text style={[type.title, { color: colors.text }]}>{copy.finished}</Text>
            <Text style={[type.heading, { color: ACCENT, textAlign: "center" }]}>{copy.winner(winners.map((p) => p.name).join(", "))}</Text>
          </Card>
          {scoreboard}
          <ShareResultButton game={GAME.title} scores={game.players} accent={ACCENT} />
        </AnimatedEntrance>
      </Screen>
    );
  }

  const question = QUESTIONS.get(game.questionIds[game.index]);
  const text = question ? (language === "sv" ? question.sv : question.en) : "";
  const options = question ? (language === "sv" ? question.optionsSv : question.optionsEn) : [];
  const last = game.index === game.questionIds.length - 1;

  const next = () =>
    setGame((g) => ({
      ...g,
      players: g.players.map((p) => (g.closestIds.includes(p.id) ? { ...p, score: p.score + 1 } : p)),
      index: g.index + 1,
      phase: "question",
      closestIds: [],
    }));

  return (
    <Screen
      topBar={topBar}
      footer={
        game.phase === "question" ? (
          <Button label={copy.showAnswer} icon="eye-outline" accent={ACCENT} onPress={() => setGame((g) => ({ ...g, phase: "answer" }))} />
        ) : (
          <Button label={last ? copy.finish : copy.next} icon={last ? "flag" : "play-forward"} accent={ACCENT} onPress={next} />
        )
      }
    >
      <AnimatedEntrance enterKey={`q-${game.index}-${game.phase}`} style={{ gap: space.md }}>
        <Chip label={copy.progress(game.index + 1, game.questionIds.length)} color={ACCENT} icon="albums" />
        <Card accent={ACCENT} style={{ gap: space.md, paddingVertical: space.xl }}>
          <Text style={{ color: colors.text, fontSize: 24, lineHeight: 32, fontWeight: "800" }}>{text}</Text>
          <View style={{ gap: space.sm }}>
            {options.map((option, index) => {
              const right = game.phase === "answer" && question?.answer === index;
              return (
                <View
                  key={option}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.md,
                    padding: space.md,
                    borderRadius: radius.md,
                    backgroundColor: right ? withAlpha(colors.success, 0.16) : colors.sunken,
                    borderWidth: right ? 2 : 1,
                    borderColor: right ? colors.success : colors.border,
                  }}
                >
                  <Text style={{ color: right ? colors.success : ACCENT, fontWeight: "900", fontSize: 18, width: 20 }}>{"ABC"[index]}</Text>
                  <Text style={[type.bodyStrong, { color: colors.text, flex: 1 }]}>{option}</Text>
                  {right ? <Ionicons name="checkmark-circle" size={22} color={colors.success} /> : null}
                </View>
              );
            })}
          </View>
          {game.phase === "question" ? <Text style={[type.small, { color: colors.textMuted }]}>{copy.guessHint}</Text> : null}
        </Card>

        {game.phase === "answer" ? (
          <View style={{ gap: space.sm }}>
            <Text style={[type.body, { color: colors.textSecondary }]}>{copy.whoClosest}</Text>
            {game.players.map((player) => {
              const on = game.closestIds.includes(player.id);
              return (
                <Pressable
                  key={player.id}
                  onPress={() =>
                    setGame((g) => ({ ...g, closestIds: on ? g.closestIds.filter((id) => id !== player.id) : [...g.closestIds, player.id] }))
                  }
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={({ pressed }) => ({
                    minHeight: touch.primary,
                    paddingHorizontal: space.lg,
                    borderRadius: radius.lg,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.md,
                    backgroundColor: on ? withAlpha(colors.success, 0.16) : colors.surface,
                    borderWidth: 2,
                    borderColor: on ? colors.success : colors.border,
                    opacity: pressed ? 0.9 : 1,
                  })}
                >
                  <Ionicons name={on ? "checkmark-circle" : "ellipse-outline"} size={26} color={on ? colors.success : colors.textSubtle} />
                  <Text numberOfLines={1} style={{ flex: 1, color: colors.text, fontSize: 18, fontWeight: "800" }}>
                    {player.name}
                  </Text>
                  <Text style={{ color: colors.textMuted, fontWeight: "800" }}>
                    {player.score}
                    {on ? <Text style={{ color: colors.success }}> +1</Text> : null}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : (
          scoreboard
        )}
      </AnimatedEntrance>
    </Screen>
  );
}
