import React, { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORY_COLOR, CATEGORY_LABEL, getStatementText, type StatementCategory } from "../src/constants/statements";
import { createNextRound } from "../src/games/memematch/rounds";
import { ActivityIndicator, Animated, Easing, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, router } from "expo-router";
import { supabase } from "../src/lib/supabase";
import { useI18n } from "../src/lib/i18n";
import { confirmAction, showAlert } from "../src/lib/notify";
import { GAMES } from "../src/games/catalog";
import { Button, Card, Chip, Screen, TextField, TopBar, onAccent, type IconName } from "../src/ui/components";
import { colors, radius, space, type, withAlpha } from "../src/ui/theme";

// supabase.channel() returns an EXISTING channel with the same name. When one screen replaces
// another (e.g. round -> next round, results -> lobby), the old screen's cleanup would remove the
// channel the new screen is using, so every subscription gets its own unique name.
const uniqueChannelSuffix = () => Math.random().toString(36).slice(2, 10);

const GAME = GAMES.memematch;
const ACCENT = GAME.accent;

const TOTAL_ROUNDS = 5;

type Submission = { id: string; player_id: string; image_path: string; caption?: string | null };
type PlayerImage = { id: string; image_path: string };

function asString(v: unknown): string | undefined {
  if (typeof v === "string") return v;
  if (Array.isArray(v) && typeof v[0] === "string") return v[0];
  return undefined;
}

