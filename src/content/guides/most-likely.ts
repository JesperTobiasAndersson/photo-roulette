import type { Guide } from "../types";

export const guide: Guide = {
  slug: "most-likely",
  gameId: "mostLikely",
  title: {
    en: "Most Likely: rules, tips and 20 questions to start with",
    sv: "Most Likely: regler, tips och 20 frågor att börja med",
  },
  description: {
    en: "How to play Most Likely on Picklo: secret votes, points and titles explained, tips for a better game night and 20 'who's most likely to' questions to try.",
    sv: "Så spelar ni Most Likely på Picklo: hemliga röster, poäng och titlar, tips för en roligare spelkväll och 20 frågor av typen 'vem är mest trolig att'.",
  },
  intro: {
    en: "One statement, one secret vote each, and a reveal that shows who the group picked. Here is exactly how Most Likely works on Picklo and how to get the most out of it.",
    sv: "Ett påstående, en hemlig röst var och ett avslöjande som visar vem gruppen valde. Så här fungerar Most Likely på Picklo, och så får ni ut mest av spelet.",
  },
  sections: [
    {
      heading: {
        en: "What Most Likely is and who it suits",
        sv: "Vad Most Likely är och vilka det passar",
      },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Most Likely is a voting game built on a single sentence: 'Who's most likely to…'. A statement appears, everyone votes for the person in the group who fits it best, and the reveal shows who the group picked. There is nothing to know, which is why it works with people who say they don't like games.",
            sv: "Most Likely är ett röstningsspel som bygger på en enda mening: 'Vem är mest trolig att…'. Ett påstående dyker upp, alla röstar på den i gruppen som passar bäst och sedan visas vem gruppen valde. Man behöver inte kunna något, och därför fungerar det även med dem som säger att de inte gillar spel.",
          },
        },
        {
          kind: "p",
          text: {
            en: "You need at least 3 players and can be up to 20. It is at its best with five to ten people who know each other at least a little: old friends, a class, colleagues, cousins at a family dinner. The 180 statements are about everyday habits and harmless what-ifs, like hitting snooze ten times or surviving a week alone in the woods, so teenagers and grandparents can play at the same table.",
            sv: "Ni behöver vara minst 3 och kan vara upp till 20. Bäst blir det med fem till tio personer som känner varandra åtminstone lite: gamla vänner, en klass, kollegor eller kusinerna på släktmiddagen. De 180 påståendena handlar om vardagsvanor och ofarliga tankelekar, som att trycka på snooze tio gånger eller klara sig en vecka ensam i skogen, så tonåringar och mor- och farföräldrar kan spela vid samma bord.",
          },
        },
      ],
    },
    {
      heading: {
        en: "What you need and how to start",
        sv: "Det här behöver ni och så kommer ni igång",
      },
      blocks: [
        {
          kind: "p",
          text: {
            en: "All you need is a phone with a web browser. Picklo is free, there is no app to install and no account to create: you type a name and you are in. There are two ways to play.",
            sv: "Allt som behövs är en mobil med webbläsare. Picklo är gratis, det finns ingen app att installera och inget konto att skapa: du skriver ett namn och är med. Det finns två sätt att spela.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "On everyone's phone: open Most Likely on picklo.app, type your name and create a room. You get a four-character room code and a QR code. Your friends enter the code on the same page, or scan the QR code with their camera to open the game with the code already filled in.",
              "On one phone: pick the one-phone version and type in everyone's names. The phone shows the statements and keeps count, and you vote by pointing at each other.",
            ],
            sv: [
              "I allas mobiler: öppna Most Likely på picklo.app, skriv ditt namn och skapa ett rum. Du får en rumskod på fyra tecken och en QR-kod. Kompisarna skriver in koden på samma sida, eller skannar QR-koden med kameran så öppnas spelet med koden redan ifylld.",
              "På en telefon: välj varianten för en telefon och skriv in allas namn. Telefonen visar påståendena och håller räkningen, och ni röstar genom att peka på varandra.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Whoever creates the room is the host. The host chooses 5, 10 or 15 rounds and can start as soon as three players are in the lobby. New players can only join while the room is still in the lobby, so wait for the latecomers before you press start.",
            sv: "Den som skapar rummet blir värd. Värden väljer 5, 10 eller 15 rundor och kan starta så fort tre spelare finns i lobbyn. Nya spelare kan bara gå med medan rummet är kvar i lobbyn, så vänta in eftersläntrarna innan ni trycker på start.",
          },
        },
      ],
    },
    {
      heading: {
        en: "The rules, step by step",
        sv: "Reglerna steg för steg",
      },
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "A statement appears on every phone, for example 'Who's most likely to take the last cinnamon bun?'",
              "Everyone votes in secret for one player. You are allowed to vote for yourself.",
              "A counter shows how many have answered, but not who they picked. You can change your vote until the last person has voted.",
              "When everyone has voted, the result appears automatically. The host can also show the result early, and then only the votes already in are counted.",
              "The reveal lists the players who got votes and how many each, with the group's pick highlighted, followed by the scoreboard.",
              "The host taps on to the next round. After the last one you see the winner and who collected the most titles.",
            ],
            sv: [
              "Ett påstående visas i allas mobiler, till exempel 'Vem är mest trolig att ta den sista kanelbullen?'",
              "Alla röstar i hemlighet på en spelare. Det är tillåtet att rösta på sig själv.",
              "En räknare visar hur många som har svarat, men inte vem de valde. Du kan ändra din röst tills den sista har röstat.",
              "När alla har röstat visas resultatet automatiskt. Värden kan också visa resultatet i förtid, och då räknas bara de röster som redan har kommit in.",
              "Avslöjandet listar vilka som fick röster och hur många, med gruppens val markerat, och därefter poängtavlan.",
              "Värden trycker vidare till nästa runda. Efter den sista ser ni vinnaren och vem som samlade flest titlar.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The one-phone version skips the secret ballot. Read the statement out loud, count to three and have everyone point at someone at the same moment. Tap the player most people pointed at to give them the title, or tap the tie button if it was a dead heat, and the next statement comes up.",
            sv: "På en telefon blir det ingen hemlig röstning. Läs påståendet högt, räkna till tre och peka samtidigt på någon. Tryck på den som flest pekade på så får den titeln, eller tryck på knappen för lika om det blev oavgjort, så kommer nästa påstående.",
          },
        },
      ],
    },
    {
      heading: {
        en: "How scoring works",
        sv: "Så räknas poängen",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "You score 1 point when you voted for the player who got the most votes.",
              "The player with the most votes gets a title for that round. Titles are counted separately from points.",
              "If two or more players tie for the most votes, each of them gets a title and everyone who voted for any of them scores a point.",
              "The highest score after the last round wins, and players level on points share the win.",
              "On one phone there are only titles: one per statement, none when it is a tie, and the most titles wins.",
            ],
            sv: [
              "Du får 1 poäng när du röstade på den spelare som fick flest röster.",
              "Spelaren med flest röster får en titel för rundan. Titlarna räknas för sig, vid sidan av poängen.",
              "Om två eller fler delar på flest röster får var och en av dem en titel, och alla som röstade på någon av dem får poäng.",
              "Högst poäng efter sista rundan vinner, och står flera på samma poäng delar de på segern.",
              "På en telefon finns bara titlar: en per påstående, ingen när det blir lika, och flest titlar vinner.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "An example with six players and the statement 'fall asleep at a party': Maja, Ali, Sara and Jonas vote for Erik, while Erik and Linn both vote for Linn. Erik has four votes, so he gets the title, and Maja, Ali, Sara and Jonas score a point each. Erik and Linn get nothing this round.",
            sv: "Ett exempel med sex spelare och påståendet 'somna på en fest': Maja, Ali, Sara och Jonas röstar på Erik, medan Erik och Linn båda röstar på Linn. Erik har fyra röster och får titeln, och Maja, Ali, Sara och Jonas får en poäng var. Erik och Linn blir utan den här rundan.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Tips from people who have played a lot",
        sv: "Tips från dem som har spelat mycket",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Vote for the person you think the group will pick, not the one you privately believe is right. Points come from matching the majority.",
              "Don't discuss before voting. The fun is in the reveal, so save the arguing for afterwards.",
              "Leave room after each reveal. Let the title holder defend themselves, or ask the one person who voted differently why. That conversation is the real game.",
              "If one person is slow, the host can show the result early instead of letting the room go flat.",
              "With people who have just met, do a quick round of names and one fact each first. Otherwise the votes are pure guesswork.",
              "On one phone, be strict about pointing exactly on three. Anyone who points late is just copying the crowd.",
            ],
            sv: [
              "Rösta på den du tror att gruppen väljer, inte på den du själv tycker stämmer bäst. Poängen kommer av att pricka majoriteten.",
              "Diskutera inte före röstningen. Det roliga är avslöjandet, så spara grälet till efteråt.",
              "Ge varje avslöjande lite tid. Låt den som fick titeln försvara sig, eller fråga den enda som röstade annorlunda hur den tänkte. Det samtalet är det egentliga spelet.",
              "Om någon är långsam kan värden visa resultatet i förtid i stället för att låta stämningen dö.",
              "Med folk som nyss har träffats: ta en snabb runda med namn och en sak om var och en först. Annars blir rösterna rena gissningar.",
              "På en telefon gäller det att vara sträng med att peka precis på tre. Den som pekar sent härmar bara de andra.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Here are twenty of the statements you can meet in the game. Each one finishes the sentence 'Who's most likely to…'",
            sv: "Här är tjugo av påståendena som kan dyka upp i spelet. Alla avslutar meningen 'Vem är mest trolig att…'",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "forget their own birthday",
              "fall asleep at a party",
              "survive a zombie apocalypse",
              "be late to their own wedding",
              "win the lottery and lose the ticket",
              "adopt five cats",
              "talk to their plants",
              "cry at an advert",
              "eat pizza for breakfast",
              "book a trip without telling anyone",
              "have a hundred tabs open in their browser",
              "send a message to the wrong person",
              "survive a week alone in the woods",
              "take the last cinnamon bun",
              "swim in the sea in November",
              "hit snooze ten times",
              "start a podcast",
              "overpack for a weekend trip",
              "fall asleep on the bus and miss their stop",
              "watch a horror film from behind a pillow",
            ],
            sv: [
              "glömma sin egen födelsedag",
              "somna på en fest",
              "överleva en zombieapokalyps",
              "komma försent till sitt eget bröllop",
              "vinna på lotto och tappa bort lotten",
              "adoptera fem katter",
              "prata med sina växter",
              "gråta till en reklamfilm",
              "äta pizza till frukost",
              "boka en resa utan att berätta för någon",
              "ha hundra flikar öppna i webbläsaren",
              "skicka ett meddelande till fel person",
              "klara sig en vecka ensam i skogen",
              "ta den sista kanelbullen",
              "bada i havet i november",
              "trycka på snooze tio gånger",
              "starta en podd",
              "packa för mycket inför en helgresa",
              "somna på bussen och åka förbi sin hållplats",
              "titta på en skräckfilm bakom en kudde",
            ],
          },
        },
      ],
    },
    {
      heading: {
        en: "Variants and house rules",
        sv: "Varianter och husregler",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Defence speech: whoever gets the title has 20 seconds to argue that the group is wrong.",
              "Explain yourself: anyone who was alone in their vote has to say why.",
              "Title prize: the player with the most titles does the washing-up, picks the next game or gives a toast.",
              "No self-votes: agree beforehand that voting for yourself is off limits, for a slightly tougher game.",
            ],
            sv: [
              "Försvarstal: den som får titeln har 20 sekunder på sig att förklara varför gruppen har fel.",
              "Förklara dig: den som var ensam om sin röst måste berätta hur den tänkte.",
              "Titelpris: den som har flest titlar tar disken, väljer nästa spel eller håller ett tal.",
              "Inga egna röster: kom överens i förväg om att man inte får rösta på sig själv, så blir det lite svårare.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players do you need for Most Likely?", sv: "Hur många behöver man vara för att spela Most Likely?" },
      a: {
        en: "At least 3 and at most 20. Five to ten players usually gives the best mix of surprises and clear majorities.",
        sv: "Minst 3 och högst 20. Fem till tio spelare brukar ge den bästa blandningen av överraskningar och tydliga majoriteter.",
      },
    },
    {
      q: { en: "Can we play on one phone?", sv: "Kan vi spela på en enda telefon?" },
      a: {
        en: "Yes. In the one-phone version the phone shows the statement, everyone points on the count of three and you tap the player who gets the title.",
        sv: "Ja. I varianten för en telefon visar telefonen påståendet, alla pekar på tre och ni trycker på den som får titeln.",
      },
    },
    {
      q: { en: "Is Most Likely free?", sv: "Är Most Likely gratis?" },
      a: {
        en: "Yes. There is no account and nothing to install, and every statement is included from the start.",
        sv: "Ja. Det krävs inget konto och ingen installation, och alla påståenden ingår från början.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar en omgång?" },
      a: {
        en: "Voting takes well under a minute per round, so the talk after each reveal decides the pace. Ten rounds usually land at 10 to 15 minutes.",
        sv: "Själva röstningen tar klart under en minut per runda, så det är snacket efter varje avslöjande som avgör tempot. Tio rundor brukar landa på 10 till 15 minuter.",
      },
    },
    {
      q: { en: "Can the others see who I voted for?", sv: "Kan de andra se vem jag röstade på?" },
      a: {
        en: "Nobody sees any votes while the round is open. The result shows how many votes each player got, not who cast them.",
        sv: "Ingen ser några röster medan rundan pågår. Resultatet visar hur många röster varje spelare fick, inte vem som lade dem.",
      },
    },
  ],
};
