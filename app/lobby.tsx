import React, { useEffect, useRef, useState } from "react";
import { CATEGORY_LABEL, STATEMENT_CATEGORIES, type StatementCategory } from "../src/constants/statements";
import { CAPTION_ROUND, MAX_OWN_STATEMENTS, PHOTO_THEMES, THEME_LABEL, THEME_RULE, TOTAL_ROUNDS, createNextRound, type PhotoTheme } from "../src/games/memematch/rounds";
import { ActivityIndicator, Platform, Pressable, Text, View } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { supabase } from "../src/lib/supabase";
import { useI18n } from "../src/lib/i18n";
import { confirmAction, showAlert } from "../src/lib/notify";
import { ShareButton } from "../src/components/ShareButton";
import { GAMES } from "../src/games/catalog";
import { Button, Card, Chip, RoomCodeBadge, Screen, SectionLabel, SegmentedControl, TextField, TopBar } from "../src/ui/components";
import { colors, radius, space, type, withAlpha } from "../src/ui/theme";
import { SITE_URL } from "../src/lib/site";

// supabase.channel() returns an EXISTING channel with the same name. When one screen replaces
// another (e.g. round -> next round, results -> lobby), the old screen's cleanup would remove the
// channel the new screen is using, so every subscription gets its own unique name.
const uniqueChannelSuffix = () => Math.random().toString(36).slice(2, 10);

const GAME = GAMES.memematch;
const ACCENT = GAME.accent;

