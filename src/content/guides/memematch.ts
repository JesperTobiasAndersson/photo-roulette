import type { Guide } from "../types";

export const guide: Guide = {
  slug: "memematch",
  gameId: "memematch",
  title: {
    en: "How to play MemeMatch: rules, voting and tips",
    sv: "Så spelar du MemeMatch: regler, röstning och tips",
  },
  description: {
    en: "How MemeMatch works on Picklo: choose five photos, match them to statements, vote, guess who played what and write captions. Rules, scoring, photo themes and tips.",
    sv: "Så fungerar MemeMatch på Picklo: välj fem bilder, matcha dem mot påståenden, rösta, gissa vem som spelade vad och skriv bildtexter. Regler, poäng, bildteman och tips.",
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
            en: "Each round starts with a statement such as 'When the WiFi suddenly stops working' or 'When your friend says they're 5 minutes away'. Every player answers with one photo from their hand, the photos are shown side by side without names, and everyone votes for the funniest match. The photo with the most votes wins the round, and after five rounds the player with the most points takes the match. Along the way you can guess who played what, write captions, swap a photo and add statements of your own.",
            sv: "Varje runda börjar med ett påstående, till exempel 'När WiFi plötsligt slutar fungera' eller 'När din kompis säger att de är 5 minuter bort'. Alla svarar med en bild ur sin hand, bilderna visas sida vid sida utan namn och alla röstar på den roligaste matchningen. Bilden med flest röster vinner rundan, och efter fem rundor vinner den som har flest poäng. På vägen kan ni gissa vem som spelade vad, skriva bildtexter, byta en bild och lägga till egna påståenden.",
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
              "The host picks a statement category for the whole match: Innocent, 18+, Gross, Work, Family, Love & dating or New Year.",
              "The host picks a photo theme (see below) and decides whether round 3 should be a caption round.",
              "Anyone who wants to can write up to three statements of their own in the lobby. They are mixed in with the ready-made ones.",
              "The host continues to the photo step, and everyone chooses exactly five pictures that fit the theme. You can tap a picture to remove it and choose another until the match starts.",
              "When everyone has their five, the host starts the match.",
            ],
            sv: [
              "En spelare skriver sitt namn och skapar ett rum. Rummet får en kod på fyra tecken.",
              "De andra öppnar Picklo, väljer MemeMatch och skriver in koden, eller trycker på inbjudningslänken från värden.",
              "Värden väljer en kategori av påståenden för hela matchen: Oskyldigt, 18+, Grovt, Jobbet, Familjen, Kärlek & dejting eller Nyår.",
              "Värden väljer ett bildtema (se nedan) och bestämmer om runda 3 ska vara en bildtext-runda.",
              "Den som vill kan skriva upp till tre egna påståenden i lobbyn. De blandas med de färdiga.",
              "Värden går vidare till bildsteget och alla väljer exakt fem bilder som passar temat. Du kan trycka på en bild för att ta bort den och välja en annan fram tills matchen startar.",
              "När alla har sina fem startar värden matchen.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The photos you choose are used only in that room, and rooms and their photos are deleted after seven days. Still, pick pictures you are happy for everyone in the group to see, and leave out photos of people who would not want to be part of the joke.",
            sv: "Bilderna du väljer används bara i det rummet, och rum och bilder raderas efter sju dagar. Välj ändå bilder som du är bekväm med att hela gänget ser, och hoppa över bilder på personer som inte skulle vilja vara en del av skämtet.",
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
              "A statement appears on every phone: one from the chosen category or one a player wrote, marked as their own. No statement is repeated, not even in a rematch in the same room.",
              "Everyone has 60 seconds to tap the photo in their hand that fits best. The round moves on as soon as all photos are in, or when the time runs out.",
              "A photo can only be played once, so your hand shrinks as the match goes on. Once per match you can swap one of your unplayed photos for a random one from another player.",
              "All played photos are shown together, without names. You have 60 seconds to tap the one you find funniest. You cannot vote for your own.",
              "When you have tapped a photo you can also guess who played it, or vote without guessing.",
              "The photo with the most votes is shown as the round winner, with the player's name and the number of votes. Now the names appear on all the photos.",
              "The next round starts automatically. After round five the final result is counted and shown.",
            ],
            sv: [
              "Ett påstående visas i allas mobiler: ett ur den valda kategorin eller ett som en spelare har skrivit, markerat som eget. Inget påstående kommer två gånger, inte heller i en returmatch i samma rum.",
              "Alla har 60 sekunder på sig att trycka på den bild i handen som passar bäst. Rundan går vidare så fort alla bilder är inne, eller när tiden tar slut.",
              "En bild kan bara spelas en gång, så handen krymper under matchen. En gång per match kan du byta en av dina ospelade bilder mot en slumpad bild från en annan spelare.",
              "Alla spelade bilder visas tillsammans, utan namn. Ni har 60 sekunder på er att trycka på den ni tycker är roligast. Du kan inte rösta på din egen.",
              "När du har tryckt på en bild kan du också gissa vem som spelade den, eller rösta utan att gissa.",
              "Bilden med flest röster visas som rundans vinnare, med spelarens namn och antalet röster. Nu syns namnen på alla bilder.",
              "Nästa runda startar automatiskt. Efter runda fem räknas slutresultatet ihop och visas.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "With the caption round switched on, round 3 works differently: one photo from somebody's hand is shown to everyone, each player writes a caption of at most 140 characters, and you vote for the funniest caption instead of a photo. If you do not manage to play a photo before the clock runs out, you sit that round out and do not vote in it. Someone who joins after the match has started can watch the rounds and plays from the next match.",
            sv: "Med bildtext-rundan påslagen fungerar runda 3 annorlunda: en bild ur någons hand visas för alla, var och en skriver en bildtext på högst 140 tecken, och ni röstar på den roligaste bildtexten i stället för en bild. Hinner du inte spela en bild innan klockan går ut står du över den rundan och får inte rösta i den. Den som ansluter efter att matchen har börjat kan titta på rundorna och är med från nästa match.",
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
              "Winning a round gives 1 point, and the last round gives 2. Votes do not carry over: winning 5–0 and winning 2–1 are worth the same.",
              "If several photos share the most votes, each of them scores.",
              "Guessing right who played the photo you voted for gives 1 bonus point, in every round.",
              "A match is always 5 rounds.",
              "The player with the most points after the last round wins. The results also show the best of the night, the winning photo or caption from each round, and can be shared.",
              "The host can start a rematch with the same players directly from the results. Photos that were played are removed, so everyone tops up with new ones.",
            ],
            sv: [
              "En röst per spelare och runda, och aldrig på din egen bild.",
              "En vunnen runda ger 1 poäng, och sista rundan ger 2. Rösterna följer inte med: att vinna med 5–0 och med 2–1 är värt lika mycket.",
              "Om flera bilder delar på flest röster får var och en poäng.",
              "Gissar du rätt på vem som spelade bilden du röstade på får du 1 bonuspoäng, i varje runda.",
              "En match är alltid 5 rundor.",
              "Den som har flest poäng efter sista rundan vinner. Resultatet visar också kvällens bästa, den vinnande bilden eller bildtexten från varje runda, och går att dela.",
              "Värden kan starta en returmatch med samma spelare direkt från resultatet. Bilder som har spelats tas bort, så alla fyller på med nya.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Two players can still end up on the same number of points. The simplest way to settle it is a rematch.",
            sv: "Två spelare kan ändå hamna på lika många poäng. Enklast är att avgöra det med en returmatch.",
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
              "Do not spend your best photo in round one. The last round is worth double and is played with whatever is left, so save something strong and flexible for the end.",
              "Use the swap when you are stuck with a photo that fits nothing. You do not choose what you get back, so do it early while there is time to use it.",
              "Guess every time. A wrong guess costs nothing, and a right one is worth as much as winning a round.",
              "Play for this particular group. An inside joke that only your friends understand gets more votes than something objectively funny.",
              "Keep photos readable on a small screen. Tiny text and wide group shots lose against a clear close-up.",
              "When two of your photos fit, play the narrower one now and keep the one that could fit several statements.",
            ],
            sv: [
              "Bygg en varierad hand. En min, ett djur, en skärmdump från en chatt, en bild på misslyckad mat och en bild som bara är konstig täcker de flesta påståenden.",
              "Välj reaktionsbilder framför snygga bilder. En solnedgång passar ingenting; en suddig bild på någon mitt i en nysning passar nästan allt.",
              "Skärmdumpar och memes brukar slå vanliga foton, eftersom texten eller situationen gör halva jobbet.",
              "Bilder på personer i rummet är spelets starkaste kort. Fråga först om du är osäker på om de också kommer att skratta.",
              "Bränn inte din bästa bild i första rundan. Sista rundan ger dubbla poäng och spelas med det som blir över, så spara något starkt och flexibelt till slutet.",
              "Använd bytet när du sitter med en bild som inte passar någonting. Du väljer inte vad du får tillbaka, så gör det tidigt medan du hinner använda den.",
              "Gissa varje gång. En fel gissning kostar ingenting, och en rätt är värd lika mycket som en vunnen runda.",
              "Spela för just det här gänget. Ett internskämt som bara era kompisar fattar får fler röster än något som är objektivt roligt.",
              "Välj bilder som går att se på en liten skärm. Pytteliten text och breda gruppbilder förlorar mot en tydlig närbild.",
              "När två av dina bilder passar, spela den smalare nu och behåll den som kan passa flera påståenden.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Photo themes, variants and house rules", sv: "Bildteman, varianter och husregler" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "The match is always five photos and five rounds, but the host can change a lot in the lobby. The photo theme decides what everyone may bring. Nothing checks the photos, so the group keeps each other honest:",
            sv: "Matchen är alltid fem bilder och fem rundor, men värden kan ändra mycket i lobbyn. Bildtemat bestämmer vad alla får ta med. Ingenting kontrollerar bilderna, så gänget får hålla koll på varandra:",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Anything: pick whatever you like.",
              "Screenshots: only screenshots.",
              "This year: only photos from this year.",
              "People here: only photos of people who are in the room.",
              "Old photos: scroll all the way back, at least three years.",
              "Animals: only photos with an animal in them.",
              "Own statements: have everyone write three statements about the group before you start, so most rounds are about you.",
              "Latest five (house rule): no choosing. Everyone has to use the five most recent pictures in their camera roll.",
              "Explain yourself: after each reveal, the round winner has to tell the story behind the photo.",
              "Tournament: play three matches in a row in the same room and add up the points. Statements are not repeated and the photos are new each time.",
              "Swap the tone: play one match with Innocent statements and another with Work, Love & dating or 18+, and see which kind of photo wins when the statements change.",
            ],
            sv: [
              "Fritt: välj vad du vill.",
              "Skärmdumpar: bara skärmdumpar.",
              "Från i år: bara bilder från i år.",
              "Folk i rummet: bara bilder på personer som är med i rummet.",
              "Gamla bilder: scrolla långt bak, minst tre år.",
              "Djur: bara bilder med ett djur på.",
              "Egna påståenden: låt alla skriva tre påståenden om gänget innan ni börjar, så handlar de flesta rundorna om er.",
              "De fem senaste (husregel): inget väljande. Alla måste använda de fem senaste bilderna i kamerarullen.",
              "Förklara dig: efter varje avslöjande måste rundans vinnare berätta historien bakom bilden.",
              "Turnering: spela tre matcher i rad i samma rum och lägg ihop poängen. Påståendena upprepas inte och bilderna är nya varje gång.",
              "Byt tonläge: spela en match med Oskyldigt och en med Jobbet, Kärlek & dejting eller 18+, och se vilken sorts bilder som vinner när påståendena ändras.",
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
        en: "About five to ten minutes once the photos are chosen. Each round has at most 60 seconds for playing a photo and 60 seconds for voting, and choosing photos usually takes a few minutes the first time.",
        sv: "Ungefär fem till tio minuter när bilderna väl är valda. Varje runda har högst 60 sekunder för att spela en bild och 60 sekunder för att rösta, och att välja bilder brukar ta några minuter första gången.",
      },
    },
    {
      q: { en: "Can the others see who played which photo?", sv: "Kan de andra se vem som spelade vilken bild?" },
      a: {
        en: "Not while you vote. The photos are shown without names, and your own is marked only on your phone. Guessing who played the photo you vote for gives a bonus point if you are right, and when the round is over the names are shown on all the photos.",
        sv: "Inte medan ni röstar. Bilderna visas utan namn, och din egen är bara markerad i din mobil. Gissar du rätt på vem som spelade bilden du röstar på får du en bonuspoäng, och när rundan är slut visas namnen på alla bilder.",
      },
    },
    {
      q: { en: "Is it fun to play more than once?", sv: "Är det roligt att spela flera gånger?" },
      a: {
        en: "Yes. In a rematch in the same room no statement comes back and the photos that were played are replaced with new ones. For a different category or photo theme, create a new room.",
        sv: "Ja. I en returmatch i samma rum kommer inget påstående tillbaka och bilderna som spelades byts mot nya. Vill ni ha en annan kategori eller ett annat bildtema skapar ni ett nytt rum.",
      },
    },
    {
      q: { en: "What is the caption round?", sv: "Vad är bildtext-rundan?" },
      a: {
        en: "If the host has it switched on, round 3 shows one photo from somebody's hand and everyone writes a caption for it. You vote for the funniest caption, and it scores like any other round.",
        sv: "Om värden har slagit på den visas en bild ur någons hand i runda 3, och alla skriver en bildtext till den. Ni röstar på den roligaste bildtexten, och den ger poäng som vilken runda som helst.",
      },
    },
    {
      q: { en: "Which statement category should we choose?", sv: "Vilken kategori av påståenden ska vi välja?" },
      a: {
        en: "Innocent is everyday situations and works for any group. Work, Family, Love & dating and New Year each keep to their subject. 18+ and Gross are meant for adults who know each other well. The host sets the category for the whole match.",
        sv: "Oskyldigt handlar om vardagssituationer och funkar för alla gäng. Jobbet, Familjen, Kärlek & dejting och Nyår håller sig till sitt ämne. 18+ och Grovt är tänkta för vuxna som känner varandra väl. Värden bestämmer kategorin för hela matchen.",
      },
    },
  ],
};
