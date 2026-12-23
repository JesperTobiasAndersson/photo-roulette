import { GameEntryScreen } from "../src/components/GameEntryScreen";

// Copycat is run from one phone (mirrored to the TV), so there is no room to create or join.
export default function CopycatHome() {
  return <GameEntryScreen gameId="copycat" localHref="/copycat-local" />;
}
