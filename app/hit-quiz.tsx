import { GameEntryScreen } from "../src/components/GameEntryScreen";
import { createPartyRoom, createPartyScreenRoom, joinPartyRoom } from "../src/games/party/api";
import { useI18n } from "../src/lib/i18n";

const toRoom = ({ roomId, playerId }: { roomId: string; playerId: string }) => ({
  pathname: "/party-room",
  params: { roomId, playerId },
});

// Two versions share this page. "hit_year" (the default) asks only for the year, so the screen can
// name the song and the game leader opens it in Spotify from the same device. "hit_quiz" also asks
// for artist and title, so the screen shows only a number and a DJ with a second device plays it.
export default function HitQuizHome() {
  const { language } = useI18n();
  const sv = language === "sv";
  return (
    <GameEntryScreen
      gameId="hitQuiz"
      createRoom={async (name) => toRoom(await createPartyRoom("hit_year", name))}
      joinRoom={async (code, name) => {
        try {
          return toRoom(await joinPartyRoom("hit_year", code, name));
        } catch (yearError) {
          // The code may belong to a room of the DJ version.
          try {
            return toRoom(await joinPartyRoom("hit_quiz", code, name));
          } catch {
            throw yearError;
          }
        }
      }}
      createScreenRoom={async () => toRoom(await createPartyScreenRoom("hit_year"))}
      screenAlt={{
        label: sv ? "DJ-versionen (två enheter)" : "The DJ version (two devices)",
        hint: sv
          ? "Även frågor om artist och låttitel. Skärmen visar bara ett låtnummer, och en DJ slår upp låten på picklo.app/hit-quiz-dj i en annan mobil."
          : "Also asks for the artist and the song title. The screen shows only a song number, and a DJ looks the song up at picklo.app/hit-quiz-dj on another phone.",
        create: async () => toRoom(await createPartyScreenRoom("hit_quiz")),
      }}
      notice={
        sv
          ? "Spelledaren spelar låtarna från Spotify: vid varje fråga finns en knapp som öppnar låten."
          : "The game leader plays the songs from Spotify: each question has a button that opens the song."
      }
    />
  );
}
