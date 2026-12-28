import { getRandomStatement, type StatementCategory } from "../../constants/statements";
import type { Language } from "../../lib/i18n";
import { supabase } from "../../lib/supabase";

export const TOTAL_ROUNDS = 5;
/** When the host has it switched on, this round shows one photo and everyone writes a caption. */
export const CAPTION_ROUND = 3;
/** How often a round uses a statement the players wrote themselves, while there are any left. */
const OWN_STATEMENT_CHANCE = 0.6;
export const MAX_OWN_STATEMENTS = 3;

export type PhotoTheme = "free" | "screenshots" | "this_year" | "people" | "oldest" | "animals";
export const PHOTO_THEMES: PhotoTheme[] = ["free", "screenshots", "this_year", "people", "oldest", "animals"];
export const THEME_LABEL: Record<PhotoTheme, Record<Language, string>> = {
  free: { en: "Anything", sv: "Fritt" },
  screenshots: { en: "Screenshots", sv: "Skärmdumpar" },
  this_year: { en: "This year", sv: "Från i år" },
  people: { en: "People here", sv: "Folk i rummet" },
  oldest: { en: "Old photos", sv: "Gamla bilder" },
  animals: { en: "Animals", sv: "Djur" },
};
/** What the players are told when they pick their photos. */
export const THEME_RULE: Record<PhotoTheme, Record<Language, string>> = {
  free: { en: "Pick any photos you like.", sv: "Välj vilka bilder du vill." },
  screenshots: { en: "Theme: only screenshots.", sv: "Tema: bara skärmdumpar." },
  this_year: { en: "Theme: only photos from this year.", sv: "Tema: bara bilder från i år." },
  people: { en: "Theme: only photos of people who are in this room.", sv: "Tema: bara bilder på personer som är med i rummet." },
  oldest: { en: "Theme: scroll all the way back. Only photos that are at least three years old.", sv: "Tema: scrolla långt bak. Bara bilder som är minst tre år gamla." },
  animals: { en: "Theme: only photos with an animal in them.", sv: "Tema: bara bilder med ett djur på." },
};

type Created = { id: string } | { error: string };

/**
 * Creates round `nextNumber` of the room: a caption round when it is that round's turn, otherwise a
 * photo round with a statement the room has not had (also not in earlier games in the same room).
 * Several phones may call this at the same moment; they all get the same round back.
 */
export async function createNextRound(roomId: string, nextNumber: number): Promise<Created> {
  const { data: room, error: roomError } = await supabase.from("rooms").select("*").eq("id", roomId).single();
  if (roomError) return { error: roomError.message };

  if (room.caption_round !== false && nextNumber === CAPTION_ROUND) {
    const { data, error } = await supabase.rpc("memematch_start_caption_round", { p_room: roomId, p_number: nextNumber });
    if (!error && typeof data === "string") return { id: data };
    // No photo to show (or an older database): play an ordinary round instead.
    console.warn("caption round not started", error);
  }

  const { data: usedRows, error: usedError } = await supabase.from("rounds").select("statement").eq("room_id", roomId);
  if (usedError) return { error: usedError.message };
  const used = [
    ...(usedRows ?? []).map((row) => row.statement as string),
    ...(((room.used_statements as string[] | null) ?? []) as string[]),
  ].filter((statement) => typeof statement === "string" && statement.length > 0);

  // The table is missing in an older database; then there simply are no own statements.
  const { data: ownRows } = await supabase.from("memematch_statements").select("player_id,text").eq("room_id", roomId);
  const own = (ownRows ?? []).filter((row) => !used.includes(row.text as string));

  let statement: string;
  let author: string | null = null;
  if (own.length > 0 && Math.random() < OWN_STATEMENT_CHANCE) {
    const pick = own[Math.floor(Math.random() * own.length)];
    statement = pick.text as string;
    author = pick.player_id as string;
  } else {
    statement = getRandomStatement({ exclude: used, category: (room.statement_category as StatementCategory | null) ?? "innocent" });
  }

  const { data, error } = await supabase
    .from("rounds")
    .insert({
      room_id: roomId,
      statement,
      status: "collecting",
      ends_at: new Date(Date.now() + 60_000).toISOString(),
      round_number: nextNumber,
      ...(author ? { statement_author: author } : null),
    })
    .select("id")
    .single();
  if (!error) return { id: data.id as string };

  const message = (error.message || "").toLowerCase();
  if (message.includes("duplicate") || message.includes("unique")) {
    // Someone else created it first.
    const { data: existing } = await supabase.from("rounds").select("id").eq("room_id", roomId).eq("round_number", nextNumber).maybeSingle();
    if (existing?.id) return { id: existing.id as string };
  }
  return { error: error.message };
}
