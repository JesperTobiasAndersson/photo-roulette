import { ShareResultButton } from "../src/components/ShareResultButton";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, TextInput, View, useWindowDimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { AnimatedEntrance } from "../src/components/AnimatedEntrance";
import { GAMES } from "../src/games/catalog";
import { COPYCAT_PACKS, COPYCAT_PEOPLE, type CopycatPack } from "../src/games/copycat/data";
import { Countdown, LocalScoreboard, LocalTopBar, PlayerNamesEditor } from "../src/games/local/components";
import { shuffled, useLocalGame } from "../src/games/local/useLocalGame";
import { useI18n, type Language } from "../src/lib/i18n";
import { playTimeUp, unlockSound } from "../src/lib/sound";
import { Confetti } from "../src/ui/Confetti";
import { Button, Card, Chip, Screen, SectionLabel, SegmentedControl } from "../src/ui/components";
import { colors, radius, space, touch, type, webInputReset, withAlpha } from "../src/ui/theme";

const GAME = GAMES.copycat;
const ACCENT = GAME.accent;
const SECONDS = ["60", "90", "120"] as const;
const TURNS = ["2", "3", "4"] as const;
const CUSTOM_KEY = "picklo_copycat_custom_names";
const TEAMS_KEY = "picklo_copycat_teams";

type CopycatGame = {
  teams: { id: string; name: string; score: number }[];
  /** Names in the order they come up (no repeats until every name has been used). */
  deck: string[];
  deckIndex: number;
  seconds: number;
  turnsPerTeam: number;
  turn: number;
  phase: "handover" | "acting" | "turn_end";
  endsAt: number;
  turnNames: { name: string; got: boolean }[];
};

const COPY = {
  en: {
    title: "Copycat",
    setupTitle: "Teams of two, one screen",
    setupBody:
      "Mirror this phone to the TV. One player in each team faces the screen and impersonates the person shown, without saying the name. The teammate sits with their back to the TV and guesses.",
    packs: "Who's in the pile?",
    custom: "Your own names",
    customHint: "One name per line. They are saved on this phone only and mixed into the pile.",
    customPlaceholder: "Grandpa Olle\nOur neighbour Maj-Britt",
    seconds: "Seconds per turn",
    turns: "Turns per team",
    start: "Start the game",
    needNames: "Pick a pack or add names of your own.",
    turnOf: (name: string) => `${name}'s turn`,
    progress: (a: number, b: number) => `Turn ${a}/${b}`,
    handover: "The guesser turns their back to the TV. The actor faces it. The clock starts when the game leader taps Start.",
    go: "Start",
    timeLeft: "Time left",
    actIt: "Impersonate – don't say the name!",
    skip: "Skip",
    gotIt: "Got it",
    photo: "Photo: Wikimedia Commons",
    timeUp: "Time's up!",
    turnScore: (name: string, n: number) => `${name} got ${n} right`,
    nextTeam: "Next team",
    seeResults: "See the results",
    finished: "Game over",
    winner: (names: string) => `${names} wins!`,
    draw: (names: string) => `Shared win: ${names}`,
    scoreboard: "Score",
    playAgain: "Play again",
    changeSetup: "Change teams or names",
  },
  sv: {
    title: "Copycat",
    setupTitle: "Lag om två, en skärm",
    setupBody:
      "Spegla den här mobilen till tv:n. En i varje lag sitter vänd mot skärmen och härmar personen som visas, utan att säga namnet. Lagkamraten sitter med ryggen mot tv:n och gissar.",
    packs: "Vilka ska vara med?",
    custom: "Egna namn",
    customHint: "Ett namn per rad. De sparas bara på den här mobilen och blandas in i högen.",
    customPlaceholder: "Morfar Olle\nGrannen Maj-Britt",
    seconds: "Sekunder per tur",
    turns: "Turer per lag",
    start: "Starta spelet",
    needNames: "Välj ett paket eller lägg till egna namn.",
    turnOf: (name: string) => `${name}s tur`,
    progress: (a: number, b: number) => `Tur ${a}/${b}`,
    handover: "Den som gissar vänder ryggen mot tv:n. Den som härmar sitter vänd mot den. Klockan startar när spelledaren trycker på Starta.",
    go: "Starta",
    timeLeft: "Tid kvar",
    actIt: "Härma – säg inte namnet!",
    skip: "Hoppa över",
    gotIt: "Rätt",
    photo: "Foto: Wikimedia Commons",
    timeUp: "Tiden är slut!",
    turnScore: (name: string, n: number) => `${name} fick ${n} rätt`,
    nextTeam: "Nästa lag",
    seeResults: "Visa resultatet",
    finished: "Spelet är slut",
    winner: (names: string) => `${names} vinner!`,
    draw: (names: string) => `Delad seger: ${names}`,
    scoreboard: "Poäng",
    playAgain: "Spela igen",
    changeSetup: "Byt lag eller namn",
  },
} satisfies Record<Language, unknown>;

