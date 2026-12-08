export interface EnigmaLesson {
  title: string;
  subtitle: string;
  entry: string;
  meta: string;
  contents: string;
  goalsTitle: string;
  goals: string[];
  headings: {
    history: string;
    signal: string;
    settings: string;
    mathematics: string;
    stepping: string;
    practice: string;
    sources: string;
  };
  history: { date: string; title: string; body: string; refs: number[] }[];
  signal: string[];
  diagramTitle: string;
  diagramCaption: string;
  workedExample: string;
  signalLabels: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  forward: string;
  backward: string;
  m4: string;
  settingsIntro: string;
  settingHeaders: [string, string, string];
  settings: [string, string, string][];
  mathematics: string[];
  formulaCaption: string;
  rotorFormula: string;
  stepping: string[];
  orderNote: string;
  timelineTitle: string;
  timelineHeaders: [string, string, string];
  timelineReasons: [string, string, string, string];
  odometer: string;
  algorithmTitle: string;
  algorithmCaption: string;
  decisionLabels: [string, string, string, string];
  pitfallsTitle: string;
  pitfalls: string[];
  practiceIntro: string;
  exercises: { question: string; answer: string }[];
  reveal: string;
  sourcesIntro: string;
  rights: string;
}
