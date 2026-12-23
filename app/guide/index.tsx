import React from "react";
import { Text, View } from "react-native";
import { GuideLink } from "../../src/components/GuideScreen";
import { WebSeo } from "../../src/components/WebSeo";
import { GUIDES } from "../../src/content/guides";
import { useI18n } from "../../src/lib/i18n";
import { useLocalizedHref } from "../../src/lib/localized";
import { Screen, TopBar, useWideLayout } from "../../src/ui/components";
import { articleMaxWidth, colors, space, type } from "../../src/ui/theme";

export default function GuideIndex() {
  const { language } = useI18n();
  const localize = useLocalizedHref();
  const sv = language === "sv";
  const wide = useWideLayout();
  const title = sv ? "Spelguider: regler, tips och varianter" : "Game guides: rules, tips and variants";
  const description = sv
    ? "Regler, poängräkning, tips och varianter för alla partyspel på Picklo: Mafia, Imposter, Chicago, charader, quiz och fler."
    : "Rules, scoring, tips and variants for every party game on Picklo: Mafia, Imposter, Chicago, charades, quizzes and more.";
  return (
    <Screen maxWidth={wide ? articleMaxWidth : undefined} topBar={<TopBar backHref={localize("/")} />}>
      <WebSeo title={`${title} | Picklo`} description={description} path="/guide" />
      <View style={{ gap: space.sm }}>
        <Text accessibilityRole="header" style={[type.title, { color: colors.text }]}>
          {title}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 16, lineHeight: 25 }}>
          {sv
            ? "Här finns en utförlig guide till varje spel: hur ni kommer igång, exakt hur reglerna och poängen fungerar, tips från många spelkvällar och varianter att testa."
            : "A full guide to each game: how to get started, exactly how the rules and scoring work, tips from plenty of game nights and variants to try."}
        </Text>
      </View>
      <View style={{ gap: space.sm }}>
        {GUIDES.map((guide) => (
          <View key={guide.slug} style={{ gap: 4 }}>
            <GuideLink guide={guide} />
            <Text style={{ color: colors.textMuted, fontSize: 14, lineHeight: 20, paddingHorizontal: space.xs }}>{guide.description[language]}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
