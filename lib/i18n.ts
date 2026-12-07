import type { Level, QuestionType } from "@/lib/content";
import type { Lang } from "@/lib/lang";

// Textes de l'interface. Les questions, elles, sont dans data/questions.json.
// En français : espace insécable ( ) avant « : » et « % », fine insécable ( ) avant « ; ? ! ».

export type Strings = {
  title: string;
  tagline: string;
  languageLabel: string;
  moreInfo: string;
  progressLabel: string;
  answered: string;
  accuracy: string;
  mastered: string;
  masteredHint: string;
  pct: (n: number) => string;
  theme: string;
  mixedLabel: string;
  mixedDescription: string;
  questionCount: (n: number) => string;
  level: string;
  levelHintLabel: string;
  allLevels: string;
  allLevelsHint: string;
  levels: Record<Level, string>;
  levelHints: Record<Level, string>;
  types: Record<QuestionType, string>;
  start: (n: number) => string;
  noQuestions: string;
  reviewMistakes: (n: number) => string;
  reviewHintLabel: string;
  reviewHint: string;
  changeTheme: string;
  reset: string;
  resetConfirm: string;
  quit: string;
  quitHint: string;
  gameProgress: string;
  reviewBadge: string;
  scoreHint: string;
  streak: (n: number) => string;
  streakHint: string;
  correct: string;
  notQuite: string;
  term: (term: string) => string;
  principleLabel: string;
  exampleLabel: string;
  pitfallLabel: string;
  practiceLabel: string;
  fullExplanation: string;
  nextQuestion: string;
  seeResults: string;
  gameComplete: string;
  reviewComplete: string;
  pctCorrect: (n: number) => string;
  bestStreakIn: (n: number) => string;
  newBest: string;
  playAgain: string;
  changeSelection: string;
  toRemember: (n: number) => string;
  yourAnswer: string;
  correctAnswer: string;
  verdict: (pct: number) => string;
  tabsLabel: string;
  tabPlay: string;
  tabLearn: string;
  tabAbout: string;
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    donate: string;
  };
  learnTitle: string;
  allSections: string;
  sectionOf: (n: number, total: number) => string;
  schemaLabel: string;
  figuresLabel: string;
  estimateBadge: string;
  sourceLabel: string;
  updatedOn: (date: string) => string;
  testYourself: (n: number) => string;
  guideBadge: string;
  backToSection: string;
};

