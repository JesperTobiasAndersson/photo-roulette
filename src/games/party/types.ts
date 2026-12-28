/** Round-based party games that share the party_* tables. */
export type PartyGame = "most_likely" | "estimate" | "year_quiz" | "hit_quiz" | "hit_year";
export type PartyState = "lobby" | "question" | "reveal" | "ended";

export type PartyRoomDto = {
  id: string;
  game: PartyGame;
  code: string;
  state: PartyState;
  host_player_id: string | null;
  total_rounds: number;
  current_round: number;
};

export type PartyPlayerDto = {
  id: string;
  room_id: string;
  display_name: string;
  seat_order: number;
  score: number;
  /** Most Likely: rounds in which this player got the most votes. */
  titles: number;
  /** Last round this player answered. */
  answered_round: number;
  /** TV mode: the screen that hosts and shows the game but does not play. */
  spectator: boolean;
};

export type PartyRoundDto = {
  id: string;
  room_id: string;
  round_number: number;
  prompt_id: string;
  text_sv: string;
  text_en: string;
  unit_sv: string;
  unit_en: string;
  /** Quiz: the options (A, B, C), in display order. */
  options_sv: string[] | null;
  options_en: string[] | null;
  /** Closest Wins: the right number; Quiz: the index of the right option. Set when the round is revealed. */
  answer: number | null;
  revealed: boolean;
};

/** Before the reveal a phone only sees its own answer; afterwards everyone's. */
export type PartyAnswerDto = {
  round_id: string;
  player_id: string;
  target_player_id: string | null;
  number_value: number | null;
  points: number;
};
