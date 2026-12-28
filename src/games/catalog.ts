import type { Language } from "../lib/i18n";
import type { GameArtwork } from "../ui/components";
import { gameAccents } from "../ui/theme";

export type GameId = "memematch" | "mafia" | "imposter" | "chicago" | "musicQuiz" | "trivia" | "mostLikely" | "estimate" | "charades" | "yearQuiz" | "copycat" | "hitQuiz";

type Localized<T> = Record<Language, T>;

export type GameInfo = {
  id: GameId;
  /** Route of the entry (create / join) screen. */
  href: string;
  title: string;
  accent: string;
  icon: GameArtwork;
  players: string;
  tagline: Localized<string>;
  /** Three short steps shown on the entry screen. */
  howTo: Localized<[string, string, string]>;
  /** Longer, player-facing description used for the web page body and search engines. */
  about: Localized<string[]>;
  seoTitle: Localized<string>;
  seoDescription: Localized<string>;
  keywords: string[];
  related: GameId[];
};

export const GAMES: Record<GameId, GameInfo> = {
  memematch: {
    id: "memematch",
    href: "/picklo",
    title: "MemeMatch",
    accent: gameAccents.memematch,
    icon: require("../../assets/Memematch.webp"),
    players: "3–12",
    tagline: {
      en: "Match the funniest photo to the statement.",
      sv: "Matcha den roligaste bilden med påståendet.",
    },
    howTo: {
      en: [
        "Everyone picks a hand of photos from their camera roll.",
        "A statement appears: play the photo that fits best.",
        "Vote for the funniest match and guess who played it. Five rounds, and the last one counts double.",
      ],
      sv: [
        "Alla väljer en hand med bilder från kamerarullen.",
        "Ett påstående visas: spela bilden som passar bäst.",
        "Rösta på den roligaste och gissa vem som spelade den. Fem rundor, och den sista ger dubbla poäng.",
      ],
    },
    about: {
      en: [
        "MemeMatch is a photo party game for friend groups. Each player brings their own screenshots, memes and camera-roll gems, and every round a new statement decides which picture wins.",
        "Rounds are short, voting is anonymous until the reveal, and the best matches tend to become the group's inside jokes. Pick a statement category to fit the crowd, or write your own statements about the group. One round turns it around: a photo is shown and everyone writes a caption for it.",
      ],
      sv: [
        "MemeMatch är ett bildbaserat partyspel för kompisgäng. Varje spelare tar med sina egna skärmdumpar, memes och pärlor från kamerarullen, och varje runda avgör ett nytt påstående vilken bild som vinner.",
        "Rundorna är korta, röstningen är anonym fram till avslöjandet och de bästa matchningarna brukar bli gängets interna skämt. Välj en kategori av påståenden efter publiken, eller skriv egna påståenden om gänget. En runda vänder på det: en bild visas och alla skriver en bildtext till den.",
      ],
    },
    seoTitle: {
      en: "MemeMatch | Photo Party Game With Voting and Room Codes",
      sv: "MemeMatch | Partyspel med bilder, röstning och rumskoder",
    },
    seoDescription: {
      en: "Play MemeMatch on Picklo: pick photos, match the statement, vote with friends and turn any group chat into a party game.",
      sv: "Spela MemeMatch på Picklo: välj bilder, matcha påståendet, rösta med vänner och gör gruppchatten till ett partyspel.",
    },
    keywords: ["meme game", "photo party game", "funny game for friends", "room code party game"],
    related: ["imposter", "mafia"],
  },
  mafia: {
    id: "mafia",
    href: "/mafia",
    title: "Mafia",
    accent: gameAccents.mafia,
    icon: require("../../assets/mafia.webp"),
    players: "4–20",
    tagline: {
      en: "Secret roles, night kills and day votes. No narrator needed.",
      sv: "Hemliga roller, nattmord och dagröstning. Ingen spelledare behövs.",
    },
    howTo: {
      en: [
        "Everyone secretly gets a role on their phone.",
        "At night the mafia picks a target; special roles act in secret.",
        "By day, discuss and vote someone out. Find the mafia before they outnumber you.",
      ],
      sv: [
        "Alla får en hemlig roll i mobilen.",
        "På natten väljer maffian ett offer; specialroller agerar i hemlighet.",
        "På dagen diskuterar ni och röstar ut någon. Hitta maffian innan de blir för många.",
      ],
    },
    about: {
      en: [
        "Mafia is the classic social deduction game, run entirely by the app so everyone gets to play. Roles are dealt privately, night actions happen on each phone, and the day vote resolves automatically.",
        "It works best with a bigger group in the same room or on a call. Expect accusations, alibis and at least one friendship tested.",
      ],
      sv: [
        "Mafia är det klassiska social deduction-spelet, helt styrt av appen så att alla får spela. Rollerna delas ut privat, nattens handlingar sker i varje mobil och dagröstningen avgörs automatiskt.",
        "Passar bäst för ett större gäng i samma rum eller i ett samtal. Räkna med anklagelser, alibin och minst en prövad vänskap.",
      ],
    },
    seoTitle: {
      en: "Mafia | Online Social Deduction Party Game",
      sv: "Mafia | Social deduction-spel online",
    },
    seoDescription: {
      en: "Play Mafia on Picklo with hidden roles, day and night rounds, room codes and fast mobile-friendly setup for groups.",
      sv: "Spela Mafia på Picklo med dolda roller, dag- och nattfaser, rumskoder och snabb mobilanpassad setup för grupper.",
    },
    keywords: ["mafia game online", "social deduction game", "party game with hidden roles", "group bluffing game"],
    related: ["imposter", "trivia"],
  },
  imposter: {
    id: "imposter",
    href: "/imposter",
    title: "Imposter",
    accent: gameAccents.imposter,
    icon: require("../../assets/imposter.webp"),
    players: "3–12",
    tagline: {
      en: "Everyone shares a secret word, except the imposter.",
      sv: "Alla delar ett hemligt ord, utom impostern.",
    },
    howTo: {
      en: [
        "Everyone sees the same secret word, except one imposter.",
        "Take turns saying one clue word. The imposter has to bluff.",
        "Vote on who the imposter is. If they survive, they win.",
      ],
      sv: [
        "Alla ser samma hemliga ord, utom en imposter.",
        "Säg ett ledtrådsord i tur och ordning. Impostern måste bluffa.",
        "Rösta på vem som är impostern. Klarar den sig vinner den.",
      ],
    },
    about: {
      en: [
        "Imposter is a quick bluffing game you can explain in one sentence. Everyone gets the same word except one player, who has to blend in without knowing what it is.",
        "Rounds take a couple of minutes, so it's perfect as an icebreaker or between longer games.",
      ],
      sv: [
        "Imposter är ett snabbt bluffspel som går att förklara på en mening. Alla får samma ord utom en spelare, som måste smälta in utan att veta vad det är.",
        "En runda tar ett par minuter, så det passar perfekt som icebreaker eller mellan längre spel.",
      ],
    },
    seoTitle: {
      en: "Imposter | Hidden Word Party Game for Friends",
      sv: "Imposter | Partyspel med hemligt ord för vänner",
    },
    seoDescription: {
      en: "Play Imposter on Picklo: one hidden fake, one shared word, fast room-code setup and great energy for groups, parties and hangouts.",
      sv: "Spela Imposter på Picklo: en dold bluffare, ett delat ord, snabb rumskods-setup och perfekt energi för grupper, fester och häng.",
    },
    keywords: ["imposter game", "hidden word game", "bluffing party game", "social deduction game"],
    related: ["mafia", "memematch"],
  },
  chicago: {
    id: "chicago",
    href: "/chicago",
    title: "Chicago",
    accent: gameAccents.chicago,
    icon: require("../../assets/chicago.webp"),
    players: "2–6",
    tagline: {
      en: "The Swedish card classic: poker hands, tricks and a bold final call.",
      sv: "Svenska kortklassikern: pokerhänder, stick och ett modigt slututrop.",
    },
    howTo: {
      en: [
        "Swap cards to build the best poker hand and score points.",
        "Play tricks. Winning the last trick is worth 5 points.",
        "Call CHICAGO to go for every trick. First to 52 wins.",
      ],
      sv: [
        "Byt kort för att bygga bästa pokerhanden och ta poäng.",
        "Spela stick. Sista sticket är värt 5 poäng.",
        "Ropa CHICAGO för att ta alla stick. Först till 52 vinner.",
      ],
    },
    about: {
      en: [
        "Chicago mixes poker scoring with trick-taking. Each round you exchange cards, score your poker hand, then fight for the final trick.",
        "The app deals, keeps score and handles the rules, so you can focus on the bluffs and the risky CHICAGO calls.",
      ],
      sv: [
        "Chicago blandar pokerpoäng med stickspel. Varje runda byter du kort, tar poäng på pokerhanden och slåss sedan om sista sticket.",
        "Appen delar ut, räknar poäng och håller koll på reglerna, så ni kan fokusera på bluffarna och de riskabla CHICAGO-utropen.",
      ],
    },
    seoTitle: {
      en: "Chicago | Multiplayer Card Game With Poker Scoring and Trick-Taking",
      sv: "Chicago | Multiplayer-kortspel med pokerpoäng och stickspel",
    },
    seoDescription: {
      en: "Play Chicago on Picklo with draw phases, poker scoring, trick-taking, room codes and high-risk CHICAGO calls for groups that want more strategy.",
      sv: "Spela Chicago på Picklo med byten, pokerpoäng, stickspel, rumskoder och smart risk-reward för grupper som vill ha mer strategi.",
    },
    keywords: ["chicago card game", "multiplayer card game", "trick-taking game", "poker scoring game", "strategy card game"],
    related: ["trivia", "mafia"],
  },
  musicQuiz: {
    id: "musicQuiz",
    href: "/music-quiz",
    title: "Music Quiz",
    accent: gameAccents.musicQuiz,
    icon: require("../../assets/musicquiz.webp"),
    players: "2–20",
    tagline: {
      en: "Guess the song. The host plays it on Spotify.",
      sv: "Gissa låten. Värden spelar den på Spotify.",
    },
    howTo: {
      en: [
        "The host plays a track; everyone answers on their own phone.",
        "Reveal the cover to see the answer and open it on Spotify.",
        "The host awards points. Highest score wins.",
      ],
      sv: [
        "Värden spelar en låt; alla svarar i sin egen mobil.",
        "Visa omslaget för att se svaret och öppna låten på Spotify.",
        "Värden delar ut poäng. Högst poäng vinner.",
      ],
    },
    about: {
      en: [
        "Music Quiz turns any speaker into a game show. The host controls the music, players answer on their phones, and the cover reveal settles every argument.",
        "Great for pregames, road trips and anyone who claims they know every song from 2010.",
      ],
      sv: [
        "Music Quiz gör vilken högtalare som helst till en tävling. Värden styr musiken, spelarna svarar i mobilen och omslaget avgör varje diskussion.",
        "Perfekt för förfester, bilresor och alla som påstår att de kan varenda låt från 2010.",
      ],
    },
    seoTitle: {
      en: "Music Quiz | Spotify Party Game With Room Codes",
      sv: "Music Quiz | Spotify-partyspel med rumskoder",
    },
    seoDescription: {
      en: "Play Music Quiz on Picklo with Spotify links, cover reveals, host scoring and room-code multiplayer for parties and hangouts.",
      sv: "Spela Music Quiz på Picklo med Spotify-länkar, omslagsreveal, värdstyrd poängsättning och multiplayer med rumskoder.",
    },
    keywords: ["music quiz", "spotify quiz", "song guessing game", "party music game"],
    related: ["trivia", "memematch"],
  },
  trivia: {
    id: "trivia",
    href: "/trivia",
    title: "Trivia",
    accent: gameAccents.trivia,
    icon: require("../../assets/trivia.webp"),
    players: "2–12",
    tagline: {
      en: "Pick a category, answer out loud, let the host judge.",
      sv: "Välj kategori, svara högt och låt värden döma.",
    },
    howTo: {
      en: [
        "The host picks a category; players take turns answering.",
        "Answer out loud, then reveal the correct answer.",
        "The host marks right or wrong. Most points wins.",
      ],
      sv: [
        "Värden väljer kategori; ni turas om att svara.",
        "Svara högt och visa sedan rätt svar.",
        "Värden markerar rätt eller fel. Flest poäng vinner.",
      ],
    },
    about: {
      en: [
        "Trivia is a relaxed quiz for game nights: categories, spoken answers and a host who keeps score, so there's no typing race on tiny keyboards.",
        "It works for friends, families, classrooms and office breaks alike.",
      ],
      sv: [
        "Trivia är ett avslappnat quiz för spelkvällar: kategorier, muntliga svar och en värd som håller poängen, så ingen behöver tävla i att skriva snabbt på små tangentbord.",
        "Passar lika bra för kompisar, familjen, klassrummet och fikapausen.",
      ],
    },
    seoTitle: {
      en: "Trivia | Multiplayer Quiz Game With Room Codes",
      sv: "Trivia | Multiplayer-quiz med rumskoder",
    },
    seoDescription: {
      en: "Play Trivia on Picklo with categories, room codes, host-controlled scoring and a mobile-friendly flow for fast group sessions.",
      sv: "Spela Trivia på Picklo med kategorier, rumskoder, värdstyrd poängsättning och ett mobilvänligt flöde för snabba gruppsessioner.",
    },
    keywords: ["trivia game", "multiplayer trivia", "quiz game for friends", "room code quiz"],
    related: ["musicQuiz", "mafia"],
  },
  mostLikely: {
    id: "mostLikely",
    href: "/most-likely",
    title: "Most Likely",
    accent: gameAccents.mostLikely,
    icon: { emoji: "🫵", from: "#F9A8D4", to: "#BE185D" },
    players: "3–20",
    tagline: {
      en: "Who's most likely to…? Vote for a friend and see who the group picked.",
      sv: "Vem är mest trolig att…? Rösta på en kompis och se vem gruppen valde.",
    },
    howTo: {
      en: [
        "A statement appears: \"Who's most likely to…\"",
        "Everyone secretly votes for a player in the group.",
        "Vote with the majority to score. Who collects the most titles?",
      ],
      sv: [
        "Ett påstående dyker upp: \"Vem är mest trolig att…\"",
        "Alla röstar i hemlighet på någon i gruppen.",
        "Rösta som majoriteten för att få poäng. Vem samlar flest titlar?",
      ],
    },
    about: {
      en: [
        "Most Likely is the quickest way to get a group talking: one statement, everyone votes for the friend who fits it best, and the reveal shows who the group picked. Votes stay secret until everyone has voted.",
        "Play with a room code on everyone's phone, or pass one phone around and point on the count of three.",
      ],
      sv: [
        "Most Likely är det snabbaste sättet att få igång ett gäng: ett påstående, alla röstar på kompisen som passar bäst, och avslöjandet visar vem gruppen valde. Rösterna är hemliga tills alla har röstat.",
        "Spela med rumskod i allas mobiler, eller skicka runt en telefon och peka på tre.",
      ],
    },
    seoTitle: {
      en: "Most Likely | \"Who's Most Likely To\" Party Game Online",
      sv: "Most Likely | \"Vem är mest trolig att\" – partyspel online",
    },
    seoDescription: {
      en: "Play Most Likely on Picklo: \"who's most likely to\" questions, secret votes on your phones or one shared phone, and a scoreboard for the group.",
      sv: "Spela Most Likely på Picklo: \"vem är mest trolig att\"-frågor, hemliga röster i mobilerna eller på en delad telefon och en poängtavla för gänget.",
    },
    keywords: ["who's most likely to", "most likely to questions", "party voting game", "group game for friends"],
    related: ["imposter", "estimate"],
  },
  estimate: {
    id: "estimate",
    href: "/closest-wins",
    title: "Closest Wins",
    accent: gameAccents.estimate,
    icon: { emoji: "🎯", from: "#5EEAD4", to: "#0F766E" },
    players: "2–20",
    tagline: {
      en: "Nobody knows the exact answer. Guess the number, closest wins.",
      sv: "Ingen kan svaret exakt. Gissa talet, närmast vinner.",
    },
    howTo: {
      en: [
        "A question with a number answer appears.",
        "Everyone types a guess. Nobody sees the others' guesses until all are in.",
        "The closest three score 3, 2 and 1 points.",
      ],
      sv: [
        "En fråga med ett tal som svar dyker upp.",
        "Alla skriver en gissning. Ingen ser de andras förrän alla har svarat.",
        "De tre närmaste får 3, 2 och 1 poäng.",
      ],
    },
    about: {
      en: [
        "Closest Wins is a quiz where knowing isn't enough: how tall is it, how many are there, what year was it? Everyone guesses, and the closest guess takes the points.",
        "Questions about nature, geography, history, science, sport, food and everyday life, in English and Swedish. Play on everyone's phone or on one phone with the answers said out loud.",
      ],
      sv: [
        "Closest Wins är ett quiz där det inte räcker att kunna: hur högt, hur många, vilket år? Alla gissar och närmaste gissning tar poängen.",
        "Frågor om natur, geografi, historia, vetenskap, sport, mat och vardag, på svenska och engelska. Spela i allas mobiler eller på en telefon med svaren högt.",
      ],
    },
    seoTitle: {
      en: "Closest Wins | Estimation Quiz Game for Groups",
      sv: "Closest Wins | Gissningsquiz för gruppen",
    },
    seoDescription: {
      en: "Play Closest Wins on Picklo: guess the number, the closest guess scores. A multiplayer estimation quiz with room codes or one shared phone.",
      sv: "Spela Closest Wins på Picklo: gissa talet, närmaste gissning får poäng. Ett gissningsquiz för flera spelare med rumskod eller en delad telefon.",
    },
    keywords: ["estimation quiz", "guess the number game", "closest guess wins", "quiz game for groups"],
    related: ["trivia", "mostLikely"],
  },
  charades: {
    id: "charades",
    href: "/charades",
    title: "Charades",
    accent: gameAccents.charades,
    icon: { emoji: "🤸", from: "#BEF264", to: "#4D7C0F" },
    players: "4–20",
    tagline: {
      en: "Act it out, no talking. One phone, two teams, a ticking clock.",
      sv: "Spela upp det utan att prata. En telefon, två lag och en klocka som tickar.",
    },
    howTo: {
      en: [
        "Split into two teams and pick categories.",
        "The actor sees a word and acts it out without talking; the team guesses.",
        "Tap \"Got it\" or \"Skip\" before time runs out, then pass the phone.",
      ],
      sv: [
        "Dela upp er i två lag och välj kategorier.",
        "Den som spelar ser ett ord och spelar upp det utan att prata; laget gissar.",
        "Tryck \"Rätt\" eller \"Hoppa över\" innan tiden tar slut och skicka sedan telefonen vidare.",
      ],
    },
    about: {
      en: [
        "Charades on Picklo needs just one phone: it picks the words, runs the timer and keeps score for both teams, so you can focus on flapping your arms like an elephant.",
        "Animals, actions, jobs, things, sports and places, in English and Swedish. Works offline once the page has loaded.",
      ],
      sv: [
        "Charader på Picklo behöver bara en telefon: den väljer orden, sköter klockan och håller poängen för båda lagen, så att ni kan fokusera på att vifta med armarna som en elefant.",
        "Djur, handlingar, yrken, saker, sport och platser, på svenska och engelska. Fungerar utan internet när sidan väl har laddats.",
      ],
    },
    seoTitle: {
      en: "Charades | Free Charades Game on One Phone",
      sv: "Charader | Gratis charadspel på en telefon",
    },
    seoDescription: {
      en: "Play Charades on Picklo: one phone, two teams, random words in six categories, a timer and automatic scoring. Free and in English and Swedish.",
      sv: "Spela charader på Picklo: en telefon, två lag, slumpade ord i sex kategorier, timer och automatisk poäng. Gratis, på svenska och engelska.",
    },
    keywords: ["charades game", "charades words", "acting game for parties", "one phone party game"],
    related: ["mostLikely", "imposter"],
  },
  yearQuiz: {
    id: "yearQuiz",
    href: "/quiz-2026",
    title: "Quiz 2026",
    accent: gameAccents.yearQuiz,
    icon: { emoji: "🎆", from: "#FDE047", to: "#B45309" },
    players: "2–20",
    tagline: {
      en: "What do you remember of 2026? The big quiz of the year, perfect for New Year's Eve.",
      sv: "Vad minns du av 2026? Årets stora quiz, perfekt till nyårsafton.",
    },
    howTo: {
      en: [
        "A question about 2026 appears with answers A, B and C.",
        "Every player or team picks an answer on a phone. Nobody sees the others' picks until all are in.",
        "One point per right answer. Who remembers the year best?",
      ],
      sv: [
        "En fråga om 2026 dyker upp med svaren A, B och C.",
        "Varje spelare eller lag väljer ett svar i en mobil. Ingen ser de andras val förrän alla har svarat.",
        "Ett poäng per rätt svar. Vem minns året bäst?",
      ],
    },
    about: {
      en: [
        "Quiz 2026 is the year in review as a game: sport, music and film, Sweden, science and the world, with three answers to choose from. Every answer has been checked against at least two sources.",
        "Play it on New Year's Eve in teams: put the questions on the TV and let each team answer on one phone. It also works with everyone on their own phone, or on a single phone.",
      ],
      sv: [
        "Quiz 2026 är årskrönikan som spel: sport, musik och film, Sverige, vetenskap och världen, med tre svarsalternativ. Varje svar är kontrollerat mot minst två källor.",
        "Spela på nyårsafton i lag: visa frågorna på tv:n och låt varje lag svara i en mobil. Det går också att spela med varsin mobil, eller på en enda telefon.",
      ],
    },
    seoTitle: {
      en: "Quiz 2026 | The Year in Review Quiz for New Year's Eve",
      sv: "Quiz 2026 | Årets quiz till nyårsafton",
    },
    seoDescription: {
      en: "Play Quiz 2026 on Picklo: a free multiple-choice quiz about the year 2026, for New Year's Eve with room codes or on one shared phone.",
      sv: "Spela Quiz 2026 på Picklo: ett gratis nyårsquiz med frågor om året 2026 att spela i lag på tv:n, med rumskod eller på en delad telefon.",
    },
    keywords: ["nyårsquiz 2026", "quiz om året 2026", "new year's eve quiz", "year in review quiz"],
    related: ["estimate", "mostLikely"],
  },
  hitQuiz: {
    id: "hitQuiz",
    href: "/hit-quiz",
    title: "Hit Quiz",
    accent: gameAccents.hitQuiz,
    icon: { emoji: "🎧", from: "#E9D5FF", to: "#7E22CE" },
    players: "2–20",
    tagline: {
      en: "A hit plays: which year is it from? Music quiz for teams on the TV, run from one phone.",
      sv: "En hit spelas: vilket år kom den? Musikquiz i lag på tv:n, allt från en mobil.",
    },
    howTo: {
      en: [
        "The screen shows a song. The game leader taps the button and plays it in Spotify.",
        "Four years to choose from: A, B, C or D. Which year was the song released?",
        "Every player or team picks an answer on a phone. One point per right answer.",
      ],
      sv: [
        "Skärmen visar en låt. Spelledaren trycker på knappen och spelar den i Spotify.",
        "Fyra årtal att välja mellan: A, B, C eller D. Vilket år kom låten?",
        "Varje spelare eller lag väljer ett svar i en mobil. Ett poäng per rätt svar.",
      ],
    },
    about: {
      en: [
        "Hit Quiz is a music quiz with hits from the seventies to this year, Swedish and international. There are over a hundred songs, and each comes with one question and four answers, so everyone can join in whether they know the music or just guess.",
        "The game leader plays the songs from Spotify: every question has a button that opens the song, so one phone can both show the game on the TV and play the music. There is also a DJ version that asks for the artist and the song title too. There the screen shows only a song number, and a DJ looks the song up on a second phone.",
      ],
      sv: [
        "Hit Quiz är ett musikquiz med hits från sjuttiotalet till i år, svenska och internationella. Det finns över hundra låtar, och varje låt har en fråga med fyra svar, så alla kan vara med oavsett om man kan musiken eller bara chansar.",
        "Spelledaren spelar låtarna från Spotify: vid varje fråga finns en knapp som öppnar låten, så en enda mobil kan både visa spelet på tv:n och spela musiken. Det finns också en DJ-version med frågor om artist och låttitel. Där visar skärmen bara ett låtnummer, och en DJ slår upp låten i en andra mobil.",
      ],
    },
    seoTitle: {
      en: "Hit Quiz | Music Quiz for Teams on the TV",
      sv: "Hit Quiz | Musikquiz i lag på tv:n",
    },
    seoDescription: {
      en: "Play Hit Quiz on Picklo: a free music quiz with four answers to choose from. Guess the year, the artist or the song title, in teams on the TV or with room codes.",
      sv: "Spela Hit Quiz på Picklo: ett gratis musikquiz med fyra svarsalternativ. Gissa år, artist eller låttitel, i lag på tv:n eller med rumskod.",
    },
    keywords: ["musikquiz", "music quiz", "gissa låten", "guess the song", "musikquiz nyår"],
    related: ["yearQuiz", "musicQuiz"],
  },
  copycat: {
    id: "copycat",
    href: "/copycat",
    title: "Copycat",
    accent: gameAccents.copycat,
    icon: { emoji: "🎭", from: "#F9A8D4", to: "#7E22CE" },
    players: "4–16",
    tagline: {
      en: "Impersonate the celebrity on the TV. Your teammate, back to the screen, guesses who.",
      sv: "Härma kändisen på tv:n. Lagkamraten sitter med ryggen mot skärmen och gissar vem.",
    },
    howTo: {
      en: [
        "Pair up in teams of two and mirror one phone to the TV.",
        "One teammate faces the screen and impersonates the person shown; the other, back to the TV, guesses.",
        "The game leader taps \"Got it\" or \"Skip\". Most right answers when the turns are up wins.",
      ],
      sv: [
        "Dela upp er i lag om två och spegla en mobil till tv:n.",
        "En i laget sitter vänd mot skärmen och härmar personen som visas; den andra sitter med ryggen mot tv:n och gissar.",
        "Spelledaren trycker \"Rätt\" eller \"Hoppa över\". Flest rätt när turerna är slut vinner.",
      ],
    },
    about: {
      en: [
        "Copycat is an impersonation game for pairs: a name and a photo appear on the screen, and one teammate has to become that person, with voice, walk and catchphrases but never the name, while the other guesses with their back to the TV.",
        "It comes with Swedish and international celebrities, and you can add names of your own (grandpa, your boss, the neighbour) that are saved only on your phone.",
      ],
      sv: [
        "Copycat är en härmlek för par: ett namn och en bild dyker upp på skärmen, och en i laget ska bli den personen, med röst, gångstil och klassiska repliker men aldrig namnet, medan den andra gissar med ryggen mot tv:n.",
        "Spelet har svenska och internationella kändisar, och ni kan lägga till egna namn (morfar, chefen, grannen) som bara sparas i din mobil.",
      ],
    },
    seoTitle: {
      en: "Copycat | Celebrity Impersonation Party Game for Teams",
      sv: "Copycat | Härma kändisar – partyspel i lag",
    },
    seoDescription: {
      en: "Play Copycat on Picklo: impersonate celebrities shown on the TV while your teammate guesses. Free team party game with a timer, photos and your own names.",
      sv: "Spela Copycat på Picklo: härma kändisar som visas på tv:n medan lagkamraten gissar. Gratis partyspel i lag med timer, bilder och egna namn.",
    },
    keywords: ["härma kändisar spel", "impersonation game", "celebrity guessing game", "partyspel i lag"],
    related: ["charades", "yearQuiz"],
  },
};

/** How the home page groups the games. `seasonal` is the highlighted block at the top. */
export const GAME_GROUPS: { id: string; title: Localized<string>; games: GameId[]; seasonal?: boolean }[] = [
  { id: "new-year", title: { en: "For New Year's Eve", sv: "Till nyårsafton" }, games: ["yearQuiz", "hitQuiz", "copycat"], seasonal: true },
  { id: "bluff", title: { en: "Bluffing games", sv: "Bluffspel" }, games: ["imposter", "mafia"] },
  { id: "party", title: { en: "Party games", sv: "Partyspel" }, games: ["mostLikely", "memematch", "charades"] },
  { id: "quiz", title: { en: "Quizzes", sv: "Quiz" }, games: ["estimate", "trivia", "musicQuiz"] },
  { id: "cards", title: { en: "Card games", sv: "Kortspel" }, games: ["chicago"] },
];

export const GAME_ORDER: GameId[] = ["yearQuiz", "hitQuiz", "copycat", "imposter", "mostLikely", "memematch", "mafia", "estimate", "charades", "chicago", "musicQuiz", "trivia"];
