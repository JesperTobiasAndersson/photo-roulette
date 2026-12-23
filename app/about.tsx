import React from "react";
import { Text, View } from "react-native";
import { Link } from "expo-router";
import { ArticleSections } from "../src/components/GuideScreen";
import { WebSeo } from "../src/components/WebSeo";
import { about } from "../src/content/about";
import { useI18n } from "../src/lib/i18n";
import { useLocalizedHref } from "../src/lib/localized";
import { Screen, TopBar, useWideLayout } from "../src/ui/components";
import { articleMaxWidth, colors, space, type } from "../src/ui/theme";

export default function AboutScreen() {
  const { language } = useI18n();
  const localize = useLocalizedHref();
  const sv = language === "sv";
  const wide = useWideLayout();
  return (
    <Screen maxWidth={wide ? articleMaxWidth : undefined} topBar={<TopBar backHref={localize("/")} />}>
      <WebSeo title={`${about.title[language]} | Picklo`} description={about.description[language]} path="/about" />
      <View style={{ gap: space.sm }}>
        <Text accessibilityRole="header" style={[type.title, { color: colors.text }]}>
          {about.title[language]}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 17, lineHeight: 26 }}>{about.intro[language]}</Text>
      </View>
      <ArticleSections sections={about.sections} accent={colors.brand} />
      <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: space.lg, rowGap: space.sm }}>
        <Link href={localize("/guide") as any} style={{ color: colors.brand, fontSize: 15, fontWeight: "700", paddingVertical: space.sm }}>
          {sv ? "Spelguider" : "Game guides"}
        </Link>
        <Link href="/contact" style={{ color: colors.brand, fontSize: 15, fontWeight: "700", paddingVertical: space.sm }}>
          {sv ? "Kontakt" : "Contact"}
        </Link>
        <Link href="/privacy-policy" style={{ color: colors.brand, fontSize: 15, fontWeight: "700", paddingVertical: space.sm }}>
          {sv ? "Integritetspolicy" : "Privacy policy"}
        </Link>
      </View>
    </Screen>
  );
}
