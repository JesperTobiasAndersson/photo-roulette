import type { Guide } from "../types";

export const guide: Guide = {
  slug: "trivia",
  gameId: "trivia",
  title: {
    en: "Trivia: rules, scoring and tips for a spoken quiz night",
    sv: "Trivia: regler, poäng och tips för en quizkväll där man svarar högt",
  },
  description: {
    en: "How Trivia works on Picklo: pick categories, take turns answering out loud and let the host judge. Rules, scoring, tips and house rules for quiz night.",
    sv: "Så fungerar Trivia på Picklo: välj kategorier, turas om att svara högt och låt värden döma. Regler, poäng, tips och husregler för quizkvällen.",
  },
  intro: {
    en: "A quiz where you answer out loud instead of typing. Players take turns, the host shows the answer and decides whether it was right.",
    sv: "Ett quiz där man svarar högt i stället för att skriva. Ni turas om, värden visar svaret och avgör om det var rätt.",
  },
  sections: [
    {
      heading: {
        en: "What Trivia is and who it suits",
        sv: "Vad Trivia är och vilka det passar",
      },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Trivia on Picklo is a general knowledge quiz run the way you would run it around a table. One player at a time gets a question, says the answer out loud, and the host marks it right or wrong. Nobody types anything, so there is no race on small keyboards and no arguments about spelling. Because the host is a person, an answer that is close enough can be accepted.",
            sv: "Trivia på Picklo är ett allmänbildningsquiz som går till som runt ett bord. En spelare i taget får en fråga, säger svaret högt, och värden markerar rätt eller fel. Ingen skriver något, så det blir ingen kapplöpning på små tangentbord och inget bråk om stavning. Eftersom värden är en människa kan ett svar som är tillräckligt nära godkännas.",
          },
        },
        {
          kind: "p",
          text: {
            en: "It is made for 2 to 12 players. The questions are short and the answers are usually a single word or name, in the style of 'Which animal builds dams out of trees and branches?'. That makes it a good fit for families with school-age children, for friends over dinner, for a classroom and for a coffee break at work. There are 800 questions, 100 in each of eight categories: Food, Movies, Geography, History, Sport, Science, Music and Nature.",
            sv: "Spelet är gjort för 2 till 12 spelare. Frågorna är korta och svaren oftast ett enda ord eller namn, i stil med 'Vilket djur bygger dammar av träd och grenar?'. Därför passar det bra för familjer med barn i skolåldern, för vänner på middag, i klassrummet och på fikarasten. Det finns 800 frågor, 100 i var och en av åtta kategorier: Mat, Film, Geografi, Historia, Sport, Vetenskap, Musik och Natur.",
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
            en: "A phone with a web browser is all it takes. Picklo is free, and there is no account to create and no app to install. You can play in two ways.",
            sv: "En mobil med webbläsare är allt som behövs. Picklo är gratis, och det finns inget konto att skapa och ingen app att installera. Ni kan spela på två sätt.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "On everyone's phone: open Trivia on picklo.app, type your name and create a room. The others join with the four-character room code, or scan the QR code in the lobby to open the game with the code filled in. Everyone follows the question, the answer and the scoreboard on their own screen.",
              "On one phone: choose the one-phone version, add the players' names and pass the phone to whoever is up. The phone shows whose turn it is.",
            ],
            sv: [
              "I allas mobiler: öppna Trivia på picklo.app, skriv ditt namn och skapa ett rum. De andra går med via rumskoden på fyra tecken, eller skannar QR-koden i lobbyn så öppnas spelet med koden ifylld. Alla följer frågan, svaret och poängtavlan på sin egen skärm.",
              "På en telefon: välj varianten för en telefon, lägg till spelarnas namn och skicka telefonen till den som står på tur. Telefonen visar vems tur det är.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The player who creates the room is the host, and the host plays too. In the lobby the host picks one or more categories; the questions are then drawn at random from the ones chosen. You need at least two players, and everyone has to be in before the game starts, because new players can only join in the lobby.",
            sv: "Den som skapar rummet blir värd, och värden spelar själv också. I lobbyn väljer värden en eller flera kategorier, och frågorna slumpas sedan ur de valda. Det behövs minst två spelare, och alla måste vara inne innan spelet startar, eftersom nya spelare bara kan gå med i lobbyn.",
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
              "The host starts the game. Players answer in the order they joined, one question per turn.",
              "The question appears on every phone together with its category and the name of the player who is answering.",
              "The host reads the question out loud, and the player whose turn it is says their answer out loud.",
              "The host taps Show answer, and the correct answer appears on every phone.",
              "The host taps Correct or Wrong. The scoreboard updates and the turn passes to the next player.",
              "This continues until every player has had 6 questions. Then the final results show the winner and how many each player got right.",
            ],
            sv: [
              "Värden startar spelet. Spelarna svarar i den ordning de gick med, en fråga per tur.",
              "Frågan visas i allas mobiler tillsammans med kategorin och namnet på den som ska svara.",
              "Värden läser frågan högt, och den som står på tur säger sitt svar högt.",
              "Värden trycker på Visa svar, och rätt svar visas i allas mobiler.",
              "Värden trycker på Rätt eller Fel. Poängtavlan uppdateras och turen går vidare till nästa spelare.",
              "Så fortsätter det tills alla har fått 6 frågor var. Sedan visar slutresultatet vinnaren och hur många rätt var och en fick.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "When it is the host's own turn, the host reads the question, answers and then judges it. That relies on honesty, so let the table be the jury for those turns. In the one-phone version the flow is the same, with one difference: you choose 3, 6 or 10 questions per player before you start, and the player holding the phone shows the answer and taps right or wrong.",
            sv: "När det är värdens egen tur läser värden frågan, svarar och dömer sedan själv. Det bygger på ärlighet, så låt bordet vara jury just då. På en telefon är gången densamma, med en skillnad: ni väljer 3, 6 eller 10 frågor per spelare innan ni börjar, och den som håller telefonen visar svaret och trycker på rätt eller fel.",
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
              "A correct answer gives 1 point. A wrong answer gives 0.",
              "There are no minus points, no bonus for speed and no stealing of other players' questions.",
              "With room codes the maximum is 6 points. On one phone it is 3, 6 or 10, depending on what you chose.",
              "Most points wins. If several players finish level, they share first place.",
            ],
            sv: [
              "Ett rätt svar ger 1 poäng. Ett fel svar ger 0.",
              "Det finns inga minuspoäng, ingen bonus för snabbhet och man kan inte sno andras frågor.",
              "Med rumskod är maxpoängen 6. På en telefon är den 3, 6 eller 10, beroende på vad ni valde.",
              "Flest poäng vinner. Slutar flera på samma poäng delar de på förstaplatsen.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "An example with three players, which means 18 questions in total. Karin gets five of her six right, Omar four and Stina five. Karin and Stina share the win on 5 points, and Omar is one behind on 4.",
            sv: "Ett exempel med tre spelare, alltså 18 frågor sammanlagt. Karin får fem rätt av sina sex, Omar fyra och Stina fem. Karin och Stina delar segern på 5 poäng, och Omar är en poäng efter på 4.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Tips for a smoother quiz",
        sv: "Tips för ett quiz som flyter",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Agree before the first question how generous the host should be. Is a surname enough? Does a nearly right pronunciation count? Decide once and the rest of the game is calm.",
              "Pick three or four categories rather than all eight or just one. One category favours the specialist, and a mix gives everyone a question they can take.",
              "Give the player ten seconds or so, then ask for a final answer. The first answer said clearly is the one that counts.",
              "Everyone else stays quiet until the answer is shown. Helpful humming and mouthing counts as cheating.",
              "With eight players or more, the wait between turns gets long. Split into two rooms, or play the one-phone version with 3 questions each.",
              "Playing with children? Choose Nature and Food to begin with and let the host be kind when judging.",
            ],
            sv: [
              "Bestäm före första frågan hur generös värden ska vara. Räcker efternamnet? Godkänns ett nästan rätt uttal? Bestäm det en gång så blir resten av spelet lugnt.",
              "Välj tre eller fyra kategorier i stället för alla åtta eller bara en. En kategori gynnar specialisten, och en blandning ger alla någon fråga de klarar.",
              "Ge spelaren en tio sekunder ungefär och be sedan om ett slutgiltigt svar. Det första svaret som sägs tydligt är det som gäller.",
              "Alla andra håller tyst tills svaret visas. Hjälpsamt nynnande och mimande räknas som fusk.",
              "Med åtta spelare eller fler blir väntan mellan turerna lång. Dela upp er i två rum, eller spela på en telefon med 3 frågor var.",
              "Spelar ni med barn? Välj Natur och Mat till att börja med, och låt värden döma snällt.",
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
              "Teams: one person per team joins the room, and the team whispers together before the spokesperson answers.",
              "Steal: if the answer is wrong, the next player may try before the answer is shown. Keep the stolen points on paper, since the app only scores the player whose turn it is.",
              "Specialist round: play one short game per category and let each player choose their favourite.",
              "Lifeline: each player may ask the table for help once per game. The helper gets nothing but the glory.",
            ],
            sv: [
              "Lag: en person per lag går med i rummet, och laget viskar ihop sig innan talespersonen svarar.",
              "Sno frågan: är svaret fel får nästa spelare försöka innan svaret visas. Räkna de snodda poängen på papper, eftersom appen bara ger poäng till den som står på tur.",
              "Specialistrunda: spela en kort omgång per kategori och låt varje spelare välja sin favorit.",
              "Livlina: varje spelare får be bordet om hjälp en gång per spel. Den som hjälper får ingenting utom äran.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players can play Trivia?", sv: "Hur många kan spela Trivia?" },
      a: {
        en: "From 2 to 12. Four to six is the sweet spot, because the turns come round quickly.",
        sv: "Från 2 till 12. Fyra till sex är lagom, eftersom turen då kommer tillbaka snabbt.",
      },
    },
    {
      q: { en: "Can we play on one phone?", sv: "Kan vi spela på en enda telefon?" },
      a: {
        en: "Yes. The one-phone version shows whose turn it is, and you pass the phone on after every question. There you also choose 3, 6 or 10 questions per player.",
        sv: "Ja. Varianten för en telefon visar vems tur det är, och ni skickar telefonen vidare efter varje fråga. Där väljer ni också 3, 6 eller 10 frågor per spelare.",
      },
    },
    {
      q: { en: "Is Trivia free?", sv: "Är Trivia gratis?" },
      a: {
        en: "Yes. All eight categories and all 800 questions are free, with no account and nothing to install.",
        sv: "Ja. Alla åtta kategorier och alla 800 frågor är gratis, utan konto och utan att något behöver installeras.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar ett spel?" },
      a: {
        en: "A question takes about half a minute to a minute. With four players and 6 questions each that is 24 questions, so count on 15 to 20 minutes.",
        sv: "En fråga tar ungefär en halv till en minut. Med fyra spelare och 6 frågor var blir det 24 frågor, så räkna med 15 till 20 minuter.",
      },
    },
    {
      q: { en: "Who decides whether an answer is right?", sv: "Vem avgör om ett svar är rätt?" },
      a: {
        en: "The host. The correct answer is shown on every phone first, so the whole table can see what the host is judging against.",
        sv: "Värden. Rätt svar visas först i allas mobiler, så hela bordet ser vad värden dömer efter.",
      },
    },
    {
      q: { en: "Are the questions in Swedish or English?", sv: "Är frågorna på svenska eller engelska?" },
      a: {
        en: "Both. Every question and answer exists in Swedish and English, and each phone shows the language it is set to.",
        sv: "Både och. Alla frågor och svar finns på svenska och engelska, och varje mobil visar det språk den är inställd på.",
      },
    },
  ],
};
