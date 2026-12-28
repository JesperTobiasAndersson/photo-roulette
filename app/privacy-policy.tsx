import React from "react";
import { Text, View } from "react-native";
import { Link } from "expo-router";
import { useI18n } from "../src/lib/i18n";
import { WebSeo } from "../src/components/WebSeo";
import { Screen, TopBar } from "../src/ui/components";
import { colors, space, type } from "../src/ui/theme";

const PAGE_PATH = "/privacy-policy";

export default function PrivacyPolicyScreen() {
  const { language } = useI18n();

  const copy =
    language === "sv"
      ? {
          title: "Integritetspolicy",
          intro:
            "Gäller från 23 december 2026. Den här integritetspolicyn förklarar hur Picklo samlar in, använder, lagrar och delar information när du använder appen, webbplatsen och våra multiplayer-spel.",
          sections: [
            [
              "Information vi samlar in",
              [
                "Vi kan samla in information som du lämnar direkt, inklusive visningsnamn, rumskoder, spelval, röster, uppladdade bilder, supportmeddelanden och annan information du delar när du kontaktar oss.",
                "Vi kan också samla in teknisk information och användningsdata, som enhetstyp, webbläsartyp, appversion, ungefärlig diagnostik, interaktionshändelser och identifierare som behövs för att hålla spelsessioner igång och skydda tjänsten mot missbruk.",
              ],
            ],
            [
              "Hur vi använder information",
              [
                "Vi använder information för att driva spelrum, synka live-spel, lagra resultat, hantera uppladdat innehåll, svara på supportärenden, förbättra tillförlitlighet och hålla plattformen säker.",
                "På webben kan vi också använda cookies, lokal lagring eller liknande teknik för att komma ihåg inställningar, hålla sessioner igång och stödja webbplatsens funktioner.",
                "Lokal lagring används för inställningar som språk och ditt senaste spelarnamn, samt för att hålla din anonyma spelsession igång. Vi mäter besök anonymt med Vercel Web Analytics, utan cookies och utan att spara personuppgifter.",
              ],
            ],
            [
              "Annonser och cookies",
              [
                "Picklo visar annonser via Google AdSense. Tredjepartsleverantörer, inklusive Google, använder cookies för att visa annonser baserat på dina tidigare besök på den här och andra webbplatser.",
                "Googles användning av annonscookies gör det möjligt för Google och dess partner att visa annonser baserat på dina besök på Picklo och/eller andra webbplatser på internet. Läs mer om hur Google använder data på policies.google.com/technologies/partner-sites.",
                "Du kan välja bort anpassade annonser i Googles annonsinställningar på adssettings.google.com, eller välja bort andra leverantörers cookies för anpassade annonser på www.aboutads.info/choices och www.youronlinechoices.eu.",
                "Besökare i EES, Storbritannien och Schweiz får frågan om samtycke innan cookies för anpassade annonser används, och kan ändra sitt val när som helst.",
                "Annonser visas på sidorna runt spelen, till exempel startsidan, spelsidorna och guiderna. Vi visar inga annonser inne i ett spel som pågår.",
              ],
            ],
            [
              "Hur information delas",
              [
                "Vi kan dela information med tjänsteleverantörer som hjälper oss att hosta appen, lagra innehåll, tillhandahålla infrastruktur och visa annonser (Google). Vi säljer inte personuppgifter för pengar.",
                "Vi kan också lämna ut information när lagen kräver det, för att upprätthålla våra villkor eller för att skydda användare, appen eller allmänheten.",
              ],
            ],
            [
              "Lagring och dina val",
              [
                "Vi behåller information så länge det rimligen behövs för att driva tjänsten, lösa tvister, följa rättsliga skyldigheter och upprätthålla våra avtal. Lagringstiden kan variera beroende på typ av data.",
                "Spelrum är tillfälliga. En daglig städning raderar rum som inte har använts på 7 dagar, tillsammans med deras spelare, svar och resultat. Bilder som laddats upp till MemeMatch raderas samtidigt som rummet de hör till. Detsamma gäller egna påståenden och bildtexter som spelarna skriver i MemeMatch: de sparas tillsammans med rummet, visas bara för spelarna i rummet och raderas med det.",
                "Du kan kontakta oss för att begära tillgång till, rättelse av eller radering av information kopplad till din användning av tjänsten, med förbehåll för juridiska och praktiska begränsningar.",
              ],
            ],
            [
              "Barn och uppladdat innehåll",
              [
                "Tjänsten är inte avsedd för barn som är för unga för att samtycka enligt tillämplig lag. Ladda inte upp bilder eller annat innehåll om du inte har rätt att dela det.",
                "Undvik att ladda upp känsliga personuppgifter, privata bilder eller innehåll som tillhör någon annan utan tillstånd.",
              ],
            ],
            [
              "Kontakt",
              [
                "För integritetsfrågor eller begäran om radering använder du kontaktuppgifterna på kontaktsidan. Vi kan uppdatera policyn då och då genom att publicera en reviderad version i appen eller på webbplatsen.",
              ],
            ],
          ] as [string, string[]][],
        }
      : {
          title: "Privacy Policy",
          intro:
            "Effective date: December 23, 2026. This Privacy Policy explains how Picklo collects, uses, stores, and shares information when you use the app, website, and multiplayer party games.",
          sections: [
            [
              "Information we collect",
              [
                "We may collect information you provide directly, including display names, room codes, gameplay choices, votes, uploaded images, support messages, and any information you include when contacting us.",
                "We may also collect technical and usage information such as device type, browser type, app version, approximate diagnostics, interaction events, and identifiers needed to keep game sessions working and protect the service from abuse.",
              ],
            ],
            [
              "How we use information",
              [
                "We use information to operate game rooms, sync live gameplay, store results, process uploaded content, respond to support requests, improve reliability, and keep the platform safe.",
                "On the web, we may also use cookies, local storage, or similar technologies to remember preferences, maintain sessions, and support site functionality.",
                "Local storage is used for settings such as language and your last player name, and to keep your anonymous game session signed in. We count visits anonymously with Vercel Web Analytics, without cookies and without storing personal data.",
              ],
            ],
            [
              "Advertising and cookies",
              [
                "Picklo shows ads through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website and other websites.",
                "Google's use of advertising cookies enables it and its partners to serve ads based on your visits to Picklo and/or other sites on the internet. Learn more about how Google uses data at policies.google.com/technologies/partner-sites.",
                "You can opt out of personalised advertising in Google's Ads Settings at adssettings.google.com, or opt out of other vendors' cookies for personalised advertising at www.aboutads.info/choices and www.youronlinechoices.eu.",
                "Visitors in the EEA, the UK and Switzerland are asked for consent before cookies for personalised ads are used, and can change their choice at any time.",
                "Ads are shown on the pages around the games, such as the home page, the game pages and the guides. We do not show ads inside a game that is in progress.",
              ],
            ],
            [
              "How information is shared",
              [
                "We may share information with service providers that help us host the app, store content, provide infrastructure, and show ads (Google). We do not sell personal information for money.",
                "We may also disclose information when required by law, to enforce our terms, or to protect users, the app, or the public.",
              ],
            ],
            [
              "Retention and your choices",
              [
                "We keep information for as long as reasonably necessary to run the service, resolve disputes, comply with legal obligations, and enforce our agreements. Retention can vary depending on the type of data.",
                "Game rooms are temporary. A daily clean-up deletes rooms that have not been used for 7 days, together with their players, answers and results. Photos uploaded to MemeMatch are deleted at the same time as the room they belong to. The same goes for statements and captions that players write in MemeMatch: they are stored with the room, shown only to the players in it, and deleted with it.",
                "You can contact us to request access, correction, or deletion of information associated with your use of the service, subject to legal and operational limits.",
              ],
            ],
            [
              "Children and uploaded content",
              [
                "The service is not intended for children who are too young to consent under applicable law. Do not upload photos or other content unless you have the right to share them.",
                "Please avoid uploading sensitive personal information, private images, or content that belongs to someone else without permission.",
              ],
            ],
            [
              "Contact",
              [
                "For privacy questions or deletion requests, use the contact details on the Contact page. We may update this policy from time to time by posting the revised version in the app or on the website.",
              ],
            ],
          ] as [string, string[]][],
        };

  return (
    <Screen topBar={<TopBar backHref="/" />}>
      <WebSeo title={`${copy.title} | Picklo`} description={copy.intro} lang={language} path={PAGE_PATH} />

      <View style={{ gap: space.sm }}>
        <Text accessibilityRole="header" style={[type.title, { color: colors.text }]}>
          {copy.title}
        </Text>
        <Text style={{ color: colors.textMuted, fontSize: 15, lineHeight: 23 }}>{copy.intro}</Text>
      </View>

      {copy.sections.map(([title, paragraphs]) => (
        <View key={title} style={{ gap: space.sm, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: space.lg }}>
          <Text accessibilityRole="header" style={[type.heading, { color: colors.text }]}>
            {title}
          </Text>
          {paragraphs.map((paragraph) => (
            <Text key={paragraph} style={{ color: colors.textSecondary, fontSize: 16, lineHeight: 25 }}>
              {paragraph}
            </Text>
          ))}
        </View>
      ))}

      <Link href="/contact" style={{ color: colors.brand, fontSize: 15, fontWeight: "700", paddingVertical: space.sm }}>
        {language === "sv" ? "Frågor? Kontakta oss" : "Questions? Contact us"}
      </Link>
    </Screen>
  );
}
