// Alphabetical by code, and kept that way as languages are added: this array's order is the
// order every language list renders in — the calculator's dropdown (Header.tsx), the mobile
// profile, and the static pages' switch (src/static/LangMenu.tsx).
export const LANGS = ['de', 'en', 'es', 'it', 'pl'] as const;
export type Lang = (typeof LANGS)[number];

/** The plural forms of a counted noun. Which keys a language actually needs is a property of that
 *  language — Polish inflects three ways (1 postój / 2 postoje / 5 postojów), en/de/es/it two — so
 *  the table below fills in only the forms its own language uses. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>>;

/** "2 postoje", "5 postojów", "2 stops". `Intl.PluralRules` is what maps the count onto a form,
 *  so nothing here hand-lists language codes (repo rule: mechanism derives from LANGS). The
 *  fallbacks cover a form a table left out — e.g. the fractional counts pl categorises as
 *  "other", which no count we pass can actually be. */
export function countedNoun(count: number, forms: PluralForms, lang: Lang): string {
  const form = forms[new Intl.PluralRules(lang).select(count)] ?? forms.other ?? forms.one ?? '';
  return `${count} ${form}`;
}

export interface StringTable {
  tagline: string;
  desktop: string;
  mobile: string;
  routeCycling: string;
  routeRunning: string;
  byRoute: string;
  byTime: string;
  distance: string;
  speed: string;
  sportCycling: string;
  sportRunning: string;
  pace: string;
  hours: string;
  minutes: string;
  duration: string;
  weight: string;
  preMealCarbs: string;
  preMealMinutes: string;
  intensity: string;
  intensityHint: string;
  intensityInfoBtnLabel: string;
  low: string;
  medium: string;
  high: string;
  temp: string;
  carbsPerHour: string;
  gear: string;
  settings: string;
  profile: string;
  addGear: string;
  savedLocally: string;
  canCarry: string;
  gelPartsLabel: string;
  gearHint: string;
  settingsHint: string;
  curve: string;
  gutHint: string;
  curveHint: string;
  absorbed: string;
  gutLane: string;
  need: string;
  timeline: string;
  axisTime: string;
  gutOver: string;
  carbOverCapLabel: string;
  carbUnneededLabel: string;
  gutAt: string;
  dry: string;
  dryAt: string;
  carbMode: string;
  fluidMode: string;
  tDry: string;
  legFluid: string;
  legSweat: string;
  legCap: string;
  capNote: string;
  capNote2: string;
  capNoteFluid: string;
  tAbsorbed: string;
  tCap: string;
  tGutPeak: string;
  timelineHint: string;
  dragHint: string;
  addFuel: string;
  removeItem?: string;
  addShopStop: string;
  addFillTo: string;
  emptyLaneHint: string;
  coverage: string;
  summary: string;
  hydration: string;
  sweatLoss: string;
  planned: string;
  needSum: string;
  recipes: string;
  recipesHint: string;
  ratio: string;
  mixRatioHint: string;
  mixSugarBlendHeader: string;
  mixSugarAmountIzo: string;
  mixSugarAmountGel: string;
  mixSaltAmount: string;
  ratioLabelSugar: string;
  ratioLabelHoney: string;
  concLabel: string;
  saltLabel: string;
  citricLabel: string;
  citricSourceLabel: string;
  mixFlavorHeader: string;
  mixCitricHint: string;
  citricSourceCitric: string;
  citricSourceLemon: string;
  citricSourceLime: string;
  citricSourceLemonJuice: string;
  citricSourceLimeJuice: string;
  citricFieldLemon: string;
  citricFieldLime: string;
  citricFieldLemonJuice: string;
  citricFieldLimeJuice: string;
  gelConcLabel: string;
  per100: string;
  per100Ml: string;
  per100Fruit: string;
  mixIzo: string;
  mixGel: string;
  target: string;
  mobileNotesTitle: string;
  tCarbs: string;
  tTarget: string;
  tGap: string;
  tKcal: string;
  tDrink: string;
  tSolid: string;
  tRefills: string;
  tPortions: string;
  tabPlan: string;
  tabGear: string;
  tabFood: string;
  tabMe: string;
  ok: string;
  low2: string;
  over: string;
  dip: string;
  hydOk: string;
  hydLow: string;
  gpx: string;
  gpxNone: string;
  gpxOn: string;
  gpxOff: string;
  gpxPick: string;
  gpxBad: string;
  shot: string;
  sipped: string;
  water: string;
  izo: string;
  gel: string;
  fill: string;
  refills: string;
  addFill: string;
  noRoom: string;
  foodLane: string;
  foodLaneSub: string;
  addFoodHint: string;
  portions: string;
  malto: string;
  fructose: string;
  salt: string;
  citric: string;
  waterFill: string;
  carbsIn: string;
  perPortion: string;
  refillAt: string;
  langName: string;
  langShort: string;
  itemsSuffix: string;
  newVessel: string;
  viewLabel: string;
  viewAuto: string;
  autoDetected: string;
  themeToggleLabel: string;
  themeLabel: string;
  themeAuto: string;
  themeLight: string;
  themeDark: string;
  viewModeConfirmTitle: string;
  viewModeConfirmBody: string;
  viewModeConfirmCancel: string;
  viewModeConfirmConfirm: string;
  mixSection: string;
  editInSettings: string;
  ratioCustom: string;
  resetDefaults: string;
  foodSection: string;
  addFoodItem: string;
  newFood: string;
  fName: string;
  fCarbs: string;
  fMl: string;
  fCont: string;
  fNeedsStop: string;
  fContHeader: string;
  foodSectionHint: string;
  foodContHint: string;
  mixHintPre: string;
  mixHintLink1: string;
  mixHintMid1: string;
  mixHintLink2: string;
  mixHintMid2: string;
  mixHintLink3: string;
  mixHintMid3: string;
  mixHintLink4: string;
  mixHintPost: string;
  notes: { title: string; body: string }[];
  ftAboutBody: string;
  ftSources2: string;
  ftPrivacy: string;
  ftLegal: string;
  ftLegalBody: string;
  ftLinks: string;
  ftFaq: string;
  ftIssues: string;
  ftRepo: string;
  ftSupport: string;
  ftSponsor: string;
  ftContact: string;
  ftCopyright: string;
  tourRouteTitle: string;
  tourRouteBody: string;
  tourRouteBodyMobile: string;
  tourChartTitle: string;
  tourChartBody: string;
  tourChartBodyMobile: string;
  tourFillTitle: string;
  tourFillBody: string;
  tourFillBodyMobile: string;
  tourAutoplanTitle: string;
  tourAutoplanBody: string;
  tourAutoplanBodyMobile: string;
  tourRecipesTitle: string;
  tourRecipesBody: string;
  tourRecipesBodyMobile: string;
  tourNext: string;
  tourBack: string;
  tourSkip: string;
  tourStepLabel: string;
  tourReplayButton: string;
  tourConfirmTitle: string;
  tourConfirmBody: string;
  tourConfirmCancel: string;
  tourConfirmStart: string;
  tourRestore: string;
  tourKeepSample: string;
  sampleBarText: string;
  distanceH1: string;
  distanceSummary: string;
  distanceBody1: string;
  distanceBody2: string;
  distanceBody3: string;
  distanceStartTour: string;
  distanceToPlanner: string;
  sampleBarKeep: string;
  setupTitle: string;
  setupIntro: string;
  setupWeightTitle: string;
  setupWeightWhere: string;
  setupWeightWhereMobile: string;
  setupGearTitle: string;
  setupGearHint: string;
  setupGearWhere: string;
  setupAddBottle: string;
  setupAddFlask: string;
  setupAddBladder: string;
  setupBottleName: string;
  setupFlaskName: string;
  setupBladderName: string;
  setupFoodTitle: string;
  setupFoodHint: string;
  setupFoodWhere: string;
  setupOwnFoodPlaceholder: string;
  setupOwnFoodAdd: string;
  setupSkip: string;
  setupSave: string;
  setupMenuItem: string;
  hintRoute: string;
  hintRouteMobile: string;
  hintAutoplan: string;
  hintChart: string;
  hintChartMobile: string;
  hintClose: string;
  tabMix: string;
  editRoutePrefix: string;
  narrationRate: string;
  narrationFluid: string;
  narrationProfile: string;
  scrubHint: string;
  legendGpx: string;
  chartHelpBtnLabel: string;
  chartHelpTitle: string;
  chartHelpFullTour: string;
  chartHelpEditTitle: string;
  chartHelpAddFillBody: string;
  chartHelpAddFillBodyMobile: string;
  chartHelpAddStopBody: string;
  chartHelpAddStopBodyMobile: string;
  chartHelpScrubNote: string;
  chartHelpAxisNote: string;
  chartHelpAbsorbedBody: string;
  chartHelpNeedBody: string;
  chartHelpCapBody: string;
  chartHelpGutBody: string;
  chartHelpDeficitLabel: string;
  chartHelpDeficitBody: string;
  chartHelpFluidAbsorbedBody: string;
  chartHelpFluidCapBody: string;
  chartHelpSweatBody: string;
  foodSection2: string;
  gearHintMobile: string;
  mixHintMobile: string;
  absCapNoteMobile: string;
  gelPartsStepper: string;
  foodStepwise: string;
  foodNeedsStop: string;
  foodAddProduct: string;
  meWeight: string;
  meApp: string;
  meLanguage: string;
  meView: string;
  mixSheetTitle: string;
  mixSheetSubtitle: string;
  mixSheetEmpty: string;
  mixRowSugar: string;
  mixRowMalto: string;
  mixRowFructose: string;
  mixRowSalt: string;
  mixRowCitric: string;
  mixRowWater: string;
  routeSheetTitleCycling: string;
  routeSheetTitleRunning: string;
  routeSheetPreStart: string;
  routeSheetIntensity: string;
  routeSheetTemp: string;
  routeSheetGpxSection: string;
  routeSheetGpxNote: string;
  routeSheetLoadFile: string;
  routeSheetDone: string;
  shopSheetTitle: string;
  shopSheetKm: string;
  shopSheetName: string;
  shopSheetAdd: string;
  shopDefaultName: string;
  combineFillCheckbox: string;
  combineSectionTitle: string;
  combineSectionHint: string;
  combineBottles: string;
  combineNote: string;
  combineMixedLabel: string;
  combinePourLabel: string;
  combineCrossTypeConfirmTitle: string;
  combineCrossTypeConfirmBody: string;
  combineCrossTypeConfirmCancel: string;
  gelLockedNote: string;
  unlockGelButton: string;
  combineCrossTypeConfirmConfirm: string;
  bidonComposition: string;
  perFillGrams: string;
  addLandmark: string;
  noGap: string;
  noRoomHint: string;
  /** The stepper labels on a phone plan card; the mobile tour quotes From and To. */
  stepFrom: string;
  stepTo: string;
  stepAt: string;
  stepPortion: string;
  rateInSegmentSuffix: string;
  eatenOnceLabel: string;
  carbCardTitle: string;
  inPlanSuffix: string;
  planDataSection: string;
  planDataHint: string;
  exportPlanButton: string;
  importPlanButton: string;
  importPlanConfirmTitle: string;
  importPlanConfirmBody: string;
  importPlanConfirmCancel: string;
  importPlanConfirmConfirm: string;
  importPlanError: string;
  importPlanSuccess: string;
  sharedPlanConfirmTitle: string;
  sharedPlanConfirmBody: string;
  sharedPlanConfirmCancel: string;
  sharedPlanConfirmConfirm: string;
  sharePlanButton: string;
  sharePanelTitle: string;
  shareIncludeWeight: string;
  shareCopyLink: string;
  shareCopyText: string;
  shareCopyImage: string;
  shareDownloadPng: string;
  shareCopied: string;
  shareCopyError: string;
  /** Copying the PNG failed or the browser has no image clipboard — points at the download button. */
  shareCopyImageError: string;
  shareDownloadError: string;
  /** Shown in place of the QR preview when the plan's link is past `QR_MAX_BYTES`. */
  shareQrTooLarge: string;
  /** The middle word of a downloaded PNG's file name. Filename-safe by rule: lowercase ASCII,
   *  no spaces, no diacritics — so a German or Italian word is transliterated, not accented. */
  shareFileBadge: string;
  shareFileQr: string;
  shareFileChart: string;
  shareFormatLink: string;
  shareFormatLinkHint: string;
  shareFormatText: string;
  shareFormatTextHint: string;
  shareFormatBadge: string;
  shareFormatBadgeHint: string;
  shareFormatQr: string;
  shareFormatQrHint: string;
  shareFormatChart: string;
  shareFormatChartHint: string;
  shareBlurbTemplate: string;
  shareStatDistance: string;
  shareStatDuration: string;
  shareStatCarbs: string;
  shareStatHydration: string;
  shareStatVessels: string;
  shareStatStops: string;
  /** Legend of the curve drawn on the badge and chart PNGs: bare nouns, no units — the plot
   *  carries no numbers at all, every figure lives in the stat rows and the caption. */
  shareLegendCarbs: string;
  shareLegendWater: string;
  /** Inflected by `countedNoun` for the blurb's stop count. */
  shareStopsPlural: PluralForms;
  shareNextFormat: string;
  sharePrevFormat: string;
  exportPlanError: string;
  clearPlanButton: string;
  undoButton: string;
  redoButton: string;
  moreMenuButton: string;
  planMenuButton: string;
  printPlanButton: string;
  printStripBottles: string;
  printStripFood: string;
  printStripStops: string;
  printCutHint: string;
  clearPlanConfirmTitle: string;
  clearPlanConfirmBody: string;
  clearPlanConfirmCancel: string;
  clearPlanConfirmConfirm: string;
  recoveryLabel: string;
  recoveryHint: string;
  carbRateHint: string;
  waterBalanceHint: string;
  waterBalanceHintLink: string;
  waterBalanceAria: string;
  waterBalanceLabel: string;
  autoplanButton: string;
  autoplanPreflightTitle: string;
  autoplanPreflightReplaceNote: string;
  autoplanPreflightConfirm: string;
  autoplanRouteTitle: string;
  autoplanElevationLabel: string;
  /** Preflight weight is read-only; this says where the rider edits it. */
  autoplanWeightHintDesktop: string;
  autoplanWeightHintMobile: string;
  autoplanStopsTitle: string;
  /** Stops section when the rider has placed none: may the plan add any? */
  autoplanStopsTitleNone: string;
  autoplanStopsAllow: string;
  autoplanStopsAllowHint: string;
  autoplanStopsNone: string;
  autoplanStopsNoneHint: string;
  autoplanStopsKeepAndAdd: string;
  autoplanStopsKeepAndAddHint: string;
  autoplanStopsKeepOnly: string;
  autoplanStopsKeepOnlyHint: string;
  autoplanStopsClear: string;
  autoplanStopsClearHint: string;
  autoplanGearTitle: string;
  autoplanGearHint: string;
  autoplanGearEditLink: string;
  autoplanFoodEditLink: string;
  autoplanFoodTitle: string;
  autoplanDialogHint: string;
  autoplanDialogCountLabel: string;
  /** Tooltip on the pin before the count of a product marked "at a stop". */
  autoplanDialogNeedsStop: string;
  autoplanDialogCancel: string;
  autoplanShortRideNote: string;
  autoplanNeedsDuration: string;
  autoplanAppliedNote: string;
  autoplanAppliedDismiss: string;
  autoplanThinkingTitle: string;
  autoplanThinkingCancel: string;
  autoplanThinkingShared: string[];
  autoplanThinkingCycling: string[];
  autoplanThinkingRunning: string[];
}