const en: Strings = {
  title: "Token Quest — learn how AI really works",
  tagline: "Everything you never wanted to know about AI, but will be asked about.",
  languageLabel: "Language",
  moreInfo: "More info",
  progressLabel: "Your progress",
  answered: "Answered",
  accuracy: "Accuracy",
  mastered: "Mastered",
  masteredHint: "A question counts as mastered once you answer it correctly twice in a row.",
  pct: (n) => `${n}%`,
  theme: "Theme",
  mixedLabel: "Mixed",
  mixedDescription: "A bit of everything, weighted toward what you miss.",
  questionCount: (n) => `${n} q`,
  level: "Level",
  levelHintLabel: "About levels",
  allLevels: "All levels",
  allLevelsHint: "Questions from every level",
  levels: { basics: "Basics", practitioner: "Practitioner", expert: "Expert" },
  levelHints: {
    basics: "Core vocabulary: what things are and how they differ.",
    practitioner: "Day-to-day decisions when you build with or use AI tools.",
    expert: "Trade-offs, edge cases and failure modes.",
  },
  types: { definition: "Definition", distinction: "Distinction", scenario: "Scenario" },
  start: (n) => `Start · ${n} questions`,
  noQuestions: "No questions for this selection yet",
  reviewMistakes: (n) => `Review mistakes · ${n}`,
  reviewHintLabel: "About review",
  reviewHint:
    "Replays the questions you got wrong last time, across all themes and levels, until you get them right.",
  changeTheme: "← Change theme",
  reset: "Reset progress",
  resetConfirm: "Click again to erase all progress",
  quit: "← Quit",
  quitHint: "Back to the home screen. Answers given so far are already saved.",
  gameProgress: "Game progress",
  reviewBadge: "Review",
  scoreHint: "Correct answers in this game",
  streak: (n) => `Streak ${n}`,
  streakHint: "Correct answers in a row",
  correct: "Correct.",
  notQuite: "Not quite.",
  term: (term) => `Term: ${term}`,
  principleLabel: "The principle",
  exampleLabel: "Example",
  pitfallLabel: "The trap",
  practiceLabel: "In your practice",
  fullExplanation: "Show the full explanation",
  nextQuestion: "Next question",
  seeResults: "See results",
  gameComplete: "Game complete",
  reviewComplete: "Review complete",
  pctCorrect: (n) => `${n}% correct`,
  bestStreakIn: (n) => `Best streak ${n}`,
  newBest: "New personal best for this selection",
  playAgain: "Play again",
  changeSelection: "Change theme or level",
  toRemember: (n) => `What to remember · ${n}`,
  yourAnswer: "Your answer: ",
  correctAnswer: "Correct answer: ",
  verdict: (pct) => {
    if (pct === 100) return "Flawless run.";
    if (pct >= 80) return "Sharp — expert territory.";
    if (pct >= 60) return "Solid. A few gaps to close.";
    if (pct >= 40) return "Getting there. Read the explanations below.";
    return "Good start. The review below is where the learning happens.";
  },
  tabsLabel: "Sections of the game",
  tabPlay: "Play",
  tabLearn: "Learn",
  tabAbout: "About",
  about: {
    title: "It's free.",
    subtitle: "Well, free... Almost.",
    paragraphs: [
      "This little quiz is completely free: no ads, no account, no tracking. It runs on my existing stack, so it costs me nothing either. I designed it on a rainy Sunday, to lower the tension of those left behind by AI (we all are at some level, given how fast things are moving).",
      "If you think \"it's fun and interesting\", mission accomplished. If you think \"this guy made a red button called Bullshit Button\", mission also accomplished.",
      "If you now think you're armed for your next walking dinner, and you've understood that \"token\" is not a movie with Liam Neeson, then you can consider making a small donation to KickCancer, which funds research into cancers in children.",
      "Have a nice day!",
    ],
    donate: "Give to KickCancer",
  },
  learnTitle: "Understand AI",
  allSections: "All sections",
  sectionOf: (n, total) => `Section ${n} of ${total}`,
  schemaLabel: "Diagram",
  figuresLabel: "The figures",
  estimateBadge: "Estimate",
  sourceLabel: "Source:",
  updatedOn: (date) => `Figures checked on ${date}.`,
  testYourself: (n) => `Test yourself · ${n} questions`,
  guideBadge: "Learn",
  backToSection: "Back to the section",
};

