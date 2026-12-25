import { Platform } from "react-native";
import { supabase } from "./supabase";

/** How a game was started: a room on everyone's phones, a room shown on the TV, or one shared phone. */
export type PlayKind = "room" | "tv" | "local";

/**
 * Adds one to today's count for a game (supabase/migrations/20261225150000_play_counts.sql).
 * Only the game, the kind and the date are stored: nothing about the visitor. Never blocks or
 * fails the game; development builds on a local address are not counted.
 */
export function countPlay(game: string, kind: PlayKind) {
  try {
    if (Platform.OS === "web" && typeof window !== "undefined" && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return;
    void supabase.rpc("picklo_count", { p_game: game, p_kind: kind }).then(
      () => undefined,
      () => undefined
    );
  } catch {
    // Statistics must never get in the way of playing.
  }
}
