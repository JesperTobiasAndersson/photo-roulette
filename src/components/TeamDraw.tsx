import React, { useMemo, useRef, useState } from "react";
import { Animated, Easing, Platform, Text, View, useWindowDimensions } from "react-native";
import { PlayerNamesEditor } from "../games/local/components";
import { shuffled } from "../games/local/useLocalGame";
import { useI18n } from "../lib/i18n";
import { Button, Card, Screen, SectionLabel, SegmentedControl } from "../ui/components";
import { colors, radius, space, type, withAlpha } from "../ui/theme";

export type DrawnTeam = { name: string; color: string; members: string[] };

const TEAMS = [
  { sv: "Lag Röd", en: "Team Red", color: "#EF4444" },
  { sv: "Lag Blå", en: "Team Blue", color: "#3B82F6" },
  { sv: "Lag Grön", en: "Team Green", color: "#22C55E" },
  { sv: "Lag Gul", en: "Team Yellow", color: "#EAB308" },
];
const TEAM_COUNTS = ["2", "3", "4"] as const;

const COPY = {
  en: {
    title: "Draw the teams",
    intro: "Type the name of everyone who is playing. Then the wheel is spun once per person and puts them in a team.",
    teams: "Number of teams",
    start: "To the wheel",
    need: (n: number) => `Add at least ${n} names.`,
    cancel: "Cancel",
    next: (name: string) => `Next up: ${name}`,
    spin: "Spin the wheel",
    spinning: "Spinning…",
    landed: (name: string, team: string) => `${name} plays for ${team}!`,
    left: (n: number) => `${n} left`,
    done: "The teams are drawn",
    doneHint: "Each team joins from one phone and types its team name.",
    finish: "Done",
    redo: "Draw again",
  },
  sv: {
    title: "Lotta lag",
    intro: "Skriv namnet på alla som ska vara med. Sedan snurrar hjulet en gång per person och placerar dem i ett lag.",
    teams: "Antal lag",
    start: "Till hjulet",
    need: (n: number) => `Lägg till minst ${n} namn.`,
    cancel: "Avbryt",
    next: (name: string) => `Näst på tur: ${name}`,
    spin: "Snurra hjulet",
    spinning: "Snurrar…",
    landed: (name: string, team: string) => `${name} spelar med ${team}!`,
    left: (n: number) => `${n} kvar`,
    done: "Lagen är lottade",
    doneHint: "Varje lag går med från en mobil och skriver sitt lagnamn.",
    finish: "Klar",
    redo: "Lotta om",
  },
};

/**
 * Splits the people in the room into teams with a wheel of fortune: type everyone's name, then
 * spin once per person. The teams always end up the same size (give or take one); which team
 * each person gets is random. Made for the TV: it also fits a phone held sideways.
 */