/** A wrapping row of options: one is selected. Used where there are too many for a segmented control. */
function ChoiceChips<T extends string>({ options, value, onChange, disabled }: { options: { value: T; label: string }[]; value: T; onChange: (value: T) => void; disabled?: boolean }) {
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected, disabled: !!disabled }}
            disabled={disabled}
            onPress={() => onChange(option.value)}
            style={{
              minHeight: 44,
              justifyContent: "center",
              paddingHorizontal: space.md,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: selected ? ACCENT : colors.border,
              backgroundColor: selected ? withAlpha(ACCENT, 0.18) : colors.surface,
              opacity: disabled && !selected ? 0.45 : 1,
            }}
          >
            <Text style={{ color: selected ? colors.text : colors.textSecondary, fontSize: 15, fontWeight: selected ? "800" : "600" }}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function Lobby() {
  const { language, t } = useI18n();
  const { roomId, playerId, handReady } = useLocalSearchParams<{
    roomId: string;
    playerId: string;
    handReady?: string;
  }>();

  const [roomCode, setRoomCode] = useState("");
  const [hostId, setHostId] = useState("");
  const [phase, setPhase] = useState<"lobby" | "picking" | "playing" | "finished">("lobby");
  const [players, setPlayers] = useState<{ id: string; name: string }[]>([]);
  const [handCount, setHandCount] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<StatementCategory>("innocent");
  const [photoTheme, setPhotoTheme] = useState<PhotoTheme>("free");
  const [captionRound, setCaptionRound] = useState(true);
  const [ownStatements, setOwnStatements] = useState<{ id: string; player_id: string; text: string }[]>([]);
  const [draft, setDraft] = useState("");
  const [savingDraft, setSavingDraft] = useState(false);

  const baseUrl = SITE_URL;
  const inviteUrl = roomCode ? `${baseUrl}/picklo?code=${roomCode}` : "";

  const copy =
    language === "sv"
      ? {
          errorRoom: "Fel (rum)",
          errorPlayers: "Fel (spelare)",
          errorPhase: "Fel (fas)",
          errorPlayersCount: "Fel (antal spelare)",
          tooFewPlayersTitle: "För få spelare",
          tooFewPlayersBody: "Det behövs minst 3 spelare",
          errorRoomUpdate: "Fel (uppdatera rum)",
          errorRounds: "Fel (rundor)",
          errorRoundsLast: "Fel (senaste runda)",
          errorRoundsInsert: "Fel (skapa runda)",
          phaseLobby: "Väntar i lobbyn",
          phasePicking: "Väljer bilder",
          phasePlaying: "Redo att spela",
          phaseFinished: "Färdig",
          descLobby: "Vänta tills alla har gått med. Värden startar när ni är redo.",
          descPicking: `Alla väljer 5 bilder. Du har ${handCount}/5. När alla är klara trycker värden på “Fortsätt”.`,
          descPlaying: "Spelet är igång. Värden kan starta första rundan.",
          descFinished: "Matchen är slut!",
          lobby: "LOBBY",
          code: "Kod",
          player: "Spelare",
          playersCount: "spelare",
          continueToImages: "Fortsätt till bilder",
          startGame: "Starta spel",
          startNewRound: "Starta ny runda",
          back: "Tillbaka",
          leaveTitle: "Lämna spelet?",
          leaveBody: "Du lämnar rummet. Dina vänner kan fortsätta spela.",
          stay: "Stanna",
          you: "Du",
          photosReady: `${handCount}/5 bilder`,
          waitHostContinue: "Väntar på att värden väljer kategori och fortsätter…",
          waitHostStart: "Väntar på att värden startar spelet…",
          waitHostRound: "Väntar på att värden startar rundan…",
          hostHintLobby: "Bjud in alla först – sen fortsätter ni till bilderna.",
          hostHintPicking: "Starta när alla har valt sina 5 bilder.",
          categoryTitle: "Kategori för påståenden",
          categoryBody: "Värden väljer en kategori för hela matchen innan spelet startar.",
          categoryInnocent: "Oskyldigt",
          categoryAdult: "18+",
          categoryGross: "Grovt",
          categorySavingError: "Fel (kategori)",
        }
      : {
          errorRoom: "Error (room)",
          errorPlayers: "Error (players)",
          errorPhase: "Error (phase)",
          errorPlayersCount: "Error (players count)",
          tooFewPlayersTitle: "Too few players",
          tooFewPlayersBody: "At least 3 players are needed",
          errorRoomUpdate: "Error (rooms update)",
          errorRounds: "Error (rounds)",
          errorRoundsLast: "Error (rounds last)",
          errorRoundsInsert: "Error (rounds insert)",
          phaseLobby: "Waiting in lobby",
          phasePicking: "Selecting images",
          phasePlaying: "Ready to play",
          phaseFinished: "Finished",
          descLobby: "Wait until everyone has joined. Host starts when you're ready.",
          descPicking: `Everyone selects 5 images. You have ${handCount}/5. When ready the host presses “Continue”.`,
          descPlaying: "Game is running. Host can start the first round.",
          descFinished: "Match is over!",
          lobby: "LOBBY",
          code: "Code",
          player: "Player",
          playersCount: "players",
          continueToImages: "Continue to images",
          startGame: "Start game",
          startNewRound: "Start new round",
          back: "Back",
          leaveTitle: "Leave the game?",
          leaveBody: "You'll leave this room. Your friends can keep playing.",
          stay: "Stay",
          you: "You",
          photosReady: `${handCount}/5 images`,
          waitHostContinue: "Waiting for the host to pick a category and continue…",
          waitHostStart: "Waiting for the host to start the game…",
          waitHostRound: "Waiting for the host to start the round…",
          hostHintLobby: "Invite everyone first, then continue to the images.",
          hostHintPicking: "Start once everyone has picked their 5 images.",
          categoryTitle: "Statement category",
          categoryBody: "The host chooses one category for the whole match before the game starts.",
          categoryInnocent: "Innocent",
          categoryAdult: "18+",
          categoryGross: "Gross",
          categorySavingError: "Error (category)",
        };

  const more =
    language === "sv"
      ? {
          themeTitle: "Tema för bilderna",
          captionTitle: "Bildtext-runda",
          captionBody: `I runda ${CAPTION_ROUND} visas en bild och alla skriver en bildtext till den.`,
          on: "På",
          off: "Av",
          ownTitle: "Egna påståenden",
          ownBody: `Skriv upp till ${MAX_OWN_STATEMENTS} egna påståenden om er själva. De blandas in bland de andra, och ingen ser dem i förväg.`,
          ownPlaceholder: "När Jesper säger att han är framme om fem minuter",
          ownAdd: "Lägg till",
          ownCount: (n: number) => (n === 1 ? "1 eget påstående i rummet" : `${n} egna påståenden i rummet`),
          ownError: "Kunde inte spara påståendet",
          ownShort: "Skriv minst tre tecken.",
          remove: "Ta bort",
          settingsError: "Kunde inte spara inställningen",
          rules: "Sista rundan ger dubbla poäng. Gissa vem som spelade bilden du röstar på för en bonuspoäng. En gång per match kan du byta en bild med en annan spelare.",
        }
      : {
          themeTitle: "Photo theme",
          captionTitle: "Caption round",
          captionBody: `In round ${CAPTION_ROUND} one photo is shown and everyone writes a caption for it.`,
          on: "On",
          off: "Off",
          ownTitle: "Your own statements",
          ownBody: `Write up to ${MAX_OWN_STATEMENTS} statements about your own group. They are mixed in with the others, and nobody sees them in advance.`,
          ownPlaceholder: "When Jesper says he will be there in five minutes",
          ownAdd: "Add",
          ownCount: (n: number) => (n === 1 ? "1 own statement in the room" : `${n} own statements in the room`),
          ownError: "Could not save the statement",
          ownShort: "Write at least three characters.",
          remove: "Remove",
          settingsError: "Could not save the setting",
          rules: "The last round is worth double. Guess who played the photo you vote for to get a bonus point. Once per game you can swap a photo with another player.",
        };

  const leave = async () => {
    const ok = await confirmAction(copy.leaveTitle, copy.leaveBody, {
      confirmLabel: t("common.leave"),
      cancelLabel: copy.stay,
      destructive: true,
    });
    if (ok) router.replace(GAME.href as any);
  };

  const lastNavigatedRoundIdRef = useRef<string | null>(null);
  const isActiveRef = useRef(true);

  useEffect(() => {
    isActiveRef.current = true;
    return () => {
      isActiveRef.current = false;
    };
  }, []);

  const getHandCount = async (): Promise<number> => {
    if (!roomId || !playerId) return 0;
    const { count, error } = await supabase
      .from("player_images")
      .select("*", { count: "exact", head: true })
      .eq("room_id", roomId)
      .eq("player_id", playerId);

    if (error) return 0;
    return count ?? 0;
  };

  const load = async () => {
    if (!roomId) return;

    const { data: room, error: rErr } = await supabase
      .from("rooms")
      .select("*")
      .eq("id", roomId)
      .single();

    if (rErr) return showAlert(copy.errorRoom, rErr.message);

    setRoomCode(room.code);
    setHostId(room.host_player_id ?? "");
    setPhase((room.phase ?? "lobby") as any);
    setSelectedCategory((room.statement_category as StatementCategory | null) ?? "innocent");
    setPhotoTheme(((room.photo_theme as PhotoTheme | null) ?? "free") as PhotoTheme);
    setCaptionRound(room.caption_round !== false);
    loadStatements();

    const { data: ps, error: pErr } = await supabase
      .from("players")
      .select("id,name")
      .eq("room_id", roomId)
      .order("joined_at", { ascending: true });

    if (pErr) return showAlert(copy.errorPlayers, pErr.message);
    setPlayers(ps ?? []);

    const c = await getHandCount();
    setHandCount(c);
  };

  const loadStatements = async () => {
    if (!roomId) return;
    const { data } = await supabase.from("memematch_statements").select("id,player_id,text").eq("room_id", roomId).order("created_at", { ascending: true });
    if (data) setOwnStatements(data as { id: string; player_id: string; text: string }[]);
  };

  const addStatement = async () => {
    const text = draft.trim().replace(/\s+/g, " ");
    if (!roomId || !playerId || savingDraft) return;
    if (text.length < 3) return showAlert(more.ownError, more.ownShort);
    setSavingDraft(true);
    const { error } = await supabase.from("memematch_statements").insert({ room_id: roomId, player_id: playerId, text: text.slice(0, 140) });
    setSavingDraft(false);
    if (error) return showAlert(more.ownError, error.message);
    setDraft("");
    loadStatements();
  };

  const removeStatement = async (id: string) => {
    await supabase.from("memematch_statements").delete().eq("id", id);
    loadStatements();
  };

  /** Host settings that everyone sees straight away (the room row is live). */
  const saveSetting = async (values: { photo_theme?: PhotoTheme; caption_round?: boolean }) => {
    if (!roomId || playerId !== hostId) return;
    const { error } = await supabase.from("rooms").update(values).eq("id", roomId);
    if (error) {
      showAlert(more.settingsError, error.message);
      load();
    }
  };

  const startPicking = async () => {
    if (!roomId) return;
    const { error } = await supabase
      .from("rooms")
      .update({ phase: "picking", statement_category: selectedCategory })
      .eq("id", roomId);
    if (error) showAlert(copy.errorPhase, error.message);
  };

  const setCategory = async (category: StatementCategory) => {
    setSelectedCategory(category);
    if (!roomId || playerId !== hostId) return;

    const { error } = await supabase.from("rooms").update({ statement_category: category }).eq("id", roomId);

    if (error) {
      setSelectedCategory("innocent");
      showAlert(copy.categorySavingError, error.message);
    }
  };

  const startRound = async () => {
    if (!roomId) return;

    const { count, error: cErr } = await supabase
      .from("players")
      .select("*", { count: "exact", head: true })
      .eq("room_id", roomId);

    if (cErr) return showAlert(copy.errorPlayersCount, cErr.message);

    const expected = count ?? 0;
    if (expected < 3) return showAlert(copy.tooFewPlayersTitle, copy.tooFewPlayersBody);

    const { error: uErr } = await supabase
      .from("rooms")
      .update({ expected_players: expected, phase: "playing" })
      .eq("id", roomId);

    if (uErr) return showAlert(copy.errorRoomUpdate, uErr.message);

    const { data: last, error: lastErr } = await supabase
      .from("rounds")
      .select("round_number")
      .eq("room_id", roomId)
      .order("round_number", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (lastErr) return showAlert(copy.errorRoundsLast, lastErr.message);

    const nextNumber = (last?.round_number ?? 0) + 1;
    if (nextNumber > TOTAL_ROUNDS) return router.replace({ pathname: "/results", params: { roomId, playerId } });

    // Everyone (this phone too) follows the new round when it appears.
    const created = await createNextRound(roomId, nextNumber);
    if ("error" in created) return showAlert(copy.errorRoundsInsert, created.error);
  };

  useEffect(() => {
    load();
    if (!roomId) return;

    const roomChannel = supabase
      .channel(`room-${roomId}-${uniqueChannelSuffix()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "rooms", filter: `id=eq.${roomId}` }, () => load())
      .subscribe();

    const playersChannel = supabase
      .channel(`players-room-${roomId}-${uniqueChannelSuffix()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "players", filter: `room_id=eq.${roomId}` }, () => load())
      .subscribe();

    const roundsChannel = supabase
      .channel(`rounds-room-${roomId}-${uniqueChannelSuffix()}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "rounds", filter: `room_id=eq.${roomId}` }, (payload) => {
        if (!isActiveRef.current) return;

        const newRound = payload.new as any;
        const newRoundId = newRound.id as string;

        if (lastNavigatedRoundIdRef.current === newRoundId) return;
        lastNavigatedRoundIdRef.current = newRoundId;

        router.replace({ pathname: "/round", params: { roomId, playerId, roundId: newRoundId } });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(roomChannel);
      supabase.removeChannel(playersChannel);
      supabase.removeChannel(roundsChannel);
    };
  }, [roomId, playerId]);

  useEffect(() => {
    if (!roomId || !playerId) return;

    const run = async () => {
      if (phase === "picking") {
        if (handReady === "1") return;

        const c = await getHandCount();
        setHandCount(c);

        if (c < 5) {
          router.replace({ pathname: "/pick-hand", params: { roomId, playerId } });
        }
      }

      if (phase === "playing") {
        // Joined late or came back via the invite link while a game is running:
        // go straight to the current round instead of waiting in the lobby.
        const { data: current } = await supabase
          .from("rounds")
          .select("id,round_number,status")
          .eq("room_id", roomId)
          .order("round_number", { ascending: false })
          .limit(1)
          .maybeSingle();
        if (current && current.round_number >= 5 && current.status === "done") {
          router.replace({ pathname: "/results", params: { roomId, playerId } });
          return;
        }
        if (current?.id && isActiveRef.current && lastNavigatedRoundIdRef.current !== current.id) {
          lastNavigatedRoundIdRef.current = current.id;
          router.replace({ pathname: "/round", params: { roomId, playerId, roundId: current.id } });
        }
      }

      if (phase === "finished") {
        router.replace({ pathname: "/results", params: { roomId, playerId } });
      }
    };

    run();
  }, [phase, roomId, playerId, handReady]);

  const isHost = playerId === hostId;

  const phaseLabel =
    phase === "lobby"
      ? copy.phaseLobby
      : phase === "picking"
      ? copy.phasePicking
      : phase === "playing"
      ? copy.phasePlaying
      : copy.phaseFinished;

  const phaseDesc =
    phase === "lobby"
      ? copy.descLobby
      : phase === "picking"
      ? copy.descPicking
      : phase === "playing"
      ? copy.descPlaying
      : copy.descFinished;

  const inviteMessage =
    language === "sv"
      ? `Häng med och spela ${GAME.title} på Picklo! Rumskod: ${roomCode}`
      : `Join my ${GAME.title} game on Picklo! Room code: ${roomCode}`;

  const categoryLocked = !isHost || phase === "playing" || phase === "finished";

  const waitingText =
    phase === "lobby" ? copy.waitHostContinue : phase === "picking" ? copy.waitHostStart : copy.waitHostRound;

  const hostAction =
    phase === "lobby"
      ? { label: copy.continueToImages, onPress: startPicking, icon: "images" as const }
      : phase === "picking"
      ? { label: copy.startGame, onPress: startRound, icon: "play" as const }
      : phase === "playing"
      ? { label: copy.startNewRound, onPress: startRound, icon: "play" as const }
      : null;

  const footer =
    isHost && hostAction ? (
      <>
        {phase === "lobby" || phase === "picking" ? (
          <Text style={[type.small, { color: colors.textMuted, textAlign: "center" }]}>
            {players.length < 3 ? copy.tooFewPlayersBody : phase === "lobby" ? copy.hostHintLobby : copy.hostHintPicking}
          </Text>
        ) : null}
        <Button label={hostAction.label} icon={hostAction.icon} accent={ACCENT} onPress={hostAction.onPress} />
      </>
    ) : (
      <View
        style={{
          minHeight: 56,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: space.md,
          paddingHorizontal: space.lg,
          borderRadius: radius.md,
          backgroundColor: withAlpha(ACCENT, 0.1),
          borderWidth: 1,
          borderColor: withAlpha(ACCENT, 0.3),
        }}
      >
        <ActivityIndicator color={ACCENT} />
        <Text style={[type.bodyStrong, { color: colors.text, flexShrink: 1 }]}>{waitingText}</Text>
      </View>
    );

  return (
    <Screen keepKeyboard topBar={<TopBar title={GAME.title} onBack={leave} />} footer={footer}>
      {/* Room code + invite */}
      <Card accent={ACCENT} style={{ alignItems: "center", paddingVertical: space.xl }}>
        <RoomCodeBadge code={roomCode || "----"} label={copy.code} accent={ACCENT} inviteUrl={inviteUrl || undefined} />
        {roomCode ? (
          <View style={{ alignSelf: "stretch" }}>
            <ShareButton label={t("common.invite")} message={inviteMessage} url={inviteUrl} accentColor={ACCENT} />
          </View>
        ) : null}
      </Card>

      {/* Phase */}
      <View style={{ gap: space.xs }}>
        <Chip label={phaseLabel} color={ACCENT} icon="time-outline" />
        <Text style={[type.body, { color: colors.textSecondary }]}>{phaseDesc}</Text>
      </View>

      {/* Category */}
      <View style={{ gap: space.sm }}>
        <SectionLabel>{copy.categoryTitle}</SectionLabel>
        <ChoiceChips
          options={STATEMENT_CATEGORIES.map((value) => ({ value, label: CATEGORY_LABEL[value][language] }))}
          value={selectedCategory}
          onChange={(value) => setCategory(value)}
          disabled={categoryLocked}
        />
        <Text style={[type.small, { color: colors.textMuted }]}>{copy.categoryBody}</Text>
      </View>

      {/* Photo theme + caption round */}
      <View style={{ gap: space.sm }}>
        <SectionLabel>{more.themeTitle}</SectionLabel>
        <ChoiceChips
          options={PHOTO_THEMES.map((value) => ({ value, label: THEME_LABEL[value][language] }))}
          value={photoTheme}
          onChange={(value) => {
            setPhotoTheme(value);
            saveSetting({ photo_theme: value });
          }}
          disabled={!isHost || phase !== "lobby"}
        />
        <Text style={[type.small, { color: colors.textMuted }]}>{THEME_RULE[photoTheme][language]}</Text>
      </View>

      <View style={{ gap: space.sm }}>
        <SectionLabel>{more.captionTitle}</SectionLabel>
        <SegmentedControl
          options={[
            { value: "on", label: more.on },
            { value: "off", label: more.off },
          ]}
          value={captionRound ? "on" : "off"}
          onChange={(value) => {
            if (categoryLocked) return;
            setCaptionRound(value === "on");
            saveSetting({ caption_round: value === "on" });
          }}
          accent={ACCENT}
          disabled={categoryLocked}
        />
        <Text style={[type.small, { color: colors.textMuted }]}>{more.captionBody}</Text>
      </View>

      {/* Own statements */}
      {phase === "lobby" || phase === "picking" ? (
        <Card style={{ gap: space.sm }}>
          <SectionLabel
            right={ownStatements.length > 0 ? <Text style={[type.caption, { color: colors.textMuted }]}>{more.ownCount(ownStatements.length)}</Text> : undefined}
          >
            {more.ownTitle}
          </SectionLabel>
          <Text style={[type.small, { color: colors.textMuted }]}>{more.ownBody}</Text>
          {ownStatements
            .filter((statement) => statement.player_id === playerId)
            .map((statement) => (
              <View key={statement.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                <Text style={[type.body, { color: colors.text, flex: 1 }]}>{statement.text}</Text>
                <Button label={more.remove} icon="close" variant="ghost" size="sm" onPress={() => removeStatement(statement.id)} />
              </View>
            ))}
          {ownStatements.filter((statement) => statement.player_id === playerId).length < MAX_OWN_STATEMENTS ? (
            <>
              <TextField value={draft} onChangeText={setDraft} placeholder={more.ownPlaceholder} maxLength={140} accent={ACCENT} onSubmitEditing={addStatement} returnKeyType="done" />
              <Button label={more.ownAdd} icon="add" variant="secondary" size="md" accent={ACCENT} loading={savingDraft} disabled={draft.trim().length < 3} onPress={addStatement} />
            </>
          ) : null}
        </Card>
      ) : null}

      <Text style={[type.small, { color: colors.textMuted }]}>{more.rules}</Text>

      {/* Players */}
      <View style={{ gap: space.sm }}>
        <SectionLabel
          right={
            <Text style={[type.caption, { color: colors.textMuted }]}>
              {players.length} {copy.playersCount}
            </Text>
          }
        >
          {copy.player}
        </SectionLabel>
        {players.map((p) => {
          const isMe = p.id === playerId;
          return (
            <View
              key={p.id}
              style={{
                minHeight: 56,
                paddingHorizontal: space.lg,
                paddingVertical: space.sm,
                borderRadius: radius.md,
                borderWidth: 1,
                borderColor: isMe ? withAlpha(ACCENT, 0.5) : colors.border,
                backgroundColor: isMe ? withAlpha(ACCENT, 0.08) : colors.surface,
                flexDirection: "row",
                alignItems: "center",
                gap: space.sm,
              }}
            >
              <Text numberOfLines={1} style={[type.bodyStrong, { color: colors.text, flex: 1 }]}>
                {p.name}
                {isMe ? <Text style={{ color: colors.textMuted, fontWeight: "600" }}>{`  (${copy.you})`}</Text> : null}
              </Text>
              {isMe && phase === "picking" ? (
                <Chip
                  label={copy.photosReady}
                  color={handCount >= 5 ? colors.success : colors.warning}
                  icon={handCount >= 5 ? "checkmark-circle" : "images-outline"}
                />
              ) : null}
              {p.id === hostId ? <Chip label={t("common.host")} color={ACCENT} icon="star" /> : null}
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
