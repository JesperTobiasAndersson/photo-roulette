import type { Guide } from "../types";

export const guide: Guide = {
  slug: "memematch",
  gameId: "memematch",
  title: {
    en: "How to play MemeMatch: rules, voting and tips",
    sv: "Så spelar du MemeMatch: regler, röstning och tips",
  },
  description: {
    en: "How MemeMatch works on Picklo: choose five photos, match them to statements, vote for the funniest and win rounds. Rules, scoring, tips and house rules.",
    sv: "Så fungerar MemeMatch på Picklo: välj fem bilder, matcha dem mot påståenden, rösta på den roligaste och vinn rundor. Regler, poäng, tips och husregler.",
  },
  intro: {
    en: "MemeMatch is a photo game where the cards are your own pictures. Everyone brings five photos from their phone, a statement appears, and the table votes for the picture that fits it best. Here is how a match runs and how to win more rounds.",
    sv: "MemeMatch är ett bildspel där korten är dina egna bilder. Alla tar med fem bilder från mobilen, ett påstående dyker upp och bordet röstar på bilden som passar bäst. Så här går en match till och så vinner du fler rundor.",
  },
  sections: [
    {
      heading: { en: "What MemeMatch is and who it suits", sv: "Vad MemeMatch är och vem det passar" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Each round starts with a statement such as 'When the WiFi suddenly stops working' or 'When your friend says they're 5 minutes away'. Every player answers with one photo from their hand, the photos are shown side by side without names, and everyone votes for the funniest match. The photo with the most votes wins the round, and after five rounds the player with the most round wins takes the match.",
            sv: "Varje runda börjar med ett påstående, till exempel 'När WiFi plötsligt slutar fungera' eller 'När din kompis säger att de är 5 minuter bort'. Alla svarar med en bild ur sin hand, bilderna visas sida vid sida utan namn och alla röstar på den roligaste matchningen. Bilden med flest röster vinner rundan, och efter fem rundor vinner den som tagit flest rundor.",
          },
        },
        {
          kind: "p",
          text: {
            en: "The game is made for 3 to 12 players and is most fun with 4 to 8, when there are enough photos to choose between but you can still see them properly. It suits groups who share a sense of humour and a camera roll full of screenshots: friends, flatmates, colleagues who know each other well, cousins at a family gathering. The host chooses the tone, so it can be played with younger teenagers as well as on a late night with adults only.",
            sv: "Spelet är gjort för 3 till 12 personer och är roligast med 4 till 8, då det finns tillräckligt många bilder att välja mellan men man ändå hinner se dem ordentligt. Det passar gäng som delar humor och har kamerarullen full av skärmdumpar: kompisar, kollektivet, kollegor som känner varandra väl, kusiner på släktträffen. Värden väljer tonläge, så det går att spela både med yngre tonåringar och en sen kväll med bara vuxna.",
          },
        },
      ],
    },
    {
      heading: { en: "What you need and how to start", sv: "Det här behöver ni och så kommer ni igång" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Everyone needs their own phone with some photos on it, since each player plays from a private hand. There is no one-phone mode. Picklo is free, runs in the browser and needs no account and no app install; the only thing it asks for is permission to pick photos from your library.",
            sv: "Alla behöver en egen mobil med lite bilder i, eftersom var och en spelar från en egen hand. MemeMatch går inte att spela på en delad telefon. Picklo är gratis, körs i webbläsaren och kräver varken konto eller app; det enda som behövs är att du ger tillåtelse att välja bilder ur ditt bibliotek.",
          },
        },
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "One player enters a name and creates a room. The room gets a four-character code.",
              "The others open Picklo, choose MemeMatch and type the code, or tap the invite link from the host.",
              "The host picks a statement category for the whole match: Innocent, 18+ or Gross.",
              "The host continues to the photo step, and everyone chooses exactly five pictures. You can tap a picture to remove it and choose another until the match starts.",
              "When everyone has their five, the host starts the match.",
            ],
            sv: [
              "En spelare skriver sitt namn och skapar ett rum. Rummet får en kod på fyra tecken.",
              "De andra öppnar Picklo, väljer MemeMatch och skriver in koden, eller trycker på inbjudningslänken från värden.",
              "Värden väljer en kategori av påståenden för hela matchen: Oskyldigt, 18+ eller Grovt.",
              "Värden går vidare till bildsteget och alla väljer exakt fem bilder. Du kan trycka på en bild för att ta bort den och välja en annan fram tills matchen startar.",
              "När alla har sina fem startar värden matchen.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The photos you choose are used only in that room. Still, pick pictures you are happy for everyone in the group to see, and leave out photos of people who would not want to be part of the joke.",
            sv: "Bilderna du väljer används bara i det rummet. Välj ändå bilder som du är bekväm med att hela gänget ser, och hoppa över bilder på personer som inte skulle vilja vara en del av skämtet.",
          },
        },
      ],
    },
    {
      heading: { en: "The rules, step by step", sv: "Reglerna steg för steg" },
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "A statement from the chosen category appears on every phone. No statement is repeated within a match.",
              "Everyone has 60 seconds to tap the photo in their hand that fits best. The round moves on as soon as all photos are in, or when the time runs out.",
              "A photo can only be played once. Your hand shrinks from five photos to one over the match.",
              "All played photos are shown together, without names. You have 45 seconds to tap the one you find funniest. You cannot vote for your own, and you can change your vote by tapping another photo while voting is open.",
              "The photo with the most votes is shown as the round winner, with its number of votes.",
              "The next round starts automatically. After round five the final result is counted and shown.",
            ],
            sv: [
              "Ett påstående ur den valda kategorin visas i allas mobiler. Inget påstående kommer två gånger under en match.",
              "Alla har 60 sekunder på sig att trycka på den bild i handen som passar bäst. Rundan går vidare så fort alla bilder är inne, eller när tiden tar slut.",
              "En bild kan bara spelas en gång. Handen krymper från fem bilder till en under matchen.",
              "Alla spelade bilder visas tillsammans, utan namn. Ni har 45 sekunder på er att trycka på den ni tycker är roligast. Du kan inte rösta på din egen, och du kan byta röst genom att trycka på en annan bild så länge röstningen är öppen.",
              "Bilden med flest röster visas som rundans vinnare, tillsammans med antalet röster.",
              "Nästa runda startar automatiskt. Efter runda fem räknas slutresultatet ihop och visas.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "If you do not manage to play a photo before the clock runs out, you sit that round out and do not vote in it. Someone who joins after the match has started can watch the rounds and plays from the next match.",
            sv: "Hinner du inte spela en bild innan klockan går ut står du över den rundan och får inte rösta i den. Den som ansluter efter att matchen har börjat kan titta på rundorna och är med från nästa match.",
          },
        },
      ],
    },
    {
      heading: { en: "Voting and scoring in detail", sv: "Röstning och poäng i detalj" },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "One vote per player and round, and never for your own photo.",
              "Winning a round gives 1 point. Votes do not carry over: winning 5–0 and winning 2–1 are worth the same.",
              "Only the round winner scores. Second place in a round gives nothing.",
              "A match is always 5 rounds, so 5 points is the maximum.",
              "The player with the most points after the last round wins and is shown at the top of the final results, which you can share.",
              "The host can start a rematch with the same players directly from the results.",
            ],
            sv: [
              "En röst per spelare och runda, och aldrig på din egen bild.",
              "En vunnen runda ger 1 poäng. Rösterna följer inte med: att vinna med 5–0 och med 2–1 är värt lika mycket.",
              "Bara rundans vinnare får poäng. En andraplats i en runda ger ingenting.",
              "En match är alltid 5 rundor, så 5 poäng är max.",
              "Den som har flest poäng efter sista rundan vinner och visas överst i slutresultatet, som går att dela.",
              "Värden kan starta en returmatch med samma spelare direkt från resultatet.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "With only five rounds, two players can end up on the same number of wins. The simplest way to settle it is a rematch.",
            sv: "Med bara fem rundor kan två spelare hamna på lika många vinster. Enklast är att avgöra det med en returmatch.",
          },
        },
      ],
    },
    {
      heading: { en: "Tips and strategy", sv: "Tips och strategi" },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Build a varied hand. One facial expression, one animal, one screenshot of a chat, one picture of food gone wrong and one photo that is just plain odd will cover most statements.",
              "Choose reaction pictures over beautiful ones. A sunset fits nothing; a blurry photo of someone mid-sneeze fits almost everything.",
              "Screenshots and memes tend to beat ordinary photos, because the text or the situation does half the work.",
              "Photos of people in the room are the strongest cards in the game. Ask first if you are unsure whether they will laugh too.",
              "Do not spend your best photo in round one. You have five photos for five rounds, and the last round is played with whatever is left, so save something flexible for the end.",
              "Play for this particular group. An inside joke that only your friends understand gets more votes than something objectively funny.",
              "Keep photos readable on a small screen. Tiny text and wide group shots lose against a clear close-up.",
              "When two of your photos fit, play the narrower one now and keep the one that could fit several statements.",
            ],
            sv: [
              "Bygg en varierad hand. En min, ett djur, en skärmdump från en chatt, en bild på misslyckad mat och en bild som bara är konstig täcker de flesta påståenden.",
              "Välj reaktionsbilder framför snygga bilder. En solnedgång passar ingenting; en suddig bild på någon mitt i en nysning passar nästan allt.",
              "Skärmdumpar och memes brukar slå vanliga foton, eftersom texten eller situationen gör halva jobbet.",
              "Bilder på personer i rummet är spelets starkaste kort. Fråga först om du är osäker på om de också kommer att skratta.",
              "Bränn inte din bästa bild i första rundan. Du har fem bilder till fem rundor och den sista spelas med det som blir över, så spara något flexibelt till slutet.",
              "Spela för just det här gänget. Ett internskämt som bara era kompisar fattar får fler röster än något som är objektivt roligt.",
              "Välj bilder som går att se på en liten skärm. Pytteliten text och breda gruppbilder förlorar mot en tydlig närbild.",
              "När två av dina bilder passar, spela den smalare nu och behåll den som kan passa flera påståenden.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Variants and house rules", sv: "Varianter och husregler" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "The match itself is always five photos and five rounds. What you can vary is what goes into the hands and what happens around the table.",
            sv: "Själva matchen är alltid fem bilder och fem rundor. Det ni kan variera är vad som hamnar i händerna och vad som händer runt bordet.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Theme night: everyone may only bring photos from one theme, for example the summer holiday, pets, food or screenshots.",
              "Latest five: no choosing. Everyone has to use the five most recent pictures in their camera roll.",
              "Old gold: only photos that are at least five years old.",
              "Explain yourself: after each reveal, the round winner has to tell the story behind the photo.",
              "Tournament: play three matches in a row and add up the round wins across them.",
              "Swap the tone: play one match with Innocent statements and another with 18+ or Gross, and see which kind of photo wins when the statements change.",
            ],
            sv: [
              "Temakväll: alla får bara ta med bilder på ett tema, till exempel sommarsemestern, husdjur, mat eller skärmdumpar.",
              "De fem senaste: inget väljande. Alla måste använda de fem senaste bilderna i kamerarullen.",
              "Gammalt guld: bara bilder som är minst fem år gamla.",
              "Förklara dig: efter varje avslöjande måste rundans vinnare berätta historien bakom bilden.",
              "Turnering: spela tre matcher i rad och lägg ihop rundvinsterna från alla tre.",
              "Byt tonläge: spela en match med Oskyldigt och en med 18+ eller Grovt, och se vilken sorts bilder som vinner när påståendena ändras.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players do you need for MemeMatch?", sv: "Hur många behöver man vara för att spela MemeMatch?" },
      a: {
        en: "It is made for 3 to 12 players. Since you cannot vote for your own photo, you need at least three for the vote to mean anything, and four or more makes it better.",
        sv: "Spelet är gjort för 3 till 12 spelare. Eftersom du inte kan rösta på din egen bild behövs minst tre för att röstningen ska betyda något, och med fyra eller fler blir det bättre.",
      },
    },
    {
      q: { en: "Can we play on one phone?", sv: "Kan vi spela på en enda telefon?" },
      a: {
        en: "No. Every player picks photos from their own library and votes in secret, so each person needs their own phone and joins with the room code.",
        sv: "Nej. Alla väljer bilder ur sitt eget bibliotek och röstar i hemlighet, så var och en behöver en egen mobil och går med via rumskoden.",
      },
    },
    {
      q: { en: "Is MemeMatch free?", sv: "Är MemeMatch gratis?" },
      a: {
        en: "Yes. It is free, runs in the browser and needs no account and no app install.",
        sv: "Ja. Det är gratis, körs i webbläsaren och kräver varken konto eller appinstallation.",
      },
    },
    {
      q: { en: "How long does a match take?", sv: "Hur lång tid tar en match?" },
      a: {
        en: "About five to ten minutes once the photos are chosen. Each round has at most 60 seconds for playing a photo and 45 seconds for voting, and choosing photos usually takes a few minutes the first time.",
        sv: "Ungefär fem till tio minuter när bilderna väl är valda. Varje runda har högst 60 sekunder för att spela en bild och 45 sekunder för att rösta, och att välja bilder brukar ta några minuter första gången.",
      },
    },
    {
      q: { en: "Can the others see who played which photo?", sv: "Kan de andra se vem som spelade vilken bild?" },
      a: {
        en: "Not while you vote. The photos are shown without names, and your own is marked only on your phone. In practice the group often guesses, which is part of the fun.",
        sv: "Inte medan ni röstar. Bilderna visas utan namn, och din egen är bara markerad i din mobil. I praktiken gissar gänget ofta ändå, vilket är en del av det roliga.",
      },
    },
    {
      q: { en: "Which statement category should we choose?", sv: "Vilken kategori av påståenden ska vi välja?" },
      a: {
        en: "Innocent is everyday situations and works for any group. 18+ and Gross are meant for adults who know each other well. The host sets the category for the whole match.",
        sv: "Oskyldigt handlar om vardagssituationer och funkar för alla gäng. 18+ och Grovt är tänkta för vuxna som känner varandra väl. Värden bestämmer kategorin för hela matchen.",
      },
    },
  ],
};
