import React from "react";
import { Pressable, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { GUIDES, guideHref } from "../content/guides";
import type { Guide, GuideSection } from "../content/types";
import { GAMES } from "../games/catalog";
import { useI18n } from "../lib/i18n";
import { useLocalizedHref } from "../lib/localized";
import { siteUrl } from "../lib/site";
import { Button, GameIcon, Screen, SectionLabel, TopBar, useWideLayout } from "../ui/components";
import { articleMaxWidth, colors, radius, space, type } from "../ui/theme";
import { WebSeo } from "./WebSeo";

/** Headings, paragraphs and lists of a long-form page (guides, About). */
export function ArticleSections({ sections, accent }: { sections: GuideSection[]; accent: string }) {
  const { language } = useI18n();
  // Larger body text on computers, where the column is wider.
  const wide = useWideLayout();
  const body = { color: colors.textSecondary, fontSize: wide ? 18 : 16, lineHeight: wide ? 29 : 25 };
  return (
    <>
      {sections.map((section) => (
        <View key={section.heading.en} style={{ gap: space.sm }}>
          <Text accessibilityRole="header" aria-level={2} style={[type.heading, { color: colors.text, fontSize: 20, lineHeight: 26 }]}>
            {section.heading[language]}
          </Text>
          {section.blocks.map((block, index) =>
            block.kind === "p" ? (
              <Text key={index} style={body}>
                {block.text[language]}
              </Text>
            ) : (
              <View key={index} style={{ gap: 6 }}>
                {block.items[language].map((item, itemIndex) => (
                  <View key={itemIndex} style={{ flexDirection: "row", gap: space.sm, alignItems: "flex-start" }}>
                    <Text style={{ color: accent, fontWeight: "900", fontSize: body.fontSize, lineHeight: body.lineHeight, minWidth: 22 }}>
                      {block.ordered ? `${itemIndex + 1}.` : "•"}
                    </Text>
                    <Text style={[body, { flex: 1 }]}>{item}</Text>
                  </View>
                ))}
              </View>
            )
          )}
        </View>
      ))}
    </>
  );
}

/** A game's full guide: rules, scoring, tips, variants and common questions. */
export function GuideScreen({ guide }: { guide: Guide }) {
  const { language } = useI18n();
  const localize = useLocalizedHref();
  const sv = language === "sv";
  const game = GAMES[guide.gameId];
  const path = guideHref(guide);
  const others = GUIDES.filter((other) => other.slug !== guide.slug);
  const wide = useWideLayout();

  return (
    <Screen maxWidth={wide ? articleMaxWidth : undefined} topBar={<TopBar backHref={localize(game.href)} />}>
      <WebSeo
        title={`${guide.title[language]} | Picklo`}
        description={guide.description[language]}
        path={path}
        share={game.href.slice(1)}
        type="article"
        keywords={game.keywords}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title[language],
            description: guide.description[language],
            inLanguage: language,
            mainEntityOfPage: siteUrl(path),
            publisher: { "@type": "Organization", name: "Picklo", url: siteUrl("/") },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: guide.faq.map((item) => ({
              "@type": "Question",
              name: item.q[language],
              acceptedAnswer: { "@type": "Answer", text: item.a[language] },
            })),
          },
        ]}
      />

      <View style={{ flexDirection: "row", alignItems: "center", gap: space.lg }}>
        <GameIcon source={game.icon} size={64} accent={game.accent} />
        <Text accessibilityRole="header" style={[type.title, { color: colors.text, flex: 1 }]}>
          {guide.title[language]}
        </Text>
      </View>
      <Text style={{ color: colors.textSecondary, fontSize: 17, lineHeight: 26 }}>{guide.intro[language]}</Text>
      <Button label={sv ? `Spela ${game.title}` : `Play ${game.title}`} icon="play" accent={game.accent} onPress={() => router.push(localize(game.href) as any)} />

      <ArticleSections sections={guide.sections} accent={game.accent} />

      <View style={{ gap: space.md }}>
        <Text accessibilityRole="header" aria-level={2} style={[type.heading, { color: colors.text, fontSize: 20, lineHeight: 26 }]}>
          {sv ? "Vanliga frågor" : "Common questions"}
        </Text>
        {guide.faq.map((item) => (
          <View key={item.q.en} style={{ gap: 4 }}>
            <Text style={{ color: colors.text, fontWeight: "800", fontSize: 16, lineHeight: 23 }}>{item.q[language]}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 16, lineHeight: 25 }}>{item.a[language]}</Text>
          </View>
        ))}
      </View>

      <Button label={sv ? `Spela ${game.title} nu` : `Play ${game.title} now`} icon="play" accent={game.accent} onPress={() => router.push(localize(game.href) as any)} />

      <View style={{ gap: space.sm }}>
        <SectionLabel>{sv ? "Fler guider" : "More guides"}</SectionLabel>
        {others.map((other) => (
          <GuideLink key={other.slug} guide={other} />
        ))}
      </View>
    </Screen>
  );
}

/** A row linking to a guide (used on guides, the guide index and game pages). */
export function GuideLink({ guide }: { guide: Guide }) {
  const { language } = useI18n();
  const localize = useLocalizedHref();
  const game = GAMES[guide.gameId];
  return (
    <Link href={localize(guideHref(guide)) as any} asChild>
      <Pressable
        accessibilityRole="link"
        // Link asChild drops style callbacks, so the style is static here.
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: space.md,
          padding: space.md,
          borderRadius: radius.lg,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <GameIcon source={game.icon} size={44} accent={game.accent} />
        <Text style={[type.bodyStrong, { color: colors.text, flex: 1 }]}>{guide.title[language]}</Text>
        <Ionicons name="chevron-forward" size={20} color={colors.textSubtle} />
      </Pressable>
    </Link>
  );
}