export const STR: Record<Lang, StringTable> = {
  pl: {
    tagline: 'planer węglowodanów i nawodnienia',
    desktop: 'Komputer',
    mobile: 'Telefon',
    routeCycling: 'Trasa rowerowa',
    routeRunning: 'Trasa biegowa',
    byRoute: 'Dystans + tempo',
    byTime: 'Czas',
    distance: 'Dystans',
    speed: 'Śr. prędkość',
    sportCycling: 'Rower',
    sportRunning: 'Bieg',
    pace: 'Tempo (min/km)',
    hours: 'Godziny',
    minutes: 'Minuty',
    duration: 'Czas trwania',
    weight: 'Waga',
    preMealCarbs: 'Węgle przed startem',
    preMealMinutes: 'Czas od zjedzenia do startu',
    intensity: 'Intensywność',
    intensityHint:
      'Niska = swobodnie rozmawiasz pełnymi zdaniami. Średnia = rozmawiasz, ale pojedynczymi zdaniami. Wysoka = ledwo mówisz, bo skupiasz się na oddechu. Od tego zależy, ile węglowodanów na godzinę zaplanuje Carb Fueling, a Wysoka dodatkowo obniża limit wchłaniania.',
    intensityInfoBtnLabel: 'Wyjaśnij intensywność',
    low: 'Niska',
    medium: 'Średnia',
    high: 'Wysoka',
    temp: 'Temperatura',
    carbsPerHour: 'Zapotrzebowanie',
    gear: 'Mój sprzęt',
    settings: 'Ustawienia',
    profile: 'Profil',
    addGear: 'Dodaj bidon',
    savedLocally: 'Zapisane lokalnie',
    canCarry: 'Może zawierać:',
    gelPartsLabel: 'porcje',
    gearHint:
      'Nazwa, pojemność i to, co dany bidon może wozić. Żel dzieli się na tyle porcji, ile tu ustawisz.',
    settingsHint:
      'Wszystko zapisuje się w tej przeglądarce (localStorage) — bez konta, bez backendu.',
    curve: 'Planowanie',
    gutHint:
      'To Twój żołądek: górny pasek pokazuje, co w nim zalega i jak szybko się trawi, aż do górnego limitu pojemności.',
    curveHint:
      'Gruba ciągła linia to tempo, w jakim wchłaniasz węglowodany. Rdzawe pola to godziny, w których wchłaniasz mniej, niż potrzebujesz.',
    absorbed: 'Wchłonięte',
    gutLane: 'W żołądku',
    need: 'Zapotrzebowanie',
    timeline: 'Rozkład',
    axisTime: 'godziny',
    gutOver: 'Za dużo naraz — ',
    carbOverCapLabel: 'ponad limit wchłaniania',
    carbUnneededLabel: 'wysiłek krótszy niż 1 h',
    gutAt: ' g zalega w żołądku ok. ',
    dry: 'Dziura w tankowaniu: ',
    dryAt: ' bez cukru, ok. ',
    carbMode: 'Węglowodany (g/h)',
    fluidMode: 'Nawodnienie (ml/h)',
    tDry: 'Najdłuższa dziura',
    legFluid: 'Płyny',
    legSweat: 'Pot',
    legCap: 'Limit wchłaniania',
    capNote: 'Limit wchłaniania: ',
    capNote2:
      ' — tyle maksymalnie na godzinę wchłonie jelito, obojętnie ile zjesz; nadwyżka nie znika, tylko czeka w żołądku. Limit rośnie, gdy mieszasz glukozę z fruktozą, bo mają osobne drogi wchłaniania (glukoza ok. 60 g/h, fruktoza dokłada do tego ok. 30 g/h), dlatego liczę go z Twojej proporcji maltodekstryna:fruktoza (Jeukendrup, przegląd 2010–2014).',
    capNoteFluid:
      'Limit wchłaniania: ok. 900 ml/h — tyle żołądek średnio oddaje do jelita w wysiłku (przerywana linia); u konkretnej osoby to realnie ±kilkaset ml, zależnie od intensywności i wytrenowania jelita. Powyżej tego tempa linia robi się coraz bardziej żółta, potem pomarańczowa i czerwona — to sygnał rosnącego ryzyka zalegania i dyskomfortu, nie twardy limit. Do sumy nawodnienia i tak liczy się tylko tyle, ile żołądek zdążył przepuścić, zanim trasa się skończyła.',
    tAbsorbed: 'Wchłonięte',
    tCap: 'Limit wchłaniania',
    tGutPeak: 'Max w żołądku',
    timelineHint:
      'Podgląd: pozycję, zakres i zawartość każdej dolewki ustawiasz na wykresie powyżej.',
    dragHint:
      'Paski nie nachodzą na siebie — w ciasnej luce przeciągany pasek się skraca. Kreski porcji żelu przesuwasz osobno.',
    addFuel: 'Dodaj jedzenie:',
    removeItem: 'Usuń',
    addShopStop: 'Dodaj sklep',
    addFillTo: 'Dodaj dolewkę do ',
    emptyLaneHint: 'Kliknij +, żeby dodać dolewkę',
    coverage: 'Pokrycie zapotrzebowania',
    summary: 'Podsumowanie',
    hydration: 'Nawodnienie',
    sweatLoss: 'Utrata',
    planned: 'Plan',
    needSum: 'Zapotrzebowanie',
    recipes: 'Skład bidonów',
    recipesHint: 'Gramy do odmierzenia na każde napełnienie, osobno na bidon, flask czy słoiczek.',
    ratio: 'Maltodekstryna : Fruktoza',
    mixRatioHint:
      'Maltodekstryna i fruktoza wchłaniają się w jelicie dwoma osobnymi drogami. Łącząc je, przyswajasz więcej węglowodanów w ciągu godziny niż z samej maltodekstryny. Preset „Izo” to proporcja 2:1, ale podobny efekt daje zwykły cukier (naturalnie ok. 1:1 glukozy do fruktozy) albo miód (ok. 0,8:1) — to gotowe, naturalne odpowiedniki tej samej mieszanki. Przy dobrze wytrenowanym jelicie sprawdza się też mieszanka 1,2:1.',
    mixSugarBlendHeader: 'Mieszanka cukrów — stosunek Maltodekstryny do Fruktozy',
    mixSugarAmountIzo: 'Ile cukru (łącznie) ma być w napoju',
    mixSugarAmountGel: 'Ile cukru (łącznie) ma być w żelu',
    mixSaltAmount: 'Uzupełnienie soli mineralnych: sól',
    ratioLabelSugar: 'Cukier',
    ratioLabelHoney: 'Miód',
    concLabel: 'cukry',
    saltLabel: 'sól',
    citricLabel: 'kwasek',
    citricSourceLabel: 'Kwasek',
    mixFlavorHeader: 'Dodatek smakowy redukujący słodki smak',
    mixCitricHint: 'Kwasek to tylko smak: nie wpływa na tempo wchłaniania węglowodanów.',
    citricSourceCitric: 'Kwasek cytrynowy',
    citricSourceLemon: 'Cytryna',
    citricSourceLime: 'Limonka',
    citricSourceLemonJuice: 'Sok z cytryny',
    citricSourceLimeJuice: 'Sok z limonki',
    citricFieldLemon: 'Świeża cytryna',
    citricFieldLime: 'Świeża limonka',
    citricFieldLemonJuice: 'Sok z cytryny w butelce',
    citricFieldLimeJuice: 'Sok z limonki w butelce',
    gelConcLabel: 'cukry',
    per100: 'g/100 ml',
    per100Ml: 'ml/100 ml',
    per100Fruit: '%/100 ml',
    mixIzo: 'Napój',
    mixGel: 'Żel',
    target: 'Cel',
    mobileNotesTitle: 'Zasady wersji mobilnej',
    tCarbs: 'Cukry łącznie',
    tTarget: 'Cel',
    tGap: 'Różnica',
    tKcal: 'Energia',
    tDrink: 'Z płynów',
    tSolid: 'Z jedzenia',
    tRefills: 'Dolewki',
    tPortions: 'Porcje żelu',
    tabPlan: 'Plan',
    tabGear: 'Sprzęt',
    tabFood: 'Produkty',
    tabMe: 'Ja',
    ok: 'Plan pokrywa zapotrzebowanie równomiernie. Największy dołek: ',
    low2: 'Za mało cukru — dołóż element w drugiej połowie trasy.',
    over: 'Powyżej zapotrzebowania — ryzyko problemów żołądkowych.',
    dip: ' g poniżej krzywej ok. ',
    hydOk: 'Płyny pokrywają utratę. Uzupełniaj równomiernie.',
    hydLow: 'Zaplanuj dolewkę lub dodatkowy bidon.',
    gpx: 'Profil GPX',
    gpxNone: 'Brak pliku GPX · płaski profil',
    gpxOn: 'Wł.',
    gpxOff: 'Wył.',
    gpxPick: 'Wczytaj',
    gpxBad: 'Nie udało się odczytać pliku GPX.',
    shot: 'jednorazowo',
    sipped: 'popijane',
    water: 'Woda',
    izo: 'Izo',
    gel: 'Żel',
    fill: 'Napełnienie',
    refills: 'dolewki',
    addFill: '+ dolewka po wyczerpaniu',
    noRoom: 'brak wolnej luki',
    foodLane: 'Jedzenie / dodatki',
    foodLaneSub: 'mogą się nakładać',
    addFoodHint: 'wybierz z listy pod wykresem',
    portions: 'porcji',
    malto: 'Maltodekstryna',
    fructose: 'Fruktoza',
    salt: 'Sól',
    citric: 'Kwasek cytrynowy',
    waterFill: 'Woda',
    carbsIn: 'Cukry',
    perPortion: 'Na porcję',
    refillAt: 'dolewka na ',
    langName: 'Polski',
    langShort: 'PL',
    itemsSuffix: 'elementów',
    newVessel: 'Nowy bidon',
    viewLabel: 'Tryb wyświetlania',
    viewAuto: 'Auto',
    autoDetected: 'wykryte automatycznie: ',
    themeToggleLabel: 'Przełącz motyw (auto/jasny/ciemny)',
    themeLabel: 'Motyw',
    themeAuto: 'Auto',
    themeLight: 'Jasny',
    themeDark: 'Ciemny',
    viewModeConfirmTitle: 'Wymusić ten widok?',
    viewModeConfirmBody:
      'Ekran przestanie się automatycznie dopasowywać do rozmiaru urządzenia. Możesz to zmienić w dowolnej chwili w tym samym miejscu.',
    viewModeConfirmCancel: 'Anuluj',
    viewModeConfirmConfirm: 'Wymuś',
    mixSection: 'Mieszanka',
    editInSettings: 'ustawienia mieszanki',
    ratioCustom: 'własna',
    resetDefaults: 'Przywróć domyślne',
    foodSection: 'Jedzenie i dodatki',
    addFoodItem: 'Dodaj produkt',
    newFood: 'Nowy produkt',
    fName: 'produkt',
    fCarbs: 'cukry (g)',
    fMl: 'płyn (ml)',
    fCont: 'stopniowo',
    fNeedsStop: 'na postoju',
    fContHeader: 'uwalnianie',
    foodSectionHint:
      'Produkty z Twojej listy pojawiają się jako przyciski pod wykresem. Podaj same węglowodany w porcji (nie wagę batona) i ewentualny płyn.',
    foodContHint:
      'Zaznaczenie „stopniowo” sprawia, że produkt trafia na wykres powoli, rozłożony na kilku kilometrach: banana zjesz od razu, ale żelki podjadasz po drodze.',
    mixHintPre: 'Tu ustalisz, z czego będzie się składać Twój napój i żel: ',
    mixHintLink1: 'proporcja cukrów',
    mixHintMid1: ' (możesz też użyć zwykłego ',
    mixHintLink2: 'cukru albo miodu',
    mixHintMid2: '), ',
    mixHintLink3: 'sól',
    mixHintMid3: ' i ',
    mixHintLink4: 'dodatek smakowy',
    mixHintPost:
      '. Wartości podajesz na 100 ml, więc z nich liczone są gramy dla każdego napełnienia w planie.',
    notes: [
      {
        title: 'Linia na każdy bidon',
        body: 'Bidon 720, bidon 610, flask — każdy ma własną linię i nie da się wrzucić żelu do bidonu z izo.',
      },
      {
        title: 'Dolewka po wyczerpaniu',
        body: 'Napełnienia nie zachodzą na siebie: pasek zatrzymuje się na sąsiedzie, a + wstawia dolewkę w wolnej luce.',
      },
      {
        title: 'Jedzenie osobno',
        body: 'Banan i żelki mogą się nakładać, piwo zero bierzesz jednorazowo na stacji — dlatego mają własną linię.',
      },
      {
        title: 'Skład na bidon',
        body: 'Karta „Skład bidonów” liczy gramy maltodekstryny, fruktozy, soli i kwasku dla każdego napełnienia osobno.',
      },
    ],
    ftAboutBody:
      'Carb Fueling liczy, ile węglowodanów i płynów zabrać na trasę (z dystansu, tempa i intensywności, a płyny także z wagi i temperatury), a potem rozkłada je na bidony, flaski i jedzenie w czasie. Plan, sprzęt i lista produktów zapisują się w tej przeglądarce.',
    ftPrivacy:
      'Bez konta, bez serwera, bez cookies. Anonimowe liczniki odwiedzin (GoatCounter) — bez śledzenia Cię między stronami.',
    ftLegal: 'Zastrzeżenie prawne',
    ftLegalBody:
      'To narzędzie edukacyjne i pomocnicze — nie jest poradą medyczną, dietetyczną ani treningową i nie zastępuje kontaktu ze specjalistą. Wyliczenia są szacunkowe, oparte na uśrednionych modelach; Twoje realne zapotrzebowanie, tolerancja żołądkowa, poziom nawodnienia i reakcja na wysiłek mogą się od nich istotnie różnić. Korzystasz z aplikacji na własną odpowiedzialność i wyłącznie na własne ryzyko. Autor nie ponosi odpowiedzialności za jakiekolwiek skutki zdrowotne, kontuzje, szkody, straty ani decyzje podjęte na podstawie wyników — w szczególności nie odpowiada za Twoje zdrowie ani życie. Jeśli chorujesz (m.in. cukrzyca, choroby nerek, serca, przewodu pokarmowego), przyjmujesz leki, jesteś w ciąży albo planujesz długi lub bardzo intensywny start — skonsultuj plan żywieniowy z lekarzem lub dietetykiem sportowym. Nie ignoruj objawów: przy zawrotach głowy, nudnościach, dezorientacji, skurczach lub podejrzeniu hiponatremii przerwij wysiłek i szukaj pomocy. Aplikacja jest dostarczana „taką, jaka jest”, bez żadnych gwarancji.',
    ftLinks: 'Współtwórz',
    ftFaq: 'FAQ',
    ftIssues: 'Pomysły i błędy → GitHub Issues',
    ftRepo: 'Kod źródłowy na GitHubie',
    ftSupport: 'Postaw mi kawę',
    ftSponsor: 'Wesprzyj',
    ftContact: 'Napisz do mnie',
    ftSources2: 'Utrata potu: przybliżenie z wagi, intensywności i temperatury.',
    ftCopyright: '© 2026 Carb Fueling · open source',
    tourRouteTitle: 'Trasa i wynik',
    tourRouteBody:
      'To przykładowa trasa 90 km. Podaj dystans albo wczytaj GPX, do tego tempo i warunki. Karty obok pokazują, czy plan pokrywa węgle i płyny.',
    tourRouteBodyMobile:
      'To przykładowa trasa 90 km. Stuknij tutaj, żeby zmienić dystans i tempo, wczytać GPX albo zmienić warunki.',
    tourChartTitle: 'Wykres: podaż kontra potrzeby',
    tourChartBody:
      'Linia ciągła: ile węgli wchłaniasz na godzinę. Trzymaj ją blisko przerywanej (ile potrzebujesz) i pod kropkowanym limitem wchłaniania. Więcej pod „?”.',
    tourChartBodyMobile:
      'Linia ciągła: wchłonięte węgle na godzinę. Przerywana: zapotrzebowanie. Zostań pod kropkowanym limitem wchłaniania. Przesuń palcem po wykresie, by odczytać wartości.',
    tourFillTitle: 'Bidon na trasie',
    tourFillBody:
      'Przeciągnij pasek, żeby przesunąć bidon po trasie, a krawędź, żeby zmienić, jak długo z niego pijesz. Najedź kursorem, żeby zmienić zawartość.',
    tourFillBodyMobile:
      'Stuknij bidon, żeby go otworzyć. „Od” i „do” ustawiają go na trasie, a przyciski obok zmieniają zawartość.',
    tourAutoplanTitle: 'Niech aplikacja to ułoży',
    tourAutoplanBody:
      'Kliknij „Zaproponuj plan”, a ułoży się z Twojej trasy, sprzętu i produktów. Potraktuj go jako punkt wyjścia i dopracuj na wykresie.',
    tourAutoplanBodyMobile:
      'Otwórz menu „Plan” i wybierz „Zaproponuj plan”. Ułoży się z Twojej trasy, sprzętu i produktów, a potem go dopracujesz.',
    tourRecipesTitle: 'Przepisy i wydruk',
    tourRecipesBody:
      'Tu są przepisy: co wlać do którego bidonu. Plan wydrukujesz z menu „Więcej” nad wykresem i zabierzesz ze sobą.',
    tourRecipesBodyMobile:
      'Pod „Skład bidonów” są przepisy na każdy bidon. Plan wydrukujesz albo udostępnisz z menu „Plan” u góry.',
    tourNext: 'Dalej',
    tourBack: 'Wstecz',
    tourSkip: 'Pomiń',
    tourStepLabel: 'Krok',
    tourReplayButton: 'Oprowadź mnie',
    tourConfirmTitle: 'Pokazać, jak to działa?',
    tourConfirmBody:
      'Samouczek podmieni Twój plan i sprzęt na przykładowe. Na końcu „Przywróć mój plan” odda Ci Twoje.',
    tourConfirmCancel: 'Anuluj',
    tourConfirmStart: 'Uruchom tour',
    tourRestore: 'Przywróć mój plan',
    tourKeepSample: 'Zostaw przykład',
    sampleBarText: 'Oglądasz przykładowy plan.',
    distanceH1: 'Plan żywienia na {dist}',
    distanceSummary:
      'Na ok. {hours} h jazdy ({speed} km/h) zabierz około {carbs} g węglowodanów i {fluid} L płynu. Bidony: {bottles}, postoje z uzupełnieniem: {stops}.',
    distanceBody1: 'Dokładne ilości zależą od Twojej trasy, tempa i pogody.',
    distanceBody2: 'Skoro tu jesteś, to pewnie pierwszy raz tak długi dystans — oto plan na start.',
    distanceBody3: 'Planer pokaże, jak rozłożyć to w czasie, i pozwoli dopasować plan do Ciebie.',
    distanceStartTour: 'Oprowadź mnie',
    distanceToPlanner: 'Przejdź do plannera',
    sampleBarKeep: 'Zostaw przykład',
    setupTitle: 'Ty i Twój sprzęt',
    setupIntro: 'Trzy szybkie pytania o Ciebie i Twój sprzęt. Na nich opiera się każdy plan.',
    setupWeightTitle: 'Twoja waga',
    setupWeightWhere: 'Zmienisz ją później w Ustawieniach.',
    setupWeightWhereMobile: 'Zmienisz ją później w zakładce Ja.',
    setupGearTitle: 'Bidony, z którymi jeździsz',
    setupGearHint: 'Zaznacz, co masz, i ustaw pojemność każdego.',
    setupGearWhere: 'Zmienisz to później w zakładce Sprzęt.',
    setupAddBottle: 'Bidon',
    setupAddFlask: 'Flask',
    setupAddBladder: 'Bukłak',
    setupBottleName: 'Bidon',
    setupFlaskName: 'Flask',
    setupBladderName: 'Bukłak',
    setupFoodTitle: 'Co zwykle zabierasz (opcjonalnie)',
    setupFoodHint: 'Zaznacz produkty, które jesz w trasie.',
    setupFoodWhere: 'Zmienisz to później w zakładce Produkty.',
    setupOwnFoodPlaceholder: 'Własny produkt',
    setupOwnFoodAdd: 'Dodaj',
    setupSkip: 'Pomiń',
    setupSave: 'Zapisz',
    setupMenuItem: 'Ty i Twój sprzęt',
    hintRoute:
      'Teraz wpisz tu swoją trasę: dystans i prędkość dla jazdy rowerem albo dystans i tempo dla biegania.',
    hintRouteMobile:
      'Teraz stuknij tutaj i wpisz trasę: dystans i prędkość dla jazdy rowerem albo dystans i tempo dla biegania.',
    hintAutoplan: 'Wygeneruj swój pierwszy plan.',
    hintChart:
      'Górny pasek to Twój żołądek: pokazuje, co się w nim teraz trawi. Na wykresie pod nim przerywana linia to ile węglowodanów potrzebujesz, a ciągła to ile faktycznie wchłaniasz z tego, co zjesz i wypijesz. Kropkowana to limit wchłaniania.\nKliknij „?”, żeby dowiedzieć się więcej.',
    hintChartMobile:
      'Górny pasek to Twój żołądek: pokazuje, co się w nim teraz trawi. Na wykresie pod nim przerywana linia to ile węglowodanów potrzebujesz, a ciągła to ile faktycznie wchłaniasz z tego, co zjesz i wypijesz. Kropkowana to limit wchłaniania.\nStuknij „?”, żeby dowiedzieć się więcej.',
    hintClose: 'Zamknij podpowiedzi',
    tabMix: 'Mieszanka',
    editRoutePrefix: 'Edytuj trasę:',
    narrationRate:
      'Ile węgli na godzinę realnie wchłaniasz (linia) wobec zapotrzebowania (przerywana). Kropkowana to limit wchłaniania.',
    narrationFluid:
      'Ile płynu pijesz na godzinę (linia) wobec tego, ile tracisz z potem (przerywana).',
    narrationProfile:
      'Profil trasy: wysokość nad poziomem morza. Podjazdy podnoszą zapotrzebowanie.',
    scrubHint: 'przesuń palcem, by odczytać',
    legendGpx: 'cel',
    chartHelpBtnLabel: 'Wyjaśnij wykres',
    chartHelpTitle: 'Jak czytać ten wykres',
    chartHelpFullTour: 'Pokaż mi cały samouczek',
    chartHelpEditTitle: 'Dodawanie do planu',
    chartHelpAddFillBody:
      '„+” na końcu toru bidonu dodaje dolewkę w największej wolnej luce. Przyciski produktów pod wykresem dodają jedzenie.',
    chartHelpAddFillBodyMobile:
      '„Dodaj dolewkę do …” dodaje kolejne napełnienie w największej wolnej luce. Przyciski produktów niżej dodają jedzenie.',
    chartHelpAddStopBody:
      '„+” obok wykresu dodaje postój, np. sklep. Przeciągnij go na kilometr, na którym kupisz jedzenie albo picie.',
    chartHelpAddStopBodyMobile:
      'Przycisk dodawania postoju na liście planu zaznacza, gdzie kupisz jedzenie albo picie: wpisz kilometr i nazwę.',
    chartHelpScrubNote:
      'Przeciągnij palcem po wykresie, żeby zobaczyć dokładne liczby w danym miejscu trasy.',
    chartHelpAxisNote: 'Dokładne wartości pokazują liczby przy osiach po lewej i na dole wykresu.',
    chartHelpAbsorbedBody:
      'Powoli zwiększa to ilość węglowodanów dostępnych w organizmie. Planując trasę, starasz się utrzymać tę linię jak najbliżej zapotrzebowania. Kolor linii zmienia się zależnie od tego, co zjesz.',
    chartHelpNeedBody:
      'Tyle węglowodanów wymaga od Ciebie trasa w tej godzinie i tyle należy przyjąć w czasie wysiłku.',
    chartHelpCapBody:
      'Maksimum, jakie jelito wchłonie w ciągu godziny, nawet jeśli zjesz lub wypijesz więcej.',
    chartHelpGutBody: 'To, co zjesz lub wypijesz, trafia do żołądka i tam się powoli trawi.',
    chartHelpDeficitLabel: 'Niedobór',
    chartHelpDeficitBody: 'Tu wchłaniasz mniej, niż potrzebujesz, co grozi spadkiem formy.',
    chartHelpFluidAbsorbedBody: 'Ile faktycznie pijesz w tej godzinie.',
    chartHelpFluidCapBody:
      'Orientacyjne tempo, z jakim żołądek oddaje płyn do jelita. Powyżej niego linia robi się coraz bardziej żółta, potem pomarańczowa i czerwona: to rosnące ryzyko zalegania, a nie twardy limit.',
    chartHelpSweatBody: 'Ile tracisz z potem, czyli Twoje zapotrzebowanie na płyny.',
    foodSection2: 'Jedzenie',
    gearHintMobile:
      'Co masz na rowerze. Objętość i dozwolona zawartość decydują o tym, ile węgli wchodzi w jedno napełnienie.',
    mixHintMobile:
      'Skład izo i żelu. Zmiana przelicza gramaturę dla każdego napełnienia i limit wchłaniania.',
    absCapNoteMobile: 'Przy tej proporcji limit to {cap} g/h — kropkowana linia na wykresie.',
    gelPartsStepper: 'Liczba porcji żelu',
    foodStepwise: 'stopniowo',
    foodNeedsStop: 'na postoju',
    foodAddProduct: '+ Dodaj produkt',
    meWeight: 'Waga',
    meApp: 'Aplikacja',
    meLanguage: 'Język',
    meView: 'Tryb wyświetlania',
    mixSheetTitle: 'Skład bidonów',
    mixSheetSubtitle: 'Gramy do odmierzenia na każde napełnienie',
    mixSheetEmpty: 'Brak napełnień · —',
    mixRowSugar: 'Cukry',
    mixRowMalto: 'Maltodekstryna',
    mixRowFructose: 'Fruktoza',
    mixRowSalt: 'Sól',
    mixRowCitric: 'Kwasek cytrynowy',
    mixRowWater: 'Woda',
    routeSheetTitleCycling: 'TRASA ROWEROWA I WARUNKI',
    routeSheetTitleRunning: 'TRASA BIEGOWA I WARUNKI',
    routeSheetPreStart: 'PRZED STARTEM',
    routeSheetIntensity: 'Intensywność',
    routeSheetTemp: 'Temperatura',
    routeSheetGpxSection: 'PROFIL GPX',
    routeSheetGpxNote:
      'Włączony profil zmienia zapotrzebowanie na podjazdach. Ikona oka nad wykresem pokazuje sam profil.',
    routeSheetLoadFile: 'Wczytaj plik',
    routeSheetDone: 'Gotowe',
    shopSheetTitle: 'PUNKT ORIENTACYJNY',
    shopSheetKm: 'Kilometr',
    shopSheetName: 'Nazwa',
    shopSheetAdd: 'Dodaj',
    shopDefaultName: 'Sklep',
    combineFillCheckbox: 'Przygotuj razem',
    combineSectionTitle: 'Wspólna porcja',
    combineSectionHint:
      'Zaznacz napełnienia, które przygotowujesz razem (dowolne bidony, dowolny moment), żeby zobaczyć jedną wspólną porcję zamiast osobnych składów.',
    combineBottles: 'Bidony',
    combineNote: 'Uwzględnione we wspólnej porcji powyżej.',
    combineMixedLabel: 'Izo + żel',
    combinePourLabel: 'Ile do którego bidonu',
    combineCrossTypeConfirmTitle: 'Połączyć izo i żel w jedną porcję?',
    combineCrossTypeConfirmBody:
      'Ta wspólna porcja przejmie z ustawień izo: proporcję malto:fruktoza, sól oraz kwasek (ilość i rodzaj). Własne ustawienia żelu zostają zapisane, ale w tej porcji nie obowiązują — edytuj je w ustawieniach izo. Stężenie żelu (g/100 ml) nadal ustawiasz osobno.',
    combineCrossTypeConfirmCancel: 'Anuluj',
    combineCrossTypeConfirmConfirm: 'Połącz',
    gelLockedNote:
      'Masz połączone porcje: proporcja, sól i kwasek żelu są przejęte z ustawień izo. Edytuj je tam.',
    unlockGelButton: 'Odblokuj',
    bidonComposition: 'SKŁAD BIDONÓW',
    perFillGrams: 'gramatura na napełnienie ›',
    addLandmark: 'Dodaj punkt orientacyjny',
    noGap: 'brak wolnego odcinka',
    noRoomHint: 'Brak miejsca',
    stepFrom: 'od',
    stepTo: 'do',
    stepAt: 'na',
    stepPortion: 'porcja',
    rateInSegmentSuffix: ' g/h w tym odcinku',
    eatenOnceLabel: 'zjedzone jednorazowo',
    carbCardTitle: 'Węglowodany',
    inPlanSuffix: '× w planie',
    planDataSection: 'Dane planu',
    planDataHint:
      'Zapisz cały plan (trasę, sprzęt, mieszankę, produkty, sklepy) do pliku albo wczytaj wcześniejszą kopię na innym urządzeniu.',
    exportPlanButton: 'Pobierz plan',
    importPlanButton: 'Załaduj plan',
    importPlanConfirmTitle: 'Zastąpić bieżący plan?',
    importPlanConfirmBody:
      'Import nadpisze Twoją aktualną trasę, sprzęt, mieszankę, produkty i postoje danymi z pliku. Możesz to cofnąć strzałką ↶, dopóki nie odświeżysz strony.',
    importPlanConfirmCancel: 'Anuluj',
    importPlanConfirmConfirm: 'Importuj',
    importPlanError:
      'Nie udało się wczytać pliku. Sprawdź, czy to poprawny eksport planu z Carb Fueling.',
    importPlanSuccess: 'Plan zaimportowany.',
    sharedPlanConfirmTitle: 'Otworzono udostępniony plan',
    sharedPlanConfirmBody:
      'Wczytać go? Twój obecny plan zostanie zastąpiony: trasa, sprzęt, mieszanka, produkty i postoje. Możesz to cofnąć strzałką ↶, dopóki nie odświeżysz strony.',
    sharedPlanConfirmCancel: 'Anuluj',
    sharedPlanConfirmConfirm: 'Wczytaj',
    sharePlanButton: 'Udostępnij',
    sharePanelTitle: 'Udostępnij plan',
    shareIncludeWeight: 'Udostępnij wagę',
    shareCopyLink: 'Kopiuj link',
    shareCopyText: 'Kopiuj tekst',
    shareCopyImage: 'Kopiuj obraz',
    shareDownloadPng: 'Pobierz PNG',
    shareCopied: 'Skopiowano do schowka.',
    shareCopyError: 'Nie udało się skopiować. Zaznacz i skopiuj ręcznie.',
    shareCopyImageError: 'Nie udało się skopiować obrazu. Użyj „Pobierz PNG”.',
    shareDownloadError: 'Nie udało się zapisać pliku. Spróbuj ponownie.',
    shareQrTooLarge: 'Ten plan jest za duży na kod QR. Udostępnij sam link.',
    shareFileBadge: 'odznaka',
    shareFileQr: 'qr',
    shareFileChart: 'wykres',
    shareFormatLink: 'Sam link',
    shareFormatLinkHint: 'Wklej gdziekolwiek, a odbiorca otworzy Twój plan.',
    shareFormatText: 'Link z opisem',
    shareFormatTextHint:
      'Jedno zdanie podsumowania plus link, do postów i opisów bez podglądu linku.',
    shareFormatBadge: 'Odznaka',
    shareFormatBadgeHint: 'Główne liczby obok wykresów węglowodanów i nawodnienia.',
    shareFormatQr: 'Sam QR',
    shareFormatQrHint: 'Zeskanuj telefonem i potwierdź wczytanie.',
    shareFormatChart: 'Wykres + opis',
    shareFormatChartHint: 'Krzywa podaży i zapotrzebowania z jednym zdaniem podpisu.',
    shareBlurbTemplate: 'Carb fueling: {dist}km w {dur}, {gph} g/h, {hyd}, {stops}.',
    shareStatDistance: 'Dystans',
    shareStatDuration: 'Czas',
    shareStatCarbs: 'Węglowodany',
    shareStatHydration: 'Płyny',
    shareStatVessels: 'Bidony',
    shareStatStops: 'Postoje',
    shareLegendCarbs: 'węglowodany',
    shareLegendWater: 'woda',
    shareStopsPlural: { one: 'postój', few: 'postoje', many: 'postojów' },
    shareNextFormat: 'Następny format',
    sharePrevFormat: 'Poprzedni format',
    exportPlanError: 'Nie udało się zapisać pliku. Spróbuj ponownie.',
    clearPlanButton: 'Od nowa',
    undoButton: 'Cofnij',
    redoButton: 'Ponów',
    moreMenuButton: 'Więcej',
    planMenuButton: 'Plan',
    printPlanButton: 'Drukuj',
    printStripBottles: 'Bidony',
    printStripFood: 'Jedzenie',
    printStripStops: 'Postoje',
    printCutHint: 'Wytnij i przyklej na górnej rurze',
    clearPlanConfirmTitle: 'Zacząć od nowa?',
    clearPlanConfirmBody:
      'Usunie napełnienia, produkty i postoje z trasy. Trasa, sprzęt i mieszanka zostają bez zmian. Możesz to cofnąć strzałką ↶, dopóki nie odświeżysz strony.',
    clearPlanConfirmCancel: 'Anuluj',
    clearPlanConfirmConfirm: 'Zacznij od nowa',
    recoveryLabel: 'Regeneracja',
    recoveryHint:
      'Ilość węglowodanów, którą należy spożyć po jeździe, aby uzupełnić glikogen mięśniowy.',
    carbRateHint:
      'Kolor paska pokazuje realne tempo dowozu węgli (g/h) względem potrzeb tej trasy, a nie procent wyżej. Zielono jest, gdy dowozisz tyle, ile trzeba; jeśli potrzeba przekracza ok. 40 g/h, wystarczy dobić do 40 g/h (przy niskiej intensywności do 30 g/h), bo powyżej tego dokładanie węgli daje już bardzo mało. Bordowy oznacza, że zaplanowane tempo przekracza limit wchłaniania: nadmiar zostaje w żołądku i ciągnie wodę, stąd nudności czy wzdęcia przy przejedzeniu. Jeśli limit nie jest przekroczony, poniżej 1h jazdy/biegu pasek jest szary, bo w tak krótkim czasie węgle i tak nie mają większego znaczenia.',
    waterBalanceHint:
      'Minus to niedobór wobec strat potu, plus to picie ponad nie. Dopuszczalny niedobór maleje wraz z temperaturą; nadmiar to ryzyko hiponatremii.',
    waterBalanceHintLink: 'Jak to czytać →',
    waterBalanceAria: 'Co oznacza bilans płynów',
    // Not "ubytek masy ciała": the number is signed, and a plus means the plan has the rider
    // gaining water, not losing it.
    waterBalanceLabel: 'Bilans płynów w % masy ciała',
    autoplanButton: 'Zaproponuj plan',
    autoplanPreflightTitle: 'Zanim ułożę plan',
    autoplanPreflightReplaceNote:
      'To nadpisze obecne napełnienia i produkty na trasie nową propozycją.',
    autoplanPreflightConfirm: 'Ułóż plan',
    autoplanRouteTitle: 'Trasa i warunki',
    autoplanElevationLabel: 'Przewyższenie',
    autoplanWeightHintDesktop: 'Zmienisz ją w Ustawieniach',
    autoplanWeightHintMobile: 'Zmienisz ją w zakładce Ja',
    autoplanStopsTitle: 'Twoje postoje',
    autoplanStopsTitleNone: 'Postoje',
    autoplanStopsAllow: 'Dodaj, jeśli trzeba',
    autoplanStopsAllowHint: 'Postoje pojawią się tylko tam, gdzie trasa naprawdę tego wymaga.',
    autoplanStopsNone: 'Bez postojów',
    autoplanStopsNoneHint:
      'Jedziesz bez zatrzymywania: plan zrobi, co się da, z tym, co zabierasz.',
    autoplanStopsKeepAndAdd: 'Dołóż',
    autoplanStopsKeepAndAddHint:
      'Twoje postoje zostają, a nowe pojawią się tylko tam, gdzie trasa naprawdę tego wymaga.',
    autoplanStopsKeepOnly: 'Tylko moje',
    autoplanStopsKeepOnlyHint: 'Żadnych nowych postojów: robimy, co się da, z tymi, które masz.',
    autoplanStopsClear: 'Od nowa',
    autoplanStopsClearHint:
      'Usuniemy Twoje postoje i zaplanujemy trasę od zera, tak jakby żadnych nie było.',
    autoplanGearTitle: 'Sprzęt, który zabierasz',
    autoplanGearHint:
      'Odznacz to, czego dziś nie bierzesz. Dotyczy tylko tego planu i nie zmienia zapisanego sprzętu.',
    autoplanGearEditLink: 'Edytuj sprzęt',
    autoplanFoodEditLink: 'Edytuj produkty',
    autoplanFoodTitle: 'Produkty',
    autoplanDialogHint:
      'Ustaw, ile sztuk każdego produktu niesiesz, i przeciągnij, żeby ułożyć kolejność użycia. Na górze jest pierwszy wybór.',
    autoplanDialogCountLabel: 'Ile sztuk',
    autoplanDialogNeedsStop: 'Ten produkt wymaga postoju',
    autoplanDialogCancel: 'Anuluj',
    autoplanNeedsDuration: 'Najpierw podaj dystans i prędkość (albo czas jazdy).',
    autoplanShortRideNote:
      'Ta trasa zajmie mniej niż godzinę. Przy tak krótkim wysiłku węglowodany zwykle nie są potrzebne, więc zaplanowaliśmy tylko wodę.',
    autoplanAppliedNote: 'To propozycja bazowa: dostosuj ją do swoich doświadczeń i preferencji.',
    autoplanAppliedDismiss: 'OK',
    autoplanThinkingTitle: 'Szukam lepszego planu…',
    autoplanThinkingCancel: 'Nie szukaj dalej',
    autoplanThinkingShared: [
      'Sprawdzam, czy da się bez postoju. Nie da się. Sprawdzam jeszcze raz.',
      'Właśnie odrzuciłem plan z czterema colami. Dla Twojego dobra.',
      'Trudne się wylosowało.',
      'Mieszam izo w wyobraźni. Na razie wszystko się rozpuściło.',
      'Naprawdę warto poczekać. Chyba.',
      'Negocjuję z Twoim żołądkiem.',
      'Szukam sklepu, który jest otwarty w niedzielę.',
      'Rozważam banana. Banan rozważa mnie.',
      'Żel czy nie żel, oto jest pytanie.',
      'Obiad w połowie czy na końcu? Kelner, poproszę jeszcze chwilę.',
      'Zjadłem wirtualnego żela. Nic nie poczułem.',
      'Właśnie wymyśliłem idealny plan. Niestety na inną trasę.',
      'Kolega procesor prosi o wodę.',
      'Omijam plan z trzema obiadami. Wiem, że kusiło.',
      'Już prawie. To „prawie” jak na tabliczce „do szczytu 2 km”.',
      'Plan jest dobry. Szukam takiego, który jest dobry i ładny.',
      'Tempo liczenia: strefa 2. Rozsądnie, na długi dystans.',
    ],
    autoplanThinkingCycling: [
      'Liczę. Ty w tym czasie napompuj opony.',
      'Liczę bidony. Wyszło mi siedem. Liczę jeszcze raz.',
      'Wolniej niż Ty pod górę, ale dokładniej.',
      'Jeszcze chwila. Tak mówi każdy przed ostatnim podjazdem.',
      'Gdybym miał nogi, już bym dojechał.',
      'Jadę na kole za lepszym planem. Zaraz go wyprzedzę.',
      'Sprawdzam, czy kolarze naprawdę potrzebują wody. Potrzebują.',
      'Moje wentylatory kręcą szybciej niż Twoja kadencja.',
      'Przeliczam to tak dokładnie, jak Ty liczysz waty w Stravie.',
      'Szukam planu bez pękniętej dętki. Tego akurat nie obiecam.',
      'Liczę postoje. Każdy chciałby się zatrzymać przy piekarni.',
    ],
    autoplanThinkingRunning: [
      'Liczę. Ty w tym czasie zawiąż porządnie buty.',
      'Wolniej niż Ty pod górę, ale nie przechodzę do marszu.',
      'Jeszcze chwila. Tak mówi każdy przed ostatnim podbiegiem.',
      'Gdybym miał nogi, już bym dobiegł. I miał odciski.',
      'Sprawdzam, czy biegacze naprawdę potrzebują wody. Potrzebują.',
      'Liczę kieszonki w pasie. Zawsze o jedną za mało.',
      'Szukam planu bez obtartych pięt. Tego akurat nie obiecam.',
      'Przeliczam to tak dokładnie, jak Ty liczysz tempo na kilometr.',
      'Wyprzedzam plan na punkcie odżywczym. Kubek poleciał w krzaki.',
      'Upycham żele do kamizelki. Jeden zawsze wypadnie.',
      'Żel na 30 km? Na 32? Ściana się nie przesunie.',
    ],
  },
  en: {
    tagline: 'carbohydrate & hydration planner',
    desktop: 'Desktop',
    mobile: 'Phone',
    routeCycling: 'Cycling route',
    routeRunning: 'Running route',
    byRoute: 'Distance + pace',
    byTime: 'Time',
    distance: 'Distance',
    speed: 'Avg speed',
    sportCycling: 'Cycling',
    sportRunning: 'Running',
    pace: 'Pace (min/km)',
    hours: 'Hours',
    minutes: 'Minutes',
    duration: 'Duration',
    weight: 'Weight',
    preMealCarbs: 'Carbs before start',
    preMealMinutes: 'Time from eating to start',
    intensity: 'Intensity',
    intensityHint:
      'Low = you can chat comfortably in full sentences. Medium = you talk, but in short sentences. High = you can barely speak, focused on breathing. This drives how many carbs per hour the app plans for, and High also lowers the absorption limit.',
    intensityInfoBtnLabel: 'Explain intensity',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    temp: 'Temperature',
    carbsPerHour: 'Requirement',
    gear: 'My gear',
    settings: 'Settings',
    profile: 'Profile',
    addGear: 'Add bottle',
    savedLocally: 'Saved locally',
    canCarry: 'Can carry:',
    gelPartsLabel: 'portions',
    gearHint:
      'Name, capacity and what this bottle may carry. Gel splits into as many portions as you set here.',
    settingsHint: 'Everything is stored in this browser (localStorage) — no account, no backend.',
    curve: 'Planning',
    gutHint:
      "This is your stomach: the top strip shows what's sitting in it and how fast it's digesting, up to its capacity limit.",
    curveHint:
      "The thick solid line is the rate you're absorbing carbs at. Rust areas are the hours you're absorbing less than you need.",
    absorbed: 'Absorbed',
    gutLane: 'In the stomach',
    need: 'Requirement',
    timeline: 'Schedule',
    axisTime: 'hours',
    gutOver: 'Too much at once — ',
    carbOverCapLabel: 'above absorption limit',
    carbUnneededLabel: 'effort under 1 h',
    gutAt: ' g sitting in the stomach around ',
    dry: 'Fuelling gap: ',
    dryAt: ' with no carbs, around ',
    carbMode: 'Carbs (g/h)',
    fluidMode: 'Hydration (ml/h)',
    tDry: 'Longest gap',
    legFluid: 'Fluids',
    legSweat: 'Sweat',
    legCap: 'Absorption limit',
    capNote: 'Absorption limit: ',
    capNote2:
      ". That's the most your gut can absorb per hour no matter how much you eat; anything above it doesn't vanish but waits in the stomach. The limit goes up when you mix glucose and fructose, since they're absorbed through separate routes (glucose ~60 g/h, fructose adds ~30 g/h on top), which is why it's derived from your maltodextrin:fructose ratio (Jeukendrup, 2010–2014 reviews).",
    capNoteFluid:
      'Absorption limit: ~900 ml/h — roughly how fast the stomach passes fluid on to the gut under load (dashed line); the real number varies by a few hundred ml either way depending on intensity and gut training. Above that pace the line shifts from yellow to orange to red — a comfort-risk signal, not a hard cutoff. Your hydration total still only counts what the stomach had time to clear before the ride ended.',
    tAbsorbed: 'Absorbed',
    tCap: 'Absorption limit',
    tGutPeak: 'Peak in stomach',
    timelineHint: "Preview: you set each refill's position, range and contents on the chart above.",
    dragHint:
      'Bars never overlap — a dragged bar shortens to fit a tight gap. Gel portion marks drag on their own.',
    addFuel: 'Add food:',
    removeItem: 'Remove',
    addShopStop: 'Add shop stop',
    addFillTo: 'Add a fill to ',
    emptyLaneHint: 'Click + to add a fill',
    coverage: 'Requirement covered',
    summary: 'Summary',
    hydration: 'Hydration',
    sweatLoss: 'Loss',
    planned: 'Planned',
    needSum: 'Requirement',
    recipes: 'Bottle recipes',
    recipesHint: 'Grams to measure out for each fill (per bottle, flask or jar).',
    ratio: 'Maltodextrin : Fructose',
    mixRatioHint:
      "Maltodextrin and fructose are absorbed through two separate gut pathways. Combining them lets your body take in more carbs per hour than from maltodextrin alone. The ‘Izo’ preset is 2:1, but plain sugar (naturally about 1:1 glucose to fructose) or honey (about 0.8:1) gives a similar effect: they're ready-made, natural equivalents of the same blend. A well-trained gut can also work well with a 1.2:1 mix.",
    mixSugarBlendHeader: 'Sugar blend — Maltodextrin to Fructose ratio',
    mixSugarAmountIzo: 'How much sugar (total) should be in the drink',
    mixSugarAmountGel: 'How much sugar (total) should be in the gel',
    mixSaltAmount: 'Mineral salt top-up: salt',
    ratioLabelSugar: 'Sugar',
    ratioLabelHoney: 'Honey',
    concLabel: 'carbs',
    saltLabel: 'salt',
    citricLabel: 'citric',
    citricSourceLabel: 'Acid',
    mixFlavorHeader: 'Flavor additive to reduce sweetness',
    mixCitricHint: "Citric is purely about taste: it doesn't affect carb absorption speed.",
    citricSourceCitric: 'Citric acid',
    citricSourceLemon: 'Lemon',
    citricSourceLime: 'Lime',
    citricSourceLemonJuice: 'Lemon juice',
    citricSourceLimeJuice: 'Lime juice',
    citricFieldLemon: 'Fresh lemon',
    citricFieldLime: 'Fresh lime',
    citricFieldLemonJuice: 'Bottled lemon juice',
    citricFieldLimeJuice: 'Bottled lime juice',
    gelConcLabel: 'carbs',
    per100: 'g/100 ml',
    per100Ml: 'ml/100 ml',
    per100Fruit: '%/100 ml',
    mixIzo: 'Drink',
    mixGel: 'Gel',
    target: 'Target',
    mobileNotesTitle: 'Mobile rules',
    tCarbs: 'Total carbs',
    tTarget: 'Target',
    tGap: 'Difference',
    tKcal: 'Energy',
    tDrink: 'From drinks',
    tSolid: 'From food',
    tRefills: 'Refills',
    tPortions: 'Gel portions',
    tabPlan: 'Plan',
    tabGear: 'Gear',
    tabFood: 'Products',
    tabMe: 'Me',
    ok: 'Intake tracks the requirement evenly. Biggest dip: ',
    low2: 'Not enough carbs — add an item in the second half.',
    over: 'Above requirement — risk of stomach trouble.',
    dip: ' g below the curve around ',
    hydOk: 'Fluids cover the loss. Sip steadily.',
    hydLow: 'Plan a refill or an extra bottle.',
    gpx: 'GPX profile',
    gpxNone: 'No GPX file · flat profile',
    gpxOn: 'On',
    gpxOff: 'Off',
    gpxPick: 'Load',
    gpxBad: 'Could not read that GPX file.',
    shot: 'shot',
    sipped: 'sipped',
    water: 'Water',
    izo: 'Izo',
    gel: 'Gel',
    fill: 'Fill',
    refills: 'refills',
    addFill: '+ refill once empty',
    noRoom: 'no free gap',
    foodLane: 'Food / extras',
    foodLaneSub: 'may overlap',
    addFoodHint: 'pick from the list under the chart',
    portions: 'portions',
    malto: 'Maltodextrin',
    fructose: 'Fructose',
    salt: 'Salt',
    citric: 'Citric acid',
    waterFill: 'Water',
    carbsIn: 'Carbs',
    perPortion: 'Per portion',
    refillAt: 'refill at ',
    langName: 'English',
    langShort: 'EN',
    itemsSuffix: 'items',
    newVessel: 'New bottle',
    viewLabel: 'Display mode',
    viewAuto: 'Auto',
    autoDetected: 'auto-detected: ',
    themeToggleLabel: 'Toggle theme (auto/light/dark)',
    themeLabel: 'Theme',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    viewModeConfirmTitle: 'Force this view?',
    viewModeConfirmBody:
      'The layout will stop adapting automatically to your device. You can change this again anytime from the same place.',
    viewModeConfirmCancel: 'Cancel',
    viewModeConfirmConfirm: 'Force',
    mixSection: 'Drink mix',
    editInSettings: 'mix settings',
    ratioCustom: 'custom',
    resetDefaults: 'Reset to defaults',
    foodSection: 'Food & extras',
    addFoodItem: 'Add product',
    newFood: 'New product',
    fName: 'product',
    fCarbs: 'carbs (g)',
    fMl: 'fluid (ml)',
    fCont: 'over time',
    fNeedsStop: 'at a stop',
    fContHeader: 'release',
    foodSectionHint:
      'Products on your list show up as buttons under the chart. Enter carbs per serving (not the bar weight) and any fluid.',
    foodContHint:
      'Turning on "over time" spreads the product on the chart gradually over a few kilometers: you eat a banana right away, but you nibble gummies along the way.',
    mixHintPre: "Here you'll set the composition of your drink and gel: ",
    mixHintLink1: 'sugar ratio',
    mixHintMid1: ' (plain ',
    mixHintLink2: 'sugar or honey',
    mixHintMid2: ' work too), ',
    mixHintLink3: 'salt',
    mixHintMid3: ', and a ',
    mixHintLink4: 'flavor additive',
    mixHintPost: '. Values are per 100 ml, so per-fill grams in the plan are derived from them.',
    notes: [
      {
        title: 'A lane per bottle',
        body: 'Big bottle, small bottle, flask — each has its own lane, so gel cannot land in the izo bottle.',
      },
      {
        title: 'Refill once empty',
        body: 'Fills never overlap: a bar stops at its neighbour and + inserts a refill into a free gap.',
      },
      {
        title: 'Food apart',
        body: 'Banana and chews may overlap, a zero beer is one stop — hence their own lane.',
      },
      {
        title: 'Per-bottle recipe',
        body: 'The recipe card computes maltodextrin, fructose, salt and citric grams for every single fill.',
      },
    ],
    ftAboutBody:
      'Carb Fueling works out how many carbs and how much fluid to take on a ride (from distance, pace and intensity, plus weight and temperature for fluid), then spreads them across bottles, flasks and food over time. Your plan, gear and product list are saved in this browser.',
    ftPrivacy:
      'No account, no server, no cookies. Anonymous visit counts (GoatCounter), no cross-site tracking.',
    ftLegal: 'Disclaimer',
    ftLegalBody:
      'This is an educational planning aid — not medical, dietary or coaching advice, and no substitute for a professional. All figures are estimates based on averaged models; your real requirement, gut tolerance, hydration status and response to effort may differ significantly. You use the app on your own responsibility and entirely at your own risk. The author accepts no liability for any health consequences, injury, damage, loss or decisions made on the basis of these results — and specifically takes no responsibility for your health or life. If you have a medical condition (including diabetes, kidney, heart or gastrointestinal disease), take medication, are pregnant, or are preparing for a long or very hard event, discuss your fuelling plan with a doctor or sports dietitian. Never ignore symptoms: if you feel dizzy, nauseous, disoriented, cramping, or suspect hyponatraemia, stop and seek help. The app is provided "as is", without warranty of any kind.',
    ftLinks: 'Contribute',
    ftFaq: 'FAQ',
    ftIssues: 'Ideas & bugs → GitHub Issues',
    ftRepo: 'Source code on GitHub',
    ftSupport: 'Buy me a coffee',
    ftSponsor: 'Sponsor',
    ftContact: 'Get in touch',
    ftSources2: 'Sweat loss: an estimate from weight, intensity and temperature.',
    ftCopyright: '© 2026 Carb Fueling · open source',
    tourRouteTitle: 'Route & result',
    tourRouteBody:
      'This is a sample 90 km ride. Set distance or load a GPX file, plus pace and conditions. The cards show whether carbs and fluids are covered.',
    tourRouteBodyMobile:
      'This is a sample 90 km ride. Tap here to set distance and pace, load a GPX file or change the conditions.',
    tourChartTitle: 'The chart: supply vs. need',
    tourChartBody:
      'Solid line: carbs absorbed per hour; keep it near the dashed line (what you need) and under the dotted absorption limit. More under ‘?’.',
    tourChartBodyMobile:
      'Solid line: carbs absorbed per hour. Dashed: what you need. Stay under the dotted absorption limit. Drag a finger to read values.',
    tourFillTitle: 'A bottle on the route',
    tourFillBody:
      'Drag the bar to move this bottle along the route; drag an edge to change how long it lasts. Hover it to change what’s inside.',
    tourFillBodyMobile:
      'Tap a bottle to open it. ‘From’ and ‘to’ place it on the route; the buttons beside them change what’s inside.',
    tourAutoplanTitle: 'Let the app plan it',
    tourAutoplanBody:
      'Click ‘Suggest a plan’ to build one from your route, gear and products. Treat it as a starting point and fine-tune it on the chart.',
    tourAutoplanBodyMobile:
      'Open the Plan menu and pick ‘Suggest a plan’. It builds one from your route, gear and products; fine-tune it afterwards.',
    tourRecipesTitle: 'Recipes and printing',
    tourRecipesBody:
      'Recipes here say what goes into each bottle. Print the plan from the ‘More’ menu above the chart and take it along.',
    tourRecipesBodyMobile:
      '‘Bottle recipes’ says what goes into each bottle. Print or share the plan from the Plan menu at the top.',
    tourNext: 'Next',
    tourBack: 'Back',
    tourSkip: 'Skip',
    tourStepLabel: 'Step',
    tourReplayButton: 'Show me around',
    tourConfirmTitle: 'Show you around?',
    tourConfirmBody:
      'The tour swaps your plan and gear for sample ones. At the end, ‘Restore my plan’ brings yours back.',
    tourConfirmCancel: 'Cancel',
    tourConfirmStart: 'Start tour',
    tourRestore: 'Restore my plan',
    tourKeepSample: 'Keep exploring the sample',
    sampleBarText: 'You’re looking at a sample plan.',
    distanceH1: 'Fueling plan for {dist}',
    distanceSummary:
      'For about {hours} h in the saddle ({speed} km/h), carry around {carbs} g of carbs and {fluid} L of fluid. Bottles: {bottles}, refill stops: {stops}.',
    distanceBody1: 'The exact amounts depend on your route, pace and weather.',
    distanceBody2:
      'If you are here, this is probably your first ride this long — so here is a plan to start from.',
    distanceBody3: 'The planner shows how to spread it over time and lets you adjust it to you.',
    distanceStartTour: 'Show me around',
    distanceToPlanner: 'Go to the planner',
    sampleBarKeep: 'Keep the sample',
    setupTitle: 'You & your kit',
    setupIntro: 'Three quick things about you and your kit. Every plan is built from them.',
    setupWeightTitle: 'Your weight',
    setupWeightWhere: 'Change it later in Settings.',
    setupWeightWhereMobile: 'Change it later in the Me tab.',
    setupGearTitle: 'Bottles you ride with',
    setupGearHint: 'Tick what you have and set each one’s volume.',
    setupGearWhere: 'Change it later in Gear.',
    setupAddBottle: 'Bottle',
    setupAddFlask: 'Flask',
    setupAddBladder: 'Hydration pack',
    setupBottleName: 'Bottle',
    setupFlaskName: 'Flask',
    setupBladderName: 'Hydration pack',
    setupFoodTitle: 'What you usually take (optional)',
    setupFoodHint: 'Tick the products you eat on the move.',
    setupFoodWhere: 'Change it later in Products.',
    setupOwnFoodPlaceholder: 'Your own product',
    setupOwnFoodAdd: 'Add',
    setupSkip: 'Skip',
    setupSave: 'Save',
    setupMenuItem: 'You & your kit',
    hintRoute:
      'Now enter your route here: distance and speed for cycling, or distance and pace for running.',
    hintRouteMobile:
      'Now tap here to enter your route: distance and speed for cycling, or distance and pace for running.',
    hintAutoplan: 'Generate your first plan.',
    hintChart:
      'The top strip is your stomach: what it’s digesting right now. On the chart below it, the dashed line is how many carbs you need, the solid one how many you actually absorb from what you eat and drink. The dotted one is the absorption limit.\nClick ‘?’ to learn more.',
    hintChartMobile:
      'The top strip is your stomach: what it’s digesting right now. On the chart below it, the dashed line is how many carbs you need, the solid one how many you actually absorb from what you eat and drink. The dotted one is the absorption limit.\nTap ‘?’ to learn more.',
    hintClose: 'Close tips',
    tabMix: 'Mix',
    editRoutePrefix: 'Edit route:',
    narrationRate:
      "How many carbs per hour you're actually absorbing (line) vs. requirement (dashed). Dotted is the absorption limit.",
    narrationFluid:
      "How much fluid you're drinking per hour (line) vs. how much you lose to sweat (dashed).",
    narrationProfile: 'Route profile: elevation above sea level. Climbs raise the requirement.',
    scrubHint: 'drag to read',
    legendGpx: 'target',
    chartHelpBtnLabel: 'Explain the chart',
    chartHelpTitle: 'How to read this chart',
    chartHelpFullTour: 'Show me the full tour',
    chartHelpEditTitle: 'Adding to the plan',
    chartHelpAddFillBody:
      "The ‘+’ at the end of a bottle's lane adds a refill in its largest free gap. The product buttons under the chart add food.",
    chartHelpAddFillBodyMobile:
      "‘Add a fill to …’ puts another fill in that bottle's largest free gap. The product buttons further down add food.",
    chartHelpAddStopBody:
      "The ‘+’ beside the chart adds a stop, e.g. a shop. Drag it to the kilometer where you'll buy food or drink.",
    chartHelpAddStopBodyMobile:
      'The add-stop button in the plan list marks where you’ll buy food or drink: enter the kilometer and a name.',
    chartHelpScrubNote:
      'Drag your finger across the chart to see exact numbers at any point on the route.',
    chartHelpAxisNote: 'Exact values are shown by the numbers along the left and bottom axes.',
    chartHelpAbsorbedBody:
      "This slowly increases the amount of carbs available in your body. When planning the route, you try to keep this line as close as possible to what you need. The line's color changes depending on what you've eaten.",
    chartHelpNeedBody:
      'This is how many carbs the route demands from you in that hour, and how many you should take in during the effort.',
    chartHelpCapBody: 'The most your gut can absorb per hour, no matter how much you eat or drink.',
    chartHelpGutBody: 'What you eat or drink goes into your stomach, where it slowly digests.',
    chartHelpDeficitLabel: 'Deficit',
    chartHelpDeficitBody: "Here you're absorbing less than you need, so you risk running low.",
    chartHelpFluidAbsorbedBody: "How much you're actually drinking in that hour.",
    chartHelpFluidCapBody:
      'Roughly how fast the stomach passes fluid on to the gut. Above it the line shifts from yellow to orange to red: a rising risk of fluid backing up, not a hard cutoff.',
    chartHelpSweatBody: 'How much you lose through sweat: your fluid requirement.',
    foodSection2: 'Food',
    gearHintMobile:
      "What's on your bike. Volume and allowed contents decide how many carbs fit in one fill.",
    mixHintMobile:
      'Izo and gel composition. Changing it recalculates grams per fill and the absorption limit.',
    absCapNoteMobile: 'At this ratio the limit is {cap} g/h — the dotted line on the chart.',
    gelPartsStepper: 'Gel portions per fill',
    foodStepwise: 'over time',
    foodNeedsStop: 'at a stop',
    foodAddProduct: '+ Add product',
    meWeight: 'Weight',
    meApp: 'App',
    meLanguage: 'Language',
    meView: 'Display mode',
    mixSheetTitle: 'Bottle recipes',
    mixSheetSubtitle: 'Grams to measure out for each fill',
    mixSheetEmpty: 'No fills · —',
    mixRowSugar: 'Carbs',
    mixRowMalto: 'Maltodextrin',
    mixRowFructose: 'Fructose',
    mixRowSalt: 'Salt',
    mixRowCitric: 'Citric acid',
    mixRowWater: 'Water',
    routeSheetTitleCycling: 'CYCLING ROUTE & CONDITIONS',
    routeSheetTitleRunning: 'RUNNING ROUTE & CONDITIONS',
    routeSheetPreStart: 'BEFORE THE START',
    routeSheetIntensity: 'Intensity',
    routeSheetTemp: 'Temperature',
    routeSheetGpxSection: 'GPX PROFILE',
    routeSheetGpxNote:
      'An enabled profile changes the requirement on climbs. The eye icon above the chart shows the profile itself.',
    routeSheetLoadFile: 'Load file',
    routeSheetDone: 'Done',
    shopSheetTitle: 'LANDMARK',
    shopSheetKm: 'Kilometer',
    shopSheetName: 'Name',
    shopSheetAdd: 'Add',
    shopDefaultName: 'Shop',
    combineFillCheckbox: 'Prepare together',
    combineSectionTitle: 'Combined batch',
    combineSectionHint:
      'Pick the fills you prepare together (any bottle, any time) to see one combined batch instead of separate recipes.',
    combineBottles: 'Bottles',
    combineNote: 'Included in the combined batch above.',
    combineMixedLabel: 'Izo + gel',
    combinePourLabel: 'How much goes in each bottle',
    combineCrossTypeConfirmTitle: 'Combine izo and gel into one batch?',
    combineCrossTypeConfirmBody:
      "This combined batch takes its malto:fructose ratio, salt, and citric (amount and source) from your Izo settings. Gel's own values stay saved but don't apply to this batch; edit them under Izo instead. Gel's concentration (g/100 ml) is still set independently.",
    combineCrossTypeConfirmCancel: 'Cancel',
    combineCrossTypeConfirmConfirm: 'Combine',
    gelLockedNote:
      "You have a combined batch: the gel's ratio, salt, and citric are inherited from Izo. Edit them there.",
    unlockGelButton: 'Unlock',
    bidonComposition: 'BOTTLE RECIPES',
    perFillGrams: 'grams per fill ›',
    addLandmark: 'Add landmark',
    noGap: 'no free gap',
    noRoomHint: 'No room',
    stepFrom: 'from',
    stepTo: 'to',
    stepAt: 'at',
    stepPortion: 'portion',
    rateInSegmentSuffix: ' g/h in this stretch',
    eatenOnceLabel: 'eaten once',
    carbCardTitle: 'Carbs',
    inPlanSuffix: '× in plan',
    planDataSection: 'Plan data',
    planDataHint:
      'Save your whole plan (route, gear, mix, products, shops) to a file, or load a backup on another device.',
    exportPlanButton: 'Download plan',
    importPlanButton: 'Load plan',
    importPlanConfirmTitle: 'Replace your current plan?',
    importPlanConfirmBody:
      "Importing will overwrite your current route, gear, mix, products and stops with the file's data. You can undo this with ↶ until you reload the page.",
    importPlanConfirmCancel: 'Cancel',
    importPlanConfirmConfirm: 'Import',
    importPlanError: "Could not read that file. Check it's a valid Carb Fueling plan export.",
    importPlanSuccess: 'Plan imported.',
    sharedPlanConfirmTitle: 'A shared plan was opened',
    sharedPlanConfirmBody:
      'Load it? Your current plan will be replaced: route, gear, mix, products and stops. You can undo this with ↶ until you reload the page.',
    sharedPlanConfirmCancel: 'Cancel',
    sharedPlanConfirmConfirm: 'Load',
    sharePlanButton: 'Share',
    sharePanelTitle: 'Share this plan',
    shareIncludeWeight: 'Share my weight',
    shareCopyLink: 'Copy link',
    shareCopyText: 'Copy text',
    shareCopyImage: 'Copy image',
    shareDownloadPng: 'Download PNG',
    shareCopied: 'Copied to clipboard.',
    shareCopyError: 'Could not copy. Select the text and copy it manually.',
    shareCopyImageError: 'Could not copy the image. Use ‘Download PNG’ instead.',
    shareDownloadError: 'Could not save the file. Try again.',
    shareQrTooLarge: 'This plan is too large for a QR code. Share the link instead.',
    shareFileBadge: 'badge',
    shareFileQr: 'qr',
    shareFileChart: 'chart',
    shareFormatLink: 'Link only',
    shareFormatLinkHint: 'Paste it anywhere: it opens your plan.',
    shareFormatText: 'Link with a blurb',
    shareFormatTextHint:
      'A one-sentence summary plus the link, for posts and descriptions with no link preview.',
    shareFormatBadge: 'Badge',
    shareFormatBadgeHint: 'Main numbers beside the carb and hydration curves.',
    shareFormatQr: 'QR only',
    shareFormatQrHint: 'Scan it with your phone, then confirm to load the plan.',
    shareFormatChart: 'Chart with a caption',
    shareFormatChartHint: 'The supply and demand curve with a one-line caption.',
    shareBlurbTemplate: 'Carb fueling: {dist}km in {dur}, {gph} g/h, {hyd}, {stops}.',
    shareStatDistance: 'Distance',
    shareStatDuration: 'Duration',
    shareStatCarbs: 'Carbs',
    shareStatHydration: 'Fluids',
    shareStatVessels: 'Bottles',
    shareStatStops: 'Stops',
    shareLegendCarbs: 'carbs',
    shareLegendWater: 'water',
    shareStopsPlural: { one: 'stop', other: 'stops' },
    shareNextFormat: 'Next format',
    sharePrevFormat: 'Previous format',
    exportPlanError: 'Could not save the file. Please try again.',
    clearPlanButton: 'Start over',
    undoButton: 'Undo',
    redoButton: 'Redo',
    moreMenuButton: 'More',
    planMenuButton: 'Plan',
    printPlanButton: 'Print',
    printStripBottles: 'Bottles',
    printStripFood: 'Food',
    printStripStops: 'Stops',
    printCutHint: 'Cut out and tape to your top tube',
    clearPlanConfirmTitle: 'Start over?',
    clearPlanConfirmBody:
      'This removes fills, food and stops from your route. Your route, gear and mix stay as they are. You can undo this with ↶ until you reload the page.',
    clearPlanConfirmCancel: 'Cancel',
    clearPlanConfirmConfirm: 'Start over',
    recoveryLabel: 'Recovery',
    recoveryHint:
      'The amount of carbohydrates to eat after your ride to replenish muscle glycogen.',
    carbRateHint:
      "The bar's color tracks your realized delivery rate (g/h) against what this ride needs, not the percentage above it. It turns green once you're delivering what the ride needs; if that need is above roughly 40 g/h, reaching 40 g/h is enough (30 g/h at low intensity), since more carbs past that point barely help. Maroon means the planned rate is above the absorption limit: the excess sits in your stomach and pulls in water, which causes nausea or bloating from overeating. If the limit isn't exceeded, under 1h of riding/running the bar turns gray, because carbs barely matter over that short a time anyway.",
    waterBalanceHint:
      'A minus is a shortfall against your sweat loss, a plus is drinking past it. The tolerable shortfall shrinks as it gets hotter; a surplus risks hyponatraemia.',
    waterBalanceHintLink: 'How to read this →',
    waterBalanceAria: 'What the fluid balance means',
    waterBalanceLabel: 'Fluid balance as % of body mass',
    autoplanButton: 'Suggest a plan',
    autoplanPreflightTitle: 'Before I build the plan',
    autoplanPreflightReplaceNote:
      'This will overwrite your current fills and food with a new suggestion.',
    autoplanPreflightConfirm: 'Build the plan',
    autoplanRouteTitle: 'Route & conditions',
    autoplanElevationLabel: 'Elevation',
    autoplanWeightHintDesktop: 'Change it in Settings',
    autoplanWeightHintMobile: 'Change it in the Me tab',
    autoplanStopsTitle: 'Your stops',
    autoplanStopsTitleNone: 'Stops',
    autoplanStopsAllow: 'Add if needed',
    autoplanStopsAllowHint: 'Stops appear only where the route really needs them.',
    autoplanStopsNone: 'No stops',
    autoplanStopsNoneHint: 'No stopping: the plan makes the most of what you carry.',
    autoplanStopsKeepAndAdd: 'Add more',
    autoplanStopsKeepAndAddHint:
      'Your stops stay, and new ones appear only where the route really needs them.',
    autoplanStopsKeepOnly: 'Only mine',
    autoplanStopsKeepOnlyHint: 'No new stops: we make the most of the ones you have.',
    autoplanStopsClear: 'From scratch',
    autoplanStopsClearHint: "We'll clear your stops and plan the route afresh, as if none existed.",
    autoplanGearTitle: "Gear you're taking",
    autoplanGearHint:
      "Uncheck anything you're not carrying today. It only affects this plan, not your saved gear.",
    autoplanGearEditLink: 'Edit gear',
    autoplanFoodEditLink: 'Edit products',
    autoplanFoodTitle: 'Food',
    autoplanDialogHint:
      "Set how many of each you're carrying and drag them into the order you'd use them. The top one is first choice.",
    autoplanDialogCountLabel: 'Count',
    autoplanDialogNeedsStop: 'This product needs a stop',
    autoplanDialogCancel: 'Cancel',
    autoplanNeedsDuration: 'Set a distance and speed first (or a ride time).',
    autoplanShortRideNote:
      "This ride is under an hour. Efforts this short usually don't need carbs, so we only planned water.",
    autoplanAppliedNote:
      'This is a starting suggestion: adjust it to your own experience and preferences.',
    autoplanAppliedDismiss: 'OK',
    autoplanThinkingTitle: 'Looking for a better plan…',
    autoplanThinkingCancel: 'Stop looking',
    autoplanThinkingShared: [
      "Checking if we can skip a stop. We can't. Checking again, just to be sure.",
      'Just binned a plan with four colas. For your own good.',
      'Drew the short straw this time.',
      "Mixing electrolytes in my head. So far it's all dissolved.",
      'Honestly, worth the wait. Probably.',
      'Having a word with your stomach.',
      "Hunting for a shop that's open on a Sunday.",
      'Weighing up a banana. The banana is weighing up me.',
      'Gel or no gel, that is the question.',
      'Lunch at halfway or at the finish? Waiter, one more minute, please.',
      'Ate a virtual gel. Tasted like nothing.',
      'Just cracked the perfect plan. Wrong route, sadly.',
      "My processor's asking for a top-up.",
      "Skipping a plan with three lunches. Tempting, I'll admit.",
      'Nearly there. The same "nearly" as the sign that says "summit, 2km".',
      "The plan's good. Hunting for one that's good and tidy.",
      'Crunching at zone 2 pace. Sensible, for the long haul.',
    ],
    autoplanThinkingCycling: [
      'Crunching numbers. You pump the tyres.',
      'Counting bottles. Came out at seven. Counting again.',
      'Slower than you up the climb, but more precise.',
      'Nearly done. What every rider says before the last climb.',
      "If I had legs, I'd be there by now.",
      'Drafting a better plan. About to come round it.',
      'Checking whether cyclists really need water. They do.',
      'My fans spin faster than your cadence.',
      'Crunching this as carefully as you count watts on Strava.',
      "Hunting for a plan with no punctures. Can't promise that bit.",
      'Counting stops. Every rider fancies one at the bakery.',
    ],
    autoplanThinkingRunning: [
      'Crunching numbers. You double-knot your laces.',
      "Slower than you up the hill, but I don't walk it.",
      'Nearly done. What every runner says before the last hill.',
      "If I had legs, I'd have finished by now. And blisters.",
      'Checking whether runners really need water. They do.',
      'Counting vest pockets. Always one short.',
      "Hunting for a plan with no chafed heels. Can't promise that bit.",
      'Crunching this as carefully as you track your pace per km.',
      'Overtaking the plan at the aid station. Cup went flying into the hedge.',
      'Stuffing gels into the vest. One always escapes.',
      "Gel at 30 km? At 32? The wall isn't budging.",
    ],
  },
  de: {
    tagline: 'Kohlenhydrat- und Flüssigkeitsplaner',
    desktop: 'Desktop',
    mobile: 'Telefon',
    routeCycling: 'Radstrecke',
    routeRunning: 'Laufstrecke',
    byRoute: 'Distanz + Tempo',
    byTime: 'Zeit',
    distance: 'Distanz',
    speed: 'Ø Geschwindigkeit',
    sportCycling: 'Rad',
    sportRunning: 'Lauf',
    pace: 'Tempo (min/km)',
    hours: 'Stunden',
    minutes: 'Minuten',
    duration: 'Dauer',
    weight: 'Gewicht',
    preMealCarbs: 'Kohlenhydrate vor dem Start',
    preMealMinutes: 'Zeit vom Essen bis zum Start',
    intensity: 'Intensität',
    intensityHint:
      'Niedrig = du kannst dich entspannt in ganzen Sätzen unterhalten. Mittel = du redest noch, aber in kurzen Sätzen. Hoch = du kannst kaum sprechen, konzentriert auf die Atmung. Davon hängt ab, wie viele Kohlenhydrate pro Stunde die App einplant, und bei Hoch sinkt zusätzlich die Aufnahmeobergrenze.',
    intensityInfoBtnLabel: 'Intensität erklären',
    low: 'Niedrig',
    medium: 'Mittel',
    high: 'Hoch',
    temp: 'Temperatur',
    carbsPerHour: 'Bedarf',
    gear: 'Meine Ausrüstung',
    settings: 'Einstellungen',
    profile: 'Profil',
    addGear: 'Flasche hinzufügen',
    savedLocally: 'Lokal gespeichert',
    canCarry: 'Kann enthalten:',
    gelPartsLabel: 'Portionen',
    gearHint:
      'Name, Fassungsvermögen und Inhalt dieser Flasche. Gel wird in so viele Portionen aufgeteilt, wie du hier festlegst.',
    settingsHint:
      'Alles wird in diesem Browser gespeichert (localStorage) — kein Konto, kein Backend.',
    curve: 'Planung',
    gutHint:
      'Das ist dein Magen: Der obere Streifen zeigt, was gerade drin liegt und wie schnell es verdaut wird, bis zur Kapazitätsgrenze.',
    curveHint:
      'Die dicke durchgezogene Linie zeigt, wie schnell du Kohlenhydrate aufnimmst. Rostrote Flächen sind Stunden, in denen du weniger aufnimmst, als du brauchst.',
    absorbed: 'Aufgenommen',
    gutLane: 'Im Magen',
    need: 'Bedarf',
    timeline: 'Zeitplan',
    axisTime: 'Stunden',
    gutOver: 'Zu viel auf einmal — ',
    carbOverCapLabel: 'über der Aufnahmeobergrenze',
    carbUnneededLabel: 'Belastung unter 1 h',
    gutAt: ' g liegen im Magen gegen ',
    dry: 'Versorgungslücke: ',
    dryAt: ' ohne Kohlenhydrate, gegen ',
    carbMode: 'Kohlenhydrate (g/h)',
    fluidMode: 'Flüssigkeit (ml/h)',
    tDry: 'Längste Lücke',
    legFluid: 'Flüssigkeit',
    legSweat: 'Schweiß',
    legCap: 'Aufnahmeobergrenze',
    capNote: 'Aufnahmeobergrenze: ',
    capNote2:
      ' — so viel nimmt dein Darm maximal pro Stunde auf, egal wie viel du isst; der Überschuss verschwindet nicht, sondern wartet im Magen. Die Obergrenze steigt, wenn du Glukose und Fruktose mischst, da beide über getrennte Wege aufgenommen werden (Glukose ca. 60 g/h, Fruktose legt ca. 30 g/h obendrauf). Deshalb wird sie aus deinem Verhältnis Maltodextrin:Fruktose berechnet (Jeukendrup, Übersichtsarbeiten 2010–2014).',
    capNoteFluid:
      'Aufnahmeobergrenze: ca. 900 ml/h — so schnell gibt der Magen unter Belastung im Schnitt Flüssigkeit an den Darm weiter (gestrichelte Linie); real schwankt das je nach Intensität und Darmtraining um einige hundert ml. Oberhalb dieses Tempos wird die Linie zunehmend gelb, dann orange und rot — ein Signal für steigendes Risiko, kein harter Grenzwert. In die Flüssigkeitssumme zählt trotzdem nur, was der Magen bis zum Ende der Strecke tatsächlich weitergeben konnte.',
    tAbsorbed: 'Aufgenommen',
    tCap: 'Aufnahmeobergrenze',
    tGutPeak: 'Max. im Magen',
    timelineHint:
      'Vorschau: Position, Bereich und Inhalt jeder Nachfüllung stellst du oben im Diagramm ein.',
    dragHint:
      'Balken überlappen nie — ein gezogener Balken verkürzt sich, wenn die Lücke eng wird. Gel-Portionsmarken lassen sich einzeln verschieben.',
    addFuel: 'Essen hinzufügen:',
    removeItem: 'Entfernen',
    addShopStop: 'Stopp hinzufügen',
    addFillTo: 'Füllung hinzufügen zu ',
    emptyLaneHint: 'Klick auf +, um eine Füllung hinzuzufügen',
    coverage: 'Bedarfsdeckung',
    summary: 'Zusammenfassung',
    hydration: 'Flüssigkeitszufuhr',
    sweatLoss: 'Verlust',
    planned: 'Geplant',
    needSum: 'Bedarf',
    recipes: 'Flaschenrezepte',
    recipesHint: 'Gramm zum Abmessen für jede Füllung (pro Flasche, Flask oder Glas).',
    ratio: 'Maltodextrin : Fruktose',
    mixRatioHint:
      'Maltodextrin und Fruktose werden über zwei getrennte Wege im Darm aufgenommen. Kombiniert nimmt dein Körper dadurch mehr Kohlenhydrate pro Stunde auf als mit Maltodextrin allein. Das Preset „Izo“ hat das Verhältnis 2:1, aber normaler Zucker (natürlich etwa 1:1 Glukose zu Fruktose) oder Honig (etwa 0,8:1) erzielen einen ähnlichen Effekt — sie sind fertige, natürliche Entsprechungen derselben Mischung. Bei einem gut trainierten Darm funktioniert auch ein Verhältnis von 1,2:1 gut.',
    mixSugarBlendHeader: 'Zuckermischung — Verhältnis Maltodextrin zu Fruktose',
    mixSugarAmountIzo: 'Wie viel Zucker (insgesamt) im Getränk sein soll',
    mixSugarAmountGel: 'Wie viel Zucker (insgesamt) im Gel sein soll',
    mixSaltAmount: 'Mineralsalz-Ausgleich: Salz',
    ratioLabelSugar: 'Zucker',
    ratioLabelHoney: 'Honig',
    concLabel: 'Kohlenhydrate',
    saltLabel: 'Salz',
    citricLabel: 'Zitronensäure',
    citricSourceLabel: 'Säure',
    mixFlavorHeader: 'Geschmackszusatz zur Reduzierung der Süße',
    mixCitricHint:
      'Zitronensäure ändert nur den Geschmack: Sie beeinflusst nicht die Aufnahmegeschwindigkeit der Kohlenhydrate.',
    citricSourceCitric: 'Zitronensäure',
    citricSourceLemon: 'Zitrone',
    citricSourceLime: 'Limette',
    citricSourceLemonJuice: 'Zitronensaft',
    citricSourceLimeJuice: 'Limettensaft',
    citricFieldLemon: 'Frische Zitrone',
    citricFieldLime: 'Frische Limette',
    citricFieldLemonJuice: 'Zitronensaft (Flasche)',
    citricFieldLimeJuice: 'Limettensaft (Flasche)',
    gelConcLabel: 'Kohlenhydrate',
    per100: 'g/100 ml',
    per100Ml: 'ml/100 ml',
    per100Fruit: '%/100 ml',
    mixIzo: 'Getränk',
    mixGel: 'Gel',
    target: 'Ziel',
    mobileNotesTitle: 'Mobile Regeln',
    tCarbs: 'Kohlenhydrate gesamt',
    tTarget: 'Ziel',
    tGap: 'Differenz',
    tKcal: 'Energie',
    tDrink: 'Aus Getränken',
    tSolid: 'Aus Nahrung',
    tRefills: 'Nachfüllungen',
    tPortions: 'Gel-Portionen',
    tabPlan: 'Plan',
    tabGear: 'Ausrüstung',
    tabFood: 'Produkte',
    tabMe: 'Ich',
    ok: 'Die Zufuhr folgt dem Bedarf gleichmäßig. Größter Einbruch: ',
    low2: 'Zu wenig Kohlenhydrate — füge im zweiten Streckenteil ein Element hinzu.',
    over: 'Über dem Bedarf — Risiko für Magenprobleme.',
    dip: ' g unter der Kurve bei ca. ',
    hydOk: 'Die Flüssigkeitszufuhr deckt den Verlust. Gleichmäßig trinken.',
    hydLow: 'Plane eine Nachfüllung oder eine zusätzliche Flasche.',
    gpx: 'GPX-Profil',
    gpxNone: 'Keine GPX-Datei · flaches Profil',
    gpxOn: 'An',
    gpxOff: 'Aus',
    gpxPick: 'Laden',
    gpxBad: 'Die GPX-Datei konnte nicht gelesen werden.',
    shot: 'Shot',
    sipped: 'schluckweise',
    water: 'Wasser',
    izo: 'Izo',
    gel: 'Gel',
    fill: 'Füllung',
    refills: 'Nachfüllungen',
    addFill: '+ auffüllen, wenn leer',
    noRoom: 'keine freie Lücke',
    foodLane: 'Nahrung / Extras',
    foodLaneSub: 'können sich überschneiden',
    addFoodHint: 'aus der Liste unter dem Diagramm wählen',
    portions: 'Portionen',
    malto: 'Maltodextrin',
    fructose: 'Fruktose',
    salt: 'Salz',
    citric: 'Zitronensäure',
    waterFill: 'Wasser',
    carbsIn: 'Kohlenhydrate',
    perPortion: 'Pro Portion',
    refillAt: 'Nachfüllung bei ',
    langName: 'Deutsch',
    langShort: 'DE',
    itemsSuffix: 'Elemente',
    newVessel: 'Neue Flasche',
    viewLabel: 'Anzeigemodus',
    viewAuto: 'Auto',
    autoDetected: 'automatisch erkannt: ',
    themeToggleLabel: 'Design umschalten (auto/hell/dunkel)',
    themeLabel: 'Design',
    themeAuto: 'Auto',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    viewModeConfirmTitle: 'Diese Ansicht erzwingen?',
    viewModeConfirmBody:
      'Das Layout passt sich nicht mehr automatisch an dein Gerät an. Du kannst das jederzeit an derselben Stelle wieder ändern.',
    viewModeConfirmCancel: 'Abbrechen',
    viewModeConfirmConfirm: 'Erzwingen',
    mixSection: 'Getränkemischung',
    editInSettings: 'Mischungseinstellungen',
    ratioCustom: 'benutzerdefiniert',
    resetDefaults: 'Auf Standard zurücksetzen',
    foodSection: 'Nahrung & Extras',
    addFoodItem: 'Produkt hinzufügen',
    newFood: 'Neues Produkt',
    fName: 'Produkt',
    fCarbs: 'Kohlenhydrate (g)',
    fMl: 'Flüssigkeit (ml)',
    fCont: 'verteilt',
    fContHeader: 'Freisetzung',
    foodSectionHint:
      'Die Produkte aus deiner Liste erscheinen als Knöpfe unter dem Diagramm. Gib nur die Kohlenhydrate pro Portion (nicht das Gewicht des Riegels) und eventuelle Flüssigkeit an.',
    foodContHint:
      'Wenn du „verteilt“ aktivierst, erscheint das Produkt langsam im Diagramm, verteilt über mehrere Kilometer: Eine Banane isst du sofort, Gummibärchen knabberst du dagegen unterwegs.',
    mixHintPre: 'Hier legst du fest, woraus dein Getränk und Gel bestehen: ',
    mixHintLink1: 'Zuckerverhältnis',
    mixHintMid1: ' (auch normaler ',
    mixHintLink2: 'Zucker oder Honig',
    mixHintMid2: ' funktioniert), ',
    mixHintLink3: 'Salz',
    mixHintMid3: ' und ein ',
    mixHintLink4: 'Geschmackszusatz',
    mixHintPost:
      '. Die Werte gibst du pro 100 ml an, daraus werden die Gramm für jede Füllung im Plan berechnet.',
    notes: [
      {
        title: 'Eine Spur pro Flasche',
        body: 'Große Flasche, kleine Flasche, Flask — jede hat ihre eigene Spur, Gel kann also nicht in der Izo-Flasche landen.',
      },
      {
        title: 'Nachfüllen, sobald leer',
        body: 'Füllungen überlappen sich nie: Ein Balken endet an seinem Nachbarn, und + fügt eine Nachfüllung in eine freie Lücke ein.',
      },
      {
        title: 'Essen getrennt',
        body: 'Banane und Gummibärchen dürfen sich überlappen, ein alkoholfreies Bier nimmst du einmalig an der Station — deshalb haben sie ihre eigene Spur.',
      },
      {
        title: 'Rezept pro Flasche',
        body: 'Die Karte „Flaschenrezepte“ berechnet Gramm für Maltodextrin, Fruktose, Salz und Säure für jede einzelne Füllung.',
      },
    ],
    ftAboutBody:
      'Carb Fueling berechnet, wie viele Kohlenhydrate und wie viel Flüssigkeit auf die Strecke mitzunehmen sind (aus Distanz, Tempo und Intensität, für die Flüssigkeit auch aus Gewicht und Temperatur), und verteilt sie dann zeitlich auf Flaschen, Flasks und Essen. Dein Plan, deine Ausrüstung und deine Produktliste bleiben in diesem Browser gespeichert.',
    ftSources2: 'Schweißverlust: eine Schätzung aus Gewicht, Intensität und Temperatur.',
    ftPrivacy:
      'Kein Konto, kein Server, keine Cookies. Anonyme Besucherzählung (GoatCounter) — kein seitenübergreifendes Tracking.',
    ftLegal: 'Haftungsausschluss',
    ftLegalBody:
      'Dies ist ein Hilfsmittel für Aufklärung und Planung — keine medizinische, ernährungswissenschaftliche oder trainingsbezogene Beratung und kein Ersatz für eine Fachperson. Alle Werte sind Schätzungen auf Basis gemittelter Modelle; dein tatsächlicher Bedarf, deine Magen-Darm-Toleranz, dein Hydratationsstatus und deine Reaktion auf Belastung können davon erheblich abweichen. Du nutzt die App in eigener Verantwortung und ausschließlich auf eigenes Risiko. Der Autor übernimmt keine Haftung für gesundheitliche Folgen, Verletzungen, Schäden, Verluste oder Entscheidungen, die auf Grundlage dieser Ergebnisse getroffen werden — insbesondere übernimmt er keine Verantwortung für deine Gesundheit oder dein Leben. Wenn du eine Erkrankung hast (u. a. Diabetes, Nieren-, Herz- oder Magen-Darm-Erkrankungen), Medikamente einnimmst, schwanger bist oder dich auf einen langen oder sehr intensiven Wettkampf vorbereitest, besprich deinen Ernährungsplan mit ärztlichem Fachpersonal oder einer Sporternährungsberatung. Ignoriere keine Symptome: Bei Schwindel, Übelkeit, Verwirrtheit, Krämpfen oder Verdacht auf Hyponatriämie brich die Belastung ab und hol dir Hilfe. Die App wird „wie besehen“ bereitgestellt, ohne jegliche Gewährleistung.',
    ftLinks: 'Mitwirken',
    ftFaq: 'FAQ',
    ftIssues: 'Ideen & Fehler → GitHub Issues',
    ftRepo: 'Quellcode auf GitHub',
    ftSupport: 'Spendier mir einen Kaffee',
    ftSponsor: 'Unterstützen',
    ftContact: 'Kontakt aufnehmen',
    ftCopyright: '© 2026 Carb Fueling · Open Source',
    tourRouteTitle: 'Strecke & Ergebnis',
    tourRouteBody:
      'Das ist eine Beispielfahrt über 90 km. Gib die Distanz ein oder lade eine GPX-Datei, dazu Tempo und Bedingungen. Die Karten zeigen, ob Kohlenhydrate und Flüssigkeit gedeckt sind.',
    tourRouteBodyMobile:
      'Das ist eine Beispielfahrt über 90 km. Tippe hier, um Distanz und Tempo einzugeben, eine GPX-Datei zu laden oder die Bedingungen zu ändern.',
    tourChartTitle: 'Das Diagramm: Zufuhr vs. Bedarf',
    tourChartBody:
      'Durchgezogene Linie: aufgenommene Kohlenhydrate pro Stunde. Halte sie nah am Bedarf (gestrichelt) und unter der gepunkteten Aufnahmeobergrenze. Mehr unter „?“.',
    tourChartBodyMobile:
      'Durchgezogen: aufgenommene Kohlenhydrate pro Stunde. Gestrichelt: Bedarf. Bleib unter der gepunkteten Aufnahmeobergrenze. Wisch mit dem Finger darüber, um Werte abzulesen.',
    tourFillTitle: 'Eine Flasche auf der Strecke',
    tourFillBody:
      'Zieh den Balken, um die Flasche entlang der Strecke zu verschieben, oder eine Kante, um die Trinkstrecke zu ändern. Mit der Maus darüber änderst du den Inhalt.',
    tourFillBodyMobile:
      'Tippe auf eine Flasche, um sie zu öffnen. „Von“ und „bis“ platzieren sie auf der Strecke, die Knöpfe daneben ändern den Inhalt.',
    tourAutoplanTitle: 'Lass die App planen',
    tourAutoplanBody:
      'Klick auf „Plan vorschlagen“, um einen Plan aus Strecke, Ausrüstung und Produkten zu erstellen. Nimm ihn als Ausgangspunkt und verfeinere ihn im Diagramm.',
    tourAutoplanBodyMobile:
      'Öffne das Menü „Plan“ und wähle „Plan vorschlagen“. Er entsteht aus Strecke, Ausrüstung und Produkten; danach verfeinerst du ihn.',
    tourRecipesTitle: 'Rezepte und Drucken',
    tourRecipesBody:
      'Die Rezepte hier sagen, was in jede Flasche kommt. Drucke den Plan über das Menü „Mehr“ über dem Diagramm und nimm ihn mit.',
    tourRecipesBodyMobile:
      '„Flaschenrezepte“ sagt, was in jede Flasche kommt. Drucken oder teilen kannst du den Plan über das Menü „Plan“ oben.',
    tourNext: 'Weiter',
    tourBack: 'Zurück',
    tourSkip: 'Überspringen',
    tourStepLabel: 'Schritt',
    tourReplayButton: 'Zeig mir alles',
    tourConfirmTitle: 'Kurze Tour starten?',
    tourConfirmBody:
      'Die Tour ersetzt deinen Plan und deine Ausrüstung durch ein Beispiel. Mit „Meinen Plan zurückholen“ am Ende bekommst du alles zurück.',
    tourConfirmCancel: 'Abbrechen',
    tourConfirmStart: 'Tour starten',
    tourRestore: 'Meinen Plan zurückholen',
    tourKeepSample: 'Beispiel weiter erkunden',
    sampleBarText: 'Du siehst einen Beispielplan.',
    distanceH1: 'Verpflegungsplan für {dist}',
    distanceSummary:
      'Für etwa {hours} h Fahrt ({speed} km/h) nimm rund {carbs} g Kohlenhydrate und {fluid} L Flüssigkeit mit. Flaschen: {bottles}, Auffüllstopps: {stops}.',
    distanceBody1: 'Die genauen Mengen hängen von Strecke, Tempo und Wetter ab.',
    distanceBody2:
      'Wenn du hier bist, ist es wohl dein erstes Mal auf so einer Distanz — hier ein Plan zum Starten.',
    distanceBody3:
      'Der Planer zeigt, wie du das über die Zeit verteilst, und lässt dich den Plan an dich anpassen.',
    distanceStartTour: 'Zeig mir alles',
    distanceToPlanner: 'Zum Planer',
    sampleBarKeep: 'Beispiel behalten',
    setupTitle: 'Du & deine Ausrüstung',
    setupIntro: 'Drei kurze Fragen zu dir und deiner Ausrüstung. Jeder Plan baut darauf auf.',
    setupWeightTitle: 'Dein Gewicht',
    setupWeightWhere: 'Später änderbar in den Einstellungen.',
    setupWeightWhereMobile: 'Später änderbar im Tab „Ich“.',
    setupGearTitle: 'Flaschen, mit denen du fährst',
    setupGearHint: 'Hake an, was du hast, und stelle jeweils das Volumen ein.',
    setupGearWhere: 'Später änderbar unter Ausrüstung.',
    setupAddBottle: 'Flasche',
    setupAddFlask: 'Flask',
    setupAddBladder: 'Trinkblase',
    setupBottleName: 'Flasche',
    setupFlaskName: 'Flask',
    setupBladderName: 'Trinkblase',
    setupFoodTitle: 'Was du meist mitnimmst (optional)',
    setupFoodHint: 'Hake die Produkte an, die du unterwegs isst.',
    setupFoodWhere: 'Später änderbar unter Produkte.',
    setupOwnFoodPlaceholder: 'Eigenes Produkt',
    setupOwnFoodAdd: 'Hinzufügen',
    setupSkip: 'Überspringen',
    setupSave: 'Speichern',
    setupMenuItem: 'Du & deine Ausrüstung',
    hintRoute:
      'Gib jetzt hier deine Strecke ein: Distanz und Geschwindigkeit fürs Radfahren oder Distanz und Pace fürs Laufen.',
    hintRouteMobile:
      'Tippe jetzt hier und gib deine Strecke ein: Distanz und Geschwindigkeit fürs Radfahren oder Distanz und Pace fürs Laufen.',
    hintAutoplan: 'Erstelle deinen ersten Plan.',
    hintChart:
      'Der obere Streifen ist dein Magen: was er gerade verdaut. Im Diagramm darunter zeigt die gestrichelte Linie, wie viele Kohlenhydrate du brauchst, die durchgezogene, wie viele du aus Essen und Trinken tatsächlich aufnimmst. Die gepunktete ist die Aufnahmeobergrenze.\nKlick auf „?“ für mehr.',
    hintChartMobile:
      'Der obere Streifen ist dein Magen: was er gerade verdaut. Im Diagramm darunter zeigt die gestrichelte Linie, wie viele Kohlenhydrate du brauchst, die durchgezogene, wie viele du aus Essen und Trinken tatsächlich aufnimmst. Die gepunktete ist die Aufnahmeobergrenze.\nTipp auf „?“ für mehr.',
    hintClose: 'Tipps schließen',
    tabMix: 'Mix',
    editRoutePrefix: 'Strecke bearbeiten:',
    narrationRate:
      'Wie viele Kohlenhydrate du pro Stunde tatsächlich aufnimmst (Linie) im Vergleich zum Bedarf (gestrichelt). Gepunktet ist die Aufnahmeobergrenze.',
    narrationFluid:
      'Wie viel Flüssigkeit du pro Stunde trinkst (Linie) im Vergleich zum Schweißverlust (gestrichelt).',
    narrationProfile: 'Streckenprofil: Höhe über dem Meeresspiegel. Anstiege erhöhen den Bedarf.',
    scrubHint: 'Ziehen zum Ablesen',
    legendGpx: 'Ziel',
    chartHelpBtnLabel: 'Diagramm erklären',
    chartHelpTitle: 'So liest du dieses Diagramm',
    chartHelpFullTour: 'Zeig mir die ganze Tour',
    chartHelpEditTitle: 'Zum Plan hinzufügen',
    chartHelpAddFillBody:
      'Das „+“ am Ende einer Flaschenspur fügt in der größten freien Lücke eine Nachfüllung hinzu. Die Produktknöpfe unter dem Diagramm fügen Essen hinzu.',
    chartHelpAddFillBodyMobile:
      '„Füllung hinzufügen zu …“ setzt eine weitere Füllung in die größte freie Lücke der Flasche. Die Produktknöpfe weiter unten fügen Essen hinzu.',
    chartHelpAddStopBody:
      'Das „+“ neben dem Diagramm fügt einen Stopp hinzu, z. B. einen Laden. Zieh ihn auf den Kilometer, an dem du Essen oder Getränke kaufst.',
    chartHelpAddStopBodyMobile:
      'Der Knopf zum Hinzufügen eines Stopps in der Planliste markiert, wo du Essen oder Getränke kaufst: Kilometer und Namen eingeben.',
    chartHelpScrubNote:
      'Ziehe mit dem Finger über das Diagramm, um genaue Werte an jedem Punkt der Strecke zu sehen.',
    chartHelpAxisNote: 'Genaue Werte zeigen die Zahlen an der linken und unteren Achse.',
    chartHelpAbsorbedBody:
      'Das erhöht langsam die Menge an Kohlenhydraten, die deinem Körper zur Verfügung steht. Beim Planen der Strecke versuchst du, diese Linie so nah wie möglich am Bedarf zu halten. Die Farbe der Linie ändert sich je nachdem, was du gegessen hast.',
    chartHelpNeedBody:
      'So viele Kohlenhydrate verlangt die Strecke in dieser Stunde von dir, und so viele solltest du während der Belastung aufnehmen.',
    chartHelpCapBody:
      'Das Maximum, das dein Darm pro Stunde aufnehmen kann, egal wie viel du isst oder trinkst.',
    chartHelpGutBody:
      'Was du isst oder trinkst, gelangt in deinen Magen und wird dort langsam verdaut.',
    chartHelpDeficitLabel: 'Defizit',
    chartHelpDeficitBody:
      'Hier nimmst du weniger auf, als du brauchst, und riskierst einen Einbruch.',
    chartHelpFluidAbsorbedBody: 'Wie viel du in dieser Stunde tatsächlich trinkst.',
    chartHelpFluidCapBody:
      'Ungefähr, wie schnell der Magen Flüssigkeit an den Darm weitergibt. Darüber wechselt die Linie von Gelb über Orange zu Rot: Das zeigt ein steigendes Risiko eines Rückstaus, keine harte Grenze.',
    chartHelpSweatBody: 'Wie viel du über Schweiß verlierst, also dein Flüssigkeitsbedarf.',
    foodSection2: 'Essen',
    gearHintMobile:
      'Was an deinem Rad montiert ist. Volumen und erlaubter Inhalt bestimmen, wie viele Kohlenhydrate in eine Füllung passen.',
    mixHintMobile:
      'Zusammensetzung von Izo und Gel. Änderungen berechnen die Gramm pro Füllung und die Aufnahmeobergrenze neu.',
    absCapNoteMobile:
      'Bei diesem Verhältnis liegt die Grenze bei {cap} g/h — die gepunktete Linie im Diagramm.',
    gelPartsStepper: 'Gel-Portionen pro Füllung',
    foodStepwise: 'über Zeit',
    fNeedsStop: 'am Stopp',
    foodNeedsStop: 'am Stopp',
    autoplanButton: 'Plan vorschlagen',
    autoplanPreflightTitle: 'Bevor ich den Plan erstelle',
    autoplanPreflightReplaceNote:
      'Dadurch werden deine aktuellen Füllungen und dein Essen durch einen neuen Vorschlag ersetzt.',
    autoplanPreflightConfirm: 'Plan erstellen',
    autoplanRouteTitle: 'Strecke & Bedingungen',
    autoplanElevationLabel: 'Höhenprofil',
    autoplanWeightHintDesktop: 'Änderbar in den Einstellungen',
    autoplanWeightHintMobile: 'Änderbar im Tab „Ich“',
    autoplanStopsTitle: 'Deine Stopps',
    autoplanStopsTitleNone: 'Stopps',
    autoplanStopsAllow: 'Bei Bedarf',
    autoplanStopsAllowHint: 'Stopps kommen nur dorthin, wo die Strecke sie wirklich braucht.',
    autoplanStopsNone: 'Ohne Stopps',
    autoplanStopsNoneHint: 'Kein Anhalten: Der Plan macht das Beste aus dem, was du mitnimmst.',
    autoplanStopsKeepAndAdd: 'Ergänzen',
    autoplanStopsKeepAndAddHint:
      'Deine Stopps bleiben, neue kommen nur dort dazu, wo die Strecke sie wirklich braucht.',
    autoplanStopsKeepOnly: 'Nur meine',
    autoplanStopsKeepOnlyHint: 'Keine neuen Stopps: Wir machen das Beste aus denen, die du hast.',
    autoplanStopsClear: 'Von vorn',
    autoplanStopsClearHint:
      'Wir entfernen deine Stopps und planen die Strecke von null, als gäbe es keine.',
    autoplanGearTitle: 'Ausrüstung, die du mitnimmst',
    autoplanGearHint:
      'Entferne das Häkchen bei allem, was du heute nicht mitnimmst. Das gilt nur für diesen Plan, deine gespeicherte Ausrüstung bleibt unverändert.',
    autoplanGearEditLink: 'Ausrüstung bearbeiten',
    autoplanFoodEditLink: 'Produkte bearbeiten',
    autoplanFoodTitle: 'Essen',
    autoplanDialogHint:
      'Lege fest, wie viel du von jedem mitnimmst, und ziehe die Einträge in die Reihenfolge, in der du danach greifst. Oben steht die erste Wahl.',
    autoplanDialogCountLabel: 'Anzahl',
    autoplanDialogNeedsStop: 'Dieses Produkt braucht einen Stopp',
    autoplanDialogCancel: 'Abbrechen',
    autoplanShortRideNote:
      'Diese Fahrt dauert unter einer Stunde. So kurze Belastungen brauchen meist keine Kohlenhydrate, daher haben wir nur Wasser eingeplant.',
    autoplanNeedsDuration: 'Gib zuerst Distanz und Tempo ein (oder eine Fahrzeit).',
    autoplanAppliedNote:
      'Das ist ein Basisvorschlag: Passe ihn an deine eigenen Erfahrungen und Vorlieben an.',
    autoplanAppliedDismiss: 'OK',
    autoplanThinkingTitle: 'Ich suche einen besseren Plan…',
    autoplanThinkingCancel: 'Nicht weiter suchen',
    autoplanThinkingShared: [
      'Ich prüfe, ob es ohne Stopp geht. Geht nicht. Ich prüfe noch mal.',
      'Habe gerade einen Plan mit vier Colas verworfen. Zu deinem Besten.',
      "Diesmal hat's einen Schwierigen erwischt.",
      'Ich mische Elektrolyte in Gedanken. Bisher hat sich alles aufgelöst.',
      'Es lohnt sich wirklich zu warten. Wahrscheinlich.',
      'Ich verhandle mit deinem Magen.',
      'Ich suche einen Laden, der sonntags offen hat.',
      'Ich überlege mir eine Banane. Die Banane überlegt sich mich.',
      'Gel oder kein Gel, das ist hier die Frage.',
      'Mittagessen in der Mitte oder am Ende? Kellner, noch einen Moment, bitte.',
      'Habe ein virtuelles Gel gegessen. Nichts gespürt.',
      'Habe gerade den perfekten Plan erfunden. Leider für eine andere Strecke.',
      'Mein Prozessor bittet um Nachschub.',
      'Ich verwerfe einen Plan mit drei Mittagessen. War verlockend, ich weiß.',
      'Gleich geschafft. So ein „gleich“ wie auf dem Schild „Gipfel noch 2 km“.',
      'Der Plan ist gut. Ich suche einen, der gut und hübsch ist.',
      'Rechentempo: Zone 2. Vernünftig, für die lange Strecke.',
    ],
    autoplanThinkingCycling: [
      'Ich rechne. Du pumpst in der Zeit die Reifen auf.',
      'Ich zähle Trinkflaschen. Komme auf sieben. Zähle noch mal.',
      'Langsamer als du am Berg, aber genauer.',
      'Gleich geschafft. Sagt jeder vor der letzten Steigung.',
      'Hätte ich Beine, wäre ich längst da.',
      'Ich fahre im Windschatten eines besseren Plans. Gleich überhole ich ihn.',
      'Ich prüfe, ob Radfahrer wirklich Wasser brauchen. Brauchen sie.',
      'Meine Lüfter drehen schneller als deine Trittfrequenz.',
      'Ich rechne das so genau, wie du deine Watt auf Strava zählst.',
      'Ich suche einen Plan ohne platten Reifen. Das kann ich nicht versprechen.',
      'Ich zähle Stopps. Jeder würde gern beim Bäcker halten.',
    ],
    autoplanThinkingRunning: [
      'Ich rechne. Du schnürst in der Zeit ordentlich deine Schuhe.',
      'Langsamer als du am Berg, aber ich gehe nicht zum Gehen über.',
      'Gleich geschafft. Sagt jeder vor dem letzten Anstieg.',
      'Hätte ich Beine, wäre ich längst im Ziel. Und hätte Blasen.',
      'Ich prüfe, ob Läufer wirklich Wasser brauchen. Brauchen sie.',
      'Ich zähle die Taschen an der Laufweste. Immer eine zu wenig.',
      'Ich suche einen Plan ohne wunde Fersen. Das kann ich nicht versprechen.',
      'Ich rechne das so genau, wie du dein Tempo pro Kilometer misst.',
      'Ich überhole den Plan an der Verpflegungsstation. Der Becher flog ins Gebüsch.',
      'Ich stopfe Gels in die Laufweste. Eins fällt immer raus.',
      'Gel bei 30 km? Bei 32? Der Mann mit dem Hammer klopft so oder so.',
    ],
    foodAddProduct: '+ Produkt hinzufügen',
    meWeight: 'Gewicht',
    meApp: 'App',
    meLanguage: 'Sprache',
    meView: 'Anzeigemodus',
    mixSheetTitle: 'Flaschenrezepte',
    mixSheetSubtitle: 'Gramm zum Abmessen für jede Füllung',
    mixSheetEmpty: 'Keine Füllungen · —',
    mixRowSugar: 'Kohlenhydrate',
    mixRowMalto: 'Maltodextrin',
    mixRowFructose: 'Fruktose',
    mixRowSalt: 'Salz',
    mixRowCitric: 'Zitronensäure',
    mixRowWater: 'Wasser',
    routeSheetTitleCycling: 'RADSTRECKE & BEDINGUNGEN',
    routeSheetTitleRunning: 'LAUFSTRECKE & BEDINGUNGEN',
    routeSheetPreStart: 'VOR DEM START',
    routeSheetIntensity: 'Intensität',
    routeSheetTemp: 'Temperatur',
    routeSheetGpxSection: 'GPX-PROFIL',
    routeSheetGpxNote:
      'Ein aktiviertes Profil verändert den Bedarf an Anstiegen. Das Augensymbol über dem Diagramm zeigt das Profil selbst.',
    routeSheetLoadFile: 'Datei laden',
    routeSheetDone: 'Fertig',
    shopSheetTitle: 'ORIENTIERUNGSPUNKT',
    shopSheetKm: 'Kilometer',
    shopSheetName: 'Name',
    shopSheetAdd: 'Hinzufügen',
    shopDefaultName: 'Laden',
    combineFillCheckbox: 'Zusammen vorbereiten',
    combineSectionTitle: 'Gemeinsame Portion',
    combineSectionHint:
      'Wähle die Füllungen aus, die du zusammen vorbereitest (beliebige Flasche, beliebiger Zeitpunkt), um eine gemeinsame Portion statt einzelner Rezepte zu sehen.',
    combineBottles: 'Flaschen',
    combineNote: 'In der gemeinsamen Portion oben enthalten.',
    combineMixedLabel: 'Izo + Gel',
    combinePourLabel: 'Wie viel kommt in welche Flasche',
    combineCrossTypeConfirmTitle: 'Izo und Gel zu einer Portion zusammenfassen?',
    combineCrossTypeConfirmBody:
      'Diese gemeinsame Portion übernimmt das Malto:Fruktose-Verhältnis, das Salz und den Zitronensäure-Anteil (Menge und Quelle) aus deinen Izo-Einstellungen. Die eigenen Gel-Werte bleiben gespeichert, gelten aber nicht für diese Portion — bearbeite sie stattdessen unter Izo. Die Gel-Konzentration (g/100 ml) wird weiterhin separat eingestellt.',
    combineCrossTypeConfirmCancel: 'Abbrechen',
    gelLockedNote:
      'Du hast eine gemeinsame Portion: Verhältnis, Salz und Zitronensäure des Gels werden von Izo übernommen. Bearbeite sie dort.',
    unlockGelButton: 'Entsperren',
    combineCrossTypeConfirmConfirm: 'Zusammenfassen',
    bidonComposition: 'FLASCHENREZEPTE',
    perFillGrams: 'Gramm pro Füllung ›',
    addLandmark: 'Orientierungspunkt hinzufügen',
    noGap: 'keine freie Lücke',
    noRoomHint: 'Kein Platz',
    stepFrom: 'von',
    stepTo: 'bis',
    stepAt: 'bei km',
    stepPortion: 'Portion',
    rateInSegmentSuffix: ' g/h in diesem Abschnitt',
    eatenOnceLabel: 'einmalig gegessen',
    carbCardTitle: 'Kohlenhydrate',
    inPlanSuffix: '× im Plan',
    planDataSection: 'Plandaten',
    planDataHint:
      'Speichere deinen gesamten Plan (Strecke, Ausrüstung, Mix, Produkte, Läden) in einer Datei oder lade eine Sicherung auf einem anderen Gerät.',
    exportPlanButton: 'Plan herunterladen',
    importPlanButton: 'Plan laden',
    importPlanConfirmTitle: 'Aktuellen Plan ersetzen?',
    importPlanConfirmBody:
      'Der Import überschreibt deine aktuelle Strecke, Ausrüstung, Mix, Produkte und Stopps mit den Daten aus der Datei. Du kannst das mit ↶ rückgängig machen, bis du die Seite neu lädst.',
    importPlanConfirmCancel: 'Abbrechen',
    importPlanConfirmConfirm: 'Importieren',
    importPlanError:
      'Datei konnte nicht gelesen werden. Prüfe, ob es ein gültiger Planexport aus Carb Fueling ist.',
    importPlanSuccess: 'Plan importiert.',
    sharedPlanConfirmTitle: 'Ein geteilter Plan wurde geöffnet',
    sharedPlanConfirmBody:
      'Laden? Dein aktueller Plan wird ersetzt: Strecke, Ausrüstung, Mix, Produkte und Stopps. Du kannst das mit ↶ rückgängig machen, bis du die Seite neu lädst.',
    sharedPlanConfirmCancel: 'Abbrechen',
    sharedPlanConfirmConfirm: 'Laden',
    sharePlanButton: 'Teilen',
    sharePanelTitle: 'Plan teilen',
    shareIncludeWeight: 'Mein Gewicht teilen',
    shareCopyLink: 'Link kopieren',
    shareCopyText: 'Text kopieren',
    shareCopyImage: 'Bild kopieren',
    shareDownloadPng: 'PNG herunterladen',
    shareCopied: 'In die Zwischenablage kopiert.',
    shareCopyError: 'Kopieren fehlgeschlagen. Text markieren und manuell kopieren.',
    shareCopyImageError: 'Bild konnte nicht kopiert werden. Nutze „PNG herunterladen“.',
    shareDownloadError: 'Datei konnte nicht gespeichert werden. Versuch es noch einmal.',
    shareQrTooLarge: 'Dieser Plan ist zu groß für einen QR-Code. Teile stattdessen den Link.',
    shareFileBadge: 'abzeichen',
    shareFileQr: 'qr',
    shareFileChart: 'diagramm',
    shareFormatLink: 'Nur Link',
    shareFormatLinkHint: 'Überall einfügen: Er öffnet deinen Plan.',
    shareFormatText: 'Link mit Kurztext',
    shareFormatTextHint:
      'Ein Satz Zusammenfassung plus Link, für Beiträge und Beschreibungen ohne Linkvorschau.',
    shareFormatBadge: 'Badge',
    shareFormatBadgeHint: 'Die wichtigsten Zahlen neben den Kurven für Kohlenhydrate und Trinken.',
    shareFormatQr: 'Nur QR',
    shareFormatQrHint: 'Scanne ihn mit dem Handy und bestätige das Laden.',
    shareFormatChart: 'Diagramm mit Bildunterschrift',
    shareFormatChartHint: 'Die Angebots- und Bedarfskurve mit einer Zeile Text.',
    shareBlurbTemplate: 'Carb fueling: {dist}km in {dur}, {gph} g/h, {hyd}, {stops}.',
    shareStatDistance: 'Distanz',
    shareStatDuration: 'Dauer',
    shareStatCarbs: 'Kohlenhydrate',
    shareStatHydration: 'Flüssigkeit',
    shareStatVessels: 'Flaschen',
    shareStatStops: 'Stopps',
    shareLegendCarbs: 'Kohlenhydrate',
    shareLegendWater: 'Wasser',
    shareStopsPlural: { one: 'Stopp', other: 'Stopps' },
    shareNextFormat: 'Nächstes Format',
    sharePrevFormat: 'Vorheriges Format',
    exportPlanError: 'Datei konnte nicht gespeichert werden. Bitte versuche es erneut.',
    clearPlanButton: 'Neu starten',
    undoButton: 'Rückgängig',
    redoButton: 'Wiederholen',
    moreMenuButton: 'Mehr',
    planMenuButton: 'Plan',
    printPlanButton: 'Drucken',
    printStripBottles: 'Flaschen',
    printStripFood: 'Essen',
    printStripStops: 'Stopps',
    printCutHint: 'Ausschneiden und ans Oberrohr kleben',
    clearPlanConfirmTitle: 'Neu starten?',
    clearPlanConfirmBody:
      'Das entfernt Füllungen, Essen und Stopps von deiner Strecke. Strecke, Ausrüstung und Mix bleiben unverändert. Du kannst das mit ↶ rückgängig machen, bis du die Seite neu lädst.',
    clearPlanConfirmCancel: 'Abbrechen',
    clearPlanConfirmConfirm: 'Neu starten',
    recoveryLabel: 'Regeneration',
    recoveryHint:
      'Die Menge an Kohlenhydraten, die du nach der Fahrt essen solltest, um die Glykogenspeicher der Muskeln aufzufüllen.',
    carbRateHint:
      'Die Farbe des Balkens zeigt deine tatsächliche Zufuhrrate (g/h) im Vergleich zum Bedarf dieser Strecke, nicht den Prozentsatz darüber. Er wird grün, sobald du zuführst, was die Strecke braucht; liegt der Bedarf über etwa 40 g/h, reicht es, 40 g/h zu erreichen (bei niedriger Intensität 30 g/h), da mehr Kohlenhydrate darüber hinaus kaum noch helfen. Dunkelrot bedeutet, dass die geplante Rate über der Aufnahmeobergrenze liegt: Der Überschuss bleibt im Magen und zieht Wasser an, was bei Überessen zu Übelkeit oder Blähungen führt. Liegt die geplante Rate nicht darüber, wird der Balken unter 1h Fahr- oder Laufzeit grau, weil Kohlenhydrate über so kurze Zeit ohnehin kaum eine Rolle spielen.',
    waterBalanceHint:
      'Ein Minus ist ein Defizit gegenüber deinem Schweißverlust, ein Plus bedeutet, dass du mehr trinkst, als du verlierst. Das tolerierbare Defizit sinkt mit steigender Temperatur; ein Überschuss birgt das Risiko einer Hyponatriämie.',
    waterBalanceHintLink: 'So liest du das →',
    waterBalanceAria: 'Was die Flüssigkeitsbilanz bedeutet',
    waterBalanceLabel: 'Flüssigkeitsbilanz in % der Körpermasse',
  },
  it: {
    tagline: 'pianificatore di carboidrati e idratazione',
    desktop: 'Computer',
    mobile: 'Telefono',
    routeCycling: 'Percorso in bici',
    routeRunning: 'Percorso di corsa',
    byRoute: 'Distanza + ritmo',
    byTime: 'Tempo',
    distance: 'Distanza',
    speed: 'Velocità media',
    sportCycling: 'Bici',
    sportRunning: 'Corsa',
    pace: 'Ritmo (min/km)',
    hours: 'Ore',
    minutes: 'Minuti',
    duration: 'Durata',
    weight: 'Peso',
    preMealCarbs: 'Carboidrati prima della partenza',
    preMealMinutes: 'Tempo dal pasto alla partenza',
    intensity: 'Intensità',
    intensityHint:
      "Bassa = riesci a parlare comodamente con frasi complete. Media = parli ancora, ma con frasi brevi. Alta = riesci a malapena a parlare e pensi solo a respirare. Da questo dipende quanti carboidrati all'ora pianifica l'app, e Alta riduce anche il limite di assorbimento.",
    intensityInfoBtnLabel: 'Spiega intensità',
    low: 'Bassa',
    medium: 'Media',
    high: 'Alta',
    temp: 'Temperatura',
    carbsPerHour: 'Fabbisogno',
    gear: 'La mia attrezzatura',
    settings: 'Impostazioni',
    profile: 'Profilo',
    addGear: 'Aggiungi borraccia',
    savedLocally: 'Salvato localmente',
    canCarry: 'Può contenere:',
    gelPartsLabel: 'porzioni',
    gearHint:
      'Nome, capacità e cosa può contenere questa borraccia. Il gel si divide in tante porzioni quante ne imposti qui.',
    settingsHint:
      'Tutto viene salvato in questo browser (localStorage) — nessun account, nessun server.',
    curve: 'Pianificazione',
    gutHint:
      'Questo è il tuo stomaco: la fascia in alto mostra cosa contiene e quanto velocemente viene digerito, fino al limite di capacità.',
    curveHint:
      'La linea continua e spessa è il ritmo a cui assorbi i carboidrati. Le aree color ruggine sono le ore in cui assorbi meno di quanto ti serve.',
    absorbed: 'Assorbito',
    gutLane: 'Nello stomaco',
    need: 'Fabbisogno',
    timeline: 'Programma',
    axisTime: 'ore',
    gutOver: 'Troppo in una volta — ',
    carbOverCapLabel: 'oltre il limite di assorbimento',
    carbUnneededLabel: 'sforzo sotto 1 h',
    gutAt: ' g fermi nello stomaco verso ',
    dry: 'Buco nel rifornimento: ',
    dryAt: ' senza carboidrati, verso ',
    carbMode: 'Carboidrati (g/h)',
    fluidMode: 'Idratazione (ml/h)',
    tDry: 'Buco più lungo',
    legFluid: 'Liquidi',
    legSweat: 'Sudore',
    legCap: 'Limite di assorbimento',
    capNote: 'Limite di assorbimento: ',
    capNote2:
      " — è il massimo che il tuo intestino può assorbire in un'ora, indipendentemente da quanto mangi; l'eccedenza non sparisce, resta ad aspettare nello stomaco. Il limite sale se mescoli glucosio e fruttosio, perché vengono assorbiti attraverso due vie separate (glucosio ca. 60 g/h, il fruttosio aggiunge ca. 30 g/h). Per questo è calcolato dal tuo rapporto maltodestrine:fruttosio (Jeukendrup, rassegne 2010–2014).",
    capNoteFluid:
      "Limite di assorbimento: ca. 900 ml/h — è più o meno la velocità con cui lo stomaco passa liquido all'intestino sotto sforzo (linea tratteggiata); nella pratica varia di qualche centinaio di ml a seconda di intensità e allenamento intestinale. Sopra questo ritmo la linea passa dal giallo all'arancione al rosso — un segnale di rischio crescente, non un limite netto. Nel totale di idratazione conta comunque solo ciò che lo stomaco ha fatto in tempo a smaltire prima della fine del percorso.",
    tAbsorbed: 'Assorbito',
    tCap: 'Limite di assorbimento',
    tGutPeak: 'Picco nello stomaco',
    timelineHint:
      'Anteprima: posizione, estensione e contenuto di ogni ricarica si impostano sul grafico sopra.',
    dragHint:
      'Le barre non si sovrappongono mai — una barra trascinata si accorcia per stare in uno spazio stretto. I trattini delle porzioni di gel si spostano separatamente.',
    addFuel: 'Aggiungi cibo:',
    removeItem: 'Rimuovi',
    addShopStop: 'Aggiungi tappa',
    addFillTo: 'Aggiungi una ricarica a ',
    emptyLaneHint: 'Clicca + per aggiungere una ricarica',
    coverage: 'Fabbisogno coperto',
    summary: 'Riepilogo',
    hydration: 'Idratazione',
    sweatLoss: 'Perdita',
    planned: 'Pianificato',
    needSum: 'Fabbisogno',
    recipes: 'Ricette per borraccia',
    recipesHint: 'Grammi da misurare per ogni ricarica (per borraccia, flask o barattolo).',
    ratio: 'Maltodestrine : Fruttosio',
    mixRatioHint:
      "Maltodestrine e fruttosio vengono assorbiti attraverso due vie intestinali separate. Se li combini, il corpo assimila più carboidrati all'ora che con la sola maltodestrina. Il preset «Izo» ha un rapporto 2:1, ma lo zucchero comune (naturalmente circa 1:1 glucosio-fruttosio) o il miele (circa 0,8:1) danno un effetto simile — sono equivalenti naturali già pronti della stessa miscela. Con un intestino ben allenato funziona bene anche un rapporto 1,2:1.",
    mixSugarBlendHeader: 'Miscela di zuccheri — rapporto Maltodestrine su Fruttosio',
    mixSugarAmountIzo: 'Quanto zucchero (totale) deve avere la bevanda',
    mixSugarAmountGel: 'Quanto zucchero (totale) deve avere il gel',
    mixSaltAmount: 'Integrazione di sali minerali: sale',
    ratioLabelSugar: 'Zucchero',
    ratioLabelHoney: 'Miele',
    concLabel: 'carboidrati',
    saltLabel: 'sale',
    citricLabel: 'acido citrico',
    citricSourceLabel: 'Acido',
    mixFlavorHeader: 'Aggiunta di gusto per ridurre la dolcezza',
    mixCitricHint:
      "L'acido citrico è solo questione di gusto: non influisce sulla velocità di assorbimento dei carboidrati.",
    citricSourceCitric: 'Acido citrico',
    citricSourceLemon: 'Limone',
    citricSourceLime: 'Lime',
    citricSourceLemonJuice: 'Succo di limone',
    citricSourceLimeJuice: 'Succo di lime',
    citricFieldLemon: 'Limone fresco',
    citricFieldLime: 'Lime fresco',
    citricFieldLemonJuice: 'Succo di limone in bottiglia',
    citricFieldLimeJuice: 'Succo di lime in bottiglia',
    gelConcLabel: 'carboidrati',
    per100: 'g/100 ml',
    per100Ml: 'ml/100 ml',
    per100Fruit: '%/100 ml',
    mixIzo: 'Bevanda',
    mixGel: 'Gel',
    target: 'Obiettivo',
    mobileNotesTitle: 'Regole della versione mobile',
    tCarbs: 'Carboidrati totali',
    tTarget: 'Obiettivo',
    tGap: 'Differenza',
    tKcal: 'Energia',
    tDrink: 'Dai liquidi',
    tSolid: 'Dal cibo',
    tRefills: 'Ricariche',
    tPortions: 'Porzioni di gel',
    tabPlan: 'Piano',
    tabGear: 'Attrezzatura',
    tabFood: 'Prodotti',
    tabMe: 'Io',
    ok: "L'apporto segue il fabbisogno in modo regolare. Calo maggiore: ",
    low2: 'Pochi carboidrati — aggiungi un elemento nella seconda metà del percorso.',
    over: 'Sopra il fabbisogno — rischio di problemi di stomaco.',
    dip: ' g sotto la curva verso ',
    hydOk: 'I liquidi coprono la perdita. Bevi con regolarità.',
    hydLow: 'Pianifica una ricarica o una borraccia in più.',
    gpx: 'Profilo GPX',
    gpxNone: 'Nessun file GPX · profilo piatto',
    gpxOn: 'Attivo',
    gpxOff: 'Spento',
    gpxPick: 'Carica',
    gpxBad: 'Impossibile leggere questo file GPX.',
    shot: 'in un colpo',
    sipped: 'a sorsi',
    water: 'Acqua',
    izo: 'Izo',
    gel: 'Gel',
    fill: 'Riempimento',
    refills: 'ricariche',
    addFill: '+ ricarica quando è vuota',
    noRoom: 'nessuno spazio libero',
    foodLane: 'Cibo / extra',
    foodLaneSub: 'possono sovrapporsi',
    addFoodHint: 'scegli dalla lista sotto il grafico',
    portions: 'porzioni',
    malto: 'Maltodestrine',
    fructose: 'Fruttosio',
    salt: 'Sale',
    citric: 'Acido citrico',
    waterFill: 'Acqua',
    carbsIn: 'Carboidrati',
    perPortion: 'A porzione',
    refillAt: 'ricarica a ',
    langName: 'Italiano',
    langShort: 'IT',
    itemsSuffix: 'elementi',
    newVessel: 'Nuova borraccia',
    viewLabel: 'Modalità di visualizzazione',
    viewAuto: 'Auto',
    autoDetected: 'rilevato automaticamente: ',
    themeToggleLabel: 'Cambia tema (auto/chiaro/scuro)',
    themeLabel: 'Tema',
    themeAuto: 'Auto',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    viewModeConfirmTitle: 'Forzare questa visualizzazione?',
    viewModeConfirmBody:
      'Lo schermo smetterà di adattarsi automaticamente al dispositivo. Puoi cambiarlo di nuovo in qualsiasi momento dallo stesso punto.',
    viewModeConfirmCancel: 'Annulla',
    viewModeConfirmConfirm: 'Forza',
    mixSection: 'Miscela',
    editInSettings: 'impostazioni della miscela',
    ratioCustom: 'personalizzato',
    resetDefaults: 'Ripristina i valori predefiniti',
    foodSection: 'Cibo ed extra',
    addFoodItem: 'Aggiungi prodotto',
    newFood: 'Nuovo prodotto',
    fName: 'prodotto',
    fCarbs: 'carboidrati (g)',
    fMl: 'liquido (ml)',
    fCont: 'nel tempo',
    fContHeader: 'rilascio',
    foodSectionHint:
      'I prodotti della tua lista compaiono come pulsanti sotto il grafico. Indica solo i carboidrati per porzione (non il peso della barretta) ed eventuale liquido.',
    foodContHint:
      'Attivando «nel tempo» il prodotto compare lentamente sul grafico, distribuito su più chilometri: una banana la mangi subito, le caramelle gommose invece le sgranocchi strada facendo.',
    mixHintPre: 'Qui imposti la composizione della tua bevanda e del gel: ',
    mixHintLink1: 'rapporto degli zuccheri',
    mixHintMid1: ' (funzionano anche ',
    mixHintLink2: 'zucchero comune o miele',
    mixHintMid2: '), ',
    mixHintLink3: 'sale',
    mixHintMid3: " e un'",
    mixHintLink4: 'aggiunta di gusto',
    mixHintPost:
      '. I valori sono per 100 ml, da qui vengono calcolati i grammi per ogni ricarica del piano.',
    notes: [
      {
        title: 'Una corsia per ogni borraccia',
        body: "Borraccia grande, borraccia piccola, flask — ognuna ha la sua corsia, quindi il gel non può finire nella borraccia dell'izo.",
      },
      {
        title: 'Ricarica quando è vuota',
        body: 'Le ricariche non si sovrappongono mai: una barra si ferma accanto a quella vicina, e + inserisce una ricarica in uno spazio libero.',
      },
      {
        title: 'Cibo a parte',
        body: 'Banana e caramelle gommose possono sovrapporsi, una birra analcolica la prendi una volta sola al punto di ristoro — per questo hanno una corsia propria.',
      },
      {
        title: 'Ricetta per borraccia',
        body: 'La scheda «Ricette per borraccia» calcola i grammi di maltodestrine, fruttosio, sale e acido citrico per ogni singola ricarica.',
      },
    ],
    ftAboutBody:
      "Carb Fueling calcola quanti carboidrati e quanto liquido portare su un percorso (in base a distanza, ritmo e intensità, e per il liquido anche a peso e temperatura), e poi li distribuisce nel tempo tra borracce, flask e cibo. Il tuo piano, l'attrezzatura e la lista prodotti restano salvati in questo browser.",
    ftPrivacy:
      'Nessun account, nessun server, nessun cookie. Conteggio visite anonimo (GoatCounter) — nessun tracciamento tra siti.',
    ftLegal: 'Note legali',
    ftLegalBody:
      "Questo è uno strumento educativo e di pianificazione — non è un consiglio medico, dietetico o di allenamento e non sostituisce un professionista. Tutti i valori sono stime basate su modelli medi; il tuo reale fabbisogno, la tolleranza intestinale, lo stato di idratazione e la risposta allo sforzo possono differire in modo significativo. Usi l'app sotto la tua responsabilità e a tuo esclusivo rischio. L'autore non si assume alcuna responsabilità per conseguenze sulla salute, infortuni, danni, perdite o decisioni prese sulla base di questi risultati — in particolare non risponde della tua salute o della tua vita. Se hai una condizione medica (tra cui diabete, malattie renali, cardiache o gastrointestinali), assumi farmaci, sei incinta o ti stai preparando per un evento lungo o molto intenso, discuti il tuo piano alimentare con un medico o un dietista sportivo. Non ignorare i sintomi: in caso di vertigini, nausea, disorientamento, crampi o sospetta iponatriemia, fermati e cerca aiuto. L'app viene fornita «così com'è», senza alcuna garanzia.",
    ftLinks: 'Contribuisci',
    ftFaq: 'FAQ',
    ftIssues: 'Idee e bug → GitHub Issues',
    ftRepo: 'Codice sorgente su GitHub',
    ftSupport: 'Offrimi un caffè',
    ftSponsor: 'Sostieni',
    ftContact: 'Scrivimi',
    ftSources2: 'Perdita di sudore: una stima da peso, intensità e temperatura.',
    ftCopyright: '© 2026 Carb Fueling · open source',
    tourRouteTitle: 'Percorso e risultato',
    tourRouteBody:
      'Questa è un’uscita di esempio di 90 km. Imposta la distanza o carica un file GPX, poi ritmo e condizioni. Le schede mostrano se carboidrati e liquidi sono coperti.',
    tourRouteBodyMobile:
      'Questa è un’uscita di esempio di 90 km. Tocca qui per impostare distanza e ritmo, caricare un file GPX o cambiare le condizioni.',
    tourChartTitle: 'Il grafico: apporto e fabbisogno',
    tourChartBody:
      'Linea continua: carboidrati assorbiti all’ora. Tienila vicino al fabbisogno (tratteggiata) e sotto il limite di assorbimento punteggiato. Altro sotto «?».',
    tourChartBodyMobile:
      'Linea continua: carboidrati assorbiti all’ora. Tratteggiata: fabbisogno. Resta sotto il limite di assorbimento punteggiato. Scorri col dito per leggere i valori.',
    tourFillTitle: 'Una borraccia sul percorso',
    tourFillBody:
      'Trascina la barra per spostare la borraccia lungo il percorso, o un bordo per cambiare quanto dura. Passaci sopra col mouse per cambiarne il contenuto.',
    tourFillBodyMobile:
      'Tocca una borraccia per aprirla. «Da» e «a» la collocano sul percorso; i pulsanti accanto ne cambiano il contenuto.',
    tourAutoplanTitle: 'Lascia fare all’app',
    tourAutoplanBody:
      'Clicca «Suggerisci un piano» per crearne uno da percorso, attrezzatura e prodotti. Usalo come punto di partenza e rifiniscilo sul grafico.',
    tourAutoplanBodyMobile:
      'Apri il menu «Piano» e scegli «Suggerisci un piano». Nasce da percorso, attrezzatura e prodotti; poi lo rifinisci tu.',
    tourRecipesTitle: 'Ricette e stampa',
    tourRecipesBody:
      'Le ricette qui dicono cosa mettere in ogni borraccia. Stampa il piano dal menu «Altro» sopra il grafico e portalo con te.',
    tourRecipesBodyMobile:
      '«Ricette per borraccia» dice cosa mettere in ogni borraccia. Stampa o condividi il piano dal menu «Piano» in alto.',
    tourNext: 'Avanti',
    tourBack: 'Indietro',
    tourSkip: 'Salta',
    tourStepLabel: 'Passo',
    tourReplayButton: 'Fammi fare un giro',
    tourConfirmTitle: 'Fare un giro guidato?',
    tourConfirmBody:
      'Il tour sostituisce piano e attrezzatura con un esempio. «Ripristina il mio piano» alla fine te li restituisce.',
    tourConfirmCancel: 'Annulla',
    tourConfirmStart: 'Avvia il tour',
    tourRestore: 'Ripristina il mio piano',
    tourKeepSample: 'Continua con l’esempio',
    sampleBarText: 'Stai guardando un piano di esempio.',
    distanceH1: 'Piano di alimentazione per {dist}',
    distanceSummary:
      'Per circa {hours} h di uscita ({speed} km/h) porta circa {carbs} g di carboidrati e {fluid} L di liquidi. Borracce: {bottles}, soste per rifornirsi: {stops}.',
    distanceBody1: 'Le quantità esatte dipendono da percorso, ritmo e meteo.',
    distanceBody2:
      'Se sei qui, probabilmente è la prima volta che affronti una distanza così lunga: ecco un piano da cui partire.',
    distanceBody3: 'Il planner mostra come distribuirlo nel tempo e ti lascia adattarlo a te.',
    distanceStartTour: 'Fammi fare un giro',
    distanceToPlanner: 'Vai al planner',
    sampleBarKeep: 'Tieni l’esempio',
    setupTitle: 'Tu e la tua attrezzatura',
    setupIntro: 'Tre domande veloci su di te e sulla tua attrezzatura. Ogni piano parte da qui.',
    setupWeightTitle: 'Il tuo peso',
    setupWeightWhere: 'Puoi cambiarlo poi in Impostazioni.',
    setupWeightWhereMobile: 'Puoi cambiarlo poi nella scheda Io.',
    setupGearTitle: 'Le borracce che usi',
    setupGearHint: 'Spunta quello che hai e imposta il volume di ognuna.',
    setupGearWhere: 'Puoi cambiarlo poi in Attrezzatura.',
    setupAddBottle: 'Borraccia',
    setupAddFlask: 'Flask',
    setupAddBladder: 'Sacca idrica',
    setupBottleName: 'Borraccia',
    setupFlaskName: 'Flask',
    setupBladderName: 'Sacca idrica',
    setupFoodTitle: 'Cosa porti di solito (facoltativo)',
    setupFoodHint: 'Spunta i prodotti che mangi in movimento.',
    setupFoodWhere: 'Puoi cambiarlo poi in Prodotti.',
    setupOwnFoodPlaceholder: 'Prodotto tuo',
    setupOwnFoodAdd: 'Aggiungi',
    setupSkip: 'Salta',
    setupSave: 'Salva',
    setupMenuItem: 'Tu e la tua attrezzatura',
    hintRoute:
      'Ora inserisci qui il percorso: distanza e velocità per la bici, o distanza e ritmo per la corsa.',
    hintRouteMobile:
      'Ora tocca qui e inserisci il percorso: distanza e velocità per la bici, o distanza e ritmo per la corsa.',
    hintAutoplan: 'Genera il tuo primo piano.',
    hintChart:
      'La striscia in alto è il tuo stomaco: ciò che sta digerendo ora. Nel grafico sotto, la linea tratteggiata è quanti carboidrati ti servono, quella continua quanti ne assorbi davvero da cibo e bevande. Quella punteggiata è il limite di assorbimento.\nClicca ‘?’ per saperne di più.',
    hintChartMobile:
      'La striscia in alto è il tuo stomaco: ciò che sta digerendo ora. Nel grafico sotto, la linea tratteggiata è quanti carboidrati ti servono, quella continua quanti ne assorbi davvero da cibo e bevande. Quella punteggiata è il limite di assorbimento.\nTocca ‘?’ per saperne di più.',
    hintClose: 'Chiudi i suggerimenti',
    tabMix: 'Mix',
    editRoutePrefix: 'Modifica percorso:',
    narrationRate:
      "Quanti carboidrati all'ora stai davvero assorbendo (linea) rispetto al fabbisogno (tratteggiata). Punteggiata è il limite di assorbimento.",
    narrationFluid:
      "Quanto liquido bevi all'ora (linea) rispetto a quanto perdi con il sudore (tratteggiata).",
    narrationProfile:
      'Profilo del percorso: altitudine sul livello del mare. Le salite aumentano il fabbisogno.',
    scrubHint: 'trascina per leggere',
    legendGpx: 'obiettivo',
    chartHelpBtnLabel: 'Spiega il grafico',
    chartHelpTitle: 'Come leggere questo grafico',
    chartHelpFullTour: 'Mostrami tutto il tour',
    chartHelpEditTitle: 'Aggiungere al piano',
    chartHelpAddFillBody:
      'Il «+» in fondo alla corsia di una borraccia aggiunge una ricarica nello spazio libero più ampio. I pulsanti dei prodotti sotto il grafico aggiungono cibo.',
    chartHelpAddFillBodyMobile:
      '«Aggiungi una ricarica a …» mette un altro riempimento nello spazio libero più ampio della borraccia. I pulsanti dei prodotti più in basso aggiungono cibo.',
    chartHelpAddStopBody:
      'Il «+» accanto al grafico aggiunge una sosta, ad es. un negozio. Trascinala al chilometro in cui comprerai cibo o bevande.',
    chartHelpAddStopBodyMobile:
      'Il pulsante per aggiungere una sosta nella lista del piano segna dove comprerai cibo o bevande: inserisci chilometro e nome.',
    chartHelpScrubNote:
      'Trascina il dito sul grafico per vedere i numeri esatti in ogni punto del percorso.',
    chartHelpAxisNote: 'I valori esatti sono indicati dai numeri sugli assi a sinistra e in basso.',
    chartHelpAbsorbedBody:
      'Questo aumenta lentamente la quantità di carboidrati disponibili nel tuo corpo. Pianificando il percorso, cerchi di tenere questa linea il più vicino possibile al fabbisogno. Il colore della linea cambia in base a cosa hai mangiato.',
    chartHelpNeedBody:
      "Quanti carboidrati richiede il percorso in quell'ora, cioè quanti dovresti assumere durante lo sforzo.",
    chartHelpCapBody:
      "Il massimo che il tuo intestino assorbe in un'ora, per quanto tu mangi o beva.",
    chartHelpGutBody: 'Ciò che mangi o bevi finisce nello stomaco, dove viene digerito lentamente.',
    chartHelpDeficitLabel: 'Deficit',
    chartHelpDeficitBody:
      'Qui stai assorbendo meno di quanto ti serve, con rischio di calo di energie.',
    chartHelpFluidAbsorbedBody: "Quanto stai davvero bevendo in quell'ora.",
    chartHelpFluidCapBody:
      "All'incirca la velocità con cui lo stomaco passa il liquido all'intestino. Sopra di essa la linea passa dal giallo all'arancione al rosso: segnala un rischio crescente di ristagno, non un limite netto.",
    chartHelpSweatBody: 'Quanto perdi con il sudore, cioè il tuo fabbisogno di liquidi.',
    foodSection2: 'Cibo',
    gearHintMobile:
      'Cosa hai sulla bici. Volume e contenuto ammesso decidono quanti carboidrati entrano in una ricarica.',
    mixHintMobile:
      'Composizione di izo e gel. Cambiarla ricalcola i grammi per ricarica e il limite di assorbimento.',
    absCapNoteMobile:
      'Con questo rapporto il limite è {cap} g/h — la linea punteggiata sul grafico.',
    gelPartsStepper: 'Porzioni di gel per ricarica',
    foodStepwise: 'nel tempo',
    fNeedsStop: 'alla sosta',
    foodNeedsStop: 'alla sosta',
    autoplanButton: 'Suggerisci un piano',
    autoplanPreflightTitle: 'Prima di creare il piano',
    autoplanPreflightReplaceNote:
      'I riempimenti e il cibo attuali verranno sostituiti da un nuovo suggerimento.',
    autoplanPreflightConfirm: 'Crea il piano',
    autoplanRouteTitle: 'Percorso e condizioni',
    autoplanElevationLabel: 'Altimetria',
    autoplanWeightHintDesktop: 'Puoi cambiarlo in Impostazioni',
    autoplanWeightHintMobile: 'Puoi cambiarlo nella scheda Io',
    autoplanStopsTitle: 'Le tue soste',
    autoplanStopsTitleNone: 'Soste',
    autoplanStopsAllow: 'Se servono',
    autoplanStopsAllowHint: 'Le soste compaiono solo dove il percorso le richiede davvero.',
    autoplanStopsNone: 'Senza soste',
    autoplanStopsNoneHint: 'Nessuna sosta: il piano fa il meglio con quello che porti.',
    autoplanStopsKeepAndAdd: 'Aggiungi',
    autoplanStopsKeepAndAddHint:
      'Le tue soste restano, e se ne aggiungono di nuove solo dove il percorso ne ha davvero bisogno.',
    autoplanStopsKeepOnly: 'Solo le mie',
    autoplanStopsKeepOnlyHint: 'Nessuna nuova sosta: facciamo il meglio con quelle che hai.',
    autoplanStopsClear: 'Da zero',
    autoplanStopsClearHint:
      'Eliminiamo le tue soste e pianifichiamo il percorso da zero, come se non ce ne fossero.',
    autoplanGearTitle: 'Attrezzatura che porti',
    autoplanGearHint:
      "Togli la spunta a ciò che oggi non porti: vale solo per questo piano e l'attrezzatura salvata non cambia.",
    autoplanGearEditLink: 'Modifica attrezzatura',
    autoplanFoodEditLink: 'Modifica prodotti',
    autoplanFoodTitle: 'Cibo',
    autoplanDialogHint:
      "Indica quanti ne porti di ciascuno e trascinali nell'ordine in cui li useresti: in alto la prima scelta.",
    autoplanDialogCountLabel: 'Quantità',
    autoplanDialogNeedsStop: 'Questo prodotto richiede una sosta',
    autoplanDialogCancel: 'Annulla',
    autoplanShortRideNote:
      "Questa uscita dura meno di un'ora. Sforzi così brevi di solito non richiedono carboidrati, quindi abbiamo pianificato solo acqua.",
    autoplanNeedsDuration: 'Imposta prima distanza e velocità (oppure un tempo).',
    autoplanAppliedNote:
      'Questo è un suggerimento di partenza: adattalo alla tua esperienza e alle tue preferenze.',
    autoplanAppliedDismiss: 'OK',
    autoplanThinkingTitle: 'Sto cercando un piano migliore…',
    autoplanThinkingCancel: 'Smetti di cercare',
    autoplanThinkingShared: [
      'Controllo se si può evitare una sosta. Non si può. Controllo di nuovo.',
      'Ho appena scartato un piano con quattro cole. Per il tuo bene.',
      'Mi è capitato un percorso tosto.',
      'Sto sciogliendo i sali mentalmente. Per ora va tutto in soluzione.',
      'Vale davvero la pena aspettare. Forse.',
      'Sto trattando con il tuo stomaco.',
      'Cerco un negozio aperto di domenica.',
      'Sto valutando una banana. La banana valuta me.',
      'Gel o non gel, questo è il dilemma.',
      'Pranzo a metà o alla fine? Cameriere, ancora un attimo, per favore.',
      'Ho mangiato un gel virtuale. Non ho sentito niente.',
      'Ho appena trovato il piano perfetto. Peccato, per un altro percorso.',
      'Il mio processore chiede rifornimento.',
      'Scarto un piano con tre pranzi. Lo so, era allettante.',
      'Ci siamo quasi. Come il cartello «vetta a 2 km».',
      'Il piano è buono. Cerco uno che sia buono e anche elegante.',
      'Ritmo di calcolo: zona 2. Saggio, per la lunga distanza.',
    ],
    autoplanThinkingCycling: [
      'Sto calcolando. Tu intanto gonfia le gomme.',
      'Conto le borracce. Mi vengono sette. Riconto.',
      'Più lento di te in salita, ma più preciso.',
      "Quasi fatto. Come dice ogni ciclista prima dell'ultima salita.",
      'Se avessi le gambe, sarei già arrivato.',
      'Sto in scia a un piano migliore. Sto per staccarlo.',
      'Controllo se i ciclisti hanno davvero bisogno di acqua. Ne hanno bisogno.',
      'Le mie ventole girano più veloci della tua cadenza.',
      'Calcolo tutto con la stessa precisione con cui tu conti i watt su Strava.',
      'Cerco un piano senza forature. Quello non te lo posso promettere.',
      'Conto le soste. Ognuno vorrebbe fermarsi al bar.',
    ],
    autoplanThinkingRunning: [
      'Sto calcolando. Tu intanto allaccia bene le scarpe.',
      'Più lento di te in salita, ma non passo mai al passo.',
      "Quasi fatto. Come dice ogni runner prima dell'ultima salita.",
      'Se avessi le gambe, avrei già finito. E avrei le vesciche.',
      'Controllo se i runner hanno davvero bisogno di acqua. Ne hanno bisogno.',
      'Conto le tasche del gilet. Sempre una in meno del necessario.',
      'Cerco un piano senza talloni scorticati. Quello non te lo posso promettere.',
      'Calcolo tutto con la stessa precisione con cui tu controlli il passo al chilometro.',
      'Sorpasso il piano al ristoro. Il bicchiere è volato tra i cespugli.',
      'Infilo i gel nel gilet. Uno cade sempre fuori.',
      'Gel al 30° km? Al 32°? Il muro non si sposta.',
    ],
    foodAddProduct: '+ Aggiungi prodotto',
    meWeight: 'Peso',
    meApp: 'App',
    meLanguage: 'Lingua',
    meView: 'Modalità di visualizzazione',
    mixSheetTitle: 'Ricette per borraccia',
    mixSheetSubtitle: 'Grammi da misurare per ogni ricarica',
    mixSheetEmpty: 'Nessuna ricarica · —',
    mixRowSugar: 'Carboidrati',
    mixRowMalto: 'Maltodestrine',
    mixRowFructose: 'Fruttosio',
    mixRowSalt: 'Sale',
    mixRowCitric: 'Acido citrico',
    mixRowWater: 'Acqua',
    routeSheetTitleCycling: 'PERCORSO IN BICI E CONDIZIONI',
    routeSheetTitleRunning: 'PERCORSO DI CORSA E CONDIZIONI',
    routeSheetPreStart: 'PRIMA DELLA PARTENZA',
    routeSheetIntensity: 'Intensità',
    routeSheetTemp: 'Temperatura',
    routeSheetGpxSection: 'PROFILO GPX',
    routeSheetGpxNote:
      "Un profilo attivo cambia il fabbisogno nelle salite. L'icona a occhio sopra il grafico mostra il profilo stesso.",
    routeSheetLoadFile: 'Carica file',
    routeSheetDone: 'Fatto',
    shopSheetTitle: 'PUNTO DI RIFERIMENTO',
    shopSheetKm: 'Chilometro',
    shopSheetName: 'Nome',
    shopSheetAdd: 'Aggiungi',
    shopDefaultName: 'Negozio',
    combineFillCheckbox: 'Prepara insieme',
    combineSectionTitle: 'Porzione combinata',
    combineSectionHint:
      'Seleziona le ricariche che prepari insieme (qualsiasi borraccia, in qualsiasi momento) per vedere una porzione combinata invece di ricette separate.',
    combineBottles: 'Borracce',
    combineNote: 'Incluso nella porzione combinata sopra.',
    combineMixedLabel: 'Izo + gel',
    combinePourLabel: 'Quanto va in ciascuna borraccia',
    combineCrossTypeConfirmTitle: "Combinare izo e gel in un'unica porzione?",
    combineCrossTypeConfirmBody:
      "Questa porzione combinata eredita dalle impostazioni dell'izo il rapporto malto:fruttosio, il sale e l'acido citrico (quantità e fonte). I valori propri del gel restano salvati ma non si applicano a questa porzione — modificali invece nelle impostazioni dell'izo. La concentrazione del gel (g/100 ml) resta comunque impostata separatamente.",
    combineCrossTypeConfirmCancel: 'Annulla',
    combineCrossTypeConfirmConfirm: 'Combina',
    gelLockedNote:
      "Hai una porzione combinata: rapporto, sale e acido citrico del gel sono ereditati dall'izo. Modificali lì.",
    unlockGelButton: 'Sblocca',
    bidonComposition: 'RICETTE PER BORRACCIA',
    perFillGrams: 'grammi per ricarica ›',
    addLandmark: 'Aggiungi punto di riferimento',
    noGap: 'nessuno spazio libero',
    noRoomHint: 'Nessuno spazio',
    stepFrom: 'da',
    stepTo: 'a',
    stepAt: 'al km',
    stepPortion: 'porzione',
    rateInSegmentSuffix: ' g/h in questo tratto',
    eatenOnceLabel: 'mangiato una volta',
    carbCardTitle: 'Carboidrati',
    inPlanSuffix: '× nel piano',
    planDataSection: 'Dati del piano',
    planDataHint:
      "Salva l'intero piano (percorso, attrezzatura, miscela, prodotti, negozi) in un file, oppure carica una copia su un altro dispositivo.",
    exportPlanButton: 'Scarica il piano',
    importPlanButton: 'Carica il piano',
    importPlanConfirmTitle: 'Sostituire il piano attuale?',
    importPlanConfirmBody:
      "L'importazione sovrascriverà il percorso, l'attrezzatura, la miscela, i prodotti e le soste attuali con i dati del file. Puoi annullarlo con ↶ finché non ricarichi la pagina.",
    importPlanConfirmCancel: 'Annulla',
    importPlanConfirmConfirm: 'Importa',
    importPlanError:
      "Impossibile leggere il file. Controlla che sia un'esportazione valida di un piano Carb Fueling.",
    importPlanSuccess: 'Piano importato.',
    sharedPlanConfirmTitle: 'È stato aperto un piano condiviso',
    sharedPlanConfirmBody:
      'Caricarlo? Il tuo piano attuale verrà sostituito: percorso, attrezzatura, miscela, prodotti e soste. Puoi annullarlo con ↶ finché non ricarichi la pagina.',
    sharedPlanConfirmCancel: 'Annulla',
    sharedPlanConfirmConfirm: 'Carica',
    sharePlanButton: 'Condividi',
    sharePanelTitle: 'Condividi il piano',
    shareIncludeWeight: 'Condividi il mio peso',
    shareCopyLink: 'Copia link',
    shareCopyText: 'Copia testo',
    shareCopyImage: 'Copia immagine',
    shareDownloadPng: 'Scarica PNG',
    shareCopied: 'Copiato negli appunti.',
    shareCopyError: 'Copia non riuscita. Seleziona il testo e copialo a mano.',
    shareCopyImageError: 'Impossibile copiare l’immagine. Usa «Scarica PNG».',
    shareDownloadError: 'Impossibile salvare il file. Riprova.',
    shareQrTooLarge: 'Questo piano è troppo grande per un codice QR. Condividi il link.',
    shareFileBadge: 'distintivo',
    shareFileQr: 'qr',
    shareFileChart: 'grafico',
    shareFormatLink: 'Solo link',
    shareFormatLinkHint: 'Incollalo ovunque: apre il tuo piano.',
    shareFormatText: 'Link con descrizione',
    shareFormatTextHint:
      'Una frase di riepilogo più il link, per post e descrizioni senza anteprima del link.',
    shareFormatBadge: 'Badge',
    shareFormatBadgeHint: 'I numeri chiave accanto alle curve di carboidrati e liquidi.',
    shareFormatQr: 'Solo QR',
    shareFormatQrHint: 'Scansionalo col telefono e conferma il caricamento.',
    shareFormatChart: 'Grafico con didascalia',
    shareFormatChartHint: 'La curva di offerta e fabbisogno con una riga di didascalia.',
    shareBlurbTemplate: 'Carb fueling: {dist}km in {dur}, {gph} g/h, {hyd}, {stops}.',
    shareStatDistance: 'Distanza',
    shareStatDuration: 'Durata',
    shareStatCarbs: 'Carboidrati',
    shareStatHydration: 'Liquidi',
    shareStatVessels: 'Borracce',
    shareStatStops: 'Soste',
    shareLegendCarbs: 'carboidrati',
    shareLegendWater: 'acqua',
    shareStopsPlural: { one: 'sosta', other: 'soste' },
    shareNextFormat: 'Formato successivo',
    sharePrevFormat: 'Formato precedente',
    exportPlanError: 'Impossibile salvare il file. Riprova.',
    clearPlanButton: 'Ricomincia',
    undoButton: 'Annulla',
    redoButton: 'Ripeti',
    moreMenuButton: 'Altro',
    planMenuButton: 'Piano',
    printPlanButton: 'Stampa',
    printStripBottles: 'Borracce',
    printStripFood: 'Cibo',
    printStripStops: 'Tappe',
    printCutHint: 'Ritaglia e attacca al tubo orizzontale',
    clearPlanConfirmTitle: 'Ricominciare?',
    clearPlanConfirmBody:
      'Questo rimuove ricariche, cibo e soste dal percorso. Percorso, attrezzatura e miscela restano invariati. Puoi annullarlo con ↶ finché non ricarichi la pagina.',
    clearPlanConfirmCancel: 'Annulla',
    clearPlanConfirmConfirm: 'Ricomincia',
    recoveryLabel: 'Recupero',
    recoveryHint:
      'La quantità di carboidrati da mangiare dopo il giro per ricostituire il glicogeno muscolare.',
    carbRateHint:
      "Il colore della barra segue il tuo ritmo di apporto reale (g/h) rispetto a quanto serve per questo percorso, non la percentuale sopra. Diventa verde quando fornisci quanto richiesto dal percorso; se il fabbisogno supera circa 40 g/h, basta arrivare a 40 g/h (30 g/h a bassa intensità), perché oltre quella soglia altri carboidrati aiutano molto poco. Bordeaux significa che il ritmo pianificato supera il limite di assorbimento: l'eccesso resta nello stomaco e richiama acqua, da cui nausea o gonfiore per aver esagerato. Se il limite non è superato, sotto 1h di bici o corsa la barra è grigia, perché su un tempo così breve i carboidrati contano comunque poco.",
    waterBalanceHint:
      "Un meno è un deficit rispetto alla perdita di sudore, un più significa bere oltre quella perdita. Il deficit tollerabile si riduce con l'aumentare della temperatura; un surplus comporta il rischio di iponatriemia.",
    waterBalanceHintLink: 'Come si legge →',
    waterBalanceAria: 'Cosa significa il bilancio dei liquidi',
    waterBalanceLabel: 'Bilancio dei liquidi in % della massa corporea',
  },
  es: {
    tagline: 'planificador de carbohidratos e hidratación',
    desktop: 'Ordenador',
    mobile: 'Móvil',
    routeCycling: 'Ruta en bici',
    routeRunning: 'Ruta a pie',
    byRoute: 'Distancia + ritmo',
    byTime: 'Tiempo',
    distance: 'Distancia',
    speed: 'Velocidad media',
    sportCycling: 'Ciclismo',
    sportRunning: 'Running',
    pace: 'Ritmo (min/km)',
    hours: 'Horas',
    minutes: 'Minutos',
    duration: 'Duración',
    weight: 'Peso',
    preMealCarbs: 'Carbohidratos antes de la salida',
    preMealMinutes: 'Tiempo entre la comida y la salida',
    intensity: 'Intensidad',
    intensityHint:
      'Baja = puedes charlar cómodamente con frases completas. Media = hablas, pero con frases cortas. Alta = apenas puedes hablar, te concentras en respirar. De esto depende cuántos carbohidratos por hora planifica la app, y Alta reduce además el límite de absorción.',
    intensityInfoBtnLabel: 'Explicar la intensidad',
    low: 'Baja',
    medium: 'Media',
    high: 'Alta',
    temp: 'Temperatura',
    carbsPerHour: 'Necesidad',
    gear: 'Mi equipo',
    settings: 'Ajustes',
    profile: 'Perfil',
    addGear: 'Añadir bidón',
    savedLocally: 'Guardado localmente',
    canCarry: 'Puede llevar:',
    gelPartsLabel: 'porciones',
    gearHint:
      'Nombre, capacidad y qué puede llevar este bidón. El gel se divide en tantas porciones como indiques aquí.',
    settingsHint: 'Todo se guarda en este navegador (localStorage) — sin cuenta y sin servidor.',
    curve: 'Planificación',
    gutHint:
      'Este es tu estómago: la franja superior muestra lo que hay en él y a qué ritmo se digiere, hasta su límite de capacidad.',
    curveHint:
      'La línea continua gruesa es el ritmo al que absorbes carbohidratos. Las zonas color óxido son las horas en que absorbes menos de lo que necesitas.',
    absorbed: 'Absorbido',
    gutLane: 'En el estómago',
    need: 'Necesidad',
    timeline: 'Horario',
    axisTime: 'horas',
    gutOver: 'Demasiado de golpe — ',
    carbOverCapLabel: 'por encima del límite de absorción',
    carbUnneededLabel: 'esfuerzo de menos de 1 h',
    gutAt: ' g acumulados en el estómago hacia ',
    dry: 'Hueco sin comer: ',
    dryAt: ' sin carbohidratos, hacia ',
    carbMode: 'Carbohidratos (g/h)',
    fluidMode: 'Hidratación (ml/h)',
    tDry: 'Mayor hueco',
    legFluid: 'Líquidos',
    legSweat: 'Sudor',
    legCap: 'Límite de absorción',
    capNote: 'Límite de absorción: ',
    capNote2:
      ' — es lo máximo que tu intestino puede absorber por hora, por mucho que comas; lo que lo supera no desaparece, sino que espera en el estómago. El límite sube cuando combinas glucosa y fructosa, porque se absorben por vías distintas (glucosa ~60 g/h, la fructosa suma ~30 g/h más). Por eso se calcula a partir de tu proporción maltodextrina:fructosa (revisiones de Jeukendrup, 2010–2014).',
    capNoteFluid:
      'Límite de absorción: ~900 ml/h — aproximadamente la velocidad a la que el estómago pasa líquido al intestino durante el esfuerzo (línea discontinua); la cifra real varía unos cientos de ml arriba o abajo según la intensidad y el entrenamiento intestinal. Por encima de ese ritmo la línea pasa de amarillo a naranja y a rojo — una señal de riesgo de molestias, no un corte estricto. Tu total de hidratación solo cuenta lo que el estómago tuvo tiempo de vaciar antes de terminar.',
    tAbsorbed: 'Absorbido',
    tCap: 'Límite de absorción',
    tGutPeak: 'Pico en el estómago',
    timelineHint:
      'Vista previa: la posición, el tramo y el contenido de cada recarga se ajustan en el gráfico de arriba.',
    dragHint:
      'Las barras nunca se solapan — una barra arrastrada se acorta para caber en un hueco estrecho. Las marcas de porciones de gel se arrastran por separado.',
    addFuel: 'Añadir comida:',
    removeItem: 'Eliminar',
    addShopStop: 'Añadir parada en tienda',
    addFillTo: 'Añadir un llenado a ',
    emptyLaneHint: 'Pulsa + para añadir un llenado',
    coverage: 'Necesidad cubierta',
    summary: 'Resumen',
    hydration: 'Hidratación',
    sweatLoss: 'Pérdida',
    planned: 'Planificado',
    needSum: 'Necesidad',
    recipes: 'Recetas de bidones',
    recipesHint: 'Gramos que debes pesar para cada llenado (por bidón, flask o bote).',
    ratio: 'Maltodextrina : Fructosa',
    mixRatioHint:
      'La maltodextrina y la fructosa se absorben por dos vías intestinales distintas. Combinarlas permite a tu cuerpo asimilar más carbohidratos por hora que solo con maltodextrina. El ajuste predefinido «Izo» tiene una proporción 2:1, pero el azúcar común (de forma natural, aproximadamente 1:1 glucosa y fructosa) o la miel (aproximadamente 0,8:1) dan un efecto parecido — son equivalentes naturales ya hechos de la misma mezcla. Un intestino bien entrenado también puede funcionar bien con una mezcla 1,2:1.',
    mixSugarBlendHeader: 'Mezcla de azúcares — proporción maltodextrina:fructosa',
    mixSugarAmountIzo: 'Cuánto azúcar (en total) debe llevar la bebida',
    mixSugarAmountGel: 'Cuánto azúcar (en total) debe llevar el gel',
    mixSaltAmount: 'Aporte de sales minerales: sal',
    ratioLabelSugar: 'Azúcar',
    ratioLabelHoney: 'Miel',
    concLabel: 'carbohidratos',
    saltLabel: 'sal',
    citricLabel: 'cítrico',
    citricSourceLabel: 'Ácido',
    mixFlavorHeader: 'Aditivo de sabor para reducir el dulzor',
    mixCitricHint:
      'El cítrico es solo cuestión de sabor: no afecta a la velocidad de absorción de los carbohidratos.',
    citricSourceCitric: 'Ácido cítrico',
    citricSourceLemon: 'Limón',
    citricSourceLime: 'Lima',
    citricSourceLemonJuice: 'Zumo de limón',
    citricSourceLimeJuice: 'Zumo de lima',
    citricFieldLemon: 'Limón fresco',
    citricFieldLime: 'Lima fresca',
    citricFieldLemonJuice: 'Zumo de limón embotellado',
    citricFieldLimeJuice: 'Zumo de lima embotellado',
    gelConcLabel: 'carbohidratos',
    per100: 'g/100 ml',
    per100Ml: 'ml/100 ml',
    per100Fruit: '%/100 ml',
    mixIzo: 'Bebida',
    mixGel: 'Gel',
    target: 'Objetivo',
    mobileNotesTitle: 'Reglas en el móvil',
    tCarbs: 'Carbohidratos totales',
    tTarget: 'Objetivo',
    tGap: 'Diferencia',
    tKcal: 'Energía',
    tDrink: 'De la bebida',
    tSolid: 'De la comida',
    tRefills: 'Recargas',
    tPortions: 'Porciones de gel',
    tabPlan: 'Plan',
    tabGear: 'Equipo',
    tabFood: 'Productos',
    tabMe: 'Yo',
    ok: 'La ingesta sigue la necesidad de forma regular. Mayor bajón: ',
    low2: 'Faltan carbohidratos — añade algo en la segunda mitad.',
    over: 'Por encima de la necesidad — riesgo de problemas de estómago.',
    dip: ' g por debajo de la curva hacia ',
    hydOk: 'Los líquidos cubren la pérdida. Bebe a sorbos de forma constante.',
    hydLow: 'Planifica una recarga o un bidón extra.',
    gpx: 'Perfil GPX',
    gpxNone: 'Sin archivo GPX · perfil llano',
    gpxOn: 'Sí',
    gpxOff: 'No',
    gpxPick: 'Cargar',
    gpxBad: 'No se ha podido leer ese archivo GPX.',
    shot: 'de golpe',
    sipped: 'a sorbos',
    water: 'Agua',
    izo: 'Izo',
    gel: 'Gel',
    fill: 'Llenado',
    refills: 'recargas',
    addFill: '+ recargar al vaciarse',
    noRoom: 'sin hueco libre',
    foodLane: 'Comida / extras',
    foodLaneSub: 'pueden solaparse',
    addFoodHint: 'elige de la lista bajo el gráfico',
    portions: 'porciones',
    malto: 'Maltodextrina',
    fructose: 'Fructosa',
    salt: 'Sal',
    citric: 'Ácido cítrico',
    waterFill: 'Agua',
    carbsIn: 'Carbohidratos',
    perPortion: 'Por porción',
    refillAt: 'recarga en ',
    langName: 'Español',
    langShort: 'ES',
    itemsSuffix: 'elementos',
    newVessel: 'Nuevo bidón',
    viewLabel: 'Modo de visualización',
    viewAuto: 'Auto',
    autoDetected: 'detectado automáticamente: ',
    themeToggleLabel: 'Cambiar tema (auto/claro/oscuro)',
    themeLabel: 'Tema',
    themeAuto: 'Auto',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    viewModeConfirmTitle: '¿Forzar esta vista?',
    viewModeConfirmBody:
      'El diseño dejará de adaptarse automáticamente a tu dispositivo. Puedes cambiarlo de nuevo cuando quieras desde el mismo sitio.',
    viewModeConfirmCancel: 'Cancelar',
    viewModeConfirmConfirm: 'Forzar',
    mixSection: 'Mezcla de bebida',
    editInSettings: 'ajustes de la mezcla',
    ratioCustom: 'personalizada',
    resetDefaults: 'Restablecer valores',
    foodSection: 'Comida y extras',
    addFoodItem: 'Añadir producto',
    newFood: 'Nuevo producto',
    fName: 'producto',
    fCarbs: 'hidratos (g)',
    fMl: 'líquido (ml)',
    fCont: 'gradual',
    fNeedsStop: 'en una parada',
    fContHeader: 'liberación',
    foodSectionHint:
      'Los productos de tu lista aparecen como botones bajo el gráfico. Indica los carbohidratos por ración (no el peso de la barrita) y el líquido, si lo tiene.',
    foodContHint:
      'Al activar «gradual», el producto se reparte en el gráfico poco a poco a lo largo de unos kilómetros: un plátano te lo comes de una vez, pero las gominolas las vas picoteando por el camino.',
    mixHintPre: 'Aquí defines la composición de tu bebida y de tu gel: ',
    mixHintLink1: 'proporción de azúcares',
    mixHintMid1: ' (también sirven ',
    mixHintLink2: 'azúcar o miel',
    mixHintMid2: '), ',
    mixHintLink3: 'sal',
    mixHintMid3: ' y un ',
    mixHintLink4: 'aditivo de sabor',
    mixHintPost:
      '. Los valores son por 100 ml, así que los gramos de cada llenado del plan se calculan a partir de ellos.',
    notes: [
      {
        title: 'Un carril por bidón',
        body: 'Bidón grande, bidón pequeño, flask — cada uno tiene su propio carril, así que el gel no puede acabar en el bidón de izo.',
      },
      {
        title: 'Recargar al vaciarse',
        body: 'Los llenados nunca se solapan: una barra se detiene en la vecina y + inserta una recarga en un hueco libre.',
      },
      {
        title: 'La comida, aparte',
        body: 'El plátano y las gominolas pueden solaparse, una cerveza sin alcohol es una parada — por eso tienen su propio carril.',
      },
      {
        title: 'Receta por bidón',
        body: 'La tarjeta de recetas calcula los gramos de maltodextrina, fructosa, sal y cítrico para cada llenado.',
      },
    ],
    ftAboutBody:
      'Carb Fueling calcula cuántos carbohidratos y cuánto líquido llevar en una salida (a partir de la distancia, el ritmo y la intensidad, y para el líquido también del peso y la temperatura), y luego los reparte en el tiempo entre bidones, flasks y comida. Tu plan, tu equipo y tu lista de productos se guardan en este navegador.',
    ftPrivacy:
      'Sin cuenta, sin servidor, sin cookies. Recuento anónimo de visitas (GoatCounter) — sin seguimiento entre sitios.',
    ftLegal: 'Aviso legal',
    ftLegalBody:
      'Esto es una ayuda educativa para planificar — no es consejo médico, dietético ni de entrenamiento, y no sustituye a un profesional. Todas las cifras son estimaciones basadas en modelos promedio; tu necesidad real, tu tolerancia intestinal, tu estado de hidratación y tu respuesta al esfuerzo pueden diferir notablemente. Usas la app bajo tu propia responsabilidad y por tu cuenta y riesgo. El autor no acepta ninguna responsabilidad por consecuencias para la salud, lesiones, daños, pérdidas o decisiones tomadas a partir de estos resultados — y, en concreto, no asume ninguna responsabilidad por tu salud ni por tu vida. Si tienes una enfermedad (como diabetes o enfermedades renales, cardíacas o gastrointestinales), tomas medicación, estás embarazada o te preparas para una prueba larga o muy dura, consulta tu plan de alimentación con un médico o un dietista deportivo. No ignores nunca los síntomas: si sientes mareo, náuseas, desorientación, calambres o sospechas una hiponatremia, para y busca ayuda. La app se ofrece «tal cual», sin garantía de ningún tipo.',
    ftLinks: 'Colabora',
    ftFaq: 'Preguntas frecuentes',
    ftIssues: 'Ideas y errores → GitHub Issues',
    ftRepo: 'Código fuente en GitHub',
    ftSupport: 'Invítame a un café',
    ftSponsor: 'Patrocinar',
    ftContact: 'Contacto',
    ftSources2: 'Pérdida por sudor: estimación a partir del peso, la intensidad y la temperatura.',
    ftCopyright: '© 2026 Carb Fueling · código abierto',
    tourRouteTitle: 'Ruta y resultado',
    tourRouteBody:
      'Esta es una salida de ejemplo de 90 km. Define la distancia o carga un GPX, y luego ritmo y condiciones. Las tarjetas muestran si cubres carbohidratos y líquidos.',
    tourRouteBodyMobile:
      'Esta es una salida de ejemplo de 90 km. Toca aquí para definir la distancia y el ritmo, cargar un GPX o cambiar las condiciones.',
    tourChartTitle: 'El gráfico: aporte frente a necesidad',
    tourChartBody:
      'Línea continua: carbohidratos absorbidos por hora. Discontinua: necesidad. Mantén la continua cerca de la discontinua y bajo el límite de absorción punteado. Más en «?».',
    tourChartBodyMobile:
      'Línea continua: carbohidratos absorbidos por hora. Discontinua: necesidad. Quédate bajo el límite de absorción punteado. Desliza el dedo para leer valores.',
    tourFillTitle: 'Un bidón en la ruta',
    tourFillBody:
      'Arrastra la barra para mover este bidón por la ruta; arrastra un borde para cambiar cuánto dura. Pasa el ratón por encima para cambiar su contenido.',
    tourFillBodyMobile:
      'Toca un bidón para abrirlo. «Desde» y «hasta» lo sitúan en la ruta; los botones de al lado cambian su contenido.',
    tourAutoplanTitle: 'Deja que la app lo planifique',
    tourAutoplanBody:
      'Pulsa «Sugerir un plan» para crear uno a partir de tu ruta, tu equipo y tus productos. Tómalo como punto de partida y ajústalo en el gráfico.',
    tourAutoplanBodyMobile:
      'Abre el menú Plan y elige «Sugerir un plan». Lo crea a partir de tu ruta, tu equipo y tus productos; luego ajústalo.',
    tourRecipesTitle: 'Recetas e impresión',
    tourRecipesBody:
      'Las recetas dicen qué va en cada bidón. Imprime el plan desde el menú «Más» sobre el gráfico y llévatelo.',
    tourRecipesBodyMobile:
      '«Recetas de bidones» dice qué va en cada bidón. Imprime o comparte el plan desde el menú Plan, arriba.',
    tourNext: 'Siguiente',
    tourBack: 'Atrás',
    tourSkip: 'Saltar',
    tourStepLabel: 'Paso',
    tourReplayButton: 'Hazme un recorrido',
    tourConfirmTitle: '¿Te hago un recorrido?',
    tourConfirmBody:
      'El recorrido sustituye tu plan y tu equipo por un ejemplo. «Recuperar mi plan», al final, te devuelve el tuyo.',
    tourConfirmCancel: 'Cancelar',
    tourConfirmStart: 'Empezar',
    tourRestore: 'Recuperar mi plan',
    tourKeepSample: 'Seguir explorando el ejemplo',
    sampleBarText: 'Estás viendo un plan de ejemplo.',
    distanceH1: 'Plan de alimentación para {dist}',
    distanceSummary:
      'Para unas {hours} h de ruta ({speed} km/h) lleva unos {carbs} g de carbohidratos y {fluid} L de líquido. Bidones: {bottles}, paradas para rellenar: {stops}.',
    distanceBody1: 'Las cantidades exactas dependen de tu ruta, tu ritmo y el tiempo.',
    distanceBody2:
      'Si estás aquí, seguramente es la primera vez que haces una distancia así: este es un plan para empezar.',
    distanceBody3:
      'El planificador te muestra cómo repartirlo en el tiempo y te deja adaptarlo a ti.',
    distanceStartTour: 'Hazme un recorrido',
    distanceToPlanner: 'Ir al planificador',
    sampleBarKeep: 'Quedarme el ejemplo',
    setupTitle: 'Tú y tu equipo',
    setupIntro: 'Tres datos rápidos sobre ti y tu equipo. Todos los planes se basan en ellos.',
    setupWeightTitle: 'Tu peso',
    setupWeightWhere: 'Puedes cambiarlo luego en Ajustes.',
    setupWeightWhereMobile: 'Puedes cambiarlo luego en la pestaña Yo.',
    setupGearTitle: 'Los bidones que llevas',
    setupGearHint: 'Marca los que tienes y ajusta el volumen de cada uno.',
    setupGearWhere: 'Puedes cambiarlo luego en Equipo.',
    setupAddBottle: 'Bidón',
    setupAddFlask: 'Flask',
    setupAddBladder: 'Mochila de hidratación',
    setupBottleName: 'Bidón',
    setupFlaskName: 'Flask',
    setupBladderName: 'Mochila de hidratación',
    setupFoodTitle: 'Lo que sueles llevar (opcional)',
    setupFoodHint: 'Marca los productos que comes en marcha.',
    setupFoodWhere: 'Puedes cambiarlo luego en Productos.',
    setupOwnFoodPlaceholder: 'Tu propio producto',
    setupOwnFoodAdd: 'Añadir',
    setupSkip: 'Saltar',
    setupSave: 'Guardar',
    setupMenuItem: 'Tú y tu equipo',
    hintRoute:
      'Ahora introduce aquí tu ruta: distancia y velocidad si vas en bici, o distancia y ritmo si corres.',
    hintRouteMobile:
      'Ahora toca aquí para introducir tu ruta: distancia y velocidad si vas en bici, o distancia y ritmo si corres.',
    hintAutoplan: 'Genera tu primer plan.',
    hintChart:
      'La franja superior es tu estómago: lo que está digiriendo ahora mismo. En el gráfico de debajo, la línea discontinua indica cuántos carbohidratos necesitas, y la continua cuántos absorbes realmente de lo que comes y bebes. La punteada es el límite de absorción.\nPulsa «?» para saber más.',
    hintChartMobile:
      'La franja superior es tu estómago: lo que está digiriendo ahora mismo. En el gráfico de debajo, la línea discontinua indica cuántos carbohidratos necesitas, y la continua cuántos absorbes realmente de lo que comes y bebes. La punteada es el límite de absorción.\nToca «?» para saber más.',
    hintClose: 'Cerrar consejos',
    tabMix: 'Mezcla',
    editRoutePrefix: 'Editar ruta:',
    narrationRate:
      'Cuántos carbohidratos por hora absorbes realmente (línea) frente a la necesidad (discontinua). La punteada es el límite de absorción.',
    narrationFluid:
      'Cuánto líquido bebes por hora (línea) frente a cuánto pierdes con el sudor (discontinua).',
    narrationProfile:
      'Perfil de la ruta: altitud sobre el nivel del mar. Las subidas aumentan la necesidad.',
    scrubHint: 'arrastra para leer',
    legendGpx: 'objetivo',
    chartHelpBtnLabel: 'Explicar el gráfico',
    chartHelpTitle: 'Cómo leer este gráfico',
    chartHelpFullTour: 'Ver el recorrido completo',
    chartHelpEditTitle: 'Añadir al plan',
    chartHelpAddFillBody:
      'El «+» al final del carril de un bidón añade una recarga en su mayor hueco libre. Los botones de productos bajo el gráfico añaden comida.',
    chartHelpAddFillBodyMobile:
      '«Añadir un llenado a …» coloca otro llenado en el mayor hueco libre del bidón. Los botones de productos, más abajo, añaden comida.',
    chartHelpAddStopBody:
      'El «+» junto al gráfico añade una parada, p. ej. una tienda. Arrástrala al kilómetro donde vayas a comprar comida o bebida.',
    chartHelpAddStopBodyMobile:
      'El botón de añadir parada de la lista del plan marca dónde vas a comprar comida o bebida: indica el kilómetro y un nombre.',
    chartHelpScrubNote:
      'Desliza el dedo por el gráfico para ver las cifras exactas en cualquier punto de la ruta.',
    chartHelpAxisNote:
      'Los valores exactos aparecen en los números de los ejes izquierdo e inferior.',
    chartHelpAbsorbedBody:
      'Esto aumenta poco a poco la cantidad de carbohidratos disponibles en tu cuerpo. Al planificar la ruta, intentas mantener esta línea lo más cerca posible de lo que necesitas. El color de la línea cambia según lo que hayas comido.',
    chartHelpNeedBody:
      'Cuántos carbohidratos te exige la ruta en esa hora, es decir, cuántos deberías ingerir durante el esfuerzo.',
    chartHelpCapBody:
      'Lo máximo que tu intestino puede absorber por hora, sin importar cuánto comas o bebas.',
    chartHelpGutBody: 'Lo que comes o bebes llega al estómago, donde se digiere poco a poco.',
    chartHelpDeficitLabel: 'Déficit',
    chartHelpDeficitBody:
      'Aquí absorbes menos de lo que necesitas, con riesgo de quedarte sin energía.',
    chartHelpFluidAbsorbedBody: 'Cuánto bebes realmente en esa hora.',
    chartHelpFluidCapBody:
      'Aproximadamente la velocidad a la que el estómago pasa líquido al intestino. Por encima, la línea pasa de amarillo a naranja y a rojo: indica un riesgo creciente de que se acumule, no un corte estricto.',
    chartHelpSweatBody: 'Cuánto pierdes con el sudor: tu necesidad de líquido.',
    foodSection2: 'Comida',
    gearHintMobile:
      'Lo que llevas en la bici. El volumen y el contenido permitido deciden cuántos carbohidratos caben en un llenado.',
    mixHintMobile:
      'Composición del izo y del gel. Al cambiarla se recalculan los gramos por llenado y el límite de absorción.',
    absCapNoteMobile:
      'Con esta proporción el límite es de {cap} g/h — la línea punteada del gráfico.',
    gelPartsStepper: 'Porciones de gel por llenado',
    foodStepwise: 'gradual',
    foodNeedsStop: 'en una parada',
    foodAddProduct: '+ Añadir producto',
    meWeight: 'Peso',
    meApp: 'App',
    meLanguage: 'Idioma',
    meView: 'Modo de visualización',
    mixSheetTitle: 'Recetas de bidones',
    mixSheetSubtitle: 'Gramos que debes pesar para cada llenado',
    mixSheetEmpty: 'Sin llenados · —',
    mixRowSugar: 'Carbohidratos',
    mixRowMalto: 'Maltodextrina',
    mixRowFructose: 'Fructosa',
    mixRowSalt: 'Sal',
    mixRowCitric: 'Ácido cítrico',
    mixRowWater: 'Agua',
    routeSheetTitleCycling: 'RUTA EN BICI Y CONDICIONES',
    routeSheetTitleRunning: 'RUTA A PIE Y CONDICIONES',
    routeSheetPreStart: 'ANTES DE LA SALIDA',
    routeSheetIntensity: 'Intensidad',
    routeSheetTemp: 'Temperatura',
    routeSheetGpxSection: 'PERFIL GPX',
    routeSheetGpxNote:
      'Un perfil activado cambia la necesidad en las subidas. El icono del ojo sobre el gráfico muestra el propio perfil.',
    routeSheetLoadFile: 'Cargar archivo',
    routeSheetDone: 'Hecho',
    shopSheetTitle: 'PUNTO DE REFERENCIA',
    shopSheetKm: 'Kilómetro',
    shopSheetName: 'Nombre',
    shopSheetAdd: 'Añadir',
    shopDefaultName: 'Tienda',
    combineFillCheckbox: 'Preparar juntos',
    combineSectionTitle: 'Tanda combinada',
    combineSectionHint:
      'Elige los llenados que preparas juntos (cualquier bidón, cualquier momento) para ver una sola tanda combinada en lugar de recetas separadas.',
    combineBottles: 'Bidones',
    combineNote: 'Incluido en la tanda combinada de arriba.',
    combineMixedLabel: 'Izo + gel',
    combinePourLabel: 'Cuánto va en cada bidón',
    combineCrossTypeConfirmTitle: '¿Combinar izo y gel en una sola tanda?',
    combineCrossTypeConfirmBody:
      'Esta tanda combinada toma la proporción malto:fructosa, la sal y el cítrico (cantidad y origen) de tus ajustes de izo. Los valores propios del gel se quedan guardados, pero no se aplican a esta tanda; edítalos en el izo. La concentración del gel (g/100 ml) se sigue ajustando por separado.',
    combineCrossTypeConfirmCancel: 'Cancelar',
    combineCrossTypeConfirmConfirm: 'Combinar',
    gelLockedNote:
      'Tienes una tanda combinada: la proporción, la sal y el cítrico del gel se heredan del izo. Edítalos allí.',
    unlockGelButton: 'Desbloquear',
    bidonComposition: 'RECETAS DE BIDONES',
    perFillGrams: 'gramos por llenado ›',
    addLandmark: 'Añadir punto de referencia',
    noGap: 'sin hueco libre',
    noRoomHint: 'Sin sitio',
    stepFrom: 'desde',
    stepTo: 'hasta',
    stepAt: 'en el km',
    stepPortion: 'porción',
    rateInSegmentSuffix: ' g/h en este tramo',
    eatenOnceLabel: 'de una vez',
    carbCardTitle: 'Carbohidratos',
    inPlanSuffix: '× en el plan',
    planDataSection: 'Datos del plan',
    planDataHint:
      'Guarda todo tu plan (ruta, equipo, mezcla, productos, tiendas) en un archivo, o carga una copia en otro dispositivo.',
    exportPlanButton: 'Descargar plan',
    importPlanButton: 'Cargar plan',
    importPlanConfirmTitle: '¿Sustituir tu plan actual?',
    importPlanConfirmBody:
      'Al importar se sobrescribirán tu ruta, tu equipo, tu mezcla, tus productos y tus paradas actuales con los datos del archivo. Puedes deshacerlo con ↶ hasta que recargues la página.',
    importPlanConfirmCancel: 'Cancelar',
    importPlanConfirmConfirm: 'Importar',
    importPlanError:
      'No se ha podido leer ese archivo. Comprueba que sea un plan exportado de Carb Fueling válido.',
    importPlanSuccess: 'Plan importado.',
    sharedPlanConfirmTitle: 'Se ha abierto un plan compartido',
    sharedPlanConfirmBody:
      '¿Cargarlo? Se sustituirá tu plan actual: ruta, equipo, mezcla, productos y paradas. Puedes deshacerlo con ↶ hasta que recargues la página.',
    sharedPlanConfirmCancel: 'Cancelar',
    sharedPlanConfirmConfirm: 'Cargar',
    sharePlanButton: 'Compartir',
    sharePanelTitle: 'Compartir este plan',
    shareIncludeWeight: 'Compartir mi peso',
    shareCopyLink: 'Copiar enlace',
    shareCopyText: 'Copiar texto',
    shareCopyImage: 'Copiar imagen',
    shareDownloadPng: 'Descargar PNG',
    shareCopied: 'Copiado al portapapeles.',
    shareCopyError: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.',
    shareCopyImageError: 'No se ha podido copiar la imagen. Usa «Descargar PNG».',
    shareDownloadError: 'No se ha podido guardar el archivo. Inténtalo de nuevo.',
    shareQrTooLarge: 'Este plan es demasiado grande para un código QR. Comparte el enlace.',
    shareFileBadge: 'insignia',
    shareFileQr: 'qr',
    shareFileChart: 'grafico',
    shareFormatLink: 'Solo enlace',
    shareFormatLinkHint: 'Pégalo donde quieras: abre tu plan.',
    shareFormatText: 'Enlace con resumen',
    shareFormatTextHint:
      'Un resumen de una frase más el enlace, para publicaciones y descripciones sin vista previa del enlace.',
    shareFormatBadge: 'Insignia',
    shareFormatBadgeHint: 'Las cifras clave junto a las curvas de carbohidratos e hidratación.',
    shareFormatQr: 'Solo QR',
    shareFormatQrHint: 'Escanéalo con el móvil y confirma la carga del plan.',
    shareFormatChart: 'Gráfico con pie',
    shareFormatChartHint: 'La curva de aporte y necesidad con un pie de una línea.',
    shareBlurbTemplate: 'Carb fueling: {dist}km en {dur}, {gph} g/h, {hyd}, {stops}.',
    shareStatDistance: 'Distancia',
    shareStatDuration: 'Duración',
    shareStatCarbs: 'Carbohidratos',
    shareStatHydration: 'Líquidos',
    shareStatVessels: 'Bidones',
    shareStatStops: 'Paradas',
    shareLegendCarbs: 'carbohidratos',
    shareLegendWater: 'agua',
    shareStopsPlural: { one: 'parada', other: 'paradas' },
    shareNextFormat: 'Formato siguiente',
    sharePrevFormat: 'Formato anterior',
    exportPlanError: 'No se ha podido guardar el archivo. Inténtalo de nuevo.',
    clearPlanButton: 'Empezar de cero',
    undoButton: 'Deshacer',
    redoButton: 'Rehacer',
    moreMenuButton: 'Más',
    planMenuButton: 'Plan',
    printPlanButton: 'Imprimir',
    printStripBottles: 'Bidones',
    printStripFood: 'Comida',
    printStripStops: 'Paradas',
    printCutHint: 'Recórtalo y pégalo en el tubo superior',
    clearPlanConfirmTitle: '¿Empezar de cero?',
    clearPlanConfirmBody:
      'Esto elimina de tu ruta los llenados, la comida y las paradas. Tu ruta, tu equipo y tu mezcla se quedan como están. Puedes deshacerlo con ↶ hasta que recargues la página.',
    clearPlanConfirmCancel: 'Cancelar',
    clearPlanConfirmConfirm: 'Empezar de cero',
    recoveryLabel: 'Recuperación',
    recoveryHint:
      'La cantidad de carbohidratos que debes comer después de la salida para reponer el glucógeno muscular.',
    carbRateHint:
      'El color de la barra sigue tu ritmo real de aporte (g/h) frente a lo que necesita esta salida, no el porcentaje que aparece encima. Se pone verde cuando aportas lo que la salida necesita; si esa necesidad supera unos 40 g/h, basta con llegar a 40 g/h (30 g/h a intensidad baja), porque más carbohidratos a partir de ahí apenas ayudan. Granate significa que el ritmo planificado supera el límite de absorción: el exceso se queda en el estómago y atrae agua, lo que provoca náuseas o hinchazón por comer de más. Si no se supera el límite, con menos de 1 h de pedaleo o carrera la barra se pone gris, porque en un tiempo tan corto los carbohidratos apenas cuentan.',
    waterBalanceHint:
      'Un signo menos es un déficit frente a tu pérdida por sudor; un signo más es beber por encima de ella. El déficit tolerable se reduce cuanto más calor hace; un excedente conlleva riesgo de hiponatremia.',
    waterBalanceHintLink: 'Cómo interpretarlo →',
    waterBalanceAria: 'Qué significa el balance hídrico',
    waterBalanceLabel: 'Balance hídrico en % de la masa corporal',
    autoplanButton: 'Sugerir un plan',
    autoplanPreflightTitle: 'Antes de crear el plan',
    autoplanPreflightReplaceNote:
      'Esto sobrescribirá tus llenados y tu comida actuales con una nueva sugerencia.',
    autoplanPreflightConfirm: 'Crear el plan',
    autoplanRouteTitle: 'Ruta y condiciones',
    autoplanElevationLabel: 'Desnivel',
    autoplanWeightHintDesktop: 'Cámbialo en Ajustes',
    autoplanWeightHintMobile: 'Cámbialo en la pestaña Yo',
    autoplanStopsTitle: 'Tus paradas',
    autoplanStopsTitleNone: 'Paradas',
    autoplanStopsAllow: 'Añadir si hace falta',
    autoplanStopsAllowHint: 'Solo aparecen paradas donde la ruta de verdad las necesita.',
    autoplanStopsNone: 'Sin paradas',
    autoplanStopsNoneHint: 'Sin parar: el plan saca el máximo de lo que llevas encima.',
    autoplanStopsKeepAndAdd: 'Añadir más',
    autoplanStopsKeepAndAddHint:
      'Tus paradas se mantienen, y solo aparecen nuevas donde la ruta de verdad las necesita.',
    autoplanStopsKeepOnly: 'Solo las mías',
    autoplanStopsKeepOnlyHint: 'Sin paradas nuevas: sacamos el máximo de las que tienes.',
    autoplanStopsClear: 'Desde cero',
    autoplanStopsClearHint:
      'Borraremos tus paradas y planificaremos la ruta desde cero, como si no existieran.',
    autoplanGearTitle: 'El equipo que llevas',
    autoplanGearHint:
      'Desmarca lo que no lleves hoy. Solo vale para este plan y no cambia tu equipo guardado.',
    autoplanGearEditLink: 'Editar equipo',
    autoplanFoodEditLink: 'Editar productos',
    autoplanFoodTitle: 'Comida',
    autoplanDialogHint:
      'Indica cuántas unidades de cada uno llevas y arrástralos para fijar el orden en que los usarás: el de arriba es la primera opción.',
    autoplanDialogCountLabel: 'Cantidad',
    autoplanDialogNeedsStop: 'Este producto necesita una parada',
    autoplanDialogCancel: 'Cancelar',
    autoplanNeedsDuration: 'Primero indica una distancia y una velocidad (o un tiempo).',
    autoplanShortRideNote:
      'Esta salida dura menos de una hora. Los esfuerzos tan cortos no suelen necesitar carbohidratos, así que solo hemos planificado agua.',
    autoplanAppliedNote:
      'Esto es una sugerencia de partida: ajústala a tu propia experiencia y preferencias.',
    autoplanAppliedDismiss: 'Vale',
    autoplanThinkingTitle: 'Buscando un plan mejor…',
    autoplanThinkingCancel: 'Dejar de buscar',
    autoplanThinkingShared: [
      'Comprobando si podemos saltarnos una parada. No podemos. Lo compruebo otra vez, por si acaso.',
      'Acabo de descartar un plan con cuatro colas. Por tu bien.',
      'Esta vez me ha tocado la pajita más corta.',
      'Mezclando electrolitos de cabeza. De momento, todo disuelto.',
      'Sinceramente, merece la pena esperar. Probablemente.',
      'Teniendo unas palabras con tu estómago.',
      'Buscando una tienda abierta en domingo.',
      'Sopesando un plátano. El plátano me está sopesando a mí.',
      'Gel o no gel, esa es la cuestión.',
      '¿Comida a mitad de ruta o en meta? Camarero, un minuto más, por favor.',
      'Me he tomado un gel virtual. No sabía a nada.',
      'Acabo de dar con el plan perfecto. Para otra ruta, por desgracia.',
      'Mi procesador pide un avituallamiento.',
      'Descartando un plan con tres comidas. Tentador, lo reconozco.',
      'Ya casi está. El mismo «casi» que el cartel de «cima a 2 km».',
      'El plan es bueno. Busco uno que sea bueno y ordenado.',
      'Calculando a ritmo de zona 2. Lo sensato para una tirada larga.',
    ],
    autoplanThinkingCycling: [
      'Haciendo números. Tú, hincha las ruedas.',
      'Contando bidones. Me salen siete. Vuelvo a contar.',
      'Más lento que tú en el puerto, pero más preciso.',
      'Ya casi está. Lo que dice todo ciclista antes del último puerto.',
      'Si tuviera piernas, ya habría llegado.',
      'Chupando rueda de un plan mejor. A punto de pasarlo.',
      'Comprobando si los ciclistas necesitan agua de verdad. La necesitan.',
      'Mis ventiladores giran más rápido que tu cadencia.',
      'Calculando con tanto mimo como cuentas los vatios en Strava.',
      'Buscando un plan sin pinchazos. Eso no te lo puedo prometer.',
      'Contando paradas. Todo ciclista sueña con una en la panadería.',
    ],
    autoplanThinkingRunning: [
      'Haciendo números. Tú, hazte un doble nudo.',
      'Más lento que tú en la cuesta, pero yo no la subo andando.',
      'Ya casi está. Lo que dice todo corredor antes de la última cuesta.',
      'Si tuviera piernas, ya habría terminado. Y con ampollas.',
      'Comprobando si los corredores necesitan agua de verdad. La necesitan.',
      'Contando bolsillos del chaleco. Siempre falta uno.',
      'Buscando un plan sin rozaduras en los talones. Eso no te lo puedo prometer.',
      'Calculando con tanto mimo como controlas tu ritmo por km.',
      'Adelantando al plan en el avituallamiento. El vaso ha salido volando al seto.',
      'Metiendo geles en el chaleco. Siempre se escapa uno.',
      '¿Gel en el km 30? ¿En el 32? El muro no se mueve.',
    ],
  },
};

