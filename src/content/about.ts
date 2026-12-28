import type { GuideSection } from "./types";

export const about: {
  title: { en: string; sv: string };
  description: { en: string; sv: string };
  intro: { en: string; sv: string };
  sections: GuideSection[];
} = {
  title: {
    en: "About Picklo",
    sv: "Om Picklo",
  },
  description: {
    en: "Picklo is a free collection of party games played in the browser, on everyone's phone with a room code or on one shared phone. Made in Sweden.",
    sv: "Picklo är en gratis samling partyspel som spelas i webbläsaren, i allas mobiler med en rumskod eller på en enda delad telefon. Gjort i Sverige.",
  },
  intro: {
    en: "Picklo is a free collection of party games that you play in the web browser, with the people you are actually sitting with.",
    sv: "Picklo är en gratis samling partyspel som ni spelar i webbläsaren, tillsammans med dem ni faktiskt sitter med.",
  },
  sections: [
    {
      heading: { en: "What Picklo is", sv: "Vad Picklo är" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Picklo gathers party games for friends, families, classes and colleagues in one place. Every game runs in the browser. Most of them can be played in two ways: on everyone's own phone, where one person creates a room and the others join with a room code or a QR code, or on a single phone that the group shares. The games are available in English and Swedish.",
            sv: "Picklo samlar partyspel för kompisgäng, familjer, klasser och kollegor på ett ställe. Alla spel körs i webbläsaren. De flesta går att spela på två sätt: i allas egna mobiler, där en person skapar ett rum och de andra går med via en rumskod eller en QR-kod, eller på en enda telefon som gänget delar på. Spelen finns på svenska och engelska.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Quiz 2026: a multiple-choice quiz about the year that has passed.",
              "Imposter: everyone shares a secret word, except one player who has to bluff.",
              "Most Likely: vote for the friend who fits the statement best.",
              "MemeMatch: match your funniest photo to a statement and vote for the winner.",
              "Mafia: secret roles, night kills and day votes, with no narrator needed.",
              "Closest Wins: guess the number, and the closest guesses score.",
              "Charades: act out the word without talking, in two teams on one phone.",
              "Copycat: impersonate the celebrity on the screen while your teammate guesses who it is.",
              "Chicago: the Swedish card classic with poker hands and tricks.",
              "Music Quiz: the host plays a song and everyone guesses the title or the artist.",
              "Trivia: pick categories, answer out loud and let the host judge.",
            ],
            sv: [
              "Quiz 2026: ett quiz med svarsalternativ om året som har gått.",
              "Imposter: alla delar ett hemligt ord, utom en spelare som måste bluffa.",
              "Most Likely: rösta på den kompis som passar bäst in på påståendet.",
              "MemeMatch: matcha din roligaste bild med ett påstående och rösta fram vinnaren.",
              "Mafia: hemliga roller, nattmord och dagröstning, utan att någon behöver vara spelledare.",
              "Closest Wins: gissa talet, och de som hamnar närmast får poäng.",
              "Charader: spela upp ordet utan att prata, i två lag på en telefon.",
              "Copycat: härma kändisen på skärmen medan lagkamraten gissar vem det är.",
              "Chicago: den svenska kortklassikern med pokerhänder och stick.",
              "Music Quiz: värden spelar en låt och alla gissar titeln eller artisten.",
              "Trivia: välj kategorier, svara högt och låt värden döma.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "How it works", sv: "Så fungerar det" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "You do not create an account and you do not install anything. Open a game, type the name you want to be called and either create a room or enter a room code. You play anonymously: the name you type is what the other players see, and it does not have to be your real one.",
            sv: "Du skapar inget konto och installerar ingenting. Öppna ett spel, skriv det namn du vill kallas och skapa ett rum eller skriv in en rumskod. Du spelar anonymt: namnet du skriver är det de andra spelarna ser, och det behöver inte vara ditt riktiga.",
          },
        },
        {
          kind: "p",
          text: {
            en: "MemeMatch is the only game where you upload something, namely the photos you choose to play with. Those photos are deleted once the room has been unused for 7 days. The privacy policy describes in full what information is handled and why.",
            sv: "MemeMatch är det enda spelet där du laddar upp något, nämligen de bilder du väljer att spela med. De bilderna raderas när rummet inte har använts på 7 dagar. I integritetspolicyn står allt om vilken information som hanteras och varför.",
          },
        },
      ],
    },
    {
      heading: { en: "Fair play", sv: "Rättvist spel" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "In the games you play with a room code, the server deals the roles, cards and answers. Your phone only receives what you are supposed to see, so nobody can peek at another player's role in Mafia, hand in Chicago or vote in Most Likely before the reveal.",
            sv: "I spelen som spelas med rumskod är det servern som delar ut roller, kort och svar. Din mobil får bara det du ska se, så ingen kan tjuvkika på någon annans roll i Mafia, hand i Chicago eller röst i Most Likely före avslöjandet.",
          },
        },
      ],
    },
    {
      heading: { en: "How Picklo stays free", sv: "Så kan Picklo vara gratis" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Picklo is paid for by ads on the site. The ads are shown on the pages around the games and never inside a game that is running, so nothing interrupts a round. The privacy policy explains how the ads and their cookies work and how you can change your choices.",
            sv: "Picklo finansieras av annonser på sajten. Annonserna visas på sidorna runt spelen och aldrig inne i ett spel som pågår, så ingenting avbryter en runda. I integritetspolicyn står hur annonserna och deras cookies fungerar och hur du ändrar dina val.",
          },
        },
      ],
    },
    {
      heading: { en: "Who makes Picklo", sv: "Vilka som gör Picklo" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Picklo is a small independent project made in Sweden. The games are built to be easy to start and quick to explain, so that the evening is spent playing rather than setting things up.",
            sv: "Picklo är ett litet, fristående projekt som görs i Sverige. Spelen är byggda för att vara lätta att starta och snabba att förklara, så att kvällen går åt till att spela och inte till att komma igång.",
          },
        },
      ],
    },
    {
      heading: { en: "Contact", sv: "Kontakt" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Questions, bug reports and ideas for new games are welcome. Use the Contact page at /contact or write to support@picklo.app.",
            sv: "Frågor, felrapporter och idéer till nya spel är välkomna. Använd kontaktsidan på /contact eller skriv till support@picklo.app.",
          },
        },
      ],
    },
  ],
};
