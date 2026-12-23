import type { Guide } from "../types";

export const guide: Guide = {
  slug: "mafia",
  gameId: "mafia",
  title: {
    en: "How to play Mafia: rules, roles and tips",
    sv: "Så spelar du Mafia: regler, roller och tips",
  },
  description: {
    en: "Mafia rules explained for Picklo: roles for every group size, how nights and day votes work, win conditions and practical tips for village and mafia.",
    sv: "Reglerna för Mafia på Picklo: roller för olika gruppstorlekar, hur natt och dagröstning går till, vem som vinner och konkreta tips för bybor och maffia.",
  },
  intro: {
    en: "Mafia is the classic game of secret roles, night kills and loud accusations. On Picklo the phones do the narrator's job, so everyone at the table gets to play. This is how it works, role by role and phase by phase.",
    sv: "Mafia är klassikern med hemliga roller, nattliga mord och högljudda anklagelser. På Picklo sköter mobilerna spelledarens jobb, så alla runt bordet får vara med. Så här går det till, roll för roll och fas för fas.",
  },
  sections: [
    {
      heading: { en: "What Mafia is and who it suits", sv: "Vad Mafia är och vem det passar" },
      blocks: [
        {
          kind: "p",
          text: {
            en: "A small group of players are secretly the mafia. Everyone else belongs to the village. At night the mafia removes one player; by day the whole table argues about who is lying and votes someone out. The village wins by finding every mafia member, and the mafia wins by surviving long enough to match the village in numbers.",
            sv: "Några få spelare är i hemlighet maffian. Alla andra tillhör byn. På natten plockar maffian bort en spelare; på dagen grälar hela bordet om vem som ljuger och röstar ut någon. Byn vinner genom att hitta alla i maffian, och maffian vinner genom att överleva tills de är lika många som byborna.",
          },
        },
        {
          kind: "p",
          text: {
            en: "Picklo lets you start with 4 players and holds up to 20, but the game really comes alive from 6 or 7. It takes longer than most party games and rewards a group that enjoys talking, so it suits a long evening, a cabin weekend, a team night or a video call. Because it is all about bluffing and being voted out, it tends to work best from the early teens and up.",
            sv: "På Picklo kan ni starta med 4 spelare och vara upp till 20, men spelet lyfter på riktigt från 6 eller 7. Det tar längre tid än de flesta partyspel och belönar ett gäng som gillar att prata, så det passar en lång kväll, en stughelg, en kickoff eller ett videosamtal. Eftersom allt handlar om att bluffa och bli utröstad brukar det fungera bäst från yngre tonåren och uppåt.",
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
            en: "No cards, no narrator and no app install. Picklo runs in the browser, is free and does not ask anyone to create an account.",
            sv: "Inga kort, ingen spelledare och ingen app att installera. Picklo körs i webbläsaren, är gratis och ingen behöver skapa konto.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "On everyone's own phone: one player enters a name and creates a room, which gets a four-character code. The others open Picklo, choose Mafia and type the code, or tap the invite link the host sends. The host starts the game once at least four players have joined. Nobody can join after the start, so wait for the latecomers.",
              "On one phone: choose 'Play on one phone' and add everyone's names. The phone goes around the table once for the roles and once every night, with a 'pass the phone to...' screen between players so nobody sees someone else's choice.",
            ],
            sv: [
              "I allas egna mobiler: en spelare skriver sitt namn och skapar ett rum, som får en kod på fyra tecken. De andra öppnar Picklo, väljer Mafia och skriver in koden, eller trycker på inbjudningslänken från värden. Värden startar när minst fyra har gått med. Det går inte att ansluta efter start, så vänta in eftersläntrarna.",
              "På en telefon: välj 'Spela på en telefon' och lägg in allas namn. Mobilen går ett varv runt bordet för rollerna och ett varv varje natt, med en 'skicka telefonen till...'-skärm mellan spelarna så att ingen ser någon annans val.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "In a room, the roles are dealt by the server and each phone only ever receives its own role. The night actions are resolved there too, so there is nothing to peek at on someone else's screen and no narrator who knows too much.",
            sv: "I ett rum delas rollerna ut av servern och varje mobil får bara veta sin egen roll. Nattens handlingar avgörs också där, så det finns inget att tjuvkika på och ingen spelledare som vet för mycket.",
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
              "Role reveal. Everyone taps to see their role in private and confirms. On your own phone the role hides itself again after ten seconds.",
              "Night. The mafia picks a victim, the doctor picks someone to protect and the police picks someone to investigate. Villagers confirm too, so nobody can tell from the tapping who has a role. In a room the night lasts 45 seconds.",
              "Morning. The table is told who died, or that the doctor saved the victim, or that nobody died.",
              "Day discussion. Up to five minutes to talk. In a room, voting opens when all living players have tapped 'Ready to vote', when the host opens it, or when the clock runs out.",
              "Day vote. In a room you have 35 seconds to pick a player and confirm; you cannot vote for yourself. On one phone the living players point on the count of three and you tap whoever got the most.",
              "The player with the most votes is eliminated. A tie eliminates nobody.",
              "After each night and each vote the game checks for a winner. If there is none, a new night begins.",
            ],
            sv: [
              "Rollutdelning. Alla trycker för att se sin roll i hemlighet och bekräftar. I din egen mobil döljs rollen igen efter tio sekunder.",
              "Natt. Maffian väljer ett offer, doktorn väljer någon att skydda och polisen väljer någon att undersöka. Byborna bekräftar också, så att ingen kan se på tryckandet vem som har en roll. I ett rum varar natten 45 sekunder.",
              "Morgon. Bordet får veta vem som dog, att doktorn räddade offret eller att ingen dog.",
              "Dagdiskussion. Upp till fem minuter att prata. I ett rum öppnar röstningen när alla levande har tryckt på 'Redo att rösta', när värden öppnar den eller när klockan går ut.",
              "Dagröstning. I ett rum har ni 35 sekunder på er att välja en spelare och bekräfta; du kan inte rösta på dig själv. På en telefon pekar de levande på tre och ni trycker på den som fick flest.",
              "Den som får flest röster elimineras. Blir det lika åker ingen ut.",
              "Efter varje natt och varje röstning kontrollerar spelet om någon har vunnit. Annars börjar en ny natt.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "With two mafia players they have to agree. In a room each of them sees what the other has selected and both confirm; on one phone the second mafia player is shown the first one's pick. If they end up on different targets, nobody dies that night. Eliminated players can keep watching but no longer act or vote, and their roles stay hidden until the final screen, where every role is shown.",
            sv: "Är maffian två måste de komma överens. I ett rum ser de vad den andra har valt och båda bekräftar; på en telefon får den andra maffiaspelaren se vad den första valde. Hamnar de på olika offer dör ingen den natten. Eliminerade spelare kan fortsätta titta men får varken agera eller rösta, och deras roller hålls hemliga till slutskärmen, där alla roller visas.",
          },
        },
      ],
    },
    {
      heading: { en: "Roles and win conditions", sv: "Roller och vinstvillkor" },
      blocks: [
        {
          kind: "list",
          items: {
            en: [
              "Mafia: 1 player in games with 4 to 6 players, 2 players from 7 and up. They know each other and choose one victim per night.",
              "Doctor: always one. Protects one player each night, and may choose themselves. If the mafia attacks the protected player, nobody dies.",
              "Police: always one. Investigates one player each night and learns whether that player is mafia or village. Only the police sees the answer.",
              "Villager: everyone else. No night power, but a vote and a voice by day. In a room, villagers can tag other players as safe, suspicious or loud during the night; the notes stay on their own phone.",
              "The village wins when every mafia player has been eliminated.",
              "The mafia wins as soon as the living mafia are at least as many as the living villagers, doctor and police together.",
            ],
            sv: [
              "Maffia: 1 spelare när ni är 4 till 6, 2 spelare från 7 och uppåt. De vet om varandra och väljer ett offer per natt.",
              "Doktor: alltid en. Skyddar en spelare varje natt och får välja sig själv. Om maffian ger sig på den skyddade dör ingen.",
              "Polis: alltid en. Undersöker en spelare varje natt och får veta om hen är maffia eller bybo. Bara polisen ser svaret.",
              "Bybo: alla andra. Ingen nattlig förmåga, men en röst och en stämma på dagen. I ett rum kan byborna under natten märka andra spelare som säkra, misstänkta eller högljudda; anteckningarna stannar i den egna mobilen.",
              "Byn vinner när alla maffiaspelare har eliminerats.",
              "Maffian vinner så fort de levande i maffian är minst lika många som de levande byborna, doktorn och polisen tillsammans.",
            ],
          },
        },
        {
          kind: "p",
          text: {
            en: "That last rule matters more than it sounds. With one mafia player and three players alive, a single wrong vote ends the game.",
            sv: "Den sista regeln betyder mer än det låter. Med en maffiaspelare och tre levande räcker en enda felröstning för att spelet ska vara över.",
          },
        },
      ],
    },
    {
      heading: { en: "Tips and strategy", sv: "Tips och strategi" },
      blocks: [
        {
          kind: "p",
          text: { en: "For the village, doctor and police:", sv: "För byborna, doktorn och polisen:" },
        },
        {
          kind: "list",
          items: {
            en: [
              "Remember who voted for whom. Mafia players rarely vote for each other early, and in a room the vote breakdown shown after each vote is the only hard evidence you get.",
              "Police: do not reveal yourself on day one for a 'village' result. Wait until you have found a mafia player, then say it clearly and tell the table who you checked.",
              "Doctor: protect whoever was most useful to the village yesterday, and vary your choice. If the police comes forward, that is your patient.",
              "Be wary of the player who agrees with everyone and suggests nobody. Having an opinion is risky for the mafia; staying vague is safe.",
              "Count before every vote. If a wrong elimination would let the mafia equal the village, only vote when you are sure enough to bet the game.",
              "A night with no death means the doctor guessed right or two mafia players disagreed. Ask yourself who the mafia would have wanted gone.",
            ],
            sv: [
              "Kom ihåg vem som röstade på vem. Maffiaspelare röstar sällan på varandra tidigt, och i ett rum är röstfördelningen som visas efter varje röstning det enda hårda bevis ni får.",
              "Polis: avslöja dig inte dag ett för ett 'bybo'-resultat. Vänta tills du hittat en maffiaspelare, säg det sedan tydligt och berätta vilka du har undersökt.",
              "Doktor: skydda den som var mest till nytta för byn i går och variera ditt val. Kliver polisen fram är det din patient.",
              "Var misstänksam mot den som håller med alla och inte föreslår någon. Att ha en åsikt är riskabelt för maffian; att vara luddig är tryggt.",
              "Räkna före varje röstning. Om en felaktig utröstning gör maffian lika många som byn ska ni bara rösta när ni är säkra nog att satsa hela spelet.",
              "En natt utan dödsfall betyder att doktorn gissade rätt eller att två maffiaspelare inte kom överens. Fundera på vem maffian helst hade velat bli av med.",
            ],
          },
        },
        {
          kind: "p",
          text: { en: "For the mafia:", sv: "För maffian:" },
        },
        {
          kind: "list",
          items: {
            en: [
              "Talk about as much as you normally do. Going quiet the moment you draw mafia is the most common tell there is.",
              "Remove the players who organise the village: the one who keeps track of votes, or anyone you suspect is the police.",
              "With two mafia, decide your target fast and confirm the same name. A split means a wasted night.",
              "Do not always defend your partner. Voting against them once, when they are going out anyway, buys you a lot of trust.",
              "Have a reason ready for every vote you cast. 'I just had a feeling' works once.",
              "If the police accuses you, claim to be the police yourself and name a result. The village then has to choose between two stories.",
            ],
            sv: [
              "Prata ungefär lika mycket som du brukar. Att tystna i samma stund som man blir maffia är det vanligaste avslöjandet som finns.",
              "Ta bort dem som organiserar byn: den som håller koll på rösterna, eller den du misstänker är polisen.",
              "Är ni två, bestäm offer snabbt och bekräfta samma namn. Olika val betyder en bortkastad natt.",
              "Försvara inte alltid din partner. Att rösta mot hen en gång, när hen ändå är på väg ut, köper dig mycket förtroende.",
              "Ha ett skäl redo för varje röst du lägger. 'Jag hade bara en känsla' funkar en gång.",
              "Om polisen pekar ut dig, påstå att du själv är polisen och nämn ett resultat. Då måste byn välja mellan två berättelser.",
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
            en: "The roles and phases are fixed in the game, but plenty can be decided at the table.",
            sv: "Rollerna och faserna ligger fast i spelet, men mycket går att bestämma runt bordet.",
          },
        },
        {
          kind: "list",
          items: {
            en: [
              "Silent dead: eliminated players may watch but not speak, gesture or sigh meaningfully.",
              "Last words: whoever is voted out gets ten seconds to say whatever they want before going quiet.",
              "Defence speech: before the vote, the two most accused players get thirty seconds each without interruption.",
              "No role claims on day one: nobody may say what they are until the second day. It protects the police and makes the first vote pure gut feeling.",
              "Eyes closed: when you play on one phone, everyone except the player holding it closes their eyes during the night.",
              "Short days: agree to vote after two minutes instead of five when you are few, to keep the pace up.",
            ],
            sv: [
              "Tysta döda: eliminerade spelare får titta men inte prata, gestikulera eller sucka menande.",
              "Sista ord: den som röstas ut får tio sekunder att säga vad hen vill innan det blir tyst.",
              "Försvarstal: före röstningen får de två mest anklagade trettio sekunder var utan att bli avbrutna.",
              "Inga rollpåståenden dag ett: ingen får säga vad hen är förrän andra dagen. Det skyddar polisen och gör första röstningen till ren magkänsla.",
              "Blunda: när ni spelar på en telefon blundar alla utom den som håller i mobilen under natten.",
              "Korta dagar: kom överens om att rösta efter två minuter i stället för fem när ni är få, så hålls tempot uppe.",
            ],
          },
        },
      ],
    },
  ],
  faq: [
    {
      q: { en: "How many players do you need for Mafia?", sv: "Hur många behöver man vara för att spela Mafia?" },
      a: {
        en: "Picklo starts a game with as few as 4 players and allows up to 20. With 4 to 6 players there is one mafia player; from 7 there are two. Most groups find 6 to 10 the sweet spot.",
        sv: "På Picklo går det att starta med 4 spelare och vara upp till 20. Med 4 till 6 spelare är det en maffiaspelare; från 7 är det två. De flesta tycker att 6 till 10 är lagom.",
      },
    },
    {
      q: { en: "Do we need a narrator?", sv: "Behöver vi en spelledare?" },
      a: {
        en: "No. Roles, night actions, the morning announcement and the vote count are all handled by the game, so the person who would normally narrate can play.",
        sv: "Nej. Roller, nattens handlingar, morgonens besked och rösträkningen sköts av spelet, så den som annars hade varit spelledare får vara med.",
      },
    },
    {
      q: { en: "Can we play Mafia on one phone?", sv: "Kan vi spela Mafia på en enda telefon?" },
      a: {
        en: "Yes. Choose 'Play on one phone', add the names and pass the phone around for the roles and for each night. Day votes are done by pointing.",
        sv: "Ja. Välj 'Spela på en telefon', lägg in namnen och skicka runt mobilen för rollerna och för varje natt. Dagröstningen gör ni genom att peka.",
      },
    },
    {
      q: { en: "Is it free, and do we need accounts?", sv: "Är det gratis, och behöver vi konton?" },
      a: {
        en: "It is free and runs in the browser. Nobody needs an account or an app; joining a room takes a name and the room code.",
        sv: "Det är gratis och körs i webbläsaren. Ingen behöver konto eller app; för att gå med i ett rum räcker ett namn och rumskoden.",
      },
    },
    {
      q: { en: "How long does a game of Mafia take?", sv: "Hur lång tid tar ett parti Mafia?" },
      a: {
        en: "Around 10 to 15 minutes with five or six players and 20 to 40 minutes with a large group. The length mostly depends on how much of each five-minute discussion you use.",
        sv: "Runt 10 till 15 minuter med fem–sex spelare och 20 till 40 minuter med ett stort gäng. Längden beror mest på hur mycket av varje femminutersdiskussion ni använder.",
      },
    },
    {
      q: { en: "What happens if the day vote is tied?", sv: "Vad händer om dagröstningen blir lika?" },
      a: {
        en: "Nobody is eliminated and the game moves on to the next night. A tie is usually good news for the mafia, who get another kill without losing anyone.",
        sv: "Ingen elimineras och spelet går vidare till nästa natt. Lika är oftast goda nyheter för maffian, som får ett mord till utan att förlora någon.",
      },
    },
  ],
};