export function TeamDraw({ accent, initialNames = [], onDone, onCancel }: { accent: string; initialNames?: string[]; onDone: (teams: DrawnTeam[]) => void; onCancel: () => void }) {
  const { language } = useI18n();
  const copy = COPY[language];
  const { width, height } = useWindowDimensions();
  const flat = width > height && height < 520;

  const [names, setNames] = useState<string[]>(initialNames);
  const [teamCount, setTeamCount] = useState<(typeof TEAM_COUNTS)[number]>("2");
  /** The team of each name, in the order the names were typed; null until the wheel is started. */
  const [plan, setPlan] = useState<number[] | null>(null);
  const [index, setIndex] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const rotation = useRef(new Animated.Value(0)).current;
  const turned = useRef(0);

  const count = Number(teamCount);
  const teams = TEAMS.slice(0, count).map((team) => ({ name: team[language], color: team.color }));
  // The wheel has every team several times around, so it does not look decided in advance.
  const segments = count * Math.ceil(8 / count);
  const angle = 360 / segments;
  const gradient = useMemo(
    () =>
      `conic-gradient(${Array.from({ length: segments }, (_, i) => `${TEAMS[i % count].color} ${i * angle}deg ${(i + 1) * angle}deg`).join(", ")})`,
    [segments, count, angle]
  );

  const begin = () => {
    // Even teams: deal the team numbers round and round, then shuffle who gets which.
    setPlan(shuffled(names.map((_, i) => i % count)));
    setIndex(0);
    setRevealed(0);
  };

  const spin = () => {
    if (!plan || spinning) return;
    const team = plan[index];
    // Land in the middle part of one of that team's segments, after five full turns.
    const segment = team + count * Math.floor(Math.random() * (segments / count));
    const target = 360 - (segment + 0.5) * angle + (Math.random() - 0.5) * angle * 0.6;
    const current = turned.current % 360;
    turned.current += 360 * 5 + ((target - current + 360) % 360);
    setSpinning(true);
    Animated.timing(rotation, { toValue: turned.current, duration: 3600, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== "web" }).start(() => {
      setSpinning(false);
      setRevealed(index + 1);
    });
  };

  const rosters = (upTo: number): DrawnTeam[] =>
    teams.map((team, t) => ({ ...team, members: names.filter((_, i) => i < upTo && plan?.[i] === t) }));

  // ---------------------------------------------------------------------------
  // Names
  // ---------------------------------------------------------------------------
  if (!plan) {
    const min = count;
    return (
      <Screen maxWidth={flat ? 900 : undefined} keepKeyboard>
        <View style={{ gap: space.xs }}>
          <Text accessibilityRole="header" style={[type.title, { color: colors.text }]}>{copy.title}</Text>
          <Text style={[type.small, { color: colors.textMuted }]}>{copy.intro}</Text>
        </View>
        <View style={{ flexDirection: flat ? "row" : "column", gap: space.lg, alignItems: flat ? "flex-start" : "stretch" }}>
          <View style={{ flex: flat ? 2 : undefined }}>
            <PlayerNamesEditor names={names} onChange={setNames} min={min} max={40} accent={accent} />
          </View>
          <View style={{ flex: flat ? 1 : undefined, gap: space.md }}>
            <View style={{ gap: space.xs }}>
              <SectionLabel>{copy.teams}</SectionLabel>
              <SegmentedControl value={teamCount} onChange={setTeamCount} accent={accent} options={TEAM_COUNTS.map((n) => ({ value: n, label: n }))} />
            </View>
            {names.length < min ? <Text style={[type.small, { color: colors.warning }]}>{copy.need(min)}</Text> : null}
            <Button label={copy.start} icon="color-wand" accent={accent} disabled={names.length < min} onPress={begin} />
            <Button label={copy.cancel} variant="ghost" size="md" onPress={onCancel} />
          </View>
        </View>
      </Screen>
    );
  }

  // ---------------------------------------------------------------------------
  // The wheel
  // ---------------------------------------------------------------------------
  const finished = revealed >= names.length;
  const justLanded = revealed === index + 1 && !spinning;
  const current = names[index];
  const size = flat ? Math.min(height - 48, 300) : Math.min(width - 64, 320);
  const shown = rosters(revealed);

  const wheel = (
    <View style={{ width: size, height: size + 14, alignItems: "center" }}>
      {/* Pointer */}
      <View style={{ width: 0, height: 0, borderLeftWidth: 13, borderRightWidth: 13, borderTopWidth: 24, borderLeftColor: "transparent", borderRightColor: "transparent", borderTopColor: colors.text, zIndex: 2, marginBottom: -10 }} />
      <Animated.View
        style={[
          { width: size, height: size, borderRadius: size / 2, borderWidth: 6, borderColor: colors.text, backgroundColor: accent, alignItems: "center", justifyContent: "center" },
          Platform.OS === "web" ? ({ backgroundImage: gradient } as object) : null,
          { transform: [{ rotate: rotation.interpolate({ inputRange: [0, 360], outputRange: ["0deg", "360deg"] }) }] },
        ]}
      >
        <View style={{ width: size * 0.2, height: size * 0.2, borderRadius: size * 0.1, backgroundColor: colors.bg, borderWidth: 4, borderColor: colors.text }} />
      </Animated.View>
    </View>
  );

  const status = finished ? (
    <View style={{ gap: 4 }}>
      <Text style={{ color: colors.text, fontSize: 26, lineHeight: 32, fontWeight: "900" }}>{copy.done}</Text>
      <Text style={[type.small, { color: colors.textMuted }]}>{copy.doneHint}</Text>
    </View>
  ) : justLanded ? (
    <Text style={{ color: teams[plan[index]].color, fontSize: 28, lineHeight: 34, fontWeight: "900" }}>{copy.landed(current, teams[plan[index]].name)}</Text>
  ) : (
    <View style={{ gap: 2 }}>
      <Text style={[type.caption, { color: colors.textMuted, textTransform: "uppercase" }]}>{copy.left(names.length - revealed)}</Text>
      <Text style={{ color: colors.text, fontSize: 34, lineHeight: 40, fontWeight: "900" }}>{current}</Text>
    </View>
  );

  const action = finished ? (
    <View style={{ flexDirection: "row", gap: space.sm }}>
      <View style={{ flex: 2 }}>
        <Button label={copy.finish} icon="checkmark" accent={accent} size="md" onPress={() => onDone(rosters(names.length))} />
      </View>
      <View style={{ flex: 1 }}>
        <Button label={copy.redo} variant="secondary" size="md" accent={accent} onPress={begin} />
      </View>
    </View>
  ) : justLanded ? (
    <Button label={copy.next(names[index + 1] ?? "")} icon="play-forward" accent={accent} size="md" onPress={() => setIndex(index + 1)} />
  ) : (
    <Button label={spinning ? copy.spinning : copy.spin} icon="sync" accent={accent} size="md" disabled={spinning} onPress={spin} />
  );

  const lists = (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
      {shown.map((team) => (
        <Card key={team.name} style={{ flexGrow: 1, flexBasis: count > 2 && !flat ? "45%" : 0, minWidth: 130, gap: 4, padding: space.md, borderColor: team.color, backgroundColor: withAlpha(team.color, 0.12) }}>
          <Text style={{ color: team.color, fontWeight: "900", fontSize: 16 }}>{team.name}</Text>
          <Text style={{ color: colors.text, fontSize: 15, lineHeight: 21, fontWeight: "700", minHeight: 21 }}>{team.members.join(", ")}</Text>
        </Card>
      ))}
    </View>
  );

  return (
    <Screen maxWidth={flat ? 900 : undefined} contentStyle={flat ? { flexDirection: "row", gap: space.xl, alignItems: "center" } : { alignItems: "stretch" }}>
      <View style={{ alignItems: "center" }}>{wheel}</View>
      <View style={{ flex: flat ? 1 : undefined, gap: space.md, borderRadius: radius.lg }}>
        {status}
        {action}
        {lists}
      </View>
    </Screen>
  );
}
