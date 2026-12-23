import type { Guide } from "../types";

export const guide: Guide = {
  slug: "copycat",
  gameId: "copycat",
  title: {
    en: "How to play Copycat: the impersonation game for teams of two",
    sv: "Så spelar ni Copycat: härmleken för lag om två",
  },
  description: {
    en: "Copycat on Picklo: one teammate impersonates the famous person on the TV, the other guesses with their back to the screen. Rules, setup, scoring and tips.",
    sv: "Copycat på Picklo: en i laget härmar kändisen på tv:n och den andra gissar med ryggen mot skärmen. Regler, förberedelser, poäng, tips och husregler.",
  },
  intro: {
    en: "A name and a photo appear on the screen. One of you becomes that person, with voice, walk and gestures, and the other has to work out who it is without seeing the screen. Here is how to set it up on Picklo and how to get more names right per turn.",
    sv: "Ett namn och en bild dyker upp på skärmen. En av er blir den personen, med röst, gångstil och gester, och den andra ska lista ut vem det är utan att se skärmen. Så här kommer ni igång på Picklo och så hinner ni fler namn per tur.",
  },
  sections: [
    {
      heading: { en: "What Copycat is and who it suits", sv: "Vad Copycat är och vilka det passar" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "You play in teams of two. When it is your team's turn, one of you sits facing the screen and the other sits with their back to it. The screen shows a well-known person, and the one who can see it impersonates them. Talking is allowed, which is what separates Copycat from charades: you may use the voice, the accent and the way the person moves. The one thing you may not say is the name. Every name your partner gets before the time is up is a point, and since the rest of the room can see the screen, it is as much fun to watch as to play.",
            sv: "Ni spelar i lag om två. När det är ert lags tur sitter en av er vänd mot skärmen och den andra med ryggen mot den. Skärmen visar en känd person, och den som ser den härmar personen. Det är tillåtet att prata, och det är det som skiljer Copycat från charader: ni får använda rösten, dialekten och sättet personen rör sig på. Det enda ni inte får säga är namnet. Varje namn som lagkamraten klarar innan tiden är slut ger ett poäng, och eftersom resten av rummet ser skärmen är det lika roligt att titta på som att spela.",
          },
        },
        {
          kind: "p",
          text: {
            en: "The game takes 2 to 8 teams, so 4 to 16 players when you are in pairs. It is best with adults and teenagers who share some references. An odd number of people is no problem; make one team of three and let two of them take turns guessing.",
            sv: "Spelet tar 2 till 8 lag, alltså 4 till 16 spelare när ni är i par. Bäst blir det med vuxna och tonåringar som har en del gemensamma referenser. Är ni ett udda antal gör det inget; bilda ett lag om tre och låt två av dem turas om att gissa.",
          },
        },
      ],
    },
    {
      heading: { en: "What you need and how to get the phone on the TV", sv: "Det här behöver ni och så får ni upp mobilen på tv:n" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Copycat is run from a single phone, in the web browser. It is free, and there is no room code, no account and no app. One person is the game leader, who holds the phone, starts the clock and taps the buttons. It is at its best when that phone is mirrored to the TV, so that the photo is big and the whole room is in on it.",
            sv: "Copycat styrs från en enda mobil, i webbläsaren. Det är gratis, och det behövs varken rumskod, konto eller app. En person är spelledare och håller mobilen, startar klockan och trycker på knapparna. Bäst blir det när den mobilen speglas till tv:n, så att bilden blir stor och hela rummet är med på noterna.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "iPhone: open Control Centre, tap Screen Mirroring and choose your Apple TV or a TV with AirPlay.",
              "Android: the function is called Cast, Screen cast or Smart View depending on the make, and it works with Chromecast, Google TV and many smart TVs. The phone and the TV need to be on the same Wi-Fi.",
              "Cable: a Lightning or USB-C to HDMI adapter and an HDMI cable work when wireless does not, provided the phone supports video out.",
              "Turn the phone sideways, with rotation lock off. The game switches to a wide layout with the photo on one side and the name, the clock and the buttons on the other.",
            ],
            sv: [
              "iPhone: öppna Kontrollcenter, tryck på Skärmdubblering och välj er Apple TV eller en tv med AirPlay.",
              "Android: funktionen heter Casta, Skärmspegling eller Smart View beroende på märke, och den fungerar med Chromecast, Google TV och många smart-tv-apparater. Mobilen och tv:n behöver vara på samma wifi.",
              "Kabel: en adapter från Lightning eller USB-C till HDMI och en HDMI-kabel fungerar när det trådlösa inte gör det, förutsatt att mobilen kan skicka ut bild.",
              "Vänd mobilen på tvären, med rotationslåset avstängt. Då byter spelet till en bred vy med bilden på ena sidan och namnet, klockan och knapparna på den andra.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "No TV? Then the game leader stands behind the guesser and holds the phone up towards the impersonator. The photos are fetched from the internet, so the phone needs a connection for them to show.",
            sv: "Ingen tv? Då ställer sig spelledaren bakom den som gissar och håller upp mobilen mot den som härmar. Bilderna hämtas från nätet, så mobilen behöver vara uppkopplad för att de ska visas.",
          },
        },
      ],
    },
    {
      heading: { en: "Setting up the game", sv: "Så ställer ni in spelet" },
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "Open Copycat on picklo.app and tap 'Play'.",
              "Add the teams, at least 2 and at most 8, and give each one a name.",
              "Choose who is in the pile. There are two packs, 'Swedish celebrities' with 33 names and 'World celebrities' with 22, and both are selected from the start.",
              "Add names of your own if you like, one per line, under 'Your own names'.",
              "Choose seconds per turn: 60, 90 or 120. 60 is the default.",
              "Choose turns per team: 2, 3 or 4. 3 is the default.",
              "Tap 'Start the game'.",
            ],
            sv: [
              "Öppna Copycat på picklo.app och tryck på 'Spela'.",
              "Lägg till lagen, minst 2 och högst 8, och ge vart och ett ett namn.",
              "Välj vilka som ska vara med i högen. Det finns två paket, 'Svenska kändisar' med 33 namn och 'Världskändisar' med 22, och båda är valda från början.",
              "Lägg till egna namn om ni vill, ett per rad, under 'Egna namn'.",
              "Välj sekunder per tur: 60, 90 eller 120. 60 är förvalt.",
              "Välj turer per lag: 2, 3 eller 4. 3 är förvalt.",
              "Tryck på 'Starta spelet'.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The packs mix athletes, artists and television personalities, from Zlatan Ibrahimović and Carola to Beyoncé, Usain Bolt and Charlie Chaplin. The photos come from Wikimedia Commons, the image library behind Wikipedia, and are shown with a credit. A couple of entries are fictional characters, and they appear with the name only.",
            sv: "Paketen blandar idrottare, artister och tv-profiler, från Zlatan Ibrahimović och Carola till Beyoncé, Usain Bolt och Charlie Chaplin. Bilderna kommer från Wikimedia Commons, bildbanken bakom Wikipedia, och visas med en källhänvisning. Ett par av namnen är rollfigurer, och de visas med bara namnet.",
          },
        },
        {
          kind: "p",
          text: {
            en: "Your own names are what make the game personal: grandpa, the boss, the neighbour everyone knows. They are stored only on the phone you type them on, are not sent anywhere, and are still there the next time you open the game. They are shown without a photo and shuffled into the pile with the rest.",
            sv: "Det är de egna namnen som gör spelet personligt: morfar, chefen, grannen som alla känner. De sparas bara i mobilen ni skriver dem på, skickas ingenstans och finns kvar nästa gång ni öppnar spelet. De visas utan bild och blandas in i högen med de övriga.",
          },
        },
      ],
    },
    {
      heading: { en: "How a turn works", sv: "Så går en tur till" },
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "The screen shows whose turn it is. The guesser turns their back to the TV and the impersonator faces it.",
              "The game leader taps 'Start'. The clock begins and the first person appears with name and photo.",
              "When the guesser says the right name, the leader taps 'Got it' and the next person appears at once. If it is going nowhere, the leader taps 'Skip'.",
              "When the clock reaches zero a signal sounds and the turn is over. The screen shows how many the team got, every name from the turn marked as right or skipped, and the score.",
              "The leader taps 'Next team'. The teams take turns until all turns are played, and then 'See the results' shows the winner.",
            ],
            sv: [
              "Skärmen visar vilket lags tur det är. Den som gissar vänder ryggen mot tv:n och den som härmar sätter sig vänd mot den.",
              "Spelledaren trycker på 'Starta'. Klockan går igång och den första personen visas med namn och bild.",
              "När den som gissar säger rätt namn trycker spelledaren på 'Rätt' och nästa person kommer direkt. Går det ingenstans trycker spelledaren på 'Hoppa över'.",
              "När klockan når noll hörs en signal och turen är över. Skärmen visar hur många laget klarade, alla namn från turen markerade som rätt eller överhoppade, och ställningen.",
              "Spelledaren trycker på 'Nästa lag'. Lagen turas om tills alla turer är spelade, och då visar 'Visa resultatet' vem som vann.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Swap roles within the team every turn, so that both of you get to impersonate and to guess. The phone cannot hear what is said, so the game leader is the referee. The game's only rule is that the name must not be said, and most groups also ban spelling it out and rhyming on it.",
            sv: "Byt roller inom laget varje tur, så att båda får härma och gissa. Mobilen hör inte vad som sägs, så spelledaren är domare. Spelets enda regel är att namnet inte får sägas, och de flesta brukar också förbjuda att bokstavera det och att rimma på det.",
          },
        },
      ],
    },
    {
      heading: { en: "Scoring in detail", sv: "Poängen i detalj" },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "'Got it' gives the team 1 point.",
              "'Skip' gives 0 points and no penalty. A skipped name does not come back until the whole pile has been played through.",
              "A name that is still on screen when the time runs out gives nothing. Everyone has seen it by then, so the next team starts on a fresh name.",
              "The team with the most points wins. If teams are level at the top, the game calls it a shared win.",
              "'Play again' keeps the teams and settings, resets the score and continues through the same shuffled pile, so you do not get the people you have just done.",
            ],
            sv: [
              "'Rätt' ger laget 1 poäng.",
              "'Hoppa över' ger 0 poäng och inget avdrag. Ett överhoppat namn kommer inte tillbaka förrän hela högen är genomspelad.",
              "Ett namn som står kvar på skärmen när tiden går ut ger ingenting. Då har alla sett det, så nästa lag börjar med ett nytt namn.",
              "Laget med flest poäng vinner. Står flera lag lika i toppen blir det delad seger.",
              "'Spela igen' behåller lag och inställningar, nollställer poängen och fortsätter i samma blandade hög, så ni slipper personerna ni just har gjort.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Tips for impersonators and guessers", sv: "Tips till den som härmar och den som gissar" },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Start with what the person is known for. A sport, an instrument or a job narrows the field faster than any voice, and you can add the mannerisms afterwards.",
              "Commit. A half-hearted impression is harder to guess and less fun to watch than one that goes all in and misses.",
              "Skip early. Skipping costs nothing, so if you do not know who the person is, or your partner clearly does not, move on within five seconds.",
              "Guessers: keep talking. Say the category you think it is, such as 'a singer' or 'a footballer', so your partner can nod you in the right direction.",
              "Keep it friendly. A good impersonation is an affectionate exaggeration, and that goes double for the people you add yourselves who are sitting in the room.",
              "Pick the clock for the group: 60 seconds keeps the tempo up, while 90 or 120 give a nervous first-timer the chance to get going.",
            ],
            sv: [
              "Börja med det personen är känd för. En sport, ett instrument eller ett yrke ringar in fältet fortare än någon röst, och manéren kan du lägga till efteråt.",
              "Gå in för det. En halvhjärtad imitation är svårare att gissa och tråkigare att titta på än en som satsar allt och bommar.",
              "Hoppa över tidigt. Det kostar ingenting, så om du inte vet vem personen är, eller om lagkamraten uppenbart inte gör det, går ni vidare inom fem sekunder.",
              "Du som gissar: prata hela tiden. Säg vilken sorts person du tror att det är, till exempel 'en sångare' eller 'en fotbollsspelare', så kan lagkamraten nicka dig åt rätt håll.",
              "Håll det snällt. En bra härmning är en kärleksfull överdrift, och det gäller i ännu högre grad de personer ni själva har lagt till och som sitter i rummet.",
              "Välj klocka efter gänget: 60 sekunder håller tempot uppe, medan 90 eller 120 ger en nervös nybörjare chansen att komma igång.",
            ],
          },
        },
      ],
    },
    {
      heading: { en: "Variants, house rules and New Year's Eve", sv: "Varianter, husregler och nyårsafton" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "The phone keeps track of time and points, and everything else is up to you. On New Year's Eve it fits best after dinner, when people are ready to get up from the table, and it pairs well with Quiz 2026 earlier in the evening.",
            sv: "Mobilen håller ordning på tid och poäng, och allt annat bestämmer ni själva. På nyårsafton passar det bäst efter maten, när folk är redo att resa sig från bordet, och det går fint ihop med Quiz 2026 tidigare på kvällen.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "The guest list: before the party, type in the names of everyone who is coming and untick both packs. Impersonating each other is the fastest ice-breaker there is.",
              "People of the year: add the people your group has talked about most during the year and play it as a look back.",
              "Mime only: no voice at all, as in charades. Much harder, and a good second game.",
              "Skip limit: at most two skips per turn, so the difficult names start to matter.",
              "Whole-room guessing: with fewer than four players, one person impersonates and everyone else guesses with their backs to the screen. Enter each player as a team of their own.",
            ],
            sv: [
              "Gästlistan: skriv in namnen på alla som kommer före festen och bocka ur båda paketen. Att härma varandra är den snabbaste isbrytaren som finns.",
              "Årets personer: lägg till de personer som ert gäng har pratat mest om under året och spela det som en tillbakablick.",
              "Bara mim: ingen röst alls, som i charader. Betydligt svårare, och ett bra andra spel.",
              "Gräns för att hoppa över: högst två gånger per tur, så att de svåra namnen börjar betyda något.",
              "Hela rummet gissar: är ni färre än fyra härmar en person medan alla andra gissar med ryggen mot skärmen. Lägg in varje spelare som ett eget lag.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players do you need for Copycat?", sv: "Hur många behöver man vara för att spela Copycat?" },
      a: {
        en: "At least four, in two teams of two, so that each team has one impersonator and one guesser. The game takes up to eight teams, which is 16 players in pairs.",
        sv: "Minst fyra, i två lag om två, så att varje lag har en som härmar och en som gissar. Spelet tar upp till åtta lag, alltså 16 spelare i par.",
      },
    },
    {
      q: { en: "Do we need a TV?", sv: "Måste vi ha en tv?" },
      a: {
        en: "No, but it makes the game better. Without one, the game leader holds the phone up behind the guesser so that the impersonator can see it.",
        sv: "Nej, men spelet blir bättre med en. Utan tv håller spelledaren upp mobilen bakom den som gissar så att den som härmar ser den.",
      },
    },
    {
      q: { en: "Is Copycat free?", sv: "Är Copycat gratis?" },
      a: {
        en: "Yes. Both packs are included, it runs in the browser on one phone and needs no account, no room code and no app install.",
        sv: "Ja. Båda paketen ingår, spelet körs i webbläsaren på en mobil och kräver varken konto, rumskod eller appinstallation.",
      },
    },
    {
      q: { en: "What happens to the names we add ourselves?", sv: "Vad händer med namnen vi lägger till själva?" },
      a: {
        en: "They are saved in the browser on that phone and nowhere else. Nobody outside the room sees them, and you remove them by deleting the text in the field.",
        sv: "De sparas i webbläsaren på den mobilen och ingen annanstans. Ingen utanför rummet ser dem, och ni tar bort dem genom att radera texten i fältet.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar ett spel?" },
      a: {
        en: "With the default settings, 60 seconds and 3 turns per team, four teams play twelve turns and finish in about 20 minutes including the changeovers.",
        sv: "Med förvalda inställningar, 60 sekunder och 3 turer per lag, spelar fyra lag tolv turer och är klara på ungefär 20 minuter med bytena inräknade.",
      },
    },
  ],
};
