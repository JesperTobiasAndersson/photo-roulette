import type { Guide } from "../types";

export const guide: Guide = {
  slug: "charades",
  gameId: "charades",
  title: {
    en: "How to play Charades: rules, words and tips",
    sv: "Så spelar du charader: regler, ord och tips",
  },
  description: {
    en: "Charades on one phone with Picklo: two teams, six word categories, a timer and automatic scoring. Step-by-step rules, acting tips and house rules.",
    sv: "Charader på en telefon med Picklo: två lag, sex ordkategorier, timer och automatisk poängräkning. Regler steg för steg, tips för skådespelaren och husregler.",
  },
  intro: {
    en: "Charades needs no explanation beyond 'act it out without talking', which is why it works with almost any group. Picklo turns one phone into the word pile, the stopwatch and the scoreboard. Here is how to set it up and how to score more points.",
    sv: "Charader behöver ingen längre förklaring än 'spela upp det utan att prata', och det är därför det funkar med nästan vilket gäng som helst. Picklo gör en telefon till ordhög, tidtagarur och poängtavla. Så här kommer ni igång och så tar ni fler poäng.",
  },
  sections: [
    {
      heading: { en: "What Charades is and who it suits", sv: "Vad charader är och vem det passar" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "You split into two teams. One player at a time gets a word on the phone and acts it out with body and face only, while their own team shouts guesses. Every word the team gets before the time runs out is a point, and the teams take turns until everyone has had their turns.",
            sv: "Ni delar upp er i två lag. En spelare i taget får ett ord i mobilen och gestaltar det med bara kropp och min, medan det egna laget ropar gissningar. Varje ord laget klarar innan tiden är slut ger ett poäng, och lagen turas om tills alla turer är spelade.",
          },
        },
        {
          kind: "p",
          text: {
            en: "Charades on Picklo suits 4 to 20 players, with at least two in each team so there is always someone to guess. It is one of the few games that works just as well for a seven-year-old as for a grandparent: the words are everyday things like Elephant, Brush your teeth and Lighthouse. That makes it a safe choice for family gatherings, birthday parties, school classes, Christmas, New Year's Eve and any evening where the group is mixed.",
            sv: "Charader på Picklo passar 4 till 20 spelare, med minst två i varje lag så att det alltid finns någon som gissar. Det är ett av få spel som fungerar lika bra för en sjuåring som för mormor: orden är vardagliga saker som Elefant, Borsta tänderna och Fyr. Därför är det ett säkert kort på släktträffar, barnkalas, i skolklassen, på julen, på nyårsafton och alla kvällar där gänget är blandat.",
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
            en: "One phone, a bit of floor space and nothing else. There is no room code, nobody else needs to take out their phone, and you do not need an account or an app. Picklo is free, and once the page has loaded the game keeps working without an internet connection, so it is fine in a cabin or a basement with poor reception.",
            sv: "En telefon, lite golvyta och inget mer. Det finns ingen rumskod, ingen annan behöver ta fram mobilen och ni behöver varken konto eller app. Picklo är gratis, och när sidan väl har laddats fungerar spelet utan internet, så det går bra i stugan eller i en källare med dålig täckning.",
          },
        },
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "Open Charades on Picklo and give the two teams names, or keep Team 1 and Team 2.",
              "Choose categories. All six are selected from the start: Animals, Actions, Jobs, Things, Sports and hobbies, and Places. Untick the ones you do not want.",
              "Choose seconds per turn: 30, 60 or 90. 60 is the default.",
              "Choose turns per team: 3 or 5.",
              "Tap 'Start the game'.",
            ],
            sv: [
              "Öppna Charader på Picklo och ge de två lagen namn, eller behåll Lag 1 och Lag 2.",
              "Välj kategorier. Alla sex är valda från början: Djur, Handlingar, Yrken, Saker, Sport och fritid samt Platser. Bocka ur dem ni inte vill ha.",
              "Välj sekunder per tur: 30, 60 eller 90. 60 är förvalt.",
              "Välj turer per lag: 3 eller 5.",
              "Tryck på 'Starta spelet'.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "There are 240 words in total, 40 in each category, in both English and Swedish. The words are shuffled, and none comes up twice in the same game.",
            sv: "Det finns 240 ord totalt, 40 i varje kategori, på både svenska och engelska. Orden blandas och inget kommer två gånger under samma spel.",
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
              "The screen shows whose turn it is. That team picks an actor and hands them the phone. Only the actor may look at the screen.",
              "The actor taps 'Start'. The clock begins and the first word appears.",
              "The actor acts the word out without talking. The team guesses out loud, as much and as fast as they like.",
              "When the team says the word, the actor taps 'Got it' and the next word appears straight away. If a word is hopeless, the actor taps 'Skip' and moves on.",
              "When the time is up the turn ends. The phone shows how many words the team got, the words from the turn and the score.",
              "Tap 'Next team' and hand the phone to the other team. A new actor is chosen for every turn.",
              "When both teams have played all their turns, the team with the most points wins. Equal scores is a draw.",
            ],
            sv: [
              "Skärmen visar vilket lags tur det är. Laget väljer vem som ska spela och ger hen telefonen. Bara den som spelar får titta på skärmen.",
              "Den som spelar trycker på 'Starta'. Klockan går igång och första ordet visas.",
              "Hen spelar upp ordet utan att prata. Laget gissar högt, så mycket och så fort de vill.",
              "När laget säger ordet trycker den som spelar på 'Rätt' och nästa ord kommer direkt. Är ett ord hopplöst trycker hen på 'Hoppa över' och går vidare.",
              "När tiden är slut är turen över. Telefonen visar hur många ord laget klarade, vilka ord som kom upp och ställningen.",
              "Tryck på 'Nästa lag' och ge telefonen till det andra laget. En ny person spelar varje tur.",
              "När båda lagen har spelat alla sina turer vinner laget med flest poäng. Lika poäng betyder oavgjort.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The classic rules for the actor apply: no words, no sounds, no mouthing, and no pointing at the actual thing if it happens to be in the room. Gestures, mime and nodding when the team is getting close are all fine. The phone cannot hear you, so the opposing team is the referee.",
            sv: "De klassiska reglerna för den som spelar gäller: inga ord, inga ljud, inget mimande med munnen och inget pekande på själva saken om den råkar finnas i rummet. Gester, pantomim och att nicka när laget närmar sig går bra. Telefonen hör inte vad ni säger, så motståndarlaget är domare.",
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
              "'Skip' gives 0 points and no penalty. You can skip as many words as you like; the only cost is the seconds you spent on the word.",
              "There is no limit on words per turn. A fast team can get through eight or ten in 60 seconds.",
              "With 3 turns per team the game is six turns in total; with 5 turns per team it is ten.",
              "The scoreboard is visible between turns, so both teams always know what they need.",
              "'Play again' keeps the teams and settings, resets the score and carries on through the same shuffled pile, so you do not get the words you have just played.",
            ],
            sv: [
              "'Rätt' ger laget 1 poäng.",
              "'Hoppa över' ger 0 poäng och inget avdrag. Ni får hoppa över hur många ord ni vill; det enda det kostar är sekunderna ni lade på ordet.",
              "Det finns ingen gräns för antal ord per tur. Ett snabbt lag kan hinna åtta–tio ord på 60 sekunder.",
              "Med 3 turer per lag blir det sex turer totalt; med 5 turer per lag blir det tio.",
              "Poängtavlan syns mellan turerna, så båda lagen vet alltid vad som krävs.",
              "'Spela igen' behåller lag och inställningar, nollställer poängen och fortsätter i samma blandade hög, så ni slipper orden ni just har spelat.",
            ],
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
              "Skip early. Since skipping costs nothing, give a difficult word five seconds at most. Three easy words beat one hard one.",
              "Agree on signals before you start: fingers for the number of words, a hand to the ear for 'sounds like', a 'keep going' wave when the team is close, and a clear point at whoever says the right thing.",
              "Start with the whole picture, then add detail. For 'Lighthouse', show tall and a rotating light before you try to mime the sea.",
              "Use the room. Stand up, move, get down on the floor. Big movements are read much faster than small ones.",
              "Guessers: keep talking. Say everything you see, including the obvious. The actor can steer a stream of guesses, but not a silent team.",
              "If the team is stuck on one idea, change approach completely rather than doing the same gesture bigger.",
              "Hold the phone in one hand at your side, screen towards you. A reflection in a window or a glance from a teammate behind you spoils the word.",
              "Pick the clock for the group. 30 seconds is frantic and fun for quick adults; 90 seconds gives children and first-timers a fair chance.",
              "Spread the acting. Let the turn go around the team instead of sending up the best mime every time.",
            ],
            sv: [
              "Hoppa över tidigt. Eftersom det inte kostar något ska ett svårt ord få högst fem sekunder. Tre lätta ord slår ett svårt.",
              "Kom överens om tecken innan ni börjar: fingrar för antal ord, handen mot örat för 'låter som', en 'fortsätt'-vinkning när laget är nära och en tydlig pekning på den som säger rätt.",
              "Börja med helheten och lägg till detaljer sedan. För 'Fyr': visa högt och ett ljus som snurrar innan du försöker gestalta havet.",
              "Använd rummet. Res dig, rör dig, lägg dig på golvet. Stora rörelser går mycket fortare att läsa än små.",
              "Ni som gissar: prata hela tiden. Säg allt ni ser, även det självklara. Den som spelar kan styra en ström av gissningar, men inte ett tyst lag.",
              "Har laget fastnat i en tanke, byt grepp helt i stället för att göra samma gest fast större.",
              "Håll mobilen i ena handen längs sidan, med skärmen mot dig. En spegling i ett fönster eller en blick från en lagkamrat bakom dig förstör ordet.",
              "Välj klocka efter gänget. 30 sekunder är hetsigt och kul för snabba vuxna; 90 sekunder ger barn och nybörjare en ärlig chans.",
              "Sprid ut skådespelandet. Låt turen gå runt i laget i stället för att skicka fram den bästa mimaren varje gång.",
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
            en: "The phone counts points and time. Everything else is up to you, and a small rule change is often all it takes to make a second game feel new.",
            sv: "Telefonen räknar poäng och tid. Allt annat bestämmer ni själva, och en liten regeländring är ofta allt som behövs för att ett andra spel ska kännas nytt.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Skip limit: at most two skips per turn. It makes the hard words matter.",
              "Sound effects allowed: with small children, let the actor make noises but not say words. Animals becomes everyone's favourite category.",
              "One category at a time: play a full game with only Jobs or only Places, then switch.",
              "Stealing: if the acting team has not got the word when the time runs out, the other team gets one guess. A correct steal is settled between you, for example by letting them go first next time.",
              "No hands: the actor keeps their hands behind their back. Surprisingly difficult and very funny with Actions.",
              "Pairs on stage: two actors perform the word together without planning. Good for shy players who do not want to stand up alone.",
            ],
            sv: [
              "Gräns för att hoppa över: högst två gånger per tur. Då betyder de svåra orden något.",
              "Ljud tillåtna: med små barn får den som spelar göra ljud men inte säga ord. Djur blir allas favoritkategori.",
              "En kategori i taget: spela ett helt spel med bara Yrken eller bara Platser och byt sedan.",
              "Stöld: har laget inte klarat ordet när tiden går ut får det andra laget en gissning. Vad en lyckad stöld är värd gör ni upp om själva, till exempel att de får börja nästa gång.",
              "Utan händer: den som spelar håller händerna bakom ryggen. Förvånansvärt svårt och väldigt roligt med Handlingar.",
              "Två på scen: två personer spelar upp ordet tillsammans utan att planera. Bra för blyga som inte vill stå där ensamma.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players do you need for Charades?", sv: "Hur många behöver man vara för att spela charader?" },
      a: {
        en: "At least four, so that each of the two teams has one actor and one guesser. It works well up to about 20; with bigger groups, just make the teams larger.",
        sv: "Minst fyra, så att båda lagen har en som spelar och en som gissar. Det fungerar bra upp till ungefär 20; är ni fler gör ni bara lagen större.",
      },
    },
    {
      q: { en: "Do all players need a phone?", sv: "Behöver alla ha en egen mobil?" },
      a: {
        en: "No. Charades on Picklo is played on a single phone that is handed to whoever is acting. There is no room code and no online mode.",
        sv: "Nej. Charader på Picklo spelas på en enda telefon som lämnas till den som ska spela. Det finns ingen rumskod och inget onlineläge.",
      },
    },
    {
      q: { en: "Is it free?", sv: "Är det gratis?" },
      a: {
        en: "Yes. It is free, runs in the browser and needs no account and no app install.",
        sv: "Ja. Det är gratis, körs i webbläsaren och kräver varken konto eller appinstallation.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar ett spel?" },
      a: {
        en: "With the default settings, 60 seconds and 3 turns per team, the acting takes six minutes and the whole game about ten. The longest setting, 90 seconds and 5 turns each, takes around 20 minutes.",
        sv: "Med förvalda inställningar, 60 sekunder och 3 turer per lag, tar själva spelandet sex minuter och hela spelet ungefär tio. Den längsta inställningen, 90 sekunder och 5 turer var, tar runt 20 minuter.",
      },
    },
    {
      q: { en: "Does it work without internet?", sv: "Fungerar det utan internet?" },
      a: {
        en: "Yes, once the page has loaded. The words, the timer and the score all live on the phone, and a game in progress is saved if the page happens to reload.",
        sv: "Ja, när sidan väl har laddats. Orden, klockan och poängen finns i telefonen, och ett pågående spel sparas om sidan skulle laddas om.",
      },
    },
    {
      q: { en: "Is Charades suitable for children?", sv: "Passar charader för barn?" },
      a: {
        en: "Yes. The words are everyday animals, actions, jobs, things, sports and places with nothing rude among them. Younger children do best with Animals and Actions and 90 seconds on the clock.",
        sv: "Ja. Orden är vardagliga djur, handlingar, yrken, saker, sporter och platser, utan något fräckt bland dem. Yngre barn klarar sig bäst med Djur och Handlingar och 90 sekunder på klockan.",
      },
    },
  ],
};
