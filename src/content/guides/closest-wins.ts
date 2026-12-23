import type { Guide } from "../types";

export const guide: Guide = {
  slug: "closest-wins",
  gameId: "estimate",
  title: {
    en: "Closest Wins: rules, scoring and tips for the guessing quiz",
    sv: "Closest Wins: regler, poäng och tips till gissningsquizet",
  },
  description: {
    en: "How to play Closest Wins on Picklo: guess the number, the three closest score 3, 2 and 1. Rules, a scoring example, tips and 10 questions to try.",
    sv: "Så spelar ni Closest Wins på Picklo: gissa talet, de tre närmaste får 3, 2 och 1 poäng. Regler, räkneexempel, tips och 10 frågor att testa själva.",
  },
  intro: {
    en: "A quiz where nobody is expected to know the answer. Everyone guesses a number, and the closest guesses take the points.",
    sv: "Ett quiz där ingen förväntas kunna svaret. Alla gissar ett tal, och de som hamnar närmast tar poängen.",
  },
  sections: [
    {
      heading: {
        en: "What Closest Wins is and who it suits",
        sv: "Vad Closest Wins är och vilka det passar",
      },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Every question in Closest Wins has a number as its answer: a year, a height, a count, a distance. Nobody has to know it exactly. You make your best guess, and the players who land closest score. A sensible guess from someone who has no idea can beat a confident wrong answer from the expert.",
            sv: "Varje fråga i Closest Wins har ett tal som svar: ett årtal, en höjd, ett antal, en sträcka. Ingen behöver kunna det exakt. Du gör din bästa gissning, och de som hamnar närmast får poäng. En rimlig gissning från någon som inte har en aning kan slå ett tvärsäkert men felaktigt svar från experten.",
          },
        },
        {
          kind: "p",
          text: {
            en: "It works from 2 players up to 20. The 160 questions are spread evenly over eight areas: nature, geography, history, science, sport, everyday life, food and drink, and culture. Mixed ages are no problem, because a twelve-year-old's guess is worth exactly as much as an adult's.",
            sv: "Det går att spela från 2 upp till 20 personer. De 160 frågorna är jämnt fördelade över åtta områden: natur, geografi, historia, vetenskap, sport, vardag, mat och dryck samt kultur. Blandade åldrar är inget problem, för en tolvårings gissning är värd precis lika mycket som en vuxens.",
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
            en: "You need a phone with a web browser, nothing else. Picklo is free and asks for no account and no installation. Pick one of two ways to play.",
            sv: "Ni behöver en mobil med webbläsare, inget annat. Picklo är gratis och kräver varken konto eller installation. Välj ett av två sätt att spela.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "On everyone's phone: open Closest Wins on picklo.app, type your name and create a room. Share the four-character room code, or let people scan the QR code in the lobby, which opens the game with the code filled in. Each player types their guess on their own phone.",
              "On one phone: choose the one-phone version and add everyone's names. One person reads the questions out loud and the group says their guesses, or writes them on paper.",
            ],
            sv: [
              "I allas mobiler: öppna Closest Wins på picklo.app, skriv ditt namn och skapa ett rum. Dela rumskoden på fyra tecken, eller låt folk skanna QR-koden i lobbyn så öppnas spelet med koden ifylld. Var och en skriver sin gissning i sin egen mobil.",
              "På en telefon: välj varianten för en telefon och lägg till allas namn. En person läser frågorna högt och gänget säger sina gissningar, eller skriver dem på papper.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The player who creates the room is the host and chooses 5, 10 or 15 questions. Two players are enough to start. The questions are drawn at random from all eight areas, so you get a mix every time.",
            sv: "Den som skapar rummet blir värd och väljer 5, 10 eller 15 frågor. Det räcker med två spelare för att starta. Frågorna slumpas ur alla åtta områden, så det blir en blandning varje gång.",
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
              "A question appears on every phone, and the answer field shows the unit to answer in, such as metres, km or days. Year questions have no unit.",
              "Everyone types a number and sends it. Decimals work, and so do negative numbers when the question calls for one.",
              "Nobody sees anyone else's guess. A counter shows how many have answered, and you can change your guess until the last player has sent theirs.",
              "When all guesses are in, the answer appears automatically. The host can also show it early, and then anyone who has not answered gets no points.",
              "The result shows the right answer and every guess sorted from closest to furthest, with how far off each one was.",
              "The scoreboard updates and the host moves on to the next question. Highest total after the last question wins.",
            ],
            sv: [
              "En fråga visas i allas mobiler, och i svarsfältet står vilken enhet ni ska svara i, till exempel meter, km eller dygn. Frågor om årtal har ingen enhet.",
              "Alla skriver ett tal och skickar in det. Decimaler fungerar, och negativa tal också när frågan kräver det.",
              "Ingen ser någon annans gissning. En räknare visar hur många som har svarat, och du kan ändra din gissning tills den sista har skickat sin.",
              "När alla gissningar är inne visas svaret automatiskt. Värden kan också visa det i förtid, och då blir den som inte har svarat utan poäng.",
              "Resultatet visar rätt svar och alla gissningar sorterade från närmast till längst bort, med hur mycket var och en hade fel.",
              "Poängtavlan uppdateras och värden går vidare till nästa fråga. Högst sammanlagd poäng efter sista frågan vinner.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "It makes no difference whether you guess too high or too low. Only the distance to the right answer counts, so going over is never punished harder than going under.",
            sv: "Det spelar ingen roll om du gissar för högt eller för lågt. Bara avståndet till rätt svar räknas, så att hamna över straffas aldrig hårdare än att hamna under.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Scoring in detail",
        sv: "Poängräkningen i detalj",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "The closest guess scores 3 points, the second closest 2 points and the third closest 1 point.",
              "Players who are exactly the same distance from the answer share the place and all get its points.",
              "From the fourth closest distance onwards there are no points, and no guess means no points.",
              "On one phone the scoring is simpler: after the answer you tap whoever was closest, and they get 1 point. If several share the closest guess, tap them all.",
            ],
            sv: [
              "Den närmaste gissningen ger 3 poäng, den näst närmaste 2 poäng och den tredje närmaste 1 poäng.",
              "Spelare som är exakt lika långt från svaret delar placeringen och får alla dess poäng.",
              "Från och med det fjärde närmaste avståndet blir det inga poäng, och ingen gissning ger ingen poäng.",
              "På en telefon är räkningen enklare: efter svaret trycker ni på den som var närmast, och den får 1 poäng. Delar flera på den närmaste gissningen trycker ni på alla.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "A worked example with five players, where the right answer is 300. Anna guesses 280 and Bilal 320, so both are off by 20. Clara guesses 350 (off by 50), David 200 (off by 100) and Elsa 500 (off by 200). Anna and Bilal share first place and get 3 points each. Clara has the next closest distance and still gets 2, David gets 1, and Elsa gets nothing.",
            sv: "Ett räkneexempel med fem spelare, där rätt svar är 300. Anna gissar 280 och Bilal 320, så båda har 20 fel. Clara gissar 350 (50 fel), David 200 (100 fel) och Elsa 500 (200 fel). Anna och Bilal delar förstaplatsen och får 3 poäng var. Clara har det näst närmaste avståndet och får 2, David det tredje och får 1, och Elsa blir utan.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Tips for better guesses",
        sv: "Tips för bättre gissningar",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Anchor on something you do know. For a year question, place it against an event you can date and work forwards or backwards from there.",
              "Read the question twice. Many of them say how the answer is rounded, for example to the nearest thousand, which tells you what kind of number to give.",
              "Check the unit before you send. Answering in kilometres when the question asks for metres is the most common way to end up last.",
              "Always send something. A wild guess can still take third place and a point; an empty field never can.",
              "When you have no idea, think about what the others will guess and avoid the extremes. A guess in the middle of the plausible range rarely comes last.",
              "On one phone, write guesses on paper and turn them over together. If guesses are said out loud, the last person to speak has an advantage.",
            ],
            sv: [
              "Utgå från något du faktiskt vet. Vid en årtalsfråga: placera den mot en händelse du kan datera och räkna framåt eller bakåt därifrån.",
              "Läs frågan två gånger. Många av dem talar om hur svaret är avrundat, till exempel till tusental, och då vet du vilken sorts tal som efterfrågas.",
              "Kolla enheten innan du skickar. Att svara i kilometer när frågan gäller meter är det vanligaste sättet att hamna sist.",
              "Skicka alltid in något. En vild gissning kan ändå ta tredjeplatsen och en poäng; ett tomt fält kan det aldrig.",
              "När du inte har en aning: fundera på vad de andra gissar och undvik ytterligheterna. En gissning mitt i det rimliga spannet hamnar sällan sist.",
              "På en telefon: skriv gissningarna på papper och vänd upp dem samtidigt. Säger man dem högt får den som svarar sist en fördel.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Ten questions from the game to warm up with. The answers are left out on purpose, so try them on each other first.",
            sv: "Tio frågor ur spelet att värma upp med. Svaren är utelämnade med flit, så testa dem på varandra först.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "How many baby teeth does a child have?",
              "Approximately how many months is an African elephant pregnant?",
              "How many independent countries are there in South America?",
              "In what year was Gustav Vasa elected King of Sweden?",
              "In what year did Yuri Gagarin become the first human in space?",
              "What is the atomic number of gold?",
              "Approximately how many minutes does it take for sunlight to reach the Earth?",
              "How many feathers does a badminton shuttlecock have?",
              "How many tiles are there in a standard double-six domino set?",
              "How many squares does a standard sudoku have?",
            ],
            sv: [
              "Hur många mjölktänder har ett barn?",
              "Ungefär hur många månader är en afrikansk elefant dräktig?",
              "Hur många självständiga länder finns i Sydamerika?",
              "Vilket år valdes Gustav Vasa till kung av Sverige?",
              "Vilket år blev Jurij Gagarin den första människan i rymden?",
              "Vilket atomnummer har guld?",
              "Ungefär hur många minuter tar det för solljuset att nå jorden?",
              "Hur många fjädrar har en fjäderboll i badminton?",
              "Hur många brickor finns i ett vanligt dominospel (dubbel-sex)?",
              "Hur många rutor har en vanlig sudoku?",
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
              "Teams: sit in pairs with one phone per pair and whisper your way to a shared guess. Good when children and adults play together.",
              "Without going over: agree that a guess above the right answer does not count. The app still gives its points, so keep this tally on paper.",
              "Spot-on bonus: anyone who hits the answer exactly gets a small prize or picks the next game.",
              "Thirty seconds: the host shows the answer early when the time is up, so slow guessers get nothing.",
            ],
            sv: [
              "Lag: sitt två och två med en mobil per par och viska er fram till en gemensam gissning. Bra när barn och vuxna spelar ihop.",
              "Utan att gå över: kom överens om att en gissning över rätt svar inte räknas. Appen delar ändå ut sina poäng, så för den räkningen på papper.",
              "Prick-bonus: den som träffar svaret exakt får ett litet pris eller väljer nästa spel.",
              "Trettio sekunder: värden visar svaret i förtid när tiden är ute, så den som är för långsam blir utan.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players can play Closest Wins?", sv: "Hur många kan spela Closest Wins?" },
      a: {
        en: "From 2 to 20. With two it becomes a duel, and from four players upwards the fight for the three scoring places gets tighter.",
        sv: "Från 2 till 20. På två blir det en duell, och från fyra spelare och uppåt hårdnar kampen om de tre poängplatserna.",
      },
    },
    {
      q: { en: "Can we play on one phone?", sv: "Kan vi spela på en enda telefon?" },
      a: {
        en: "Yes. The one-phone version shows the question and the answer, and you tap whoever was closest. Guesses are said out loud or written on paper.",
        sv: "Ja. Varianten för en telefon visar frågan och svaret, och ni trycker på den som var närmast. Gissningarna säger ni högt eller skriver på papper.",
      },
    },
    {
      q: { en: "Is it free?", sv: "Är det gratis?" },
      a: {
        en: "Yes. Closest Wins costs nothing, needs no account and runs in the browser without installing anything.",
        sv: "Ja. Closest Wins kostar ingenting, kräver inget konto och körs i webbläsaren utan att något installeras.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar en omgång?" },
      a: {
        en: "Count on about a minute per question including the reveal. Ten questions take roughly 10 to 15 minutes, depending on how much you discuss the answers.",
        sv: "Räkna med ungefär en minut per fråga inklusive svaret. Tio frågor tar omkring 10 till 15 minuter, beroende på hur mycket ni diskuterar svaren.",
      },
    },
    {
      q: { en: "What happens if two players guess the same number?", sv: "Vad händer om två spelare gissar samma tal?" },
      a: {
        en: "They share the place and both get its points. The same goes for two guesses that are equally far from the answer, one above and one below.",
        sv: "De delar placeringen och får båda dess poäng. Samma sak gäller två gissningar som ligger lika långt från svaret, en över och en under.",
      },
    },
  ],
};
