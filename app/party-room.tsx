import { hitQuizSong, spotifySearchUrl } from "../src/games/hit-quiz/data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TeamDraw, type DrawnTeam } from "../src/components/TeamDraw";
import { ShareResultButton } from "../src/components/ShareResultButton";
import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Linking, Pressable, Text, View, useWindowDimensions } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AnimatedEntrance } from "../src/components/AnimatedEntrance";
import { PlayAgainFooter } from "../src/components/PlayAgainFooter";
import { ShareButton } from "../src/components/ShareButton";
import { GAMES } from "../src/games/catalog";
import { LocalScoreboard, PlayerPicker } from "../src/games/local/components";
import { leaveParty, nextRound, resetParty, revealRound, startParty, submitChoice, submitGuess, voteForPlayer } from "../src/games/party/api";
import type { PartyGame } from "../src/games/party/types";
import { usePartyRoom } from "../src/games/party/usePartyRoom";
import { Confetti } from "../src/ui/Confetti";
import { useI18n, type Language } from "../src/lib/i18n";
import { confirmAction, showAlert } from "../src/lib/notify";
import { SITE_URL } from "../src/lib/site";
import { Button, Card, Chip, RoomCodeBadge, Screen, SectionLabel, SegmentedControl, TextField, TopBar, goBackOr } from "../src/ui/components";
import { colors, radius, space, type, withAlpha } from "../src/ui/theme";

function asString(v: unknown): string {
  if (typeof v === "string") return v;
  if (Array.isArray(v) && typeof v[0] === "string") return v[0];
  return "";
}

const GAME_INFO: Record<PartyGame, (typeof GAMES)["mostLikely"]> = { most_likely: GAMES.mostLikely, estimate: GAMES.estimate, year_quiz: GAMES.yearQuiz, hit_quiz: GAMES.hitQuiz, hit_year: GAMES.hitQuiz };
const MIN_PLAYERS: Record<PartyGame, number> = { most_likely: 3, estimate: 2, year_quiz: 2, hit_quiz: 2, hit_year: 2 };
/** Games answered with A, B or C. */
const isChoiceGame = (game: PartyGame) => game === "year_quiz" || game === "hit_quiz" || game === "hit_year";
const ROUND_OPTIONS = ["5", "10", "15", "20", "30"] as const;
const ROUNDS_FOR: Record<PartyGame, readonly (typeof ROUND_OPTIONS)[number][]> = {
  most_likely: ["5", "10", "15"],
  estimate: ["5", "10", "15"],
  year_quiz: ["10", "20", "30"],
  hit_quiz: ["10", "15", "20"],
  hit_year: ["10", "15", "20"],
};