export default function RoundScreen() {
  const { language, t } = useI18n();
  const params = useLocalSearchParams();
  const roomId = asString(params.roomId);
  const playerId = asString(params.playerId);
  const roundId = asString(params.roundId);

  const popAnim = useRef(new Animated.Value(0)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current; // for winner image pop
  const transitionAnim = useRef(new Animated.Value(1)).current; // fade out/in between rounds
  const finalOverlayAnim = useRef(new Animated.Value(0)).current;

  const [playerCount, setPlayerCount] = useState<number>(0);
  const [expectedPlayers, setExpectedPlayers] = useState<number | null>(null);
  const autoAdvanceRef = useRef(false);

  const lastAutoNextRoundFromRoundIdRef = useRef<string | null>(null);

  const [statement, setStatement] = useState("");
  const [status, setStatus] = useState<"collecting" | "voting" | "done">("collecting");
  const [roundNumber, setRoundNumber] = useState<number>(0);
  // "caption" rounds show one photo (roundImage) and the players write a caption for it.
  const [kind, setKind] = useState<"photo" | "caption">("photo");
  const [roundImage, setRoundImage] = useState<string | null>(null);
  const [statementAuthor, setStatementAuthor] = useState<string | null>(null);
  const [players, setPlayers] = useState<{ id: string; name: string }[]>([]);
  const [myGuessPlayerId, setMyGuessPlayerId] = useState<string | null>(null);
  /** The photo tapped in the vote, waiting for the "who played it?" guess. */
  const [pendingVoteId, setPendingVoteId] = useState<string | null>(null);
  const [swapUsed, setSwapUsed] = useState(true);
  const [swapMode, setSwapMode] = useState(false);
  const [swapNotice, setSwapNotice] = useState(false);
  const [captionDraft, setCaptionDraft] = useState("");

  const [hostId, setHostId] = useState<string>("");
  const [statementCategory, setStatementCategory] = useState<StatementCategory>("innocent");

  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [mySubmissionId, setMySubmissionId] = useState<string | null>(null);

  const [myVoteSubmissionId, setMyVoteSubmissionId] = useState<string | null>(null);
  const [voteCounts, setVoteCounts] = useState<Record<string, number>>({});

  const [availableImages, setAvailableImages] = useState<PlayerImage[]>([]);
  const [handLoaded, setHandLoaded] = useState(false);
  const [endsAt, setEndsAt] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showWinnerOverlay, setShowWinnerOverlay] = useState(false);
  const [showFinalOverlay, setShowFinalOverlay] = useState(false);

  const lastSeenRoundIdRef = useRef<string | null>(null);
  const skipNextInsertNavRef = useRef<string | null>(null);
  const advancingRoundRef = useRef(false);
  const finalTransitionStartedRef = useRef(false);
  const [advancingRound, setAdvancingRound] = useState(false);

  const isHost = !!(playerId && hostId && playerId === hostId);

  const publicUrlFor = (path: string) => {
    const { data } = supabase.storage.from("game-images").getPublicUrl(path);
    return data.publicUrl;
  };

  const navigateToResultsWithTransition = () => {
    if (!roomId || finalTransitionStartedRef.current) return;
    finalTransitionStartedRef.current = true;
    setShowWinnerOverlay(false);
    setShowFinalOverlay(true);
    finalOverlayAnim.setValue(0);

    Animated.parallel([
      Animated.timing(finalOverlayAnim, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(transitionAnim, {
        toValue: 0,
        duration: 620,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        router.replace({ pathname: "/results", params: { roomId, playerId } });
      }, 280);
    });
  };

  const tryAutoAdvance = async () => {
    if (!roundId) return;
    if (autoAdvanceRef.current) return;
    autoAdvanceRef.current = true;

    try {
      const { data, error } = await supabase.rpc("advance_round_if_ready", { p_round_id: roundId });
      console.log("advance_round_if_ready =>", { data, error });
    } finally {
      setTimeout(() => {
        autoAdvanceRef.current = false;
      }, 250);
    }
  };

  const loadPlayerCount = async () => {
    if (!roomId) return;
    const { data, error } = await supabase.from("players").select("*").eq("room_id", roomId);
    if (error) return;
    setPlayerCount(data.length);
    setPlayers(data.map((p: any) => ({ id: p.id as string, name: p.name as string })));
    const me = data.find((p: any) => p.id === playerId) as any;
    // Older databases have no swap: then it stays hidden.
    setSwapUsed(me && typeof me.swap_used === "boolean" ? me.swap_used : true);
  };

  const loadHost = async () => {
    if (!roomId) return;
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("id", roomId)
      .single();
    if (!error) {
      setHostId(data.host_player_id ?? "");
      setExpectedPlayers(typeof data.expected_players === "number" ? data.expected_players : null);
      setStatementCategory((data.statement_category as StatementCategory | null) ?? "innocent");
    }
  };

  const loadRound = async () => {
    if (!roundId) return;
    const { data, error } = await supabase
      .from("rounds")
      .select("*")
      .eq("id", roundId)
      .single();

    if (error) return showAlert(copy.errorTitle, error.message);

    setKind(data.kind === "caption" ? "caption" : "photo");
    setRoundImage((data.image_path as string | null) ?? null);
    setStatementAuthor((data.statement_author as string | null) ?? null);
    setStatement(data.statement ?? "");
    setStatus(data.status);
    setRoundNumber(data.round_number ?? 0);
    setEndsAt(data.ends_at ?? null);
  };

  const loadSubmissions = async () => {
    if (!roundId) return;
    const { data, error } = await supabase
      .from("submissions")
      .select("*")
      .eq("round_id", roundId);

    if (error) return showAlert(copy.errorTitle, error.message);

    const list = data ?? [];
    setSubmissions(list);

    const mine = list.find((s) => s.player_id === playerId);
    setMySubmissionId(mine?.id ?? null);
  };

  const loadMyVote = async () => {
    if (!roundId || !playerId) return;
    const { data, error } = await supabase
      .from("votes")
      .select("*")
      .eq("round_id", roundId)
      .eq("voter_player_id", playerId)
      .maybeSingle();

    if (error) return showAlert(copy.errorTitle, error.message);
    setMyVoteSubmissionId(data?.submission_id ?? null);
    setMyGuessPlayerId((data?.guess_player_id as string | null) ?? null);
  };

  const loadVoteCounts = async () => {
    if (!roundId) return;

    const { data, error } = await supabase.from("votes").select("submission_id").eq("round_id", roundId);
    if (error) return showAlert(copy.errorTitle, error.message);

    const counts: Record<string, number> = {};
    for (const v of data ?? []) {
      counts[v.submission_id] = (counts[v.submission_id] ?? 0) + 1;
    }
    setVoteCounts(counts);
  };

  const loadAvailableImages = async () => {
    if (!roomId || !playerId) return;

    const { data, error } = await supabase
      .from("player_images")
      .select("id,image_path")
      .eq("room_id", roomId)
      .eq("player_id", playerId)
      .is("used_in_round_id", null)
      .order("created_at", { ascending: true });

    if (error) return showAlert(copy.errorTitle, error.message);
    setAvailableImages(data ?? []);
    setHandLoaded(true);
  };

  // ✅ POP-animation when statement changes
  useEffect(() => {
    if (!statement) return;

    popAnim.setValue(0);
    Animated.timing(popAnim, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.back(1.6)),
      useNativeDriver: true,
    }).start();
  }, [statement]);

  // winner overlay pop
  useEffect(() => {
    if (!showWinnerOverlay) return;
    overlayAnim.setValue(0);
    Animated.spring(overlayAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [showWinnerOverlay]);

  // ✅ reset only the nav guard when round changes
  useEffect(() => {
    lastSeenRoundIdRef.current = null;
    // The screen is reused from round to round: nothing typed or tapped may leak into the next one.
    setCaptionDraft("");
    setPendingVoteId(null);
    setSwapMode(false);
    setSwapNotice(false);
    setMyGuessPlayerId(null);
  }, [roundId]);

  // Prefetch för “handen” (collecting)
  useEffect(() => {
    if (!availableImages.length) return;
    availableImages.forEach((img) => {
      const uri = publicUrlFor(img.image_path);
      uri;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableImages]);

// ✅ When round is "done": show winner briefly, then auto-next (or results after the last round)

useEffect(() => {
  if (!roomId || !playerId || !roundId) return;
  if (status !== "done") return;

  if (lastAutoNextRoundFromRoundIdRef.current === roundId) return;
  lastAutoNextRoundFromRoundIdRef.current = roundId;

  (async () => {
    // show winner image overlay for a moment
    setShowWinnerOverlay(true);

    if (roundNumber >= TOTAL_ROUNDS) {
      setTimeout(async () => {
        // Mark the match as finished so late joiners / re-joins land on the results.
        await supabase.from("rooms").update({ phase: "finished" }).eq("id", roomId).neq("phase", "finished");
        navigateToResultsWithTransition();
      }, 3500);
      return;
    }

    setTimeout(async () => {
      // hide overlay, then fade content out, advance round, fade back in
      setShowWinnerOverlay(false);
      Animated.timing(transitionAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(async () => {
        await nextRound();
        transitionAnim.setValue(0);
        Animated.timing(transitionAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    }, 4000);
  })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [status, roundId, roundNumber, roomId, playerId]);

  // The server only moves a round on when someone calls advance_round_if_ready. If a
  // player never plays a photo or never votes, nothing else happens, so re-check once the
  // round's deadline runs out (photo picking: 60 s, voting: 45 s, both set by the server).
  useEffect(() => {
    if ((status !== "collecting" && status !== "voting") || !endsAt) return;
    const ms = Math.max(0, new Date(endsAt).getTime() - Date.now()) + 1500;
    const timer = setTimeout(() => tryAutoAdvance(), ms);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, endsAt, roundId]);

  // Init + realtime: round/submissions/votes/hand
  useEffect(() => {
    if (!roomId || !playerId || !roundId) return;

    let isMounted = true;

    (async () => {
      await loadHost();
      await loadRound();
      await loadSubmissions();
      await loadMyVote();
      await loadVoteCounts();
      await loadAvailableImages();
      await loadPlayerCount();

      tryAutoAdvance();
    })();

    const roundChannel = supabase
      .channel(`round-${roundId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "rounds", filter: `id=eq.${roundId}` },
        async () => {
          if (!isMounted) return;
          await loadRound();
          tryAutoAdvance();
        }
      )
      .subscribe();

    const subsChannel = supabase
      .channel(`subs-${roundId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "submissions", filter: `round_id=eq.${roundId}` },
        async () => {
          if (!isMounted) return;
          await loadSubmissions();
          tryAutoAdvance();
        }
      )
      .subscribe();

    const votesChannel = supabase
      .channel(`votes-${roundId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "votes", filter: `round_id=eq.${roundId}` },
        async () => {
          if (!isMounted) return;
          await loadMyVote();
          await loadVoteCounts();
          tryAutoAdvance();
        }
      )
      .subscribe();

    const handChannel = supabase
      .channel(`hand-${roomId}-${playerId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "player_images",
          filter: `room_id=eq.${roomId},player_id=eq.${playerId}`,
        },
        async () => {
          if (!isMounted) return;
          await loadAvailableImages();
        }
      )
      .subscribe();

    const playersChannel = supabase
      .channel(`players-${roomId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "players", filter: `room_id=eq.${roomId}` },
        async () => {
          if (!isMounted) return;
          await loadPlayerCount();
          tryAutoAdvance();
        }
      )
      .subscribe();

    // Safety net for phones whose realtime socket dropped (screen locked, flaky network):
    // re-check this round, and follow a newer round / the results if we missed the event.
    const resync = async () => {
      if (!isMounted) return;
      await loadRound();
      await loadSubmissions();
      await loadMyVote();
      await loadVoteCounts();
      tryAutoAdvance();

      const [{ data: latest }, { data: roomRow }] = await Promise.all([
        supabase.from("rounds").select("id,round_number").eq("room_id", roomId).order("round_number", { ascending: false }).limit(1).maybeSingle(),
        supabase.from("rooms").select("phase").eq("id", roomId).maybeSingle(),
      ]);
      if (!isMounted) return;
      if (roomRow?.phase === "finished") {
        navigateToResultsWithTransition();
      } else if (roomRow?.phase === "picking") {
        router.replace({ pathname: "/pick-hand", params: { roomId, playerId } });
      } else if (latest && latest.id !== roundId && skipNextInsertNavRef.current !== latest.id) {
        router.replace({ pathname: "/round", params: { roomId, playerId, roundId: latest.id } });
      }
    };
    const resyncTimer = setInterval(resync, 4000);
    const onVisible = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") resync();
    };
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);

    return () => {
      isMounted = false;
      clearInterval(resyncTimer);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
      supabase.removeChannel(roundChannel);
      supabase.removeChannel(subsChannel);
      supabase.removeChannel(votesChannel);
      supabase.removeChannel(handChannel);
      supabase.removeChannel(playersChannel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, playerId, roundId]);

  // Alla lyssnar på nya rounds i rummet och navigerar dit (eller results)
  useEffect(() => {
    if (!roomId || !playerId) return;

    const roundsRoomChannel = supabase
      .channel(`rounds-room-nav-${roomId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "rounds", filter: `room_id=eq.${roomId}` },
        (payload) => {
          const newRound = payload.new as any;
          const newRoundId = newRound.id as string;
          const newNumber = (newRound.round_number as number) ?? 0;

          if (skipNextInsertNavRef.current === newRoundId) {
            skipNextInsertNavRef.current = null;
            return;
          }

          if (roundNumber && newNumber <= roundNumber) return;
          if (lastSeenRoundIdRef.current === newRoundId) return;

          lastSeenRoundIdRef.current = newRoundId;

          if (newRoundId === roundId) return;

          if (newNumber > 5) {
            router.replace({ pathname: "/results", params: { roomId, playerId } });
            return;
          }

          router.replace({ pathname: "/round", params: { roomId, playerId, roundId: newRoundId } });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(roundsRoomChannel);
    };
  }, [roomId, playerId, roundId, roundNumber]);

  // ✅ Alla ska hoppa till results när rooms.phase blir "finished"
  useEffect(() => {
    if (!roomId) return;

    const roomPhaseChannel = supabase
      .channel(`room-phase-${roomId}-${uniqueChannelSuffix()}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "rooms", filter: `id=eq.${roomId}` },
        (payload) => {
          const newPhase = (payload.new as any)?.phase as string | undefined;
          if (newPhase === "finished") {
            navigateToResultsWithTransition();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(roomPhaseChannel);
    };
  }, [roomId]);

  const submitFromHand = async (playerImageId: string, imagePath: string) => {
    if (!roomId || !playerId || !roundId) return;
    if (mySubmissionId) return showAlert(copy.alreadySubmitted);
    if (submitting) return;

    setSubmitting(true);
    try {
      const { data: sub, error: subErr } = await supabase
        .from("submissions")
        .insert({ round_id: roundId, player_id: playerId, image_path: imagePath })
        .select("id")
        .single();

      if (subErr) return showAlert(copy.errorTitle, subErr.message);

      const { error: lockErr } = await supabase
        .from("player_images")
        .update({ used_in_round_id: roundId })
        .eq("id", playerImageId)
        .eq("room_id", roomId)
        .eq("player_id", playerId)
        .is("used_in_round_id", null);

      if (lockErr) return showAlert(copy.errorTitle, lockErr.message);

      setMySubmissionId(sub.id);
      await loadAvailableImages();
      tryAutoAdvance();
    } finally {
      setSubmitting(false);
    }
  };

  const goVoting = async () => {
    if (!roundId) return;
    const { error } = await supabase.from("rounds").update({ status: "voting" }).eq("id", roundId);
    if (error) showAlert(copy.errorTitle, error.message);
  };

  const finishRound = async () => {
    if (!roundId) return;

    const { error: rpcErr } = await supabase.rpc("finalize_round", { p_round_id: roundId });
    if (rpcErr) return showAlert(copy.errorTitle, rpcErr.message);

    const { error } = await supabase.from("rounds").update({ status: "done" }).eq("id", roundId);
    if (error) showAlert(copy.errorTitle, error.message);
  };

  const nextRound = async () => {
    if (!roomId || !playerId) return;

    if (advancingRoundRef.current) return;
    advancingRoundRef.current = true;
    setAdvancingRound(true);

    try {
      const nextNumber = (roundNumber ?? 0) + 1;

      if (nextNumber > 5) {
        // Calculate final scores
        console.log("Calculating final scores...");
        const { data: rounds, error: roundsErr } = await supabase
          .from("rounds")
          .select("id")
          .eq("room_id", roomId);

        if (roundsErr) {
          console.error("Error fetching rounds:", roundsErr);
          showAlert(copy.scoreError, roundsErr.message);
          return;
        }

        console.log(`Found ${rounds?.length || 0} rounds`);
        const playerScores: Record<string, number> = {};

        for (const round of rounds ?? []) {
          const { data: votes, error: votesErr } = await supabase
            .from("votes")
            .select("submission_id")
            .eq("round_id", round.id);

          if (votesErr) {
            console.error(`Error fetching votes for round ${round.id}:`, votesErr);
            continue;
          }

          const voteCounts: Record<string, number> = {};
          votes?.forEach((v: any) => {
            voteCounts[v.submission_id] = (voteCounts[v.submission_id] || 0) + 1;
          });

          // Find the submission with most votes
          let maxVotes = 0;
          let winnerSubmissionId: string | null = null;
          for (const [subId, count] of Object.entries(voteCounts)) {
            if (count > maxVotes) {
              maxVotes = count;
              winnerSubmissionId = subId;
            }
          }

          if (winnerSubmissionId) {
            const { data: submission, error: subErr } = await supabase
              .from("submissions")
              .select("player_id")
              .eq("id", winnerSubmissionId)
              .single();

            if (!subErr && submission) {
              playerScores[submission.player_id] = (playerScores[submission.player_id] || 0) + 1; // 1 point per round win
            } else {
              console.error(`Error fetching submission ${winnerSubmissionId}:`, subErr);
            }
          }
        }

        console.log("Player scores:", playerScores);

        // Insert scores into room_scores
        const scoreInserts = Object.entries(playerScores).map(([playerId, points]) => ({
          room_id: roomId,
          player_id: playerId,
          points,
        }));

        console.log(`Inserting ${scoreInserts.length} score records`);
        if (scoreInserts.length > 0) {
          const { error: scoreErr } = await supabase.from("room_scores").insert(scoreInserts);
          if (scoreErr) {
            console.error("Error inserting scores", scoreErr);
          } else {
            console.log("Scores inserted successfully");
          }
        }

        const { error: phaseErr } = await supabase.from("rooms").update({ phase: "finished" }).eq("id", roomId);
        if (phaseErr) return showAlert(copy.errorTitle, phaseErr.message);
        navigateToResultsWithTransition();
        return;
      }

      const created = await createNextRound(roomId, nextNumber);
      if ("error" in created) {
        showAlert(copy.errorTitle, created.error);
        return;
      }

      skipNextInsertNavRef.current = created.id;
      router.replace({ pathname: "/round", params: { roomId, playerId, roundId: created.id } });
    } finally {
      advancingRoundRef.current = false;
      setAdvancingRound(false);
    }
  };

  /** Votes for a photo (or caption). `guess` is who the voter thinks played it: right = bonus point. */
  const castVote = async (submissionId: string, guess: string | null) => {
    if (!roundId || !playerId) return;
    if (submissionId === mySubmissionId) return;

    try {
      if (myVoteSubmissionId) {
        const { error: updErr } = await supabase
          .from("votes")
          .update({ submission_id: submissionId, guess_player_id: guess })
          .eq("round_id", roundId)
          .eq("voter_player_id", playerId);
        if (updErr) return showAlert(copy.voteError, updErr.message);
      } else {
        const { error } = await supabase
          .from("votes")
          .insert({ round_id: roundId, voter_player_id: playerId, submission_id: submissionId, guess_player_id: guess });
        if (error) return showAlert(copy.voteError, error.message);
      }

      setMyVoteSubmissionId(submissionId);
      setMyGuessPlayerId(guess);
      tryAutoAdvance();
    } catch (e) {
      console.error("vote error", e);
    } finally {
      setPendingVoteId(null);
    }
  };

  const submitCaption = async () => {
    const text = captionDraft.trim().replace(/\s+/g, " ").slice(0, 140);
    if (!roundId || !playerId || !roundImage || mySubmissionId || submitting || text.length === 0) return;
    setSubmitting(true);
    try {
      const { data: sub, error } = await supabase
        .from("submissions")
        .insert({ round_id: roundId, player_id: playerId, image_path: roundImage, caption: text })
        .select("id")
        .single();
      if (error) return showAlert(copy.errorTitle, error.message);
      setMySubmissionId(sub.id);
      tryAutoAdvance();
    } finally {
      setSubmitting(false);
    }
  };

  /** Once per game: trade one of your photos for a random one from another player's hand. */
  const swapPhoto = async (item: PlayerImage) => {
    if (!roomId || submitting) return;
    setSubmitting(true);
    setPendingImageId(item.id);
    try {
      const { error } = await supabase.rpc("memematch_swap_photo", { p_room: roomId, p_image: item.id });
      if (error) return showAlert(copy.errorTitle, error.message);
      setSwapUsed(true);
      await loadAvailableImages();
      setSwapNotice(true);
    } finally {
      setSwapMode(false);
      setPendingImageId(null);
      setSubmitting(false);
    }
  };

  const winner = useMemo(() => {
    let bestId: string | null = null;
    let best = -1;
    let bestPath: string | null = null;
    let bestPlayer: string | null = null;
    let bestCaption: string | null = null;
    for (const s of submissions) {
      const c = voteCounts[s.id] ?? 0;
      if (c > best) {
        best = c;
        bestId = s.id;
        bestPath = s.image_path;
        bestPlayer = s.player_id;
        bestCaption = s.caption ?? null;
      }
    }
    return { submissionId: bestId, votes: best < 0 ? 0 : best, imagePath: bestPath, playerId: bestPlayer, caption: bestCaption };
  }, [submissions, voteCounts]);

  const copy =
    language === "sv"
      ? {
          roundWinner: "Rundvinnare",
          nextRoundStarting: "Nästa runda startar…",
          roundLabel: "Runda",
          hostLabel: "Du är värd",
          playerLabel: "Spelare",
          statusCollecting: "Väljer",
          statusVoting: "Röstar",
          statusDone: "Klar",
          statementTitle: "Påstående",
          statementBody: "Välj bilden som passar bäst 👇",
          categoryInnocent: "OSKYLDIGT",
          categoryAdult: "18+",
          categoryGross: "GROVT",
          submitted: "Skickat in ✓",
          choosePicture: "Välj en bild ({count} kvar)",
          youVoted: "Du röstade ✓",
          voteHint: "Tryck på en bild för att rösta, men inte din egen.",
          winnerLabel: "Vinnare",
          voteSingle: "röst",
          votePlural: "röster",
          yourImage: "Din bild",
          yourVote: "Din röst",
          cardWinner: "Vinnare",
          loading: "Laddar...",
          noImagesLeft: "Inga bilder kvar i handen.",
          spectatingTitle: "Du tittar på den här rundan",
          spectatingBody: "Du kom in mitt i matchen. Du ser rundorna och är med och spelar i nästa match.",
          missedRoundBody: "Du hann inte spela en bild, så du röstar inte den här rundan.",
          waitingForOthers: "Väntar på andra…",
          waitingForOthersBody: "När alla har skickat in går spelet vidare automatiskt.",
          finalResultsTitle: "Slutresultatet kommer",
          finalResultsBody: "Vi räknar ihop kvällens vinnare…",
          tapToPlay: "Tryck på en bild för att spela den.",
          waitingOne: "Väntar på 1 spelare till…",
          waitingMany: "Väntar på {count} spelare till…",
          voteFunniest: "Rösta på den roligaste",
          changeVoteHint: "Tryck på en annan bild för att byta röst.",
          leaveTitle: "Lämna spelet?",
          leaveBody: "Du lämnar matchen. Dina vänner kan fortsätta spela.",
          stay: "Stanna",
          errorTitle: "Något gick fel",
          scoreError: "Kunde inte räkna ihop poängen",
          voteError: "Kunde inte registrera din röst",
          alreadySubmitted: "Du har redan skickat in en bild ✅",
        }
      : {
          roundWinner: "Round Winner",
          nextRoundStarting: "Next round starting…",
          roundLabel: "Round",
          hostLabel: "You are host",
          playerLabel: "Player",
          statusCollecting: "Selecting",
          statusVoting: "Voting",
          statusDone: "Done",
          statementTitle: "Statement",
          statementBody: "Pick the best fitting picture 👇",
          categoryInnocent: "INNOCENT",
          categoryAdult: "18+",
          categoryGross: "GROSS",
          submitted: "Submitted ✓",
          choosePicture: "Choose a picture ({count} left)",
          youVoted: "You voted ✓",
          voteHint: "Tap an image to vote, not your own.",
          winnerLabel: "Winner",
          voteSingle: "vote",
          votePlural: "votes",
          yourImage: "Your image",
          yourVote: "Your vote",
          cardWinner: "Winner",
          loading: "Loading...",
          noImagesLeft: "No images left in hand.",
          spectatingTitle: "You're watching this round",
          spectatingBody: "You joined mid-match. You can follow the rounds and play in the next match.",
          missedRoundBody: "You didn't play a photo in time, so you don't vote this round.",
          waitingForOthers: "Waiting for others…",
          waitingForOthersBody: "When everyone has submitted the game moves on automatically.",
          finalResultsTitle: "Final results incoming",
          finalResultsBody: "Counting up tonight's winner…",
          tapToPlay: "Tap a photo to play it.",
          waitingOne: "Waiting for 1 more player…",
          waitingMany: "Waiting for {count} more players…",
          voteFunniest: "Vote for the funniest",
          changeVoteHint: "Tap another photo to change your vote.",
          leaveTitle: "Leave the game?",
          leaveBody: "You'll leave the match. Your friends can keep playing.",
          stay: "Stay",
          errorTitle: "Something went wrong",
          scoreError: "Could not calculate the scores",
          voteError: "Could not register your vote",
          alreadySubmitted: "You've already submitted ✅",
        };

  const copy2 =
    language === "sv"
      ? {
          doublePoints: "Dubbla poäng",
          ownStatement: "Eget påstående",
          writtenBy: "Skrivet av",
          captionTitle: "Bildtext-runda",
          captionBody: "Skriv den roligaste bildtexten till bilden.",
          captionPlaceholder: "Din bildtext",
          captionSend: "Skicka bildtext",
          captionWrite: "Skriv en bildtext",
          captionVote: "Rösta på den roligaste bildtexten",
          captionVoteHint: "Tryck på en bildtext för att rösta, men inte din egen.",
          yourCaption: "Din bildtext",
          guessTitle: "Vem ligger bakom den?",
          guessBody: "Rätt gissning ger en bonuspoäng.",
          guessSkip: "Rösta utan att gissa",
          guessRight: "Du gissade rätt: +1 poäng",
          guessWrong: "Fel gissning den här gången",
          swap: "Byt en bild (en gång per match)",
          swapHint: "Tryck på bilden du vill byta bort. Du får en slumpad bild från en annan spelare.",
          swapCancel: "Avbryt bytet",
          swapDoneTitle: "Bytt!",
          swapDoneBody: "Du har fått en bild från en annan spelare, och de har fått din.",
          by: "av",
        }
      : {
          doublePoints: "Double points",
          ownStatement: "Own statement",
          writtenBy: "Written by",
          captionTitle: "Caption round",
          captionBody: "Write the funniest caption for the photo.",
          captionPlaceholder: "Your caption",
          captionSend: "Send caption",
          captionWrite: "Write a caption",
          captionVote: "Vote for the funniest caption",
          captionVoteHint: "Tap a caption to vote, not your own.",
          yourCaption: "Your caption",
          guessTitle: "Who is behind it?",
          guessBody: "A right guess gives a bonus point.",
          guessSkip: "Vote without guessing",
          guessRight: "You guessed right: +1 point",
          guessWrong: "Wrong guess this time",
          swap: "Swap a photo (once per game)",
          swapHint: "Tap the photo you want to give away. You get a random photo from another player.",
          swapCancel: "Cancel the swap",
          swapDoneTitle: "Swapped!",
          swapDoneBody: "You got a photo from another player, and they got yours.",
          by: "by",
        };

  const { width: windowWidth } = useWindowDimensions();
  const [pendingImageId, setPendingImageId] = useState<string | null>(null);

  const isCaption = kind === "caption";
  const nameOf = (id: string | null | undefined) => players.find((p) => p.id === id)?.name ?? "";
  const categoryLabel = (CATEGORY_LABEL[statementCategory] ?? CATEGORY_LABEL.innocent)[language].toUpperCase();
  const categoryColor = CATEGORY_COLOR[statementCategory] ?? colors.success;
  // Who the voter can guess between: everyone who played this round, except themselves.
  const guessCandidates = players.filter((p) => p.id !== playerId && submissions.some((sub) => sub.player_id === p.id));
  const votedSubmission = submissions.find((sub) => sub.id === myVoteSubmissionId);
  const guessedRight = !!votedSubmission && !!myGuessPlayerId && votedSubmission.player_id === myGuessPlayerId;

  const isFinalRound = roundNumber >= TOTAL_ROUNDS;
  // Same rules as advance_round_if_ready: players who joined mid-match don't hold the round up,
  // and a round is decided once there are as many votes as photos.
  const playingCount = expectedPlayers ? Math.min(expectedPlayers, playerCount) : playerCount;
  const remainingSubmissions = Math.max(0, playingCount - submissions.length);
  const totalVotes = Object.values(voteCounts).reduce((sum, n) => sum + n, 0);
  const remainingVotes = Math.max(0, submissions.length - totalVotes);
  // Joined after the match started (no photos) or didn't play a photo this round: watch, don't vote.
  const spectating =
    status === "collecting"
      ? !isCaption && handLoaded && !mySubmissionId && availableImages.length === 0
      : status === "voting" && !mySubmissionId && submissions.length > 0;
  const waitingLine = (n: number) =>
    n > 0 ? (n === 1 ? copy.waitingOne : copy.waitingMany.replace("{count}", String(n))) : copy.waitingForOthers;
  const votesText = (n: number) => `${n} ${n === 1 ? copy.voteSingle : copy.votePlural}`;

  const leave = async () => {
    const ok = await confirmAction(copy.leaveTitle, copy.leaveBody, {
      confirmLabel: t("common.leave"),
      cancelLabel: copy.stay,
      destructive: true,
    });
    if (ok) router.replace(GAME.href as any);
  };

  const pickFromHand = async (item: PlayerImage) => {
    if (submitting || mySubmissionId) return;
    if (swapMode) return swapPhoto(item);
    setPendingImageId(item.id);
    try {
      await submitFromHand(item.id, item.image_path);
    } finally {
      setPendingImageId(null);
    }
  };

  // Status line pinned in the footer so it's always visible while scrolling the photos.
  const statusLine: { icon: IconName; color: string; title: string; body?: string; spinner?: boolean } =
    spectating
      ? {
          icon: "eye-outline",
          color: ACCENT,
          title: copy.spectatingTitle,
          body: availableImages.length === 0 ? copy.spectatingBody : copy.missedRoundBody,
        }
      : status === "collecting"
      ? mySubmissionId
        ? { icon: "hourglass-outline", color: ACCENT, title: waitingLine(remainingSubmissions), body: copy.waitingForOthersBody, spinner: true }
        : isCaption
        ? { icon: "create-outline", color: ACCENT, title: copy2.captionWrite, body: copy2.captionBody }
        : swapMode
        ? { icon: "swap-horizontal", color: colors.warning, title: copy2.swap, body: copy2.swapHint }
        : {
            icon: "hand-left-outline",
            color: ACCENT,
            title: copy.choosePicture.replace("{count}", String(availableImages.length)),
            body: copy.tapToPlay,
          }
      : status === "voting"
      ? myVoteSubmissionId
        ? {
            icon: "checkmark-circle",
            color: colors.success,
            title: `${copy.youVoted} · ${waitingLine(remainingVotes)}`,
            body: copy.changeVoteHint,
          }
        : isCaption
        ? { icon: "heart-outline", color: ACCENT, title: copy2.captionVote, body: copy2.captionVoteHint }
        : { icon: "heart-outline", color: ACCENT, title: copy.voteFunniest, body: copy.voteHint }
      : {
          icon: "trophy",
          color: colors.warning,
          title: `${copy.winnerLabel}: ${nameOf(winner.playerId) ? `${nameOf(winner.playerId)} · ` : ""}${votesText(winner.votes)}`,
          body: myGuessPlayerId ? (guessedRight ? copy2.guessRight : copy2.guessWrong) : undefined,
        };

  const pendingVote = status === "voting" && pendingVoteId ? submissions.find((sub) => sub.id === pendingVoteId) : undefined;
  const guessPanel = pendingVote ? (
    <View style={{ gap: space.sm, padding: space.md, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: withAlpha(ACCENT, 0.6) }}>
      <View>
        <Text style={[type.bodyStrong, { color: colors.text }]}>{copy2.guessTitle}</Text>
        <Text style={[type.small, { color: colors.textMuted }]}>{copy2.guessBody}</Text>
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
        {guessCandidates.map((p) => (
          <Pressable
            key={p.id}
            accessibilityRole="button"
            accessibilityLabel={`${copy2.guessTitle} ${p.name}`}
            onPress={() => castVote(pendingVote.id, p.id)}
            style={({ pressed }) => ({
              minHeight: 44,
              justifyContent: "center",
              paddingHorizontal: space.md,
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: withAlpha(ACCENT, 0.6),
              backgroundColor: withAlpha(ACCENT, pressed ? 0.35 : 0.16),
            })}
          >
            <Text numberOfLines={1} style={{ color: colors.text, fontSize: 15, fontWeight: "800", maxWidth: 160 }}>{p.name}</Text>
          </Pressable>
        ))}
      </View>
      <Button label={copy2.guessSkip} variant="ghost" size="sm" onPress={() => castVote(pendingVote.id, null)} />
    </View>
  ) : null;

  const footer = guessPanel ?? (
    <View
      accessibilityLiveRegion="polite"
      style={{
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        gap: space.md,
        paddingHorizontal: space.lg,
        paddingVertical: space.sm,
        borderRadius: radius.md,
        backgroundColor: withAlpha(statusLine.color, 0.12),
        borderWidth: 1,
        borderColor: withAlpha(statusLine.color, 0.4),
      }}
    >
      {statusLine.spinner ? (
        <ActivityIndicator color={statusLine.color} />
      ) : (
        <Ionicons name={statusLine.icon} size={24} color={statusLine.color} />
      )}
      <View style={{ flex: 1 }}>
        <Text style={[type.bodyStrong, { color: colors.text }]}>{statusLine.title}</Text>
        {statusLine.body ? <Text style={[type.small, { color: colors.textMuted }]}>{statusLine.body}</Text> : null}
      </View>
    </View>
  );

  const winnerImageSize = Math.min(windowWidth - space.xxl * 2, 340);

  if (!roomId || !playerId || !roundId) {
    return (
      <Screen centered topBar={<TopBar title={GAME.title} backHref={GAME.href} />}>
        <View style={{ alignItems: "center", gap: space.md }}>
          <ActivityIndicator color={ACCENT} />
          <Text style={[type.body, { color: colors.textMuted }]}>{copy.loading}</Text>
        </View>
      </Screen>
    );
  }

  const tileStyle = { width: "50%" as const, padding: space.xs };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Animated.View style={{ flex: 1, opacity: transitionAnim }}>
        <Screen
          keepKeyboard
          topBar={
            <TopBar
              title={`${copy.roundLabel} ${roundNumber || "–"}/${TOTAL_ROUNDS}`}
              onBack={leave}
              right={isHost ? <Chip label={t("common.host")} color={ACCENT} icon="star" /> : undefined}
            />
          }
          footer={footer}
        >
          {/* Statement card */}
          <Animated.View
            style={{
              transform: [
                {
                  scale: popAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.98, 1],
                  }),
                },
              ],
              opacity: popAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.7, 1],
              }),
              backgroundColor: colors.surface,
              borderRadius: radius.lg,
              padding: space.lg,
              borderWidth: 1,
              borderColor: withAlpha(ACCENT, 0.45),
              gap: space.sm,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm }}>
              <Text style={[type.caption, { color: ACCENT, textTransform: "uppercase" }]}>{isCaption ? copy2.captionTitle : copy.statementTitle}</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", gap: space.xs, flexShrink: 1 }}>
                {isFinalRound ? <Chip label={copy2.doublePoints} color={colors.warning} icon="flash" /> : null}
                {isCaption ? null : statementAuthor ? <Chip label={copy2.ownStatement} color={ACCENT} icon="create-outline" /> : <Chip label={categoryLabel} color={categoryColor} />}
              </View>
            </View>
            <Text style={{ color: colors.text, fontSize: 22, lineHeight: 29, fontWeight: "900" }}>
              {isCaption ? copy2.captionBody : getStatementText(statement, language) || "..."}
            </Text>
            {statementAuthor && status === "done" && nameOf(statementAuthor) ? (
              <Text style={[type.small, { color: colors.textMuted }]}>{`${copy2.writtenBy} ${nameOf(statementAuthor)}`}</Text>
            ) : null}
          </Animated.View>

          {isCaption && roundImage ? (
            <View style={{ alignItems: "center" }}>
              <Image
                source={{ uri: publicUrlFor(roundImage) }}
                style={{ width: "100%", maxWidth: 420, aspectRatio: 1, borderRadius: radius.lg, backgroundColor: colors.sunken }}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
            </View>
          ) : null}

          {/* Main grid */}
          {isCaption ? (
            status === "collecting" ? (
              mySubmissionId ? (
                <Card style={{ alignItems: "center", paddingVertical: space.xl }}>
                  <Ionicons name="checkmark-circle" size={44} color={colors.success} />
                  <Text style={[type.heading, { color: colors.text, textAlign: "center" }]}>{copy.submitted}</Text>
                  <Text style={[type.body, { color: colors.textMuted, textAlign: "center" }]}>{copy.waitingForOthersBody}</Text>
                </Card>
              ) : (
                <View style={{ gap: space.sm }}>
                  <TextField value={captionDraft} onChangeText={setCaptionDraft} placeholder={copy2.captionPlaceholder} maxLength={140} accent={ACCENT} onSubmitEditing={submitCaption} returnKeyType="send" />
                  <Button label={copy2.captionSend} icon="send" accent={ACCENT} loading={submitting} disabled={captionDraft.trim().length === 0} onPress={submitCaption} />
                </View>
              )
            ) : (
              <View style={{ gap: space.sm }}>
                {submissions.map((item) => {
                  const votes = voteCounts[item.id] ?? 0;
                  const isMine = item.id === mySubmissionId;
                  const isVoted = item.id === myVoteSubmissionId;
                  const isPending = item.id === pendingVoteId;
                  const isWinner = status === "done" && winner.submissionId === item.id;
                  const canVote = status === "voting" && !isMine && !isVoted && !spectating;
                  const stateColor = isWinner ? colors.warning : isVoted ? colors.success : isPending ? ACCENT : null;
                  const label = isWinner ? copy.cardWinner : isVoted ? copy.yourVote : isMine ? copy2.yourCaption : null;
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => canVote && setPendingVoteId(item.id)}
                      disabled={!canVote}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isVoted, disabled: !canVote }}
                      accessibilityLabel={`${label ?? copy2.captionVote}: ${item.caption ?? ""}`}
                      style={({ pressed }) => ({
                        gap: space.xs,
                        padding: space.md,
                        borderRadius: radius.md,
                        borderWidth: stateColor ? 3 : 1,
                        borderColor: stateColor ?? colors.border,
                        backgroundColor: colors.surface,
                        opacity: isMine && status === "voting" ? 0.55 : 1,
                        transform: [{ scale: pressed && canVote ? 0.98 : 1 }],
                      })}
                    >
                      <Text style={{ color: colors.text, fontSize: 18, lineHeight: 25, fontWeight: "800" }}>{item.caption || "…"}</Text>
                      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm }}>
                        <Text numberOfLines={1} style={[type.small, { color: stateColor ?? colors.textMuted, fontWeight: "800", flex: 1 }]}>
                          {[label, status === "done" ? nameOf(item.player_id) : null].filter(Boolean).join(" · ")}
                        </Text>
                        <Text style={[type.small, { color: colors.textMuted, fontWeight: "800" }]}>{votesText(votes)}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            )
          ) : status === "collecting" ? (
            !mySubmissionId ? (
              availableImages.length > 0 ? (
                <>
                <View style={{ flexDirection: "row", flexWrap: "wrap", marginHorizontal: -space.xs }}>
                  {availableImages.map((item) => {
                    const uri = publicUrlFor(item.image_path);
                    const isPending = pendingImageId === item.id;
                    return (
                      <View key={item.id} style={tileStyle}>
                        <Pressable
                          onPress={() => pickFromHand(item)}
                          disabled={submitting}
                          accessibilityRole="button"
                          accessibilityLabel={copy.tapToPlay}
                          style={({ pressed }) => ({
                            width: "100%",
                            aspectRatio: 0.8,
                            borderRadius: radius.md,
                            overflow: "hidden",
                            borderWidth: isPending || swapMode ? 3 : 1,
                            borderColor: isPending ? ACCENT : swapMode ? colors.warning : colors.border,
                            backgroundColor: colors.sunken,
                            opacity: submitting && !isPending ? 0.45 : 1,
                            transform: [{ scale: pressed ? 0.97 : 1 }],
                          })}
                        >
                          <Image
                            source={{ uri }}
                            style={{ width: "100%", height: "100%" }}
                            contentFit="cover"
                            cachePolicy="memory-disk"
                          />
                          {isPending ? (
                            <View
                              style={{
                                ...StyleSheet.absoluteFillObject,
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: withAlpha(colors.bg, 0.45),
                              }}
                            >
                              <ActivityIndicator color={ACCENT} size="large" />
                            </View>
                          ) : null}
                        </Pressable>
                      </View>
                    );
                  })}
                </View>
                {swapNotice ? (
                  <Text accessibilityLiveRegion="polite" style={[type.small, { color: colors.success, textAlign: "center", fontWeight: "800" }]}>
                    {`${copy2.swapDoneTitle} ${copy2.swapDoneBody}`}
                  </Text>
                ) : null}
                {!swapUsed || swapMode ? (
                  <Button
                    label={swapMode ? copy2.swapCancel : copy2.swap}
                    icon="swap-horizontal"
                    variant="ghost"
                    size="md"
                    disabled={submitting}
                    onPress={() => setSwapMode((on) => !on)}
                  />
                ) : null}
                </>
              ) : (
                <Text style={[type.body, { color: colors.textMuted, textAlign: "center" }]}>
                  {spectating ? copy.spectatingBody : copy.noImagesLeft}
                </Text>
              )
            ) : (
              <Card style={{ alignItems: "center", paddingVertical: space.xxl }}>
                <Ionicons name="checkmark-circle" size={44} color={colors.success} />
                <Text style={[type.heading, { color: colors.text, textAlign: "center" }]}>{copy.submitted}</Text>
                <Text style={[type.body, { color: colors.textMuted, textAlign: "center" }]}>
                  {copy.waitingForOthersBody}
                </Text>
              </Card>
            )
          ) : (
            <View style={{ flexDirection: "row", flexWrap: "wrap", marginHorizontal: -space.xs }}>
              {submissions.map((item) => {
                const uri = publicUrlFor(item.image_path);
                const votes = voteCounts[item.id] ?? 0;

                const isMine = item.id === mySubmissionId;
                const isVoted = item.id === myVoteSubmissionId;
                const isPendingVote = item.id === pendingVoteId && status === "voting";
                const isWinner = status === "done" && winner.submissionId === item.id;
                const canVote = status === "voting" && !isMine && !isVoted && !spectating;

                const stateColor = isWinner ? colors.warning : isVoted ? colors.success : isPendingVote ? ACCENT : isMine ? colors.textMuted : null;
                const stateLabel = isWinner
                  ? copy.cardWinner
                  : isVoted
                  ? copy.yourVote
                  : isMine
                  ? copy.yourImage
                  : null;
                const stateIcon: IconName = isWinner ? "trophy" : isVoted ? "checkmark-circle" : "person";

                return (
                  <View key={item.id} style={tileStyle}>
                    <Pressable
                      onPress={() => {
                        // The vote is sent together with the guess (see the panel at the bottom).
                        if (canVote) setPendingVoteId(item.id);
                      }}
                      disabled={!canVote}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isVoted, disabled: !canVote }}
                      accessibilityLabel={stateLabel ?? copy.voteFunniest}
                      style={({ pressed }) => ({
                        width: "100%",
                        aspectRatio: 0.8,
                        borderRadius: radius.md,
                        overflow: "hidden",
                        borderWidth: stateColor && !isMine ? 3 : 1,
                        borderColor: stateColor && !isMine ? stateColor : colors.border,
                        backgroundColor: colors.sunken,
                        opacity: isMine && status === "voting" ? 0.55 : 1,
                        transform: [{ scale: pressed && canVote ? 0.97 : 1 }],
                      })}
                    >
                      <Image
                        source={{ uri }}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />

                      {stateLabel && stateColor ? (
                        <View
                          style={{
                            position: "absolute",
                            top: space.sm,
                            left: space.sm,
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 4,
                            paddingHorizontal: space.sm,
                            paddingVertical: 4,
                            borderRadius: radius.pill,
                            backgroundColor: isMine ? colors.overlay : stateColor,
                          }}
                        >
                          <Ionicons name={stateIcon} size={14} color={isMine ? colors.text : onAccent(stateColor)} />
                          <Text style={{ color: isMine ? colors.text : onAccent(stateColor), fontSize: 13, fontWeight: "800" }}>
                            {stateLabel}
                          </Text>
                        </View>
                      ) : null}

                      <View
                        style={{
                          position: "absolute",
                          bottom: space.sm,
                          right: space.sm,
                          paddingHorizontal: space.sm,
                          paddingVertical: 4,
                          borderRadius: radius.pill,
                          backgroundColor: colors.overlay,
                        }}
                      >
                        <Text style={{ color: colors.text, fontSize: 13, fontWeight: "800" }}>{votesText(votes)}</Text>
                      </View>

                      {status === "done" && nameOf(item.player_id) ? (
                        <View
                          style={{
                            position: "absolute",
                            bottom: space.sm,
                            left: space.sm,
                            maxWidth: "60%",
                            paddingHorizontal: space.sm,
                            paddingVertical: 4,
                            borderRadius: radius.pill,
                            backgroundColor: colors.overlay,
                          }}
                        >
                          <Text numberOfLines={1} style={{ color: colors.text, fontSize: 13, fontWeight: "800" }}>{nameOf(item.player_id)}</Text>
                        </View>
                      ) : null}
                    </Pressable>
                  </View>
                );
              })}
            </View>
          )}
        </Screen>
      </Animated.View>

      {/* winner overlay */}
      {showWinnerOverlay && winner.submissionId && (
        <Animated.View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: colors.overlay,
            alignItems: "center",
            justifyContent: "center",
            padding: space.xl,
            zIndex: 10,
            opacity: overlayAnim,
            transform: [{ scale: overlayAnim }],
          }}
        >
          <View style={{ alignItems: "center", gap: space.lg }}>
            <View style={{ alignItems: "center", gap: space.xs }}>
              <Ionicons name="trophy" size={36} color={colors.warning} />
              <Text style={[type.title, { color: colors.text, textAlign: "center" }]}>{copy.roundWinner}</Text>
            </View>

            <View
              style={{
                backgroundColor: colors.surface,
                borderRadius: radius.xl,
                padding: space.md,
                borderWidth: 2,
                borderColor: colors.warning,
                shadowColor: colors.warning,
                shadowOpacity: 0.4,
                shadowRadius: 20,
                shadowOffset: { width: 0, height: 10 },
                elevation: 15,
              }}
            >
              <Image
                source={{ uri: publicUrlFor(winner.imagePath ?? "") }}
                style={{ width: winnerImageSize, height: winnerImageSize, borderRadius: radius.lg }}
                contentFit="cover"
              />
            </View>

            <View style={{ alignItems: "center", gap: space.sm }}>
              {isCaption && winner.caption ? (
                <Text style={{ color: colors.text, fontSize: 20, lineHeight: 27, fontWeight: "900", textAlign: "center", maxWidth: 360 }}>{`“${winner.caption}”`}</Text>
              ) : null}
              <Text style={[type.heading, { color: colors.warning }]}>
                {nameOf(winner.playerId) ? `${nameOf(winner.playerId)} · ` : ""}
                {votesText(winner.votes)}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                <ActivityIndicator color={colors.textMuted} size="small" />
                <Text style={[type.bodyStrong, { color: colors.textMuted }]}>
                  {isFinalRound ? copy.finalResultsTitle : copy.nextRoundStarting}
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>
      )}

      {showFinalOverlay && (
        <Animated.View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: colors.overlay,
            alignItems: "center",
            justifyContent: "center",
            padding: space.xl,
            zIndex: 11,
            opacity: finalOverlayAnim,
            transform: [
              {
                scale: finalOverlayAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.96, 1],
                }),
              },
            ],
          }}
        >
          <Card
            accent={colors.warning}
            style={{ width: "100%", maxWidth: 420, alignItems: "center", paddingVertical: space.xxl, paddingHorizontal: space.xl }}
          >
            <View
              style={{
                width: 88,
                height: 88,
                borderRadius: radius.pill,
                backgroundColor: withAlpha(colors.warning, 0.14),
                borderWidth: 1,
                borderColor: withAlpha(colors.warning, 0.3),
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="star" size={40} color={colors.warning} />
            </View>
            <Text style={[type.title, { color: colors.text, textAlign: "center" }]}>{copy.finalResultsTitle}</Text>
            <Text style={[type.body, { color: colors.textMuted, textAlign: "center" }]}>{copy.finalResultsBody}</Text>
          </Card>
        </Animated.View>
      )}
    </View>
  );
}
