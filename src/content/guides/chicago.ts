import type { Guide } from "../types";

export const guide: Guide = {
  slug: "chicago",
  gameId: "chicago",
  title: {
    en: "How to play Chicago: rules, scoring and tips",
    sv: "Så spelar du Chicago: regler, poäng och tips",
  },
  description: {
    en: "The card game Chicago explained: three exchanges, poker hand points, the last trick, calling Chicago, the buy stop at 46 and the race to 52 points.",
    sv: "Kortspelet Chicago förklarat: tre byten, poäng för pokerhänder, sista sticket, att ropa Chicago, köpstopp vid 46 och kampen om att nå 52 poäng först.",
  },
  intro: {
    en: "Chicago is the Swedish card classic that mixes poker hands with trick-taking. On Picklo each player holds their hand on their own phone while the game deals, checks the rules and keeps the score. Here is every rule and number you need.",
    sv: "Chicago är den svenska kortklassikern som blandar pokerhänder med stickspel. På Picklo har var och en sin hand i sin egen mobil medan spelet delar ut, håller koll på reglerna och räknar poängen. Här är alla regler och siffror du behöver.",
  },
  sections: [
    {
      heading: { en: "What Chicago is and who it suits", sv: "Vad Chicago är och vem det passar" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "Every round has two halves. First you swap cards to build a poker hand, and the best hand at the table scores. Then you play the same five cards as tricks, where only the last trick is worth anything. The first player to reach 52 points wins the game.",
            sv: "Varje giv har två halvor. Först byter ni kort för att bygga en pokerhand, och bästa handen vid bordet får poäng. Sedan spelar ni ut samma fem kort i stick, där bara det sista sticket är värt något. Den som först når 52 poäng vinner partiet.",
          },
        },
        {
          kind: "p",
          text: {
            en: "Chicago is for 2 to 6 players. It is calmer and more tactical than a typical party game, which makes it a good fit for a quiet evening, a train ride, a rainy day at the cabin or a group of friends in different cities. Anyone who knows the poker hands can play, so it works well from about ten years old with a little help in the first rounds.",
            sv: "Chicago spelas av 2 till 6 personer. Det är lugnare och mer taktiskt än ett vanligt partyspel, och passar därför bra en stilla kväll, på tåget, en regnig dag i stugan eller för ett kompisgäng som bor i olika städer. Alla som kan pokerhänderna kan vara med, så det fungerar fint från ungefär tio års ålder med lite hjälp de första givarna.",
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
            en: "Each player needs their own phone, because your hand is secret. There is no one-phone mode for Chicago. You do not need a deck of cards, an account or an app: Picklo runs in the browser and is free.",
            sv: "Alla behöver en egen mobil, eftersom handen är hemlig. Chicago går inte att spela på en delad telefon. Ni behöver varken kortlek, konto eller app: Picklo körs i webbläsaren och är gratis.",
          },
        },
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "One player types a name and creates a room. The room gets a four-character code.",
              "The others open Picklo, choose Chicago and enter the code, or tap the invite link the host shares.",
              "When at least two players are at the table, the host taps 'Deal round'. The host also deals each new round.",
            ],
            sv: [
              "En spelare skriver sitt namn och skapar ett rum. Rummet får en kod på fyra tecken.",
              "De andra öppnar Picklo, väljer Chicago och skriver in koden, eller trycker på inbjudningslänken som värden delar.",
              "När minst två sitter vid bordet trycker värden på 'Dela ut runda'. Värden delar också ut varje ny giv.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "The deck is shuffled and dealt by the server. Your phone only ever receives your own five cards, so nobody can look at the deck or at another hand.",
            sv: "Kortleken blandas och delas ut av servern. Din mobil får bara dina egna fem kort, så ingen kan titta i leken eller i någon annans hand.",
          },
        },
      ],
    },
    {
      heading: { en: "A round, step by step", sv: "En giv steg för steg" },
      blocks: [
        {
          kind: "list",
          ordered: true,
          items: {
            en: [
              "Everyone is dealt five cards from a standard 52-card deck.",
              "First exchange: tap the cards you want to swap, anything from none to all five, and submit. Everyone exchanges at the same time.",
              "First poker scoring: the best hand at the table scores its points.",
              "Second exchange, followed by the second poker scoring.",
              "Third exchange. There is no scoring straight after this one.",
              "Before the first card is played, anyone may call Chicago. Only one player can have it per round.",
              "Five tricks are played. The player after the dealer leads the first one; a player who called Chicago leads instead. You must follow suit if you can, the highest card in the suit that was led takes the trick, and the winner leads the next. There are no trumps.",
              "The winner of the fifth and last trick scores 5 points.",
              "Final poker scoring: the five cards each player ended up playing are compared, and the best hand scores its points once more.",
            ],
            sv: [
              "Alla får fem kort ur en vanlig kortlek med 52 kort.",
              "Första bytet: tryck på korten du vill byta, allt från inget till alla fem, och skicka in. Alla byter samtidigt.",
              "Första pokerpoängen: bästa handen vid bordet får sina poäng.",
              "Andra bytet, följt av andra pokerpoängen.",
              "Tredje bytet. Efter det delas inga poäng ut direkt.",
              "Innan första kortet spelas får vem som helst ropa Chicago. Bara en spelare kan ha det per giv.",
              "Fem stick spelas. Spelaren efter givaren spelar ut först; har någon ropat Chicago är det i stället hen som spelar ut. Du måste följa färg om du kan, högsta kortet i den utspelade färgen tar sticket och vinnaren spelar ut nästa. Det finns ingen trumf.",
              "Den som tar det femte och sista sticket får 5 poäng.",
              "Sista pokerpoängen: de fem kort som var och en spelade jämförs, och bästa handen får sina poäng en gång till.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "Only the single best hand scores in each poker scoring. If the best hand is shared exactly by two players, nobody scores, and a hand with nothing but a high card is worth zero. Aces are high, but A-2-3-4-5 counts as a straight. The deal moves one seat for every round.",
            sv: "Bara den enskilt bästa handen får poäng vid varje pokerräkning. Har två spelare exakt lika bra hand får ingen poäng, och en hand med bara högt kort är värd noll. Ess är högst, men ess-2-3-4-5 räknas som stege. Given flyttar ett steg för varje ny giv.",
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
              "Pair: 1 point.",
              "Two pair: 2 points.",
              "Three of a kind: 3 points.",
              "Straight: 4 points.",
              "Flush: 5 points.",
              "Full house: 6 points.",
              "Four of a kind: 7 points.",
              "Straight flush: 8 points.",
              "Royal straight flush: 52 points, which wins the game on the spot.",
              "Last trick: 5 points.",
              "Chicago made (you win all five tricks): 15 points on top of the 5 for the last trick.",
              "Chicago failed: you lose 15 points the moment you lose a trick, and the round ends there with no points for the last trick or the final hand.",
              "Buy stop: from 46 points you may no longer exchange cards. You play the five cards you are dealt.",
              "Game: the first player to reach 52 points wins. The score is checked after every poker scoring and at the end of the round; if several players pass 52 in the same round, the highest score wins.",
            ],
            sv: [
              "Par: 1 poäng.",
              "Två par: 2 poäng.",
              "Triss: 3 poäng.",
              "Stege: 4 poäng.",
              "Färg: 5 poäng.",
              "Kåk: 6 poäng.",
              "Fyrtal: 7 poäng.",
              "Färgstege: 8 poäng.",
              "Royal straight flush: 52 poäng, vilket vinner partiet direkt.",
              "Sista sticket: 5 poäng.",
              "Lyckad Chicago (du tar alla fem stick): 15 poäng utöver de 5 för sista sticket.",
              "Misslyckad Chicago: du förlorar 15 poäng i samma stund som du tappar ett stick, och given tar slut där utan poäng för sista sticket eller sista handen.",
              "Köpstopp: från 46 poäng får du inte längre byta kort. Du spelar med de fem kort du får.",
              "Partiet: den som först når 52 poäng vinner. Poängen kontrolleras efter varje pokerräkning och när given är slut; passerar flera 52 i samma giv vinner den med högst poäng.",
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
              "Decide early what the hand is for. A pair of sevens and three small cards is a poker hand; ace-king-queen in one suit is a last-trick hand. Trying to do both usually gives you neither.",
              "Remember that your final five cards are scored as a poker hand after the tricks. Throwing away a pair in the third exchange to chase high cards costs you that chance.",
              "Keep the last trick in mind when you exchange. With no trumps, a card only wins if it is in the suit that was led, so a long suit with a high card on top is worth more than scattered aces.",
              "Try to win the fourth trick. Whoever leads the last trick chooses the suit, and if nobody else has that suit left, even a three takes the 5 points.",
              "Watch how many cards the others swap. One card often means two pair or four to a flush or straight; three cards usually means a pair; no cards after the first exchange means something strong.",
              "Count the suits. When the ace and king of a suit are gone, your queen is the boss of it.",
              "Call Chicago only when you can see all five tricks: typically a run of top cards in one suit, plus aces in the others. You lead, which helps, but one missing king is enough to cost you 15 points.",
              "Plan for the buy stop. Near 46, a round that leaves you on 45 lets you keep exchanging, while 46 means playing whatever you are dealt for as long as you stay there.",
            ],
            sv: [
              "Bestäm tidigt vad handen ska användas till. Ett par i sjuor och tre småkort är en pokerhand; ess-kung-dam i samma färg är en hand för sista sticket. Försöker du göra båda får du oftast ingetdera.",
              "Kom ihåg att dina fem sista kort räknas som pokerhand efter sticken. Slänger du ett par i tredje bytet för att jaga höga kort tappar du den chansen.",
              "Tänk på sista sticket redan när du byter. Utan trumf vinner ett kort bara om det är i den utspelade färgen, så en lång färg med ett högt kort i topp är värd mer än utspridda ess.",
              "Försök ta fjärde sticket. Den som spelar ut till sista sticket väljer färg, och har ingen annan den färgen kvar tar till och med en trea de 5 poängen.",
              "Håll koll på hur många kort de andra byter. Ett kort betyder ofta två par eller fyra till färg eller stege; tre kort brukar betyda ett par; inga byten efter första rundan betyder något starkt.",
              "Räkna färgerna. När ess och kung i en färg har gått är din dam högst i den.",
              "Ropa Chicago bara när du kan se alla fem sticken framför dig: oftast en rad toppkort i en färg plus ess i de andra. Du spelar ut själv, vilket hjälper, men en enda saknad kung räcker för att det ska kosta 15 poäng.",
              "Planera för köpstoppet. Nära 46 är det skillnad på att landa på 45, då du får fortsätta byta, och på 46, då du får spela med de kort du får så länge du ligger kvar där.",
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
            en: "Chicago is played a little differently in almost every home, so it is worth agreeing on what applies before you start. On Picklo the scoring above is fixed: three exchanges, tied hands score nothing, and the game goes to 52. Around that you can add your own agreements.",
            sv: "Chicago spelas lite olika i nästan varje hem, så det är klokt att stämma av vad som gäller innan ni börjar. På Picklo ligger poängen ovan fast: tre byten, lika händer ger inga poäng och partiet går till 52. Runt det kan ni lägga till egna överenskommelser.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Best of three: play three games and count games won instead of points.",
              "Time-boxed game: set a number of rounds, for example ten, and let the highest score win if nobody has reached 52.",
              "Pairs: with four players, sit opposite your partner and add your two scores together at the end.",
              "Silent table: no comments about your hand or your exchanges. Bluffing happens only through how many cards you swap.",
              "Chicago dare: anyone who is more than 20 points behind the leader must call Chicago once before the game ends.",
              "Loser deals out more than cards: the last-placed player makes the coffee, does the dishes or picks the next game.",
            ],
            sv: [
              "Bäst av tre: spela tre partier och räkna vunna partier i stället för poäng.",
              "Tidsbestämt parti: bestäm ett antal givar, till exempel tio, och låt högst poäng vinna om ingen har nått 52.",
              "Par: är ni fyra sitter ni mittemot er partner och lägger ihop era två poäng på slutet.",
              "Tyst bord: inga kommentarer om handen eller bytena. Bluffen sker bara genom hur många kort ni byter.",
              "Chicagotvång: den som ligger mer än 20 poäng efter ledaren måste ropa Chicago en gång innan partiet är slut.",
              "Förloraren fixar: den som kommer sist kokar kaffet, tar disken eller väljer nästa spel.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players can play Chicago?", sv: "Hur många kan spela Chicago?" },
      a: {
        en: "From 2 to 6. With two it becomes a tight duel; with four to six there is more competition for the best poker hand and the last trick is harder to read.",
        sv: "Från 2 till 6. På två blir det en tät duell; med fyra till sex är konkurrensen om bästa pokerhanden större och sista sticket svårare att läsa.",
      },
    },
    {
      q: { en: "Can we play Chicago on one phone?", sv: "Kan vi spela Chicago på en enda telefon?" },
      a: {
        en: "No. Each player needs their own phone, since the hands are secret throughout the round. Everyone joins the same room with the room code.",
        sv: "Nej. Alla behöver en egen mobil eftersom händerna är hemliga hela given. Alla går med i samma rum med rumskoden.",
      },
    },
    {
      q: { en: "Is it free to play?", sv: "Är det gratis att spela?" },
      a: {
        en: "Yes. Chicago on Picklo is free, runs in the browser and needs no account, no app and no deck of cards.",
        sv: "Ja. Chicago på Picklo är gratis, körs i webbläsaren och kräver varken konto, app eller kortlek.",
      },
    },
    {
      q: { en: "How long does a game take?", sv: "Hur lång tid tar ett parti?" },
      a: {
        en: "Usually 20 to 40 minutes. A round takes a few minutes, and a successful or failed Chicago call can shorten or lengthen the game considerably.",
        sv: "Oftast 20 till 40 minuter. En giv tar några minuter, och en lyckad eller misslyckad Chicago kan korta eller förlänga partiet rejält.",
      },
    },
    {
      q: { en: "When can I call Chicago?", sv: "När får jag ropa Chicago?" },
      a: {
        en: "After the third exchange and before the first card of the trick phase is played. The first player to call gets it, leads the first trick and must then win all five.",
        sv: "Efter tredje bytet och innan första kortet i stickspelet har lagts. Den som ropar först får det, spelar ut till första sticket och måste sedan ta alla fem.",
      },
    },
    {
      q: { en: "What is the buy stop?", sv: "Vad är köpstopp?" },
      a: {
        en: "When you have 46 points or more you are no longer allowed to exchange cards. You keep the five cards you are dealt, which makes the last few points much harder to get.",
        sv: "När du har 46 poäng eller mer får du inte längre byta kort. Du behåller de fem kort du får, vilket gör de sista poängen betydligt svårare att ta.",
      },
    },
  ],
};