const fr: Strings = {
  title: "Token Quest — comprendre vraiment l'IA",
  tagline: "Tout ce que tu n'as jamais voulu savoir sur l'IA, mais qu'on te demande de savoir.",
  languageLabel: "Langue",
  moreInfo: "Plus d'infos",
  progressLabel: "Ta progression",
  answered: "Réponses",
  accuracy: "Réussite",
  mastered: "Maîtrisées",
  masteredHint: "Une question est maîtrisée dès que tu y réponds correctement deux fois de suite.",
  pct: (n) => `${n} %`,
  theme: "Thème",
  mixedLabel: "Mélange",
  mixedDescription: "Un peu de tout, en insistant sur ce que tu rates.",
  questionCount: (n) => `${n} q`,
  level: "Niveau",
  levelHintLabel: "À propos des niveaux",
  allLevels: "Tous niveaux",
  allLevelsHint: "Des questions de tous les niveaux",
  levels: { basics: "Bases", practitioner: "Pratique", expert: "Expert" },
  levelHints: {
    basics: "Le vocabulaire de base : ce que sont les choses et ce qui les distingue.",
    practitioner: "Les décisions du quotidien quand tu construis ou utilises des outils d'IA.",
    expert: "Compromis, cas limites et modes de défaillance.",
  },
  types: { definition: "Définition", distinction: "Distinction", scenario: "Mise en situation" },
  start: (n) => `Commencer · ${n} questions`,
  noQuestions: "Pas encore de questions pour cette sélection",
  reviewMistakes: (n) => `Revoir mes erreurs · ${n}`,
  reviewHintLabel: "À propos de la révision",
  reviewHint:
    "Rejoue les questions ratées à la dernière tentative, tous thèmes et niveaux confondus, jusqu'à ce que tu les réussisses.",
  changeTheme: "← Changer de thème",
  reset: "Effacer la progression",
  resetConfirm: "Clique encore pour tout effacer",
  quit: "← Quitter",
  quitHint: "Retour à l'accueil. Les réponses déjà données sont enregistrées.",
  gameProgress: "Progression de la partie",
  reviewBadge: "Révision",
  scoreHint: "Bonnes réponses dans cette partie",
  streak: (n) => `Série ${n}`,
  streakHint: "Bonnes réponses d'affilée",
  correct: "Exact.",
  notQuite: "Pas tout à fait.",
  term: (term) => `Terme : ${term}`,
  principleLabel: "Le principe",
  exampleLabel: "Exemple",
  pitfallLabel: "Le piège",
  practiceLabel: "Dans ta pratique",
  fullExplanation: "Revoir l'explication complète",
  nextQuestion: "Question suivante",
  seeResults: "Voir les résultats",
  gameComplete: "Partie terminée",
  reviewComplete: "Révision terminée",
  pctCorrect: (n) => `${n} % de bonnes réponses`,
  bestStreakIn: (n) => `Meilleure série ${n}`,
  newBest: "Nouveau record pour cette sélection",
  playAgain: "Rejouer",
  changeSelection: "Changer de thème ou de niveau",
  toRemember: (n) => `À retenir · ${n}`,
  yourAnswer: "Ta réponse : ",
  correctAnswer: "Bonne réponse : ",
  verdict: (pct) => {
    if (pct === 100) return "Sans faute.";
    if (pct >= 80) return "Affûté : niveau expert.";
    if (pct >= 60) return "Solide. Quelques lacunes à combler.";
    if (pct >= 40) return "Ça vient. Lis les explications ci-dessous.";
    return "Bon début. C'est en relisant tes erreurs ci-dessous que tu progresses.";
  },
  tabsLabel: "Rubriques du jeu",
  tabPlay: "Jouer",
  tabLearn: "Comprendre",
  tabAbout: "À propos",
  about: {
    title: "C'est gratuit.",
    subtitle: "Enfin, gratuit... Presque.",
    paragraphs: [
      "Ce petit quiz est totalement gratuit : pas de pub, pas de compte, pas de suivi. Il tourne sur ma stack existante et ne me coûte donc rien non plus. Je l'ai conçu un dimanche de pluie, pour faire baisser la tension des largués de l'IA (on l'est tous à un certain niveau, au train où évoluent les choses).",
      "Si tu te dis « c'est ludique et intéressant », la mission est remplie. Si tu te dis « ce type a pondu un bouton rouge qui s'appelle Bullshit Button », la mission est remplie aussi.",
      "Si tu penses maintenant être armé pour ton prochain walking dinner et si tu as compris que « token » ne désigne pas un film avec Liam Neeson, alors tu peux envisager de faire un petit don à KickCancer, qui finance la recherche contre les cancers chez les enfants.",
      "Have a nice day!",
    ],
    donate: "Donner à KickCancer",
  },
  learnTitle: "Comprendre l'IA",
  allSections: "Toutes les sections",
  sectionOf: (n, total) => `Section ${n} sur ${total}`,
  schemaLabel: "Schéma",
  figuresLabel: "Les chiffres",
  estimateBadge: "Estimation",
  sourceLabel: "Source :",
  updatedOn: (date) => `Chiffres vérifiés le ${date}.`,
  testYourself: (n) => `Teste-toi · ${n} questions`,
  guideBadge: "Comprendre",
  backToSection: "Revenir à la section",
};