const COPY = {
  en: {
    loading: "Loading the room…",
    notInRoom: "You're not in this room any more.",
    toStart: "Back to the game",
    roomCode: "Room code",
    invite: "Invite friends",
    inviteMessage: (title: string, code: string) => `Play ${title} with me on Picklo! Room code: ${code}`,
    players: "Players",
    you: "You",
    host: "Host",
    rounds: "Rounds",
    start: "Start the game",
    needPlayers: (n: number, min: number) => `At least ${min} players are needed (${n}/${min}).`,
    waitingHost: "Waiting for the host to start the game.",
    round: (a: number, b: number) => `Round ${a}/${b}`,
    mostLikely: "Who's most likely to…",
    voteHint: "Vote for the player who fits best. You can vote for yourself.",
    guessHint: (unit: string) => (unit ? `Your guess (${unit})` : "Your guess"),
    guessPlaceholder: "Type a number",
    send: "Send answer",
    change: "Change answer",
    sent: "Answer sent. You can change it until everyone has answered.",
    answered: (a: number, b: number) => `${a}/${b} answered`,
    revealNow: "Show the result now",
    votes: (n: number) => `${n} vote${n === 1 ? "" : "s"}`,
    groupPicked: "The group picked",
    nobodyVoted: "Nobody voted this round.",
    correct: "The answer",
    pickHint: "Pick A, B or C.",
    screenVote: "Vote on your phone.",
    song: (n: number) => `Song ${n}`,
    djPlays: "The DJ plays the song",
    songWas: "The song was",
    playSong: "Play in Spotify",
    playHint: "Play the song, then answer: which year?",
    leaderHint: "You play the songs: each question has a button that opens the song in Spotify.",
    djHint: "DJ: open picklo.app/hit-quiz-dj on another phone to see which song is which number.",
    drawTeams: "Draw teams with the wheel",
    drawAgain: "Draw the teams again",
    screenGuess: "Type your guess on your phone.",
    screenJoin: (address: string) => `Join on your phone: ${address}`,
    noAnswer: "No answer",
    noGuess: "No guess",
    off: (d: string) => `off by ${d}`,
    exact: "spot on!",
    youScored: (n: number) => `You scored +${n}`,
    noPoints: "No points this round",
    scoreboard: "Scoreboard",
    next: "Next round",
    finish: "See the results",
    waitingNext: "Waiting for the host to continue…",
    finished: "Game over",
    playAgain: "Play again",
    winner: (names: string) => `Winner: ${names}`,
    titles: "Most titles",
    titlesCount: (n: number) => `${n} title${n === 1 ? "" : "s"}`,
    leaveTitle: "Leave the room?",
    leaveBody: "You'll leave this game. You can rejoin with the room code while it's in the lobby.",
    leave: "Leave",
    stay: "Stay",
    failed: "Something went wrong",
    enterNumber: "Enter a number",
  },
  sv: {
    loading: "Laddar rummet…",
    notInRoom: "Du är inte med i det här rummet längre.",
    toStart: "Tillbaka till spelet",
    roomCode: "Rumskod",
    invite: "Bjud in vänner",
    inviteMessage: (title: string, code: string) => `Spela ${title} med mig på Picklo! Rumskod: ${code}`,
    players: "Spelare",
    you: "Du",
    host: "Värd",
    rounds: "Rundor",
    start: "Starta spelet",
    needPlayers: (n: number, min: number) => `Minst ${min} spelare behövs (${n}/${min}).`,
    waitingHost: "Väntar på att värden startar spelet.",
    round: (a: number, b: number) => `Runda ${a}/${b}`,
    mostLikely: "Vem är mest trolig att…",
    voteHint: "Rösta på den som passar bäst. Du får rösta på dig själv.",
    guessHint: (unit: string) => (unit ? `Din gissning (${unit})` : "Din gissning"),
    guessPlaceholder: "Skriv ett tal",
    send: "Skicka svar",
    change: "Ändra svar",
    sent: "Svaret är skickat. Du kan ändra det tills alla har svarat.",
    answered: (a: number, b: number) => `${a}/${b} har svarat`,
    revealNow: "Visa resultatet nu",
    votes: (n: number) => `${n} ${n === 1 ? "röst" : "röster"}`,
    groupPicked: "Gruppen valde",
    nobodyVoted: "Ingen röstade den här rundan.",
    correct: "Rätt svar",
    pickHint: "Välj A, B eller C.",
    screenVote: "Rösta i mobilen.",
    song: (n: number) => `Låt ${n}`,
    djPlays: "DJ:n spelar låten",
    songWas: "Låten var",
    playSong: "Spela i Spotify",
    playHint: "Spela låten och svara sedan: vilket år?",
    leaderHint: "Du spelar låtarna: vid varje fråga finns en knapp som öppnar låten i Spotify.",
    djHint: "DJ: öppna picklo.app/hit-quiz-dj i en annan mobil för att se vilken låt som har vilket nummer.",
    drawTeams: "Lotta lag med hjulet",
    drawAgain: "Lotta lagen igen",
    screenGuess: "Skriv er gissning i mobilen.",
    screenJoin: (address: string) => `Gå med i mobilen: ${address}`,
    noAnswer: "Inget svar",
    noGuess: "Ingen gissning",
    off: (d: string) => `${d} fel`,
    exact: "exakt rätt!",
    youScored: (n: number) => `Du fick +${n}`,
    noPoints: "Inga poäng den här rundan",
    scoreboard: "Poängtavla",
    next: "Nästa runda",
    finish: "Visa resultatet",
    waitingNext: "Väntar på att värden går vidare…",
    finished: "Spelet är slut",
    playAgain: "Spela igen",
    winner: (names: string) => `Vinnare: ${names}`,
    titles: "Flest titlar",
    titlesCount: (n: number) => `${n} ${n === 1 ? "titel" : "titlar"}`,
    leaveTitle: "Lämna rummet?",
    leaveBody: "Du lämnar spelet. Du kan gå med igen med rumskoden medan rummet är i lobbyn.",
    leave: "Lämna",
    stay: "Stanna",
    failed: "Något gick fel",
    enterNumber: "Skriv ett tal",
  },
} satisfies Record<Language, unknown>;

const formatNumber = (value: number, language: Language) =>
  value.toLocaleString(language === "sv" ? "sv-SE" : "en-US", { maximumFractionDigits: 2 });

/** An answer or a guess: like formatNumber, but a year (no unit, four digits) is written "1963", not "1 963". */
const formatAnswer = (value: number, unit: string, language: Language) =>
  !unit && Number.isInteger(value) && value >= 1000 && value <= 2100 ? String(value) : formatNumber(value, language);

