import type { Guide } from "../types";

export const guide: Guide = {
  slug: "music-quiz",
  gameId: "musicQuiz",
  title: {
    en: "Music Quiz: rules, scoring and tips for a song guessing night",
    sv: "Music Quiz: regler, poäng och tips för en kväll med låtgissning",
  },
  description: {
    en: "How Music Quiz works on Picklo: the host plays a song from Spotify, everyone types a guess and the host awards points. Rules, tips and house rules.",
    sv: "Så fungerar Music Quiz på Picklo: värden spelar en låt från Spotify, alla skriver sin gissning och värden delar ut poäng. Regler, tips och husregler.",
  },
  intro: {
    en: "One person plays the music, everyone else guesses the song or the artist on their phone. Ten rounds, one speaker and a host who hands out the points.",
    sv: "En person spelar musiken, alla andra gissar låten eller artisten i mobilen. Tio rundor, en högtalare och en värd som delar ut poängen.",
  },
  sections: [
    {
      heading: {
        en: "What Music Quiz is and who it suits",
        sv: "Vad Music Quiz är och vilka det passar",
      },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Music Quiz is a song guessing game where the music comes out of a real speaker in the room. Picklo picks a song, the host opens it in Spotify and plays it, and the players type what they think it is. When the host reveals the answer, the album cover, the title and the artist appear on every phone, together with what each player wrote. The host then gives a point to everyone who got it right.",
            sv: "Music Quiz är ett låtgissningsspel där musiken kommer ur en riktig högtalare i rummet. Picklo väljer en låt, värden öppnar den i Spotify och spelar upp den, och spelarna skriver vad de tror att det är. När värden visar svaret dyker omslaget, titeln och artisten upp i allas mobiler, tillsammans med vad var och en skrev. Sedan ger värden en poäng till alla som hade rätt.",
          },
        },
        {
          kind: "p",
          text: {
            en: "It works for 2 to 20 players and suits any gathering where music would be playing anyway: a pre-party, a dinner that has reached dessert, a long car journey, a family evening. The songs are well-known, so nobody needs to be a music expert. A match is always 10 rounds.",
            sv: "Det fungerar för 2 till 20 spelare och passar alla tillfällen där musik ändå skulle vara på: förfesten, middagen som har nått efterrätten, den långa bilresan, familjekvällen. Låtarna är välkända, så ingen behöver vara musikexpert. En match är alltid 10 rundor.",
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
          kind: "list",
          items: {
            en: [
              "One person with Spotify, who acts as host. Nobody else needs it.",
              "Something to play the music on: a Bluetooth speaker, the car stereo or simply the phone's own speaker in a small room.",
              "A phone with a web browser for each player. Picklo is free, and there is no account and no app to install.",
            ],
            sv: [
              "En person med Spotify, som är värd. Ingen annan behöver ha det.",
              "Något att spela musiken på: en bluetooth-högtalare, bilstereon eller helt enkelt mobilens egen högtalare i ett litet rum.",
              "En mobil med webbläsare till varje spelare. Picklo är gratis, och det krävs varken konto eller någon app.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The host opens Music Quiz on picklo.app, types a name and creates a room. The others join with the four-character room code, or scan the QR code in the lobby, which opens the game with the code filled in. Someone who arrives late can join the same way in the middle of a match. Before the first round the host makes two choices that apply to the whole match: a category (Hits, Classics or Mix) and what to guess (the song title or the artist).",
            sv: "Värden öppnar Music Quiz på picklo.app, skriver ett namn och skapar ett rum. De andra går med via rumskoden på fyra tecken, eller skannar QR-koden i lobbyn så öppnas spelet med koden ifylld. Den som kommer sent kan gå med på samma sätt mitt i en match. Före första rundan gör värden två val som gäller hela matchen: en kategori (Hits, Klassiker eller Mix) och vad som ska gissas (låttiteln eller artisten).",
          },
        },
        {
          kind: "p",
          text: {
            en: "There is also a one-phone version. The same phone opens the song in Spotify and keeps score, the guesses are shouted or written on paper, and afterwards you tap everyone who got it right.",
            sv: "Det finns också en variant för en telefon. Samma telefon öppnar låten i Spotify och håller poängen, gissningarna ropas ut eller skrivs på papper, och efteråt trycker ni på alla som hade rätt.",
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
              "The host taps Start round. Picklo draws a random song from the chosen category and opens it in Spotify on the host's device.",
              "The host plays the song on the speaker and goes back to Picklo.",
              "Every player types an answer and submits it. You can change your answer until the host reveals the song.",
              "A counter shows how many answers are in. When everyone has answered, or enough time has passed, the host taps Reveal answer.",
              "The cover, the song title and the artist appear on every phone, along with each player's answer.",
              "The host taps +1 pt for every player who got it right and 0 pts for the rest, then starts the next round.",
              "After round 10 the host finishes the game and the final standings are shown.",
            ],
            sv: [
              "Värden trycker på Starta runda. Picklo slumpar en låt ur den valda kategorin och öppnar den i Spotify på värdens enhet.",
              "Värden spelar låten i högtalaren och går tillbaka till Picklo.",
              "Alla spelare skriver ett svar och skickar in det. Du kan ändra ditt svar tills värden visar låten.",
              "En räknare visar hur många svar som har kommit in. När alla har svarat, eller när det har gått tillräckligt lång tid, trycker värden på Visa facit.",
              "Omslaget, låttiteln och artisten visas i allas mobiler, tillsammans med vad varje spelare svarade.",
              "Värden trycker på +1 p för alla som hade rätt och 0 p för övriga, och startar sedan nästa runda.",
              "Efter runda 10 avslutar värden matchen och slutställningen visas.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The same song never comes up twice in a match. Since Spotify shows the title on the host's screen, the host knows the answer to every round. The host is allowed to type an answer too, but the fair way is for the host to sit out the scoring and for you to change host between matches.",
            sv: "Samma låt kommer aldrig två gånger i en match. Eftersom Spotify visar titeln på värdens skärm vet värden svaret i varje runda. Värden får också skriva ett svar, men det schysta är att värden står över poängen och att ni byter värd mellan matcherna.",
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
              "A correct answer is worth 1 point, and the host awards it by hand for each player.",
              "The host decides what counts: spelling mistakes, a missing 'the' or half a title are judgement calls.",
              "The host can change a score for as long as the answer is on screen, so a mis-tap is easy to undo.",
              "With 10 rounds the highest possible score is 10. Most points after the last round wins.",
              "On one phone it works the same way: tap everyone who got it right and each of them gets 1 point.",
            ],
            sv: [
              "Ett rätt svar är värt 1 poäng, och värden delar ut den för hand till varje spelare.",
              "Värden avgör vad som räknas: stavfel, ett tappat 'the' eller en halv titel är bedömningsfrågor.",
              "Värden kan ändra en poäng så länge svaret visas, så ett feltryck är lätt att rätta.",
              "Med 10 rundor är högsta möjliga poäng 10. Flest poäng efter sista rundan vinner.",
              "På en telefon fungerar det likadant: tryck på alla som hade rätt så får var och en 1 poäng.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "An example: four friends play Classics and guess the song title. In round three Dancing Queen comes on. Hanna types 'Dancing Queen', Leo types 'dancing qeen', Mira types 'Mamma Mia' and Sam does not answer in time. The host gives Hanna a point, decides that Leo's typo is fine and gives him one too, and gives Mira and Sam 0.",
            sv: "Ett exempel: fyra vänner spelar Klassiker och gissar låttitel. I runda tre kommer Dancing Queen. Hanna skriver 'Dancing Queen', Leo skriver 'dancing qeen', Mira skriver 'Mamma Mia' och Sam hinner inte svara. Värden ger Hanna en poäng, tycker att Leos stavfel är okej och ger honom en också, och ger Mira och Sam 0.",
          },
        },
      ],
    },
    {
      heading: {
        en: "Tips from people who have hosted a few",
        sv: "Tips från dem som har varit värd några gånger",
      },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "As host, keep your screen to yourself while Spotify is open. The title and cover are right there for anyone looking over your shoulder.",
              "On an iPhone, Spotify takes over the screen when the song opens. Tap the shortcut at the top left to jump straight back to Picklo.",
              "Decide how strict the marking is before round one. 'Typos are fine, wrong song is not' is a rule everyone accepts.",
              "Choose Mix when the ages are mixed. Hits only or Classics only tends to favour one end of the table.",
              "Guessing the artist is easier than guessing the title, so start there with a new group and switch to titles in the next match.",
              "Let each song play for about twenty seconds before you reveal. Long enough to reach something recognisable, short enough to keep the pace.",
            ],
            sv: [
              "Som värd: håll skärmen för dig själv medan Spotify är öppet. Titeln och omslaget syns för den som tittar över axeln.",
              "På en iPhone tar Spotify över skärmen när låten öppnas. Tryck på genvägen uppe till vänster så kommer du direkt tillbaka till Picklo.",
              "Bestäm hur hård rättningen ska vara före första rundan. 'Stavfel går bra, fel låt gör det inte' är en regel alla köper.",
              "Välj Mix när åldrarna är blandade. Bara Hits eller bara Klassiker brukar gynna ena änden av bordet.",
              "Att gissa artist är lättare än att gissa titel, så börja där med ett nytt gäng och byt till titel i nästa match.",
              "Låt varje låt gå i ungefär tjugo sekunder innan du visar svaret. Tillräckligt länge för att nå något man känner igen, tillräckligt kort för att hålla tempot.",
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
              "Five seconds: the host plays only the first five seconds and pauses. Much harder, and very quick.",
              "Both or nothing: guess the title, but type the artist as well. The host only gives the point when both are right.",
              "Teams: sit in pairs with one phone per pair and agree on an answer in whispers.",
              "Rotating host: play several matches and let a new person host each one, so everybody gets to guess.",
            ],
            sv: [
              "Fem sekunder: värden spelar bara de första fem sekunderna och pausar. Mycket svårare, och väldigt snabbt.",
              "Allt eller inget: gissa titeln, men skriv artisten också. Värden ger bara poäng när båda är rätt.",
              "Lag: sitt två och två med en mobil per par och viska er fram till ett svar.",
              "Roterande värd: spela flera matcher och låt en ny person vara värd varje gång, så får alla gissa.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "Does everyone need Spotify?", sv: "Behöver alla ha Spotify?" },
      a: {
        en: "No, only the host, who plays the songs. The other players just need a web browser to type their answers.",
        sv: "Nej, bara värden, som spelar upp låtarna. De andra behöver bara en webbläsare för att skriva sina svar.",
      },
    },
    {
      q: { en: "How many players can join?", sv: "Hur många kan vara med?" },
      a: {
        en: "From 2 to 20. With a big group, give the host a moment extra for the scoring after each song.",
        sv: "Från 2 till 20. I ett stort gäng får ni ge värden en liten stund extra för poängen efter varje låt.",
      },
    },
    {
      q: { en: "Can we play on one phone?", sv: "Kan vi spela på en enda telefon?" },
      a: {
        en: "Yes. In the one-phone version the phone plays the song in Spotify, you shout or write down your guesses, and then you tap everyone who was right.",
        sv: "Ja. I varianten för en telefon spelar telefonen låten i Spotify, ni ropar ut eller skriver ner era gissningar och trycker sedan på alla som hade rätt.",
      },
    },
    {
      q: { en: "Is Music Quiz free?", sv: "Är Music Quiz gratis?" },
      a: {
        en: "Picklo is free and needs no account. The host needs their own Spotify to play the songs.",
        sv: "Picklo är gratis och kräver inget konto. Värden behöver ha eget Spotify för att kunna spela låtarna.",
      },
    },
    {
      q: { en: "How long does a match take?", sv: "Hur lång tid tar en match?" },
      a: {
        en: "A match is 10 rounds. With about a minute and a half per round for listening, answering and scoring, it takes around 15 minutes.",
        sv: "En match är 10 rundor. Med ungefär en och en halv minut per runda för att lyssna, svara och dela ut poäng tar den omkring 15 minuter.",
      },
    },
  ],
};
