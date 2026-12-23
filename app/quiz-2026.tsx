import { GameEntryScreen } from "../src/components/GameEntryScreen";
import { createPartyRoom, createPartyScreenRoom, joinPartyRoom } from "../src/games/party/api";

const toRoom = ({ roomId, playerId }: { roomId: string; playerId: string }) => ({
  pathname: "/party-room",
  params: { roomId, playerId },
});

export default function Quiz2026Home() {
  return (
    <GameEntryScreen
      gameId="yearQuiz"
      createRoom={async (name) => toRoom(await createPartyRoom("year_quiz", name))}
      joinRoom={async (code, name) => toRoom(await joinPartyRoom("year_quiz", code, name))}
      createScreenRoom={async () => toRoom(await createPartyScreenRoom("year_quiz"))}
      localHref="/quiz-2026-local"
    />
  );
}