/** "1 234,5" / "1,234.5" / "1234" → 1234.5; null when it isn't a number. */
function parseGuess(input: string): number | null {
  const cleaned = input.replace(/[\s ]/g, "").replace(/,(?=\d{1,2}$)/, ".").replace(/,/g, "");
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export default function PartyRoomScreen() {
  const { language, translateError } = useI18n();
  const copy = COPY[language];
  const params = useLocalSearchParams();
  const roomId = asString(params.roomId);
  const playerId = asString(params.playerId);
  const { room, players: everyone, round, answers, me, myAnswer, isHost, loading, refresh } = usePartyRoom(roomId, playerId);
  // TV mode: the screen hosts the room but is not one of the players.
  const players = useMemo(() => everyone.filter((player) => !player.spectator), [everyone]);
  const isScreen = !!me?.spectator;
  const wide = isScreen ? 1000 : undefined;
  // The screen may be a TV browser, a laptop or a phone mirrored to the TV: scale the text to its width.
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  // A phone held sideways and mirrored to the TV: very little height, so everything for one
  // step of the game has to fit on a single low, wide screen (no top bar, no pinned footer).
  const flat = isScreen && windowWidth > windowHeight && windowHeight < 520;
  const big = !isScreen ? 1 : flat ? 1.3 : windowWidth >= 1000 && windowHeight >= 600 ? 1.6 : windowWidth >= 700 ? 1.15 : 1;

  // Keep the screen awake while it shows the game (a mirrored phone would otherwise dim and lock).
  useEffect(() => {
    if (!isScreen || typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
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
  }, [isScreen]);
  const [busy, setBusy] = useState<string | null>(null);
  // TV mode: the teams drawn with the wheel (kept on this device, shown in the lobby).
  const [drawing, setDrawing] = useState(false);
  const [drawn, setDrawnRaw] = useState<DrawnTeam[] | null>(null);
  const drawKey = `picklo_team_draw_${roomId}`;
  useEffect(() => {
    if (!isScreen) return;
    AsyncStorage.getItem(drawKey)
      .then((saved) => saved && setDrawnRaw(JSON.parse(saved) as DrawnTeam[]))
      .catch(() => undefined);
  }, [isScreen, drawKey]);
  const setDrawn = (teams: DrawnTeam[]) => {
    setDrawnRaw(teams);
    AsyncStorage.setItem(drawKey, JSON.stringify(teams)).catch(() => undefined);
  };
  const [rounds, setRounds] = useState<(typeof ROUND_OPTIONS)[number]>("10");
  const [target, setTarget] = useState<string | null>(null);
  const [guess, setGuess] = useState("");
  const [choice, setChoice] = useState<number | null>(null);

  // A new round starts with an empty answer form.
  useEffect(() => {
    setTarget(null);
    setGuess("");
    setChoice(null);
  }, [round?.id]);

  const run = async (key: string, fn: () => Promise<unknown>) => {
    setBusy(key);
    try {
      await fn();
      await refresh();
    } catch (error) {
      showAlert(copy.failed, translateError(error));
    } finally {
      setBusy(null);
    }
  };

  const game = room ? GAME_INFO[room.game] : null;
  const accent = game?.accent ?? colors.brand;
  const nameOf = (id: string | null) => players.find((player) => player.id === id)?.display_name ?? "?";
  const answeredCount = room ? players.filter((player) => player.answered_round >= room.current_round).length : 0;

  const leave = async () => {
    const ok = await confirmAction(copy.leaveTitle, copy.leaveBody, { confirmLabel: copy.leave, cancelLabel: copy.stay, destructive: true });
    if (!ok) return;
    await leaveParty(roomId).catch(() => undefined);
    goBackOr(game?.href ?? "/");
  };

  const ranked = useMemo(() => players.slice().sort((a, b) => b.score - a.score || a.seat_order - b.seat_order), [players]);
  const scoreboard = (
    <View style={{ gap: space.sm }}>
      <SectionLabel>{copy.scoreboard}</SectionLabel>
      <LocalScoreboard players={ranked.map((p) => ({ id: p.id, name: p.id === playerId ? `${p.display_name} (${copy.you})` : p.display_name, score: p.score }))} accent={accent} />
    </View>
  );

  if (loading || !room || !game) {
    return (
      <Screen topBar={<TopBar backHref="/" />} centered>
        <View style={{ alignItems: "center", gap: space.md }}>
          {loading ? <ActivityIndicator color={colors.brand} /> : null}
          <Text style={[type.body, { color: colors.textSecondary, textAlign: "center" }]}>{loading ? copy.loading : copy.notInRoom}</Text>
        </View>
      </Screen>
    );
  }
  if (!me) {
    return (
      <Screen topBar={<TopBar backHref={game.href} />} centered>
        <Text style={[type.body, { color: colors.textSecondary, textAlign: "center" }]}>{copy.notInRoom}</Text>
        <Button label={copy.toStart} accent={accent} onPress={() => router.replace(game.href as any)} />
      </Screen>
    );
  }

  const topBar = <TopBar title={game.title} onBack={leave} />;
  const minPlayers = MIN_PLAYERS[room.game];

  // ---------------------------------------------------------------------------
  // Lobby
  // ---------------------------------------------------------------------------
  if (room.state === "lobby") {
    const inviteUrl = `${SITE_URL}${game.href}?code=${room.code}`;
    const canDraw = isScreen && room.game !== "most_likely";
    if (canDraw && drawing) {
      return (
        <TeamDraw
          accent={accent}
          initialNames={drawn?.flatMap((team) => team.members) ?? []}
          onCancel={() => setDrawing(false)}
          onDone={(teams) => {
            setDrawn(teams);
            setDrawing(false);
          }}
        />
      );
    }
    const djHint =
      room.game === "hit_quiz" ? (
        <Text style={[type.small, { color: colors.textMuted }]}>{copy.djHint}</Text>
      ) : room.game === "hit_year" && isHost ? (
        <Text style={[type.small, { color: colors.textMuted }]}>{copy.leaderHint}</Text>
      ) : null;
    const drawButton = canDraw ? (
      <Button label={drawn ? copy.drawAgain : copy.drawTeams} icon="color-wand" variant="secondary" size="md" accent={accent} onPress={() => setDrawing(true)} />
    ) : null;
    const drawnTeams =
      canDraw && drawn ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
          {drawn.map((team) => (
            <View key={team.name} style={{ flexGrow: 1, minWidth: 130, padding: space.md, borderRadius: radius.md, borderWidth: 1, borderColor: team.color, backgroundColor: withAlpha(team.color, 0.12), gap: 2 }}>
              <Text style={{ color: team.color, fontWeight: "900", fontSize: 15 }}>{team.name}</Text>
              <Text style={{ color: colors.text, fontSize: 15, lineHeight: 20, fontWeight: "700" }}>{team.members.join(", ")}</Text>
            </View>
          ))}
        </View>
      ) : null;
    if (flat) {
      return (
        <Screen maxWidth={wide} contentStyle={{ flexDirection: "row", gap: space.lg, alignItems: "flex-start" }}>
          <Card accent={accent} style={{ alignItems: "center", paddingVertical: space.md }}>
            <RoomCodeBadge code={room.code} label={copy.roomCode} accent={accent} inviteUrl={inviteUrl} />
          </Card>
          <View style={{ flex: 1, gap: space.md }}>
            <Text style={{ color: colors.text, fontSize: 20, lineHeight: 26, fontWeight: "800" }}>
              {copy.screenJoin(`${SITE_URL.replace(/^https?:\/\//, "")}${game.href}`)}
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
              {players.map((p) => (
                <Chip key={p.id} label={p.display_name} color={accent} icon="person" />
              ))}
              {players.length < minPlayers ? <Text style={[type.small, { color: colors.warning }]}>{copy.needPlayers(players.length, minPlayers)}</Text> : null}
            </View>
            {djHint}
            {drawnTeams}
            <View style={{ gap: space.xs }}>
              <SectionLabel>{copy.rounds}</SectionLabel>
              <SegmentedControl value={rounds} onChange={setRounds} accent={accent} options={ROUNDS_FOR[room.game].map((n) => ({ value: n, label: n }))} />
            </View>
            {drawButton}
            <Button
              label={copy.start}
              icon="play"
              accent={accent}
              size="md"
              loading={busy === "start"}
              disabled={players.length < minPlayers}
              onPress={() => run("start", () => startParty(roomId, Number(rounds)))}
            />
          </View>
        </Screen>
      );
    }
    return (
      <Screen
        maxWidth={wide}
        topBar={topBar}
        footer={
          isHost ? (
            <>
              {players.length < minPlayers ? (
                <Text style={[type.small, { color: colors.warning, textAlign: "center" }]}>{copy.needPlayers(players.length, minPlayers)}</Text>
              ) : null}
              <Button
                label={copy.start}
                icon="play"
                accent={accent}
                loading={busy === "start"}
                disabled={players.length < minPlayers}
                onPress={() => run("start", () => startParty(roomId, Number(rounds)))}
              />
            </>
          ) : (
            <Text style={[type.small, { color: colors.textMuted, textAlign: "center" }]}>{copy.waitingHost}</Text>
          )
        }
      >
        <Card accent={accent} style={{ alignItems: "center", paddingVertical: space.xl }}>
          <RoomCodeBadge code={room.code} label={copy.roomCode} accent={accent} inviteUrl={inviteUrl} />
          {isScreen ? (
            <Text style={{ color: colors.textSecondary, fontSize: 20, lineHeight: 28, fontWeight: "700", textAlign: "center" }}>
              {copy.screenJoin(`${SITE_URL.replace(/^https?:\/\//, "")}${game.href}`)}
            </Text>
          ) : null}
          <View style={{ alignSelf: "stretch" }}>
            <ShareButton label={copy.invite} message={copy.inviteMessage(game.title, room.code)} url={inviteUrl} accentColor={accent} />
          </View>
        </Card>
        {djHint}
        {drawnTeams}
        {drawButton}
        {isHost ? (
          <View style={{ gap: space.sm }}>
            <SectionLabel>{copy.rounds}</SectionLabel>
            <SegmentedControl value={rounds} onChange={setRounds} accent={accent} options={ROUNDS_FOR[room.game].map((n) => ({ value: n, label: n }))} />
          </View>
        ) : null}
        <View style={{ gap: space.sm }}>
          <SectionLabel right={<Chip label={`${players.length}`} color={accent} icon="people" />}>{copy.players}</SectionLabel>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
            {players.map((p) => (
              <Chip
                key={p.id}
                label={`${p.display_name}${p.id === playerId ? ` · ${copy.you}` : ""}${p.id === room.host_player_id ? ` · ${copy.host}` : ""}`}
                color={p.id === room.host_player_id ? accent : colors.textSecondary}
                icon={p.id === room.host_player_id ? "star" : "person"}
              />
            ))}
          </View>
        </View>
      </Screen>
    );
  }

  // ---------------------------------------------------------------------------
  // Game over
  // ---------------------------------------------------------------------------
  if (room.state === "ended") {
    const top = ranked[0]?.score ?? 0;
    const winners = ranked.filter((p) => p.score === top);
    const byTitles = players.slice().sort((a, b) => b.titles - a.titles || a.seat_order - b.seat_order).filter((p) => p.titles > 0);
    if (flat) {
      // Sideways phone mirrored to the TV: winner and scoreboard side by side, nothing to scroll.
      return (
        <Screen maxWidth={wide} contentStyle={{ flexDirection: "row", gap: space.lg, alignItems: "flex-start" }}>
          <Confetti pieces={110} />
          <Card accent={accent} style={{ flex: 1, alignItems: "center", paddingVertical: space.lg, gap: space.sm }}>
            <Ionicons name="trophy" size={56} color={accent} />
            <Text style={[type.heading, { color: colors.text }]}>{copy.finished}</Text>
            <Text style={{ color: accent, fontSize: 30, lineHeight: 38, fontWeight: "900", textAlign: "center" }}>
              {copy.winner(winners.map((p) => p.display_name).join(", "))}
            </Text>
            <Button label={copy.playAgain} icon="refresh" accent={accent} size="sm" loading={busy === "again"} onPress={() => run("again", () => resetParty(roomId))} />
          </Card>
          <View style={{ flex: 1 }}>
            <LocalScoreboard players={ranked.slice(0, 5).map((p) => ({ id: p.id, name: p.display_name, score: p.score }))} accent={accent} />
          </View>
        </Screen>
      );
    }
    return (
      <Screen
        maxWidth={wide}
        topBar={topBar}
        footer={<PlayAgainFooter isHost={isHost} onPlayAgain={() => run("again", () => resetParty(roomId))} loading={busy === "again"} accent={accent} newRoomHref={game.href} />}
      >
        <Confetti pieces={isScreen ? 110 : 60} />
        <AnimatedEntrance enterKey="ended" style={{ gap: space.lg }}>
          <Card accent={accent} style={{ alignItems: "center", paddingVertical: space.xl }}>
            <Ionicons name="trophy" size={48 * big} color={accent} />
            <Text style={[type.title, { color: colors.text }]}>{copy.finished}</Text>
            <Text style={{ color: accent, fontSize: 18 * big * (isScreen ? 1.4 : 1), lineHeight: 26 * big * (isScreen ? 1.4 : 1), fontWeight: "900", textAlign: "center" }}>
              {copy.winner(winners.map((p) => p.display_name).join(", "))}
            </Text>
          </Card>
          {scoreboard}
          <ShareResultButton game={game.title} scores={ranked.map((p) => ({ name: p.display_name, score: p.score }))} accent={accent} />
          {room.game === "most_likely" && byTitles.length ? (
            <View style={{ gap: space.sm }}>
              <SectionLabel>{copy.titles}</SectionLabel>
              {byTitles.map((p) => (
                <View key={p.id} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <Text style={[type.bodyStrong, { color: colors.text }]}>{p.display_name}</Text>
                  <Chip label={copy.titlesCount(p.titles)} color={accent} icon="ribbon" />
                </View>
              ))}
            </View>
          ) : null}
        </AnimatedEntrance>
      </Screen>
    );
  }

  if (!round) {
    return (
      <Screen topBar={topBar} centered>
        <ActivityIndicator color={accent} />
      </Screen>
    );
  }

  const prompt = language === "sv" ? round.text_sv : round.text_en;
  const unit = language === "sv" ? round.unit_sv : round.unit_en;
  const options = (language === "sv" ? round.options_sv : round.options_en) ?? [];
  /** Round and progress; in the flat (sideways phone) layout the step's main button sits here too. */
  const header = (action?: React.ReactNode) => (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm }}>
      <Chip label={copy.round(round.round_number, room.total_rounds)} color={accent} icon="albums" />
      {room.state === "question" && !flat ? <Chip label={copy.answered(answeredCount, players.length)} color={colors.textSecondary} icon="checkmark-done" /> : null}
      {flat ? (
        <View style={{ flex: 1, flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
          {players.map((p) => {
            const done = p.answered_round >= room.current_round;
            return room.state === "question" ? (
              <Chip key={p.id} label={p.display_name} color={done ? colors.success : colors.textMuted} icon={done ? "checkmark-circle" : "ellipsis-horizontal"} />
            ) : (
              <Chip key={p.id} label={`${p.display_name} ${p.score}`} color={accent} />
            );
          })}
        </View>
      ) : null}
      {action}
    </View>
  );
  const song = room.game === "hit_quiz" || room.game === "hit_year" ? hitQuizSong(round.prompt_id) : null;
  /**
   * Hit Quiz. DJ version: the number the DJ looks up, and at the reveal which song it was.
   * Year version: the question already names the song, so the game leader gets a button that
   * opens it in Spotify (the same phone can show the game and play the music).
   */
  const songBanner = !song ? null : room.game === "hit_year" ? (
    isHost ? (
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.lg, backgroundColor: withAlpha(accent, 0.16), borderWidth: 1, borderColor: withAlpha(accent, 0.6) }}>
        <Ionicons name="musical-notes" size={26 * big} color={accent} />
        <Text numberOfLines={2} style={{ flex: 1, color: colors.text, fontSize: 16 * big, lineHeight: 22 * big, fontWeight: "700" }}>
          {room.state === "reveal" ? `${song.artist} – ${song.title}` : copy.playHint}
        </Text>
        <Button label={copy.playSong} icon="play" size="md" accent={accent} onPress={() => Linking.openURL(spotifySearchUrl(song))} />
      </View>
    ) : null
  ) : (
    <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.lg, backgroundColor: withAlpha(accent, 0.16), borderWidth: 1, borderColor: withAlpha(accent, 0.6) }}>
      <Ionicons name="musical-notes" size={26 * big} color={accent} />
      <Text style={{ color: accent, fontSize: 24 * big, lineHeight: 30 * big, fontWeight: "900" }}>{copy.song(song.number)}</Text>
      <Text numberOfLines={2} style={{ flex: 1, color: colors.text, fontSize: 16 * big, lineHeight: 22 * big, fontWeight: "700" }}>
        {room.state === "reveal" ? `${copy.songWas}: ${song.artist} – ${song.title}` : copy.djPlays}
      </Text>
    </View>
  );
  const promptCard = (
    <Card accent={accent} style={{ gap: space.sm, paddingVertical: flat ? space.md : space.xl }}>
      {room.game === "most_likely" ? (
        <Text style={[type.caption, { color: accent, textTransform: "uppercase" }]}>{copy.mostLikely}</Text>
      ) : null}
      <Text style={{ color: colors.text, fontSize: 24 * big, lineHeight: 32 * big, fontWeight: "800" }}>
        {room.game === "most_likely" ? `${prompt}?` : prompt}
      </Text>
    </Card>
  );
  const LETTERS = ["A", "B", "C", "D"];
  /** Quiz options with their letters; selectable on a phone, plain on the TV, marked at the reveal. */
  const optionList = (opts: { selected?: number | null; onSelect?: (index: number) => void; right?: number; names?: (index: number) => string[] }) => (
    <View style={{ gap: space.sm, flexDirection: flat ? "row" : "column", alignItems: "stretch" }}>
      {options.map((option, index) => {
        const isRight = opts.right === index;
        const isSelected = opts.selected === index;
        const tone = isRight ? colors.success : accent;
        const names = opts.names?.(index) ?? [];
        return (
          <Pressable
            key={option}
            disabled={!opts.onSelect}
            onPress={() => opts.onSelect?.(index)}
            accessibilityRole={opts.onSelect ? "radio" : undefined}
            accessibilityState={opts.onSelect ? { selected: isSelected } : undefined}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: space.md,
              flex: flat ? 1 : undefined,
              minHeight: 60 * big,
              paddingHorizontal: flat ? space.md : space.lg,
              paddingVertical: space.sm,
              borderRadius: radius.lg,
              backgroundColor: isRight ? withAlpha(colors.success, 0.16) : isSelected ? withAlpha(accent, 0.18) : colors.surface,
              borderWidth: 2,
              borderColor: isRight ? colors.success : isSelected ? accent : colors.border,
            }}
          >
            <View
              style={{
                width: 40 * big,
                height: 40 * big,
                borderRadius: 20 * big,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isRight || isSelected ? tone : withAlpha(tone, 0.16),
              }}
            >
              <Text style={{ color: isRight || isSelected ? "#04111D" : tone, fontWeight: "900", fontSize: 18 * big }}>{LETTERS[index]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: 18 * big, lineHeight: 24 * big, fontWeight: "800" }}>{option}</Text>
              {names.length ? <Text style={{ color: colors.textMuted, fontSize: 14 * big, lineHeight: 20 * big }}>{names.join(", ")}</Text> : null}
            </View>
            {isRight ? <Ionicons name="checkmark-circle" size={28 * big} color={colors.success} /> : null}
          </Pressable>
        );
      })}
    </View>
  );

  // ---------------------------------------------------------------------------
  // Question
  // ---------------------------------------------------------------------------
  if (room.state === "question") {
    const parsed = parseGuess(guess);
    const canSend = room.game === "most_likely" ? !!target : isChoiceGame(room.game) ? choice !== null : parsed !== null;
    const send = () =>
      run("answer", async () => {
        if (room.game === "most_likely") {
          if (target) await voteForPlayer(roomId, target);
        } else if (isChoiceGame(room.game)) {
          if (choice !== null) await submitChoice(roomId, choice);
        } else {
          if (parsed === null) throw new Error(copy.enterNumber);
          await submitGuess(roomId, parsed);
        }
      });
    if (isScreen) {
      return (
        <Screen
          maxWidth={wide}
          topBar={flat ? undefined : topBar}
          footer={flat ? undefined : <Button label={copy.revealNow} icon="eye-outline" accent={accent} loading={busy === "reveal"} onPress={() => run("reveal", () => revealRound(roomId))} />}
        >
          <AnimatedEntrance enterKey={`q-${round.id}`} style={{ gap: flat ? space.md : space.lg }}>
            {header(flat ? <Button label={copy.revealNow} icon="eye-outline" accent={accent} size="sm" loading={busy === "reveal"} onPress={() => run("reveal", () => revealRound(roomId))} /> : null)}
            {songBanner}
            {promptCard}
            {isChoiceGame(room.game) ? (
              optionList({})
            ) : (
              <Text style={{ color: colors.textMuted, fontSize: 16 * big, lineHeight: 22 * big, fontWeight: "700", textAlign: "center" }}>
                {room.game === "most_likely" ? copy.screenVote : copy.screenGuess}
              </Text>
            )}
            {flat ? null : (
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
                {players.map((p) => {
                  const done = p.answered_round >= room.current_round;
                  return <Chip key={p.id} label={p.display_name} color={done ? colors.success : colors.textMuted} icon={done ? "checkmark-circle" : "ellipsis-horizontal"} />;
                })}
              </View>
            )}
          </AnimatedEntrance>
        </Screen>
      );
    }
    return (
      <Screen
        topBar={topBar}
        footer={
          <>
            <Button label={myAnswer ? copy.change : copy.send} icon="send" accent={accent} loading={busy === "answer"} disabled={!canSend} onPress={send} />
            {isHost ? <Button label={copy.revealNow} variant="ghost" size="md" loading={busy === "reveal"} disabled={!!busy} onPress={() => run("reveal", () => revealRound(roomId))} /> : null}
          </>
        }
      >
        <AnimatedEntrance enterKey={`q-${round.id}`} style={{ gap: space.md }}>
          {header()}
          {songBanner}
          {promptCard}
          {myAnswer ? (
            <View style={{ flexDirection: "row", gap: space.sm, padding: space.md, borderRadius: radius.md, backgroundColor: withAlpha(colors.success, 0.12) }}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={[type.small, { color: colors.text, flex: 1 }]}>
                {copy.sent}
                {room.game === "most_likely" && myAnswer.target_player_id ? ` (${nameOf(myAnswer.target_player_id)})` : ""}
                {room.game === "estimate" && myAnswer.number_value !== null ? ` (${formatAnswer(Number(myAnswer.number_value), unit, language)})` : ""}
                {isChoiceGame(room.game) && myAnswer.number_value !== null ? ` (${LETTERS[Number(myAnswer.number_value)] ?? ""})` : ""}
              </Text>
            </View>
          ) : null}
          {room.game === "most_likely" ? (
            <View style={{ gap: space.sm }}>
              <Text style={[type.small, { color: colors.textMuted }]}>{copy.voteHint}</Text>
              <PlayerPicker
                players={players.map((p) => ({ id: p.id, name: p.display_name, note: p.id === playerId ? copy.you : undefined }))}
                selectedId={target ?? myAnswer?.target_player_id ?? null}
                onSelect={setTarget}
                accent={accent}
              />
            </View>
          ) : isChoiceGame(room.game) ? (
            <View style={{ gap: space.sm }}>
              <Text style={[type.small, { color: colors.textMuted }]}>{copy.pickHint}</Text>
              {optionList({
                selected: choice ?? (myAnswer?.number_value != null ? Number(myAnswer.number_value) : null),
                onSelect: setChoice,
              })}
            </View>
          ) : (
            <TextField
              label={copy.guessHint(unit)}
              value={guess}
              onChangeText={setGuess}
              placeholder={copy.guessPlaceholder}
              keyboardType="decimal-pad"
              inputMode="decimal"
              returnKeyType="send"
              onSubmitEditing={() => canSend && send()}
              accent={accent}
              maxLength={20}
            />
          )}
        </AnimatedEntrance>
      </Screen>
    );
  }

  // ---------------------------------------------------------------------------
  // Reveal
  // ---------------------------------------------------------------------------
  const myPoints = myAnswer?.points ?? 0;
  const last = round.round_number >= room.total_rounds;
  let result: React.ReactNode;
  if (room.game === "most_likely") {
    const counts = new Map<string, number>();
    answers.forEach((a) => a.target_player_id && counts.set(a.target_player_id, (counts.get(a.target_player_id) ?? 0) + 1));
    const tally = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const top = tally[0]?.[1] ?? 0;
    result = tally.length ? (
      <View style={{ gap: space.sm }}>
        <SectionLabel>{copy.groupPicked}</SectionLabel>
        <View style={{ gap: space.sm, flexDirection: flat ? "row" : "column", flexWrap: flat ? "wrap" : "nowrap" }}>
        {tally.map(([id, n]) => (
          <View
            key={id}
            style={{
              flexGrow: flat ? 1 : undefined,
              minWidth: flat ? 220 : undefined,
              padding: space.md,
              borderRadius: radius.md,
              backgroundColor: n === top ? withAlpha(accent, 0.16) : colors.sunken,
              borderWidth: 1,
              borderColor: n === top ? accent : colors.border,
              flexDirection: "row",
              alignItems: "center",
              gap: space.md,
            }}
          >
            {n === top ? <Ionicons name="ribbon" size={20 * big} color={accent} /> : null}
            <Text style={[type.bodyStrong, { color: colors.text, flex: 1 }, isScreen ? { fontSize: 17 * big, lineHeight: 23 * big } : null]}>{nameOf(id)}</Text>
            <Text style={{ color: n === top ? accent : colors.textMuted, fontWeight: "900", fontSize: isScreen ? 15 * big : undefined }}>{copy.votes(n)}</Text>
          </View>
        ))}
        </View>
      </View>
    ) : (
      <Text style={[type.body, { color: colors.textMuted }]}>{copy.nobodyVoted}</Text>
    );
  } else if (isChoiceGame(room.game)) {
    const right = round.answer === null ? -1 : Number(round.answer);
    const pickedBy = (index: number) =>
      players.filter((p) => answers.some((a) => a.player_id === p.id && a.number_value != null && Number(a.number_value) === index));
    const silent = players.filter((p) => !answers.some((a) => a.player_id === p.id && a.number_value != null));
    result = (
      <View style={{ gap: space.sm }}>
        {optionList({ right, names: (index) => pickedBy(index).map((p) => p.display_name) })}
        {silent.length ? <Text style={[type.small, { color: colors.textSubtle }]}>{`${copy.noAnswer}: ${silent.map((p) => p.display_name).join(", ")}`}</Text> : null}
      </View>
    );
  } else {
    const correct = round.answer === null ? null : Number(round.answer);
    const guesses = players
      .map((p) => ({ p, a: answers.find((a) => a.player_id === p.id) ?? null }))
      .sort((x, y) => {
        const dx = x.a?.number_value == null || correct === null ? Infinity : Math.abs(Number(x.a.number_value) - correct);
        const dy = y.a?.number_value == null || correct === null ? Infinity : Math.abs(Number(y.a.number_value) - correct);
        return dx - dy;
      });
    result = (
      <View style={{ gap: space.md, flexDirection: flat ? "row" : "column", alignItems: flat ? "flex-start" : "stretch" }}>
        <Card style={{ alignItems: "center", minWidth: flat ? 220 : undefined }}>
          <Text style={[type.caption, { color: colors.textMuted, textTransform: "uppercase" }]}>{copy.correct}</Text>
          <Text style={{ color: accent, fontSize: 40 * (flat ? 1 : big), lineHeight: 46 * (flat ? 1 : big), fontWeight: "900" }}>
            {correct === null ? "?" : formatAnswer(correct, unit, language)}
            {unit ? <Text style={{ fontSize: 20, color: colors.textSecondary }}>{` ${unit}`}</Text> : null}
          </Text>
        </Card>
        <View style={{ flex: flat ? 1 : undefined, gap: space.sm, flexDirection: flat ? "row" : "column", flexWrap: flat ? "wrap" : "nowrap" }}>
        {guesses.map(({ p, a }) => {
          const value = a?.number_value == null ? null : Number(a.number_value);
          const diff = value === null || correct === null ? null : Math.abs(value - correct);
          return (
            <View
              key={p.id}
              style={{
                flexGrow: flat ? 1 : undefined,
                minWidth: flat ? 200 : undefined,
                padding: space.md,
                borderRadius: radius.md,
                backgroundColor: a?.points ? withAlpha(accent, 0.14) : colors.sunken,
                borderWidth: 1,
                borderColor: a?.points ? withAlpha(accent, 0.6) : colors.border,
                flexDirection: "row",
                alignItems: "center",
                gap: space.md,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text style={[type.bodyStrong, { color: colors.text }, isScreen ? { fontSize: 17 * big, lineHeight: 23 * big } : null]}>{p.display_name}</Text>
                <Text style={[type.small, { color: colors.textMuted }, isScreen ? { fontSize: 13 * big, lineHeight: 18 * big } : null]}>
                  {value === null ? copy.noGuess : `${formatAnswer(value, unit, language)}${unit ? ` ${unit}` : ""} · ${diff === 0 ? copy.exact : copy.off(formatNumber(diff ?? 0, language))}`}
                </Text>
              </View>
              {a?.points ? <Chip label={`+${a.points}`} color={accent} /> : null}
            </View>
          );
        })}
        </View>
      </View>
    );
  }

  return (
    <Screen
      maxWidth={wide}
      topBar={flat ? undefined : topBar}
      footer={
        flat ? undefined : isHost ? (
          <Button label={last ? copy.finish : copy.next} icon={last ? "flag" : "play-forward"} accent={accent} loading={busy === "next"} onPress={() => run("next", () => nextRound(roomId))} />
        ) : (
          <Text style={[type.small, { color: colors.textMuted, textAlign: "center" }]}>{copy.waitingNext}</Text>
        )
      }
    >
      <AnimatedEntrance enterKey={`r-${round.id}`} style={{ gap: space.md }}>
        {header(flat ? <Button label={last ? copy.finish : copy.next} icon={last ? "flag" : "play-forward"} accent={accent} size="sm" loading={busy === "next"} onPress={() => run("next", () => nextRound(roomId))} /> : null)}
        {songBanner}
        {promptCard}
        {isScreen ? null : (
          <Chip label={myPoints > 0 ? copy.youScored(myPoints) : copy.noPoints} color={myPoints > 0 ? colors.success : colors.textMuted} icon={myPoints > 0 ? "sparkles" : "remove"} />
        )}
        {result}
        {flat ? null : scoreboard}
      </AnimatedEntrance>
    </Screen>
  );
}