const nl: Strings = {
  title: "Token Quest — begrijp echt hoe AI werkt",
  tagline: "Alles wat je nooit over AI wilde weten, maar wat men van je verwacht dat je weet.",
  languageLabel: "Taal",
  moreInfo: "Meer info",
  progressLabel: "Jouw voortgang",
  answered: "Beantwoord",
  accuracy: "Juist",
  mastered: "Onder de knie",
  masteredHint: "Een vraag is onder de knie zodra je ze twee keer na elkaar correct beantwoordt.",
  pct: (n) => `${n}%`,
  theme: "Thema",
  mixedLabel: "Mix",
  mixedDescription: "Een beetje van alles, met nadruk op wat je mist.",
  questionCount: (n) => `${n} v`,
  level: "Niveau",
  levelHintLabel: "Over de niveaus",
  allLevels: "Alle niveaus",
  allLevelsHint: "Vragen van alle niveaus",
  levels: { basics: "Basis", practitioner: "Praktijk", expert: "Expert" },
  levelHints: {
    basics: "Basisvocabulaire: wat dingen zijn en waarin ze verschillen.",
    practitioner: "Dagelijkse keuzes wanneer je met AI-tools bouwt of ze gebruikt.",
    expert: "Afwegingen, randgevallen en manieren waarop het misloopt.",
  },
  types: { definition: "Definitie", distinction: "Onderscheid", scenario: "Scenario" },
  start: (n) => `Beginnen · ${n} vragen`,
  noQuestions: "Nog geen vragen voor deze selectie",
  reviewMistakes: (n) => `Mijn fouten herbekijken · ${n}`,
  reviewHintLabel: "Over de herziening",
  reviewHint:
    "Speelt de vragen opnieuw die je de vorige keer fout had, over alle thema's en niveaus heen, tot je ze juist hebt.",
  changeTheme: "← Ander thema kiezen",
  reset: "Voortgang wissen",
  resetConfirm: "Klik nog eens om alles te wissen",
  quit: "← Stoppen",
  quitHint: "Terug naar het beginscherm. De tot nu toe gegeven antwoorden zijn al bewaard.",
  gameProgress: "Voortgang van het spel",
  reviewBadge: "Herziening",
  scoreHint: "Juiste antwoorden in dit spel",
  streak: (n) => `Reeks ${n}`,
  streakHint: "Juiste antwoorden na elkaar",
  correct: "Juist.",
  notQuite: "Niet helemaal.",
  term: (term) => `Begrip: ${term}`,
  principleLabel: "Het principe",
  exampleLabel: "Voorbeeld",
  pitfallLabel: "De valkuil",
  practiceLabel: "In jouw praktijk",
  fullExplanation: "Toon de volledige uitleg",
  nextQuestion: "Volgende vraag",
  seeResults: "Bekijk de resultaten",
  gameComplete: "Spel afgelopen",
  reviewComplete: "Herziening afgelopen",
  pctCorrect: (n) => `${n}% juist`,
  bestStreakIn: (n) => `Beste reeks ${n}`,
  newBest: "Nieuw persoonlijk record voor deze selectie",
  playAgain: "Opnieuw spelen",
  changeSelection: "Thema of niveau wijzigen",
  toRemember: (n) => `Om te onthouden · ${n}`,
  yourAnswer: "Jouw antwoord: ",
  correctAnswer: "Juist antwoord: ",
  verdict: (pct) => {
    if (pct === 100) return "Foutloos parcours.";
    if (pct >= 80) return "Scherp — expertniveau.";
    if (pct >= 60) return "Stevig. Nog een paar hiaten te dichten.";
    if (pct >= 40) return "Je komt er. Lees de uitleg hieronder.";
    return "Goede start. Het leren gebeurt in de herziening hieronder.";
  },
  tabsLabel: "Onderdelen van het spel",
  tabPlay: "Spelen",
  tabLearn: "Begrijpen",
  tabAbout: "Over",
  about: {
    title: "Het is gratis.",
    subtitle: "Nou ja, gratis... Bijna.",
    paragraphs: [
      "Deze kleine quiz is volledig gratis: geen reclame, geen account, geen tracking. Hij draait op mijn bestaande stack en kost mij dus ook niets. Ik heb hem op een regenachtige zondag bedacht, om de spanning te doen dalen bij wie de AI-trein gemist heeft (dat zijn we allemaal op een bepaald niveau, zoals alles evolueert).",
      "Als je denkt “dit is leuk en interessant”, is de missie volbracht. Als je denkt “die kerel heeft een rode knop gemaakt die Bullshit Button heet”, is de missie ook volbracht.",
      "Als je nu denkt dat je klaar bent voor je volgende walking dinner en je begrepen hebt dat “token” geen film met Liam Neeson is, dan kun je overwegen een kleine gift te doen aan KickCancer, dat onderzoek naar kanker bij kinderen financiert.",
      "Have a nice day!",
    ],
    donate: "Geef aan KickCancer",
  },
  learnTitle: "AI begrijpen",
  allSections: "Alle onderdelen",
  sectionOf: (n, total) => `Onderdeel ${n} van ${total}`,
  schemaLabel: "Schema",
  figuresLabel: "De cijfers",
  estimateBadge: "Schatting",
  sourceLabel: "Bron:",
  updatedOn: (date) => `Cijfers gecontroleerd op ${date}.`,
  testYourself: (n) => `Test jezelf · ${n} vragen`,
  guideBadge: "Begrijpen",
  backToSection: "Terug naar het onderdeel",
};

export const STRINGS: Record<Lang, Strings> = { en, fr, nl };