const IMAGES = new Map(COPYCAT_PEOPLE.map((person) => [person.name, person.image]));

const parseCustom = (text: string) => [...new Set(text.split(/[\n,]/).map((name) => name.trim().slice(0, 40)).filter(Boolean))];

function newGame(teamNames: string[], names: string[], seconds: number, turnsPerTeam: number): CopycatGame {
  return {
    teams: teamNames.map((name, index) => ({ id: `t${index + 1}`, name, score: 0 })),
    deck: shuffled(names),
    deckIndex: 0,
    seconds,
    turnsPerTeam,
    turn: 0,
    phase: "handover",
    endsAt: 0,
    turnNames: [],
  };
}

export default function CopycatLocalScreen() {
  const { language } = useI18n();
  const copy = COPY[language];
  const { state: game, setState: setGame, loaded } = useLocalGame<CopycatGame>("copycat");
  const { width, height } = useWindowDimensions();
  // Mirrored to a TV the phone is usually held sideways: little height, so lay things out side by side.
  const flat = width > height && height < 520;
  const [teamNames, setTeamNamesRaw] = useState<string[]>([]);
  const [packs, setPacks] = useState<CopycatPack[]>(COPYCAT_PACKS.map((pack) => pack.id));
  const [custom, setCustomRaw] = useState("");
  const [seconds, setSeconds] = useState<(typeof SECONDS)[number]>("60");
  const [turns, setTurns] = useState<(typeof TURNS)[number]>("3");

  useEffect(() => {
    AsyncStorage.multiGet([CUSTOM_KEY, TEAMS_KEY])
      .then(([[, savedCustom], [, savedTeams]]) => {
        if (savedCustom) setCustomRaw((current) => current || savedCustom);
        const parsed = savedTeams ? (JSON.parse(savedTeams) as unknown) : null;
        if (Array.isArray(parsed)) setTeamNamesRaw((current) => (current.length ? current : parsed.filter((n) => typeof n === "string")));
      })
      .catch(() => undefined);
  }, []);
  const setCustom = (text: string) => {
    setCustomRaw(text);
    AsyncStorage.setItem(CUSTOM_KEY, text).catch(() => undefined);
  };
  const setTeamNames = (names: string[]) => {
    setTeamNamesRaw(names);
    AsyncStorage.setItem(TEAMS_KEY, JSON.stringify(names)).catch(() => undefined);
  };

  // End the turn when the clock runs out (also after a reload mid-turn).
  const acting = game?.phase === "acting";
  const endsAt = game?.endsAt ?? 0;
  useEffect(() => {
    if (!acting) return;
    const id = setInterval(() => {
      if (Date.now() < endsAt) return;
      playTimeUp();
      setGame((g) => (g.phase === "acting" ? { ...g, phase: "turn_end" } : g));
    }, 250);
    return () => clearInterval(id);
  }, [acting, endsAt, setGame]);

  // Keep the screen awake during a game (a phone mirrored to the TV would otherwise dim and lock).
  const playing = !!game;
  useEffect(() => {
    if (!playing || typeof navigator === "undefined" || typeof document === "undefined" || !("wakeLock" in navigator)) return;
    let lock: { release: () => Promise<void> } | null = null;
    const request = () => {
      if (document.visibilityState !== "visible") return;
      (navigator as any).wakeLock.request("screen").then((l: typeof lock) => (lock = l)).catch(() => undefined);
    };
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      document.removeEventListener("visibilitychange", request);
      lock?.release().catch(() => undefined);
    };
  }, [playing]);

  const totalTurns = game ? game.turnsPerTeam * game.teams.length : 0;
  const done = !!game && game.turn >= totalTurns;
  const topBar = <LocalTopBar title={copy.title} backHref={GAME.href} running={!!game && !done} onQuit={() => setGame(null)} />;

  if (!loaded) return <Screen topBar={topBar}>{null}</Screen>;

  // ---------------------------------------------------------------------------
  // Setup
  // ---------------------------------------------------------------------------
  if (!game) {
    const names = [...new Set([...COPYCAT_PEOPLE.filter((person) => packs.includes(person.pack)).map((person) => person.name), ...parseCustom(custom)])];
    const toggle = (id: CopycatPack) => setPacks((current) => (current.includes(id) ? current.filter((p) => p !== id) : [...current, id]));
    return (
      <Screen
        topBar={topBar}
        footer={
          <>
            {names.length === 0 ? <Text style={[type.small, { color: colors.warning, textAlign: "center" }]}>{copy.needNames}</Text> : null}
            <Button
              label={copy.start}
              icon="play"
              accent={ACCENT}
              disabled={teamNames.length < 2 || names.length === 0}
              onPress={() => setGame(newGame(teamNames, names, Number(seconds), Number(turns)))}
            />
          </>
        }
      >
        <View style={{ gap: space.xs }}>
          <Text style={[type.title, { color: colors.text }]}>{copy.setupTitle}</Text>
          <Text style={[type.body, { color: colors.textSecondary }]}>{copy.setupBody}</Text>
        </View>
        <PlayerNamesEditor names={teamNames} onChange={setTeamNames} min={2} max={8} accent={ACCENT} teams />
        <View style={{ gap: space.sm }}>
          <SectionLabel right={<Chip label={`${names.length}`} color={ACCENT} icon="people" />}>{copy.packs}</SectionLabel>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
            {COPYCAT_PACKS.map((pack) => {
              const on = packs.includes(pack.id);
              return (
                <Pressable
                  key={pack.id}
                  onPress={() => toggle(pack.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  style={({ pressed }) => ({
                    flexGrow: 1,
                    flexBasis: "45%",
                    minHeight: touch.min,
                    paddingHorizontal: space.md,
                    borderRadius: radius.md,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.sm,
                    backgroundColor: on ? withAlpha(ACCENT, 0.16) : colors.surface,
                    borderWidth: on ? 2 : 1,
                    borderColor: on ? ACCENT : colors.border,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Text style={{ fontSize: 20 }}>{pack.emoji}</Text>
                  <Text style={{ flex: 1, color: on ? colors.text : colors.textSecondary, fontSize: 15, fontWeight: "800" }}>{pack[language]}</Text>
                  <Ionicons name={on ? "checkbox" : "square-outline"} size={20} color={on ? ACCENT : colors.textSubtle} />
                </Pressable>
              );
            })}
          </View>
        </View>
        <View style={{ gap: space.sm }}>
          <SectionLabel>{copy.custom}</SectionLabel>
          <TextInput
            value={custom}
            onChangeText={setCustom}
            placeholder={copy.customPlaceholder}
            placeholderTextColor={colors.textSubtle}
            multiline
            autoCorrect={false}
            accessibilityLabel={copy.custom}
            style={[
              {
                minHeight: 96,
                borderRadius: radius.md,
                padding: space.md,
                backgroundColor: colors.sunken,
                borderWidth: 1.5,
                borderColor: colors.border,
                color: colors.text,
                fontSize: 17,
                lineHeight: 24,
                textAlignVertical: "top",
              },
              webInputReset,
            ]}
          />
          <Text style={[type.small, { color: colors.textMuted }]}>{copy.customHint}</Text>
        </View>
        <View style={{ gap: space.sm }}>
          <SectionLabel>{copy.seconds}</SectionLabel>
          <SegmentedControl value={seconds} onChange={setSeconds} accent={ACCENT} options={SECONDS.map((n) => ({ value: n, label: n }))} />
        </View>
        <View style={{ gap: space.sm }}>
          <SectionLabel>{copy.turns}</SectionLabel>
          <SegmentedControl value={turns} onChange={setTurns} accent={ACCENT} options={TURNS.map((n) => ({ value: n, label: n }))} />
        </View>
      </Screen>
    );
  }

  const scoreboard = (
    <View style={{ gap: space.sm }}>
      <SectionLabel>{copy.scoreboard}</SectionLabel>
      <LocalScoreboard players={game.teams} accent={ACCENT} />
    </View>
  );

  // ---------------------------------------------------------------------------
  // Game over
  // ---------------------------------------------------------------------------
  if (done) {
    const top = Math.max(...game.teams.map((team) => team.score));
    const winners = game.teams.filter((team) => team.score === top).map((team) => team.name);
    return (
      <Screen
        topBar={topBar}
        footer={
          <>
            <Button
              label={copy.playAgain}
              icon="refresh"
              accent={ACCENT}
              onPress={() =>
                // Keep going through the same shuffled pile, so names don't repeat.
                setGame({ ...newGame(game.teams.map((t) => t.name), [], game.seconds, game.turnsPerTeam), deck: game.deck, deckIndex: game.deckIndex })
              }
            />
            <Button label={copy.changeSetup} icon="settings-outline" variant="ghost" size="md" onPress={() => setGame(null)} />
          </>
        }
      >
        <Confetti />
        <AnimatedEntrance enterKey="ended" style={{ gap: space.lg }}>
          <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: space.xl }}>
            <Ionicons name="trophy" size={48} color={ACCENT} />
            <Text style={[type.title, { color: colors.text }]}>{copy.finished}</Text>
            <Text style={[type.heading, { color: ACCENT, textAlign: "center" }]}>
              {winners.length === 1 ? copy.winner(winners[0]) : copy.draw(winners.join(", "))}
            </Text>
          </Card>
          {scoreboard}
          <ShareResultButton game={GAME.title} scores={game.teams} accent={ACCENT} />
        </AnimatedEntrance>
      </Screen>
    );
  }

  const team = game.teams[game.turn % game.teams.length];
  const header = (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm }}>
      <Text numberOfLines={1} style={[type.title, { color: colors.text, flex: 1 }]}>
        {copy.turnOf(team.name)}
      </Text>
      <Chip label={copy.progress(game.turn + 1, totalTurns)} color={ACCENT} />
    </View>
  );

  // ---------------------------------------------------------------------------
  // Get into position
  // ---------------------------------------------------------------------------
  if (game.phase === "handover") {
    return (
      <Screen
        maxWidth={flat ? 900 : undefined}
        topBar={flat ? undefined : topBar}
        footer={
          <Button
            label={copy.go}
            icon="timer"
            accent={ACCENT}
            onPress={() => {
              unlockSound();
              setGame((g) => ({ ...g, phase: "acting", endsAt: Date.now() + g.seconds * 1000, turnNames: [] }));
            }}
          />
        }
      >
        <AnimatedEntrance enterKey={`handover-${game.turn}`} style={{ gap: space.md }}>
          {header}
          <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: flat ? space.md : space.xl, flexDirection: flat ? "row" : "column", gap: space.lg }}>
            <Ionicons name="people" size={flat ? 40 : 56} color={ACCENT} />
            <Text style={[type.body, { color: colors.textSecondary, textAlign: flat ? "left" : "center", flex: flat ? 1 : undefined }]}>{copy.handover}</Text>
          </Card>
          {flat ? null : scoreboard}
        </AnimatedEntrance>
      </Screen>
    );
  }

  // ---------------------------------------------------------------------------
  // Impersonating
  // ---------------------------------------------------------------------------
  if (game.phase === "acting") {
    // Endless play: start over from the top if every name has come up.
    const name = game.deck[game.deckIndex % game.deck.length];
    const image = IMAGES.get(name) ?? null;
    const answer = (got: boolean) =>
      setGame((g) => ({
        ...g,
        deckIndex: g.deckIndex + 1,
        teams: got ? g.teams.map((t) => (t.id === team.id ? { ...t, score: t.score + 1 } : t)) : g.teams,
        turnNames: [...g.turnNames, { name, got }],
      }));
    const photoSize = flat ? Math.max(160, height - 140) : Math.min(width - 2 * space.lg, 300);
    const buttons = (
      <View style={{ flexDirection: "row", gap: space.sm }}>
        <Button label={copy.skip} icon="play-skip-forward" variant="secondary" style={{ flex: 1 }} onPress={() => answer(false)} />
        <Button label={copy.gotIt} icon="checkmark" accent={colors.success} style={{ flex: 1 }} onPress={() => answer(true)} />
      </View>
    );
    const photo = image ? (
      <View style={{ alignItems: "center", gap: 4 }}>
        <Image
          source={{ uri: image }}
          accessibilityLabel={name}
          style={{ width: photoSize * 0.8, height: photoSize, borderRadius: radius.lg, backgroundColor: colors.surfaceRaised }}
          resizeMode="cover"
        />
        <Text style={{ color: colors.textSubtle, fontSize: 11 }}>{copy.photo}</Text>
      </View>
    ) : null;
    const nameText = (
      <Text adjustsFontSizeToFit numberOfLines={3} style={{ color: colors.text, fontSize: flat ? 44 : 40, lineHeight: flat ? 52 : 48, fontWeight: "900", textAlign: "center" }}>
        {name}
      </Text>
    );
    const right = <Chip label={`${team.name}: ${game.turnNames.filter((w) => w.got).length}`} color={colors.success} icon="checkmark" />;

    if (flat) {
      return (
        <Screen maxWidth={900} contentStyle={{ flexDirection: "row", gap: space.lg, alignItems: "center" }}>
          {photo}
          <View style={{ flex: 1, gap: space.md }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              {right}
              <Countdown endsAt={game.endsAt} accent={ACCENT} label={copy.timeLeft} />
            </View>
            {nameText}
            <Text style={[type.small, { color: colors.textMuted, textAlign: "center" }]}>{copy.actIt}</Text>
            {buttons}
          </View>
        </Screen>
      );
    }
    return (
      <Screen topBar={topBar} footer={buttons}>
        <View style={{ gap: space.md }}>
          <Countdown endsAt={game.endsAt} accent={ACCENT} label={copy.timeLeft} />
          <AnimatedEntrance enterKey={`name-${game.deckIndex}`} distance={8}>
            <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: space.xl, gap: space.md }}>
              {photo}
              {nameText}
              <Text style={[type.small, { color: colors.textMuted }]}>{copy.actIt}</Text>
            </Card>
          </AnimatedEntrance>
          {right}
        </View>
      </Screen>
    );
  }

  // ---------------------------------------------------------------------------
  // Turn summary
  // ---------------------------------------------------------------------------
  const lastTurn = game.turn + 1 >= totalTurns;
  return (
    <Screen
      maxWidth={flat ? 900 : undefined}
      topBar={flat ? undefined : topBar}
      footer={
        <Button
          label={lastTurn ? copy.seeResults : copy.nextTeam}
          icon={lastTurn ? "flag" : "swap-horizontal"}
          accent={ACCENT}
          onPress={() => // The name left on the screen when the time ran out has been seen by everyone: move past it.
            setGame((g) => ({ ...g, turn: g.turn + 1, phase: "handover", turnNames: [], deckIndex: g.deckIndex + 1 }))}
        />
      }
    >
      <AnimatedEntrance enterKey={`end-${game.turn}`} style={{ gap: space.md }}>
        <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: flat ? space.md : space.xl }}>
          {flat ? null : <Ionicons name="alarm" size={48} color={ACCENT} />}
          <Text style={[type.title, { color: colors.text }]}>{copy.timeUp}</Text>
          <Text style={[type.heading, { color: ACCENT, textAlign: "center" }]}>{copy.turnScore(team.name, game.turnNames.filter((w) => w.got).length)}</Text>
        </Card>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
          {game.turnNames.map((w, i) => (
            <Chip key={`${w.name}-${i}`} label={w.name} color={w.got ? colors.success : colors.textMuted} icon={w.got ? "checkmark" : "play-skip-forward"} />
          ))}
        </View>
        {scoreboard}
      </AnimatedEntrance>
    </Screen>
  );
}