export function t(lang: Lang): StringTable {
  return { ...STR.en, ...STR[lang] };
}

type FruitSpecies = 'lemon' | 'lime';

// Word forms for "N lemons/limes" next to a fraction like "3/4 cytryny". Polish noun counting
// has three buckets (1 / 2-4 / 5+, plus fractions taking the genitive-singular "few" form);
// English and German just need singular vs. plural. This is a personal project, not a grammar
// textbook — close enough for a recipe card, not aiming to nail every edge case (e.g. "1 1/2").
const FRUIT_NOUNS: Record<
  Lang,
  Record<FruitSpecies, { one: string; few: string; many: string }>
> = {
  pl: {
    lemon: { one: 'cytryna', few: 'cytryny', many: 'cytryn' },
    lime: { one: 'limonka', few: 'limonki', many: 'limonek' },
  },
  en: {
    lemon: { one: 'lemon', few: 'lemons', many: 'lemons' },
    lime: { one: 'lime', few: 'limes', many: 'limes' },
  },
  de: {
    lemon: { one: 'Zitrone', few: 'Zitronen', many: 'Zitronen' },
    lime: { one: 'Limette', few: 'Limetten', many: 'Limetten' },
  },
  it: {
    lemon: { one: 'limone', few: 'limoni', many: 'limoni' },
    lime: { one: 'lime', few: 'lime', many: 'lime' },
  },
  es: {
    lemon: { one: 'limón', few: 'limones', many: 'limones' },
    lime: { one: 'lima', few: 'limas', many: 'limas' },
  },
};

/** Declines the fruit noun for a whole-fruit citric amount, e.g. pl: 3/4 → "cytryny", 1 → "cytryna".
 *  Grouped by declension family, not by language, so a new language joins whichever `case` matches
 *  its grammar (two-bucket like en/de, or Polish's three-bucket system) instead of a new branch. */
export function fruitNoun(species: FruitSpecies, amount: number, lang: Lang): string {
  const forms = FRUIT_NOUNS[lang][species];
  switch (lang) {
    case 'en':
    case 'de':
    case 'es':
    case 'it':
      return amount <= 1 ? forms.one : forms.few;
    default:
      if (amount === 1) return forms.one;
      if (!Number.isInteger(amount)) return forms.few;
      if (amount >= 2 && amount <= 4) return forms.few;
      return forms.many;
  }
}
