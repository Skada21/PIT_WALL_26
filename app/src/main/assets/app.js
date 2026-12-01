const STORAGE_KEY = 'pitwall26_save_v1';
const STORAGE_SAVES_KEY = 'pitwall26_saves_v1';
const STORAGE_SETTINGS_KEY = 'pitwall26_settings_v1';
const STORAGE_VOLUME_KEY = 'pitwall26_music_volume';
const STORAGE_SFX_KEY = 'pitwall26_sfx_enabled';
const STORAGE_QUICK_GUIDE_KEY = 'pitwall26_quick_guide_seen';

const DEFAULT_2026_SPRINT_IDS = new Set([
  'shanghai',
  'miami',
  'montreal',
  'silverstone',
  'zandvoort',
  'singapore'
]);

const AUDIO_CONFIG = {
  startup: encodeURI('audio/Golden Era (1970s F1 Theme).mp3'),
  menu: encodeURI('audio/Telemetry (F1 Broadcast Theme).mp3'),
  postRace: encodeURI('audio/Checkered Flag (Symphonic Rock).mp3'),
  racePlaylist: [
    encodeURI('audio/Grand Prix Suite (Symphonic Rock).mp3'),
    encodeURI('audio/Sector 3 (Night Grand Prix).mp3'),
    encodeURI('audio/Redline Apex (Symphonic Heavy Rock).mp3'),
    encodeURI('audio/Heavy Sector (Atmospheric Rock).mp3')
  ]
};

// ============================================================================
// PITWALL 26 — SISTEMA DE GUARDADO (3 SLOTS), CONFIGURACIÓN, I18N Y DIFICULTAD
// ============================================================================

const DIFFICULTY_CONFIG = {
  easy: {
    id: 'easy',
    paceBonus: -0.35,
    wearMult: 0.85,
    budgetMult: 1.25,
    aiAggression: 0.75,
    gapSpread: 0.85,
    dirtyAirPenalty: 0,
    realisticGaps: false,
    showTutorial: true
  },
  medium: {
    id: 'medium',
    paceBonus: -0.15,
    wearMult: 0.95,
    budgetMult: 1.10,
    aiAggression: 0.90,
    gapSpread: 0.95,
    dirtyAirPenalty: 0,
    realisticGaps: false,
    showTutorial: true
  },
  hard: {
    id: 'hard',
    paceBonus: 0.0,
    wearMult: 1.0,
    budgetMult: 1.0,
    aiAggression: 1.0,
    gapSpread: 1.0,
    dirtyAirPenalty: 0,
    realisticGaps: false,
    showTutorial: false
  },
  legend: {
    id: 'legend',
    paceBonus: 0.0,
    wearMult: 1.08,
    budgetMult: 0.95,
    aiAggression: 1.25,
    gapSpread: 1.35,
    dirtyAirPenalty: 0.28,
    realisticGaps: true,
    showTutorial: false
  }
};

const I18N = {
  es: {
    continueGame: 'CONTINUAR',
    noSaves: 'Sin partidas guardadas',
    newGame: 'NUEVA PARTIDA',
    settings: 'CONFIGURACIÓN',
    selectSlot: 'Selecciona una Ranura de Guardado',
    emptySlot: 'Ranura Vacía',
    loadSlot: 'Cargar Partida',
    deleteSlot: 'Borrar',
    overwriteWarning: 'Sobrescribirá la partida guardada en esta ranura',
    driverFirstName: 'Nombre del piloto',
    driverLastName: 'Apellido del piloto',
    driverCountry: 'País / Nacionalidad',
    startingTeam: 'Escudería inicial',
    teammateReplace: 'Piloto al que sustituyes',
    saveSlotLabel: 'Ranura de guardado',
    slotLabel: 'Ranura',
    occupiedTag: 'OCUPADA',
    emptyTag: 'LIBRE',
    difficulty: 'Nivel de Dificultad',
    startCareer: 'COMENZAR TRAYECTORIA',
    backToMenu: 'Menú Principal',
    darkMode: 'Modo Oscuro',
    darkModeDesc: 'Alterna entre interfaz clara diurna y telemetría nocturna oscura.',
    language: 'Idioma del Juego',
    languageDesc: 'Cambia al instante todos los menús, pantallas y datos de carrera.',
    openTutorial: 'Abrir Guía Rápida (Mini-Tutorial)',
    openTutorialDesc: 'Repasa las 5 áreas clave de gestión y estrategia en pista.',
    diff_easy: 'FÁCIL',
    diff_easy_desc: 'Ritmo favorable (-0.35s), menor desgaste (0.85x), +25% presupuesto y mini-tutorial guiado.',
    diff_medium: 'MEDIO',
    diff_medium_desc: 'Experiencia equilibrada (-0.15s), +10% economía y mini-tutorial de bienvenida.',
    diff_hard: 'DIFÍCIL',
    diff_hard_desc: 'Desafío estándar de PITWALL 26 sin ayudas ni penalizaciones extra.',
    diff_legend: 'LEYENDA',
    diff_legend_desc: 'Simulación ultra-realista: gaps reales, aire sucio (+0.28s), cliff de goma e IA implacable.',
    champPos: 'Mundial',
    pts: 'PTS',
    season: 'Temp.',
    round: 'Ronda',
    tutorialTitle: 'GUÍA RÁPIDA DE PITWALL 26',
    tutNext: 'Siguiente',
    tutPrev: 'Anterior',
    tutFinish: '¡A la pista!',
    menuTagline: 'MÁNAGER DE MOTORSPORT Y MONOPLAZAS',
    menuHeroTitle: 'DOMINA EL MURO.<br><span>GANA EL MUNDIAL.</span>',
    menuSubtitle: 'Gestiona desarrollo, estrategia en boxes, mercado de fichajes y calendario rotativo mundial.',
    chooseStartSlot: 'Elegir esta ranura',
    confirmDeleteMsg: '¿Eliminar ranura?',
    confirmYes: 'Confirmar',
    cancel: 'Cancelar',
    navHome: 'HOME',
    navSeason: 'SEASON',
    navStats: 'STATS',
    navTeam: 'TEAM',
    activeCampaign: 'CAMPAÑA ACTIVA',
    heroTitle: 'TU CARRERA.<br><span>TU RITMO.</span>',
    nextRaceLabel: 'PRÓXIMA CARRERA',
    seasonFinishedLabel: 'CAMPEONATO {year} COMPLETADO',
    endOfSeason: 'FIN DE TEMPORADA',
    prepareWeekend: 'PREPARAR FIN DE SEMANA →',
    chooseTeamStart: 'ELEGIR EQUIPO Y COMENZAR →',
    startSeasonBtn: 'INICIAR TEMPORADA {year} →',
    pilotAndTeam: 'Piloto y Escudería',
    seasonPoints: 'Puntos de temporada',
    lapsWord: 'vueltas',
    previousResults: 'RESULTADOS ANTERIORES',
    podiumsCount: 'PODIOS',
    noCompletedGPs: 'SIN GRANDES PREMIOS COMPLETADOS',
    noCompletedGPsDesc: 'Aquí aparecerán los podios (1º, 2º y 3º puesto) de cada Gran Premio completado esta temporada.',
    driversWorldChamp: 'MUNDIAL DE PILOTOS',
    racesWord: 'CARRERAS',
    seasonStartZero: 'TEMPORADA {year} · INICIO EN 0',
    objectiveWord: 'OBJETIVO',
    inTarget: 'EN OBJETIVO',
    inProgress: 'EN PROGRESO',
    colPos: 'POS',
    colNat: 'NAC',
    colTeam: 'EQ',
    colDriverTeam: 'PILOTO / EQUIPO',
    colConstructor: 'CONSTRUCTOR',
    colCar: 'COCHE',
    colPts: 'PTS',
    youBadge: 'TÚ',
    tabCalendar: 'CALENDARIO',
    tabTeamPace: 'RITMO EQUIPOS',
    tabDriverPace: 'RITMO PILOTOS',
    tabMarket: 'MERCADO',
    officialCalendar: 'CALENDARIO OFICIAL',
    completedWord: 'COMPLETADAS',
    fixedBadge: 'FIJO',
    rotatingBadge: 'ROTATIVO',
    debutBadge: 'INÉDITO GP',
    doneStatus: 'FINALIZADA',
    nextStatus: 'SIGUIENTE',
    pendingStatus: 'PENDIENTE',
    statsTitle: 'ESTADÍSTI<span>CAS</span>',
    tabDrivers: 'PILOTOS',
    tabConstructors: 'CONSTRUCTORES',
    tabResults: 'RESULTADOS',
    tabPalmares: 'PALMARÉS',
    teamHeroTitle: 'BUILD<br><span>THE EDGE.</span>',
    tabCar: 'CAR',
    tabStaff: 'STAFF',
    tabDriver: 'DRIVER',
    livePositions: 'POSICIONES',
    liveInterval: 'INTERVALO',
    liveLeader: 'LÍDER',
    liveLeaderShort: 'LÍDER',
    paceConserve: 'CONSERVAR',
    paceNeutral: 'NEUTRO',
    paceAttack: 'ATAQUE',
    paceConserveSub: '+0.30s · 0.7x goma',
    paceNeutralSub: 'Equilibrado · 1.0x',
    paceAttackSub: '-0.35s · 1.4x goma',
    advanceLap: 'AVANZAR VUELTA →',
    mandatoryPit: 'BOXES OBLIGATORIOS',
    pitNow: 'PARAR EN BOXES',
    gapModeBtn: 'MODO GAP',
    weatherDry: 'Seco',
    weatherInter: 'Lluvia ligera',
    weatherWet: 'Lluvia intensa',
    weatherCloudy: 'Nublado',
    weatherRain: 'Lluvia',
    weatherLightRain: 'Lluvia ligera',
    weatherHeavyRain: 'Lluvia intensa',
    sprintBadge: '⚡ SPRINT',
    sprintSessionTitle: 'CARRERA SPRINT',
    sprintQualiTitle: 'CLASIFICACIÓN SPRINT',
    sprintFinishTitle: 'SPRINT TERMINADA',
    continueToGp: 'CONTINUAR AL GRAN PREMIO →',
    trophyRoomBtn: '🏆 Sala de Trofeos & H2H',
    trophyRoomTitle: 'SALA DE TROFEOS Y H2H',
    quickGuideBtn: '❓ Cómo jugar',
    quickGuideGotIt: '¡Entendido, a pista!',
    aboutTitle: 'Acerca de PITWALL 26',
    aboutStudio: 'Desarrollado por Torres',
    aboutVersion: 'PITWALL 26 · v1.0',
    aboutSupportBtn: '☕ Apoyar el proyecto (Opcional)',
    scBannerAlert: '⚠️ SAFETY CAR EN PISTA — VELOCIDAD REDUCIDA · {laps}V',
    weatherRadarTitle: 'RADAR METEOROLÓGICO EN VIVO',
    weatherTapHint: '🔍 Ver radar',
    strategyAuto: 'ESTRATEGIA AUTOMÁTICA',
    strategyManual: 'CONTROL MANUAL',
    strategyAutoDesc: 'El ingeniero te llama a boxes (BOX, BOX) en tu vuelta planeada, con lluvia o bajo Safety Car.',
    strategyManualDesc: 'Tú decides el momento exacto para entrar a boxes y qué compuesto montar.',
    strategyBtn: '⚙ ESTRATEGIA',
    strategyModalTitle: 'PLANIFICADOR DE ESTRATEGIA',
    strategyConfirm: 'CONFIRMAR ESTRATEGIA',
    radioConfirmPit: 'CONFIRMAR BOX',
    radioStayOut: 'CANCELAR / QUEDARSE FUERA',
    musicVolume: 'Volumen de la Música',
    musicVolumeDesc: 'Controla el volumen general de la banda sonora y pistas en carrera.',
    skipTrackLabel: 'Saltar pista musical',
    backupTitle: 'Copia de seguridad de partida',
    backupDesc: 'Exporta o restaura tus ranuras de guardado y ajustes en formato JSON.',
    exportBackup: 'Exportar partida',
    importBackup: 'Importar partida',
    backupPickFile: 'Seleccionar archivo .json',
    backupPastePlaceholder: 'O pega aquí el código JSON de respaldo...',
    backupRestoreBtn: 'Restaurar respaldo',
    backupExportOk: 'Copia pitwall26_backup.json exportada en UTF-8 y copiada al portapapeles.',
    backupExportNativeOk: 'Archivo pitwall26_backup.json guardado en UTF-8 y copia JSON en el portapapeles.',
    backupClipboardOk: 'Respaldo JSON copiado al portapapeles.',
    backupImportOk: 'Partida restaurada correctamente. Interfaz actualizada.',
    backupImportInvalid: 'El archivo no contiene un JSON sintácticamente válido.',
    customizePreSeasonBtn: 'Personalizar Parrilla y Calendario',
    preSeasonTitle: 'EDITOR PRE-TEMPORADA',
    preSeasonTabTeams: 'Equipos y Pilotos',
    preSeasonTabCalendar: 'Calendario (17–24 Carreras)',
    restore2026Defaults: 'Restaurar valores 2026',
    confirmStartSeason: 'Confirmar y Empezar Temporada',
    simulateGpBtn: 'Simular GP',
    simGpModalTitle: 'SIMULAR GRAN PREMIO',
    simGpConfirmBtn: 'Simular Carrera',
    simGpConfirmQuestion: '¿Simular el Gran Premio de {circuit} sin disputar clasificación ni carrera en vivo?',
    dpTitle: 'FICHA DE PILOTO',
    dpClose: 'Cerrar',
    dpChampionships: 'Campeonatos Mundiales',
    dpWins: 'Victorias',
    dpPodiums: 'Podios',
    dpPoles: 'Pole Positions',
    dpGps: 'Grandes Premios',
    dpFastestLaps: 'Vueltas Rápidas',
    dpPoints: 'Puntos Totales en GP',
    dpRealLabel: 'Real (hasta Abu Dabi 2025)',
    dpGameLabel: 'En juego',
    dpHistoryTitle: 'HISTORIAL POR TEMPORADAS',
    dpNoHistory: 'Sin temporadas disputadas en la categoría reina aún. Aparecerán desde su debut.',
    dpCurrentSeason: 'En curso',
    dpChampBadge: 'CAMPEÓN',
    dpTapHint: 'Toca un piloto para ver su ficha completa',
    dpColYear: 'Año',
    dpColTeam: 'Escudería',
    dpColPos: 'POS',
    dpColWins: 'Victorias',
    dpColPodiums: 'Podios',
    dpColPts: 'Puntos',
    sfxTitle: 'Efectos de Sonido (SFX)',
    sfxDesc: 'Activa o silencia los sonidos de botones, semáforo de salida, boxes y eventos en pista.',
    sfxOn: 'Activado',
    sfxOff: 'Desactivado',
    tpTitle: 'FICHA DE ESCUDERÍA',
    tpConstructorsTitles: 'Mundiales Constructores',
    tpDriversTitles: 'Mundiales Pilotos',
    tpWins: 'Victorias',
    tpPodiums: 'Podios',
    tpPoles: 'Pole Positions',
    tpGps: 'Grandes Premios',
    tpCurrentDrivers: 'Pilotos actuales',
    tpHistoryTitle: 'HISTORIAL POR TEMPORADAS',
    tpNoHistory: 'Nueva escudería en el campeonato: su historial comenzará a partir de la temporada 2026.',
    tpCadillacNote: 'Debutante en 2026'
  },
  en: {
    continueGame: 'CONTINUE',
    noSaves: 'No saved careers',
    newGame: 'NEW CAREER',
    settings: 'SETTINGS',
    selectSlot: 'Select a Save Slot',
    emptySlot: 'Empty Slot',
    loadSlot: 'Load Career',
    deleteSlot: 'Delete',
    overwriteWarning: 'This will overwrite the existing save in this slot',
    driverFirstName: 'Driver First Name',
    driverLastName: 'Driver Last Name',
    driverCountry: 'Country / Nationality',
    startingTeam: 'Starting Team',
    teammateReplace: 'Driver you replace',
    saveSlotLabel: 'Save Slot',
    slotLabel: 'Slot',
    occupiedTag: 'USED',
    emptyTag: 'EMPTY',
    difficulty: 'Difficulty Level',
    startCareer: 'START CAREER',
    backToMenu: 'Main Menu',
    darkMode: 'Dark Mode',
    darkModeDesc: 'Switch between crisp daylight UI and dark pitwall telemetry.',
    language: 'Game Language',
    languageDesc: 'Instantly translates menus, race HUD, market, and telemetry.',
    openTutorial: 'Open Quick Guide (Mini-Tutorial)',
    openTutorialDesc: 'Review the 5 core areas of management and live race strategy.',
    diff_easy: 'EASY',
    diff_easy_desc: 'Favorable pace (-0.35s), reduced tyre wear (0.85x), +25% budget & guided tutorial.',
    diff_medium: 'MEDIUM',
    diff_medium_desc: 'Balanced pace (-0.15s), +10% economy and introductory mini-tutorial.',
    diff_hard: 'HARD',
    diff_hard_desc: 'Standard PITWALL 26 challenge with no assists or extra penalties.',
    diff_legend: 'LEGEND',
    diff_legend_desc: 'Ultra-realistic GP simulation: real gaps, dirty air (+0.28s), tyre cliff & ruthless AI.',
    champPos: 'Championship',
    pts: 'PTS',
    season: 'Season',
    round: 'Round',
    tutorialTitle: 'PITWALL 26 QUICK GUIDE',
    tutNext: 'Next',
    tutPrev: 'Previous',
    tutFinish: 'Hit the Track!',
    menuTagline: 'GRAND PRIX TEAM & DRIVER MANAGER',
    menuHeroTitle: 'COMMAND THE PITWALL.<br><span>WIN THE TITLE.</span>',
    menuSubtitle: 'Manage car R&D, live pitwall calls, the driver transfer market, and a global rotating calendar.',
    chooseStartSlot: 'Use this slot',
    confirmDeleteMsg: 'Delete slot?',
    confirmYes: 'Confirm',
    cancel: 'Cancel',
    navHome: 'HOME',
    navSeason: 'SEASON',
    navStats: 'STATS',
    navTeam: 'TEAM',
    activeCampaign: 'ACTIVE CAMPAIGN',
    heroTitle: 'YOUR RACE.<br><span>YOUR PACE.</span>',
    nextRaceLabel: 'NEXT GRAND PRIX',
    seasonFinishedLabel: '{year} CHAMPIONSHIP COMPLETED',
    endOfSeason: 'SEASON FINALE',
    prepareWeekend: 'PREPARE WEEKEND →',
    chooseTeamStart: 'CHOOSE TEAM & START →',
    startSeasonBtn: 'START {year} SEASON →',
    pilotAndTeam: 'Driver & Team',
    seasonPoints: 'Season Points',
    lapsWord: 'laps',
    previousResults: 'PREVIOUS RESULTS',
    podiumsCount: 'PODIUMS',
    noCompletedGPs: 'NO COMPLETED GRANDS PRIX',
    noCompletedGPsDesc: 'Top-3 podium finishes for each completed Grand Prix this season will appear here.',
    driversWorldChamp: 'DRIVERS CHAMPIONSHIP',
    racesWord: 'RACES',
    seasonStartZero: 'SEASON {year} · 0 POINTS START',
    objectiveWord: 'TARGET',
    inTarget: 'ON TARGET',
    inProgress: 'IN PROGRESS',
    colPos: 'POS',
    colNat: 'NAT',
    colTeam: 'TM',
    colDriverTeam: 'DRIVER / TEAM',
    colConstructor: 'CONSTRUCTOR',
    colCar: 'CAR',
    colPts: 'PTS',
    youBadge: 'YOU',
    tabCalendar: 'CALENDAR',
    tabTeamPace: 'TEAM PACE',
    tabDriverPace: 'DRIVER PACE',
    tabMarket: 'MARKET',
    officialCalendar: 'OFFICIAL CALENDAR',
    completedWord: 'COMPLETED',
    fixedBadge: 'FIXED',
    rotatingBadge: 'ROTATING',
    debutBadge: 'DEBUT GP',
    doneStatus: 'FINISHED',
    nextStatus: 'NEXT',
    pendingStatus: 'UPCOMING',
    statsTitle: 'STATIS<span>TICS</span>',
    tabDrivers: 'DRIVERS',
    tabConstructors: 'CONSTRUCTORS',
    tabResults: 'RESULTS',
    tabPalmares: 'HONOURS',
    teamHeroTitle: 'BUILD<br><span>THE EDGE.</span>',
    tabCar: 'CAR',
    tabStaff: 'STAFF',
    tabDriver: 'DRIVER',
    livePositions: 'POSITIONS',
    liveInterval: 'INTERVAL',
    liveLeader: 'LEADER',
    liveLeaderShort: 'LEADER',
    paceConserve: 'CONSERVE',
    paceNeutral: 'NEUTRAL',
    paceAttack: 'ATTACK',
    paceConserveSub: '+0.30s · 0.7x wear',
    paceNeutralSub: 'Balanced · 1.0x',
    paceAttackSub: '-0.35s · 1.4x wear',
    advanceLap: 'NEXT LAP →',
    mandatoryPit: 'MANDATORY PIT',
    pitNow: 'BOX NOW',
    gapModeBtn: 'GAP MODE',
    weatherDry: 'Dry',
    weatherInter: 'Light rain',
    weatherWet: 'Heavy rain',
    weatherCloudy: 'Cloudy',
    weatherRain: 'Rain',
    weatherLightRain: 'Light rain',
    weatherHeavyRain: 'Heavy rain',
    sprintBadge: '⚡ SPRINT',
    sprintSessionTitle: 'SPRINT RACE',
    sprintQualiTitle: 'SPRINT SHOOTOUT',
    sprintFinishTitle: 'SPRINT FINISHED',
    continueToGp: 'CONTINUE TO GRAND PRIX →',
    trophyRoomBtn: '🏆 Trophy Room & H2H',
    trophyRoomTitle: 'TROPHY ROOM & H2H',
    quickGuideBtn: '❓ How to Play',
    quickGuideGotIt: 'Got it, hit the track!',
    aboutTitle: 'About PITWALL 26',
    aboutStudio: 'Developed by Torres',
    aboutVersion: 'PITWALL 26 · v1.0',
    aboutSupportBtn: '☕ Support the project (Optional)',
    scBannerAlert: '⚠️ SAFETY CAR DEPLOYED — REDUCED SPEED · {laps}L',
    weatherRadarTitle: 'LIVE WEATHER RADAR',
    weatherTapHint: '🔍 View radar',
    strategyAuto: 'AUTO STRATEGY',
    strategyManual: 'MANUAL CONTROL',
    strategyAutoDesc: 'Race engineer calls BOX, BOX on planned lap, rain onset, or Safety Car.',
    strategyManualDesc: 'You have full manual control over when to pit and tyre selection.',
    strategyBtn: '⚙ STRATEGY',
    strategyModalTitle: 'RACE STRATEGY PLANNER',
    strategyConfirm: 'CONFIRM STRATEGY',
    radioConfirmPit: 'CONFIRM BOX',
    radioStayOut: 'CANCEL / STAY OUT',
    musicVolume: 'Music Volume',
    musicVolumeDesc: 'Adjust master volume for the soundtrack and live race playlist.',
    skipTrackLabel: 'Skip music track',
    backupTitle: 'Career Backup',
    backupDesc: 'Export or restore your save slots and settings as JSON.',
    exportBackup: 'Export Save',
    importBackup: 'Import Save',
    backupPickFile: 'Select .json file',
    backupPastePlaceholder: 'Or paste your backup JSON code here...',
    backupRestoreBtn: 'Restore Backup',
    backupExportOk: 'pitwall26_backup.json downloaded in UTF-8 and copied to clipboard.',
    backupExportNativeOk: 'pitwall26_backup.json saved in UTF-8 and JSON copied to clipboard.',
    backupClipboardOk: 'Backup JSON copied to clipboard.',
    backupImportOk: 'Save restored successfully. Interface reloaded.',
    backupImportInvalid: 'The file does not contain syntactically valid JSON.',
    customizePreSeasonBtn: 'Customize Grid & Calendar',
    preSeasonTitle: 'PRE-SEASON EDITOR',
    preSeasonTabTeams: 'Teams & Drivers',
    preSeasonTabCalendar: 'Calendar (17–24 Races)',
    restore2026Defaults: 'Restore 2026 Defaults',
    confirmStartSeason: 'Confirm & Start Season',
    simulateGpBtn: 'Simulate GP',
    simGpModalTitle: 'SIMULATE GRAND PRIX',
    simGpConfirmBtn: 'Simulate Race',
    simGpConfirmQuestion: 'Simulate the {circuit} Grand Prix without running live qualifying or race?',
    dpTitle: 'DRIVER PROFILE',
    dpClose: 'Close',
    dpChampionships: 'World Championships',
    dpWins: 'Race Wins',
    dpPodiums: 'Podiums',
    dpPoles: 'Pole Positions',
    dpGps: 'Grands Prix',
    dpFastestLaps: 'Fastest Laps',
    dpPoints: 'Career GP Points',
    dpRealLabel: 'Real (to Abu Dhabi 2025)',
    dpGameLabel: 'In game',
    dpHistoryTitle: 'SEASON-BY-SEASON HISTORY',
    dpNoHistory: 'No premier class seasons raced yet. Seasons will appear from their debut.',
    dpCurrentSeason: 'In progress',
    dpChampBadge: 'CHAMPION',
    dpTapHint: 'Tap any driver for full career profile',
    dpColYear: 'Year',
    dpColTeam: 'Team',
    dpColPos: 'POS',
    dpColWins: 'Wins',
    dpColPodiums: 'Podiums',
    dpColPts: 'Points',
    sfxTitle: 'Sound Effects (SFX)',
    sfxDesc: 'Enable or mute UI taps, start lights, pit stop guns and live race event alerts.',
    sfxOn: 'On',
    sfxOff: 'Off',
    tpTitle: 'TEAM PROFILE',
    tpConstructorsTitles: 'Constructors Titles',
    tpDriversTitles: 'Drivers Titles',
    tpWins: 'Race Wins',
    tpPodiums: 'Podiums',
    tpPoles: 'Pole Positions',
    tpGps: 'Grands Prix',
    tpCurrentDrivers: 'Current Drivers',
    tpHistoryTitle: 'SEASON-BY-SEASON HISTORY',
    tpNoHistory: 'New constructor: history will begin from the 2026 season.',
    tpCadillacNote: '2026 newcomer'
  }
};

const TUTORIAL_STEPS = {
  es: [
    {
      badge: '1 / 5 · PANEL PRINCIPAL',
      icon: '🏁',
      title: 'Panel Principal (HOME)',
      body: 'Aquí controlas el pulso del campeonato: consulta el próximo Gran Premio, su temperatura, probabilidad de lluvia y vueltas totales. Pulsa "PREPARAR FIN DE SEMANA" para salir a pista y revisa los podios anteriores y la clasificación general.'
    },
    {
      badge: '2 / 5 · COCHE E I+D',
      icon: '⚙️',
      title: 'Coche e I+D (TEAM → CAR)',
      body: 'Cada carrera te otorga puntos de desarrollo según tu rendimiento. Invierte en Motor, Aerodinámica, Chasis y Electrónica para subir la media real de tu monoplaza y recortar décimas clave en clasificación y carrera.'
    },
    {
      badge: '3 / 5 · SEDE Y EQUIPO',
      icon: '🏢',
      title: 'Sede y Personal (TEAM HQ)',
      body: 'Gestiona tu presupuesto, tu moral y tu personal clave: el Agente aumenta tus ingresos por GP, el Psicólogo protege tu moral (dando bonus de ritmo si supera el 85%) y el Entrenador mejora tus atributos de piloto.'
    },
    {
      badge: '4 / 5 · TEMPORADA Y MERCADO',
      icon: '🌍',
      title: 'Temporada y Mercado (SEASON)',
      body: 'Explora el calendario rotativo de 23 GPs (14 fijos y 9 rotativos cada año), compara el ritmo de equipos/pilotos y usa la pestaña MERCADO para fichar promesas de categorías inferiores o monoplazas internacionales y firmar precontratos.'
    },
    {
      badge: '5 / 5 · DIRECCIÓN DE CARRERA',
      icon: '🚦',
      title: 'Dirección de Carrera (LIVE RACE)',
      body: 'Elige compuestos adecuados (Blando/Medio/Duro en seco; Inter/Extrema en lluvia), vigila el desgaste, alterna entre CONSERVAR, NEUTRO y ATAQUE, y reacciona rápido en boxes pulsando la luz verde de cada rueda.'
    }
  ],
  en: [
    {
      badge: '1 / 5 · HOME HUB',
      icon: '🏁',
      title: 'Home Dashboard (HOME)',
      body: 'Monitor the championship from one place: check the next Grand Prix, track temperature, rain probability, and lap count. Tap "PREPARE WEEKEND" to enter qualifying and track recent podiums and standings.'
    },
    {
      badge: '2 / 5 · CAR & R&D',
      icon: '⚙️',
      title: 'Car Development (TEAM → CAR)',
      body: 'Every race awards development points. Upgrade Power Unit, Aerodynamics, Chassis, and Electronics to boost your effective car pace and shave crucial tenths off your lap times.'
    },
    {
      badge: '3 / 5 · TEAM HQ & STAFF',
      icon: '🏢',
      title: 'Team Headquarters (TEAM HQ)',
      body: 'Manage budget, morale, and key personnel: your Agent boosts per-race income, your Psychologist stabilizes morale (granting pace bonuses above 85%), and your Trainer upgrades driver attributes.'
    },
    {
      badge: '4 / 5 · SEASON & MARKET',
      icon: '🌍',
      title: 'Season & Driver Market (SEASON)',
      body: 'Check the 23-race dynamic rotating calendar (14 fixed + 9 rotating venues), compare team/driver ratings, and enter the MARKET tab to sign junior and international open-wheel talent or pre-sign with rival teams.'
    },
    {
      badge: '5 / 5 · LIVE RACE STRATEGY',
      icon: '🚦',
      title: 'Live Race Control (LIVE RACE)',
      body: 'Match tyres to track conditions (S/M/H for dry, I/W for rain), watch tyre life, switch pace modes (CONSERVE / NEUTRAL / ATTACK), and nail fast pit stops by tapping each wheel when its green light turns on.'
    }
  ]
};

function clampMusicVolume(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 80;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function loadAppSettings() {
  let savedVolume = 80;
  let savedSfx = true;
  try {
    const dedicatedVol = localStorage.getItem(STORAGE_VOLUME_KEY);
    if (dedicatedVol !== null && dedicatedVol !== '') {
      savedVolume = clampMusicVolume(dedicatedVol);
    }
    const dedicatedSfx = localStorage.getItem(STORAGE_SFX_KEY);
    if (dedicatedSfx === 'false' || dedicatedSfx === '0') {
      savedSfx = false;
    } else if (dedicatedSfx === 'true' || dedicatedSfx === '1') {
      savedSfx = true;
    }
  } catch (err) {
    // Ignore
  }
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_SETTINGS_KEY));
    if (raw && typeof raw === 'object') {
      const vol = raw.musicVolume !== undefined ? clampMusicVolume(raw.musicVolume) : savedVolume;
      const sfx = typeof raw.sfxEnabled === 'boolean' ? raw.sfxEnabled : savedSfx;
      return {
        darkMode: Boolean(raw.darkMode),
        lang: raw.lang === 'en' ? 'en' : 'es',
        musicVolume: vol,
        sfxEnabled: sfx
      };
    }
  } catch (err) {
    // Ignore
  }
  return { darkMode: false, lang: 'es', musicVolume: savedVolume, sfxEnabled: savedSfx };
}

let appSettings = loadAppSettings();

function saveAppSettings() {
  appSettings.musicVolume = clampMusicVolume(appSettings.musicVolume);
  appSettings.sfxEnabled = appSettings.sfxEnabled !== false;
  try {
    localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(appSettings));
    localStorage.setItem(STORAGE_VOLUME_KEY, String(appSettings.musicVolume));
    localStorage.setItem(STORAGE_SFX_KEY, String(appSettings.sfxEnabled));
  } catch (err) {
    // Ignore
  }
}

function applyTheme() {
  const theme = appSettings.darkMode ? 'dark' : 'light';
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.lang = appSettings.lang === 'en' ? 'en' : 'es';
  }
}

function t(key, vars = null) {
  let str = I18N[appSettings.lang]?.[key] || I18N.es[key] || key;
  if (vars && typeof vars === 'object') {
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    });
  }
  return str;
}

applyTheme();

/* ---------- Sistema de Audio y Banda Sonora ---------- */

const bgAudio = typeof Audio !== 'undefined' ? new Audio() : null;
if (bgAudio) {
  bgAudio.preload = 'auto';
}

const audioState = {
  mode: null,
  currentTrackPath: '',
  raceTrackIndex: -1,
  pendingPlay: false,
  playToken: 0,
  unlockBound: false,
  lifecycleBound: false
};

let wasPlayingBeforeHide = false;

function getNormalizedMusicVolume() {
  return clampMusicVolume(appSettings.musicVolume) / 100;
}

function getAllAudioElements() {
  const elements = [];
  if (bgAudio) {
    elements.push(bgAudio);
  }
  if (typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') {
    const domAudios = document.querySelectorAll('audio');
    for (const el of domAudios) {
      if (el && !elements.includes(el)) {
        elements.push(el);
      }
    }
  }
  return elements;
}

function setMusicVolume(val) {
  const clamped = clampMusicVolume(val);
  appSettings.musicVolume = clamped;
  saveAppSettings();
  if (bgAudio) {
    bgAudio.volume = clamped / 100;
  }
  return clamped;
}

function stopAllMusic() {
  wasPlayingBeforeHide = false;
  audioState.playToken += 1;
  audioState.pendingPlay = false;
  for (const el of getAllAudioElements()) {
    if (el === bgAudio) {
      el.onended = null;
    }
    try {
      el.pause();
      el.currentTime = 0;
    } catch (_) {
      // Ignore
    }
  }
}

function pauseAllAudioOnHide() {
  const audioElements = getAllAudioElements();
  let anyPlaying = false;
  for (const el of audioElements) {
    try {
      if (!el.paused && !el.ended) {
        anyPlaying = true;
      }
    } catch (_) {
      // Ignore
    }
  }
  if (anyPlaying) {
    wasPlayingBeforeHide = true;
  }
  for (const el of audioElements) {
    try {
      if (!el.paused) {
        el.pause();
      }
    } catch (_) {
      // Ignore
    }
  }
  if (typeof PitwallSfx !== 'undefined' && typeof PitwallSfx.suspend === 'function') {
    PitwallSfx.suspend();
  }
}

function resumeAudioOnShow() {
  if (typeof PitwallSfx !== 'undefined' && typeof PitwallSfx.resume === 'function') {
    PitwallSfx.resume();
  }
  const shouldResume = wasPlayingBeforeHide;
  wasPlayingBeforeHide = false;
  if (!shouldResume || !bgAudio) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  if (clampMusicVolume(appSettings.musicVolume) <= 0) return;

  const alreadyPlaying = getAllAudioElements().some((el) => {
    try {
      return !el.paused && !el.ended;
    } catch (_) {
      return false;
    }
  });
  if (alreadyPlaying) return;
  if (!audioState.currentTrackPath) return;

  const token = audioState.playToken;
  bgAudio.volume = getNormalizedMusicVolume();
  try {
    const p = bgAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (audioState.playToken === token) {
          audioState.pendingPlay = false;
        }
      }).catch(() => {
        if (audioState.playToken === token) {
          audioState.pendingPlay = true;
        }
      });
    } else {
      audioState.pendingPlay = false;
    }
  } catch (_) {
    if (audioState.playToken === token) {
      audioState.pendingPlay = true;
    }
  }
}

function playAudioTrack(trackPath, loop, mode) {
  if (!bgAudio || !trackPath) return;
  wasPlayingBeforeHide = false;
  const token = audioState.playToken + 1;
  audioState.playToken = token;
  audioState.mode = mode;
  audioState.currentTrackPath = trackPath;

  bgAudio.onended = null;
  try {
    bgAudio.pause();
    bgAudio.currentTime = 0;
  } catch (_) {
    // Ignore
  }

  bgAudio.loop = Boolean(loop);
  bgAudio.volume = getNormalizedMusicVolume();
  bgAudio.src = trackPath;
  if (typeof bgAudio.load === 'function') {
    try {
      bgAudio.load();
    } catch (_) {
      // Ignore
    }
  }

  if (mode === 'RACE') {
    bgAudio.onended = () => {
      if (audioState.mode === 'RACE' && audioState.playToken === token) {
        playNextRaceTrack(true);
      }
    };
  }

  if (typeof document !== 'undefined' && document.hidden) {
    wasPlayingBeforeHide = true;
    return;
  }

  try {
    const playPromise = bgAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (audioState.playToken === token) {
            audioState.pendingPlay = false;
          }
        })
        .catch(() => {
          if (audioState.playToken === token) {
            audioState.pendingPlay = true;
          }
        });
    } else {
      audioState.pendingPlay = false;
    }
  } catch (_) {
    audioState.pendingPlay = true;
  }
}

function playNextRaceTrack(avoidCurrent = true) {
  const list = AUDIO_CONFIG.racePlaylist;
  if (!Array.isArray(list) || list.length === 0) return;

  let candidates = list.map((_, idx) => idx);
  if (avoidCurrent && list.length > 1 && audioState.raceTrackIndex >= 0) {
    candidates = candidates.filter((idx) => idx !== audioState.raceTrackIndex);
  }
  const nextIndex = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
  audioState.raceTrackIndex = nextIndex;
  playAudioTrack(list[nextIndex], false, 'RACE');
}

function resolveDesiredAudioMode() {
  const inGameContext =
    appScreen === 'game' ||
    (appScreen === 'settings' && settingsReturnScreen === 'game');

  if (!inGameContext) {
    return 'STARTUP';
  }

  const phase = typeof state !== 'undefined' && state ? state.racePhase : null;
  if (phase === 'podium' || phase === 'results') {
    return 'POST_RACE';
  }
  if (phase === 'quali' || phase === 'grid' || phase === 'pit' || phase === 'race') {
    return 'RACE';
  }
  return 'MENU';
}

function syncAudioWithState() {
  if (!bgAudio) return;
  bindAudioUnlockListeners();
  bgAudio.volume = getNormalizedMusicVolume();

  const desiredMode = resolveDesiredAudioMode();
  if (desiredMode === audioState.mode && audioState.currentTrackPath) {
    return;
  }

  if (desiredMode === 'STARTUP') {
    playAudioTrack(AUDIO_CONFIG.startup, true, 'STARTUP');
  } else if (desiredMode === 'MENU') {
    playAudioTrack(AUDIO_CONFIG.menu, true, 'MENU');
  } else if (desiredMode === 'POST_RACE') {
    playAudioTrack(AUDIO_CONFIG.postRace, true, 'POST_RACE');
  } else if (desiredMode === 'RACE') {
    playNextRaceTrack(true);
  }
}

function unlockAudioPlayback() {
  if (typeof PitwallSfx !== 'undefined' && typeof PitwallSfx.resume === 'function') {
    PitwallSfx.resume();
  }
  if (!bgAudio || !audioState.pendingPlay) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  if (!bgAudio.paused) {
    audioState.pendingPlay = false;
    return;
  }
  const token = audioState.playToken;
  bgAudio.volume = getNormalizedMusicVolume();
  try {
    const p = bgAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (audioState.playToken === token) {
          audioState.pendingPlay = false;
        }
      }).catch(() => {});
    } else {
      audioState.pendingPlay = false;
    }
  } catch (_) {
    // Ignore
  }
}

function bindAudioLifecycleListeners() {
  if (typeof window !== 'undefined') {
    window.__pitwallPauseAudio = pauseAllAudioOnHide;
    window.__pitwallResumeAudio = resumeAudioOnShow;
  }
  if (audioState.lifecycleBound) return;
  audioState.lifecycleBound = true;

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        pauseAllAudioOnHide();
      } else {
        resumeAudioOnShow();
      }
    });
    document.addEventListener('freeze', pauseAllAudioOnHide);
    document.addEventListener('resume', () => {
      if (!document.hidden) {
        resumeAudioOnShow();
      }
    });
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', pauseAllAudioOnHide);
    window.addEventListener('freeze', pauseAllAudioOnHide);
    window.addEventListener('pageshow', () => {
      if (typeof document === 'undefined' || !document.hidden) {
        resumeAudioOnShow();
      }
    });
  }
}

function bindAudioUnlockListeners() {
  bindAudioLifecycleListeners();
  if (audioState.unlockBound || typeof document === 'undefined') return;
  audioState.unlockBound = true;
  ['pointerdown', 'click', 'touchstart', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, unlockAudioPlayback, { passive: true });
  });
}

bindAudioLifecycleListeners();

const BASE_2026_RACES = [
  ['GP 1', 'Melbourne', 'Victoria Park', 58, 0.25, 22, 78.5],
  ['GP 2', 'Shanghái', 'Autódromo del Dragón', 56, 0.35, 18, 93.5],
  ['GP 3', 'Mie', 'Circuito de Ise Bay', 53, 0.45, 16, 89.5],
  ['GP 4', 'Florida', 'Miami Bay Autodrome', 57, 0.35, 30, 88.2],
  ['GP 5', 'Montreal', 'Île Saint-Laurent Circuit', 70, 0.40, 22, 72.8],
  ['GP 6', 'Montecarlo', 'Circuito del Principado', 78, 0.30, 24, 70.5],
  ['GP 7', 'Cataluña', 'Autódromo del Vallès', 66, 0.15, 27, 73.5],
  ['GP 8', 'Estiria', 'Alpenring (Estiria)', 71, 0.35, 24, 65.2],
  ['GP 9', 'Inglaterra', 'Towcester Grand Prix Circuit', 52, 0.30, 21, 86.8],
  ['GP 10', 'Ardenas', 'Circuito de las Ardenas', 44, 0.45, 20, 103.5],
  ['GP 11', 'Budapest', 'Danube Valley Ring', 70, 0.25, 28, 76.8],
  ['GP 12', 'Holanda', 'North Sea Dunes Circuit', 72, 0.35, 21, 70.8],
  ['GP 13', 'Lombardía', 'Parco Reale di Brianza', 53, 0.20, 26, 79.2],
  ['GP 14', 'Madrid', 'Madrid Urban Ring', 57, 0.10, 28, 84.6],
  ['GP 15', 'Bakú', 'Caspian Boulevard Circuit', 51, 0.05, 25, 101.8],
  ['GP 16', 'Manama', 'Desert Pearl Circuit', 57, 0.01, 32, 89.4],
  ['GP 17', 'Singapur', 'Harbour Bay Street Circuit', 62, 0.55, 30, 92.5],
  ['GP 18', 'Texas', 'Lone Star Hills Circuit', 56, 0.25, 24, 93.8],
  ['GP 19', 'Ciudad de México', 'Autódromo del Valle de México', 71, 0.30, 23, 76.5],
  ['GP 20', 'São Paulo', 'Autódromo dos Lagos', 71, 0.50, 24, 70.2],
  ['GP 21', 'Nevada', 'Mojave Neon Strip', 50, 0.05, 14, 92.4],
  ['GP 22', 'Doha', 'Al-Shahaniya International', 57, 0.01, 26, 81.8],
  ['GP 23', 'Abu Dabi', 'Crescent Island Circuit', 58, 0.01, 28, 83.4]
];

const teams = [
  ['Mercedi AMG', 96, 'black'],
  ['Scuderia Rossa', 92, 'red'],
  ['Red Bullion GP', 91, 'blue'],
  ['McLarei Racing', 90, 'orange'],
  ['Toro Bulls GP', 82, 'rb'],
  ['Alpina GP', 81, 'alpine'],
  ['Haass Racing Team', 77, 'white'],
  ['Audis Motorsport', 76, 'silver'],
  ['Willians Racing', 75, 'navy'],
  ['Aston Marti GP', 72, 'green'],
  ['Cadillax GP', 69, 'cadillac']
];

const teamCarStats = {
  'Mercedi AMG': { motor: 96, aero: 95, chassis: 95, electronics: 96 },
  'Scuderia Rossa': { motor: 93, aero: 92, chassis: 91, electronics: 92 },
  'Red Bullion GP': { motor: 91, aero: 91, chassis: 90, electronics: 91 },
  'McLarei Racing': { motor: 90, aero: 91, chassis: 90, electronics: 90 },
  'Toro Bulls GP': { motor: 83, aero: 82, chassis: 81, electronics: 82 },
  'Alpina GP': { motor: 81, aero: 81, chassis: 80, electronics: 81 },
  'Haass Racing Team': { motor: 78, aero: 77, chassis: 76, electronics: 77 },
  'Audis Motorsport': { motor: 77, aero: 76, chassis: 76, electronics: 77 },
  'Willians Racing': { motor: 75, aero: 75, chassis: 74, electronics: 75 },
  'Aston Marti GP': { motor: 72, aero: 72, chassis: 71, electronics: 72 },
  'Cadillax GP': { motor: 69, aero: 68, chassis: 68, electronics: 69 }
};

const teamImages = {
  'Red Bullion GP': 'RED BULL RACING.png',
  'Scuderia Rossa': 'FERRARI.png',
  'McLarei Racing': 'MCLAREN.png',
  'Mercedi AMG': 'MERCEDES.png',
  'Aston Marti GP': 'ASTON MARTIN.png',
  'Alpina GP': 'ALPINE.png',
  'Willians Racing': 'WILLIAMS.png',
  'Toro Bulls GP': 'RB FORMULA 1 TEAM.png',
  'Audis Motorsport': 'AUDI.png',
  'Haass Racing Team': 'HAAS.png',
  'Cadillax GP': 'CADILLAC.png'
};

const teamTopImages = {
  'Red Bullion GP': 'RED BULL ARRIBA.png',
  'Scuderia Rossa': 'FERRARI ARRIBA.png',
  'McLarei Racing': 'MCLAREN ARRIBA.png',
  'Mercedi AMG': 'MERCEDES ARRIBA.png',
  'Aston Marti GP': 'ASTON MARTIN ARRIBA.png',
  'Alpina GP': 'ALPINE ARRIBA.png',
  'Willians Racing': 'WILLIAMS ARRIBA.png',
  'Toro Bulls GP': 'RB FORMULA 1 TEAM ARRIBA.png',
  'Audis Motorsport': 'AUDI ARRIBA.png',
  'Haass Racing Team': 'HAAS ARRIBA.png',
  'Cadillax GP': 'CADILLAC ARRIBA.png'
};

const teamFlags = {
  'Red Bullion GP': '🇦🇹',
  'Scuderia Rossa': '🇮🇹',
  'McLarei Racing': '🇬🇧',
  'Mercedi AMG': '🇩🇪',
  'Aston Marti GP': '🇬🇧',
  'Alpina GP': '🇫🇷',
  'Willians Racing': '🇬🇧',
  'Toro Bulls GP': '🇮🇹',
  'Audis Motorsport': '🇩🇪',
  'Haass Racing Team': '🇺🇸',
  'Cadillax GP': '🇺🇸',
  'Sauberi GP': '🇨🇭',
  'Alfa Rossa': '🇨🇭',
  'Renaul GP': '🇫🇷',
  'Force Indya': '🇮🇳',
  'Racing Poin': '🇬🇧',
  'Alpha Tauris': '🇮🇹',
  'Toro Corsa': '🇮🇹',
  'Manori GP': '🇬🇧',
  'Minardi Corsa': '🇮🇹'
};

const drivers = [
  ['Max Versteeg', 'Red Bullion GP', '0'],
  ['Isack Haddad', 'Red Bullion GP', '0'],
  ['Charles Leclair', 'Scuderia Rossa', '0'],
  ['Lewis Hamlyn', 'Scuderia Rossa', '0'],
  ['Lando Norwell', 'McLarei Racing', '0'],
  ['Oscar Piastro', 'McLarei Racing', '0'],
  ['George Rushton', 'Mercedi AMG', '0'],
  ['Kimi Antones', 'Mercedi AMG', '0'],
  ['Fernando Alomar', 'Aston Marti GP', '0'],
  ['Lance Stroud', 'Aston Marti GP', '0'],
  ['Pierre Gaspard', 'Alpina GP', '0'],
  ['Franco Colman', 'Alpina GP', '0'],
  ['Alex Alborn', 'Willians Racing', '0'],
  ['Carlos Sainor', 'Willians Racing', '0'],
  ['Liam Lawford', 'Toro Bulls GP', '0'],
  ['Arvid Lindholm', 'Toro Bulls GP', '0'],
  ['Nico Hulbert', 'Audis Motorsport', '0'],
  ['Gabriel Borges', 'Audis Motorsport', '0'],
  ['Esteban Oconnell', 'Haass Racing Team', '0'],
  ['Oliver Beaumont', 'Haass Racing Team', '0'],
  ['Sergio Peralta', 'Cadillax GP', '0'],
  ['Valtteri Botnen', 'Cadillax GP', '0']
];

const aiOverall = {
  'Max Versteeg': 95,
  'Isack Haddad': 83,
  'Charles Leclair': 92,
  'Lewis Hamlyn': 88,
  'Lando Norwell': 94,
  'Oscar Piastro': 90,
  'George Rushton': 90,
  'Kimi Antones': 89,
  'Fernando Alomar': 93,
  'Lance Stroud': 79,
  'Pierre Gaspard': 86,
  'Franco Colman': 80,
  'Alex Alborn': 84,
  'Carlos Sainor': 89,
  'Liam Lawford': 80,
  'Arvid Lindholm': 77,
  'Nico Hulbert': 86,
  'Gabriel Borges': 81,
  'Esteban Oconnell': 83,
  'Oliver Beaumont': 82,
  'Sergio Peralta': 84,
  'Valtteri Botnen': 83
};

const driverFlags = {
  'Max Versteeg': '🇳🇱',
  'Isack Haddad': '🇫🇷',
  'Charles Leclair': '🇲🇨',
  'Lewis Hamlyn': '🇬🇧',
  'Lando Norwell': '🇬🇧',
  'Oscar Piastro': '🇦🇺',
  'George Rushton': '🇬🇧',
  'Kimi Antones': '🇮🇹',
  'Fernando Alomar': '🇪🇸',
  'Lance Stroud': '🇨🇦',
  'Pierre Gaspard': '🇫🇷',
  'Franco Colman': '🇦🇷',
  'Alex Alborn': '🇹🇭',
  'Carlos Sainor': '🇪🇸',
  'Liam Lawford': '🇳🇿',
  'Arvid Lindholm': '🇬🇧',
  'Nico Hulbert': '🇩🇪',
  'Gabriel Borges': '🇧🇷',
  'Esteban Oconnell': '🇫🇷',
  'Oliver Beaumont': '🇬🇧',
  'Sergio Peralta': '🇲🇽',
  'Valtteri Botnen': '🇫🇮'
};

const driverCodes = {
  'Max Versteeg': 'VER',
  'Isack Haddad': 'HAD',
  'Charles Leclair': 'LEC',
  'Lewis Hamlyn': 'HAM',
  'Lando Norwell': 'NOR',
  'Oscar Piastro': 'PIA',
  'George Rushton': 'RUS',
  'Kimi Antones': 'ANT',
  'Fernando Alomar': 'ALO',
  'Lance Stroud': 'STR',
  'Pierre Gaspard': 'GAS',
  'Franco Colman': 'COL',
  'Alex Alborn': 'ALB',
  'Carlos Sainor': 'SAI',
  'Liam Lawford': 'LAW',
  'Arvid Lindholm': 'LIN',
  'Nico Hulbert': 'HUL',
  'Gabriel Borges': 'BOR',
  'Esteban Oconnell': 'OCO',
  'Oliver Beaumont': 'BEA',
  'Sergio Peralta': 'PER',
  'Valtteri Botnen': 'BOT',
  'Leonardo Fontana': 'FOR',
  'Arthur Leconte': 'ALE',
  'Zhou Guanlin': 'GUA',
  'António Félix da Costeira': 'COS',
  'Nyck de Vriend': 'VRI',
  'Victor Marceau': 'MAR',
  'Noah Strand': 'STM',
  'Laurens van Houten': 'VHO',
  'Bruno Del Pinar': 'PIN',
  'Matteo De Palo': 'DEP',
  'Dries Van Linden': 'VLA',
  'Kean Nakano': 'KNA',
  'Thomas Strasser': 'STV',
  'David Cosma Cristobal': 'CRI'
};

// ============================================================================
// PITWALL 26 — BASE DE DATOS DE PILOTOS, RESERVAS, FEEDER SERIES Y MERCADO (2027–2035)
// ============================================================================

const TEAM_ID_TO_NAME = {
  red_bull: 'Red Bullion GP',
  ferrari: 'Scuderia Rossa',
  mclaren: 'McLarei Racing',
  mercedes: 'Mercedi AMG',
  aston_martin: 'Aston Marti GP',
  alpine: 'Alpina GP',
  williams: 'Willians Racing',
  racing_bulls: 'Toro Bulls GP',
  audi: 'Audis Motorsport',
  haas: 'Haass Racing Team',
  cadillac: 'Cadillax GP'
};

const NAME_TO_TEAM_ID = Object.fromEntries(
  Object.entries(TEAM_ID_TO_NAME).map(([id, name]) => [name, id])
);

const LEGACY_TEAM_ALIASES = {
  'Oracle Red Bull Racing': 'Red Bullion GP',
  'Red Bull Racing': 'Red Bullion GP',
  'Red Bull': 'Red Bullion GP',
  'Scuderia Ferrari': 'Scuderia Rossa',
  'Ferrari': 'Scuderia Rossa',
  'McLaren Formula 1 Team': 'McLarei Racing',
  'McLaren': 'McLarei Racing',
  'Mercedes-AMG Petronas': 'Mercedi AMG',
  'Mercedes': 'Mercedi AMG',
  'Aston Martin Aramco': 'Aston Marti GP',
  'Aston Martin': 'Aston Marti GP',
  'BWT Alpine': 'Alpina GP',
  'Alpine': 'Alpina GP',
  'Williams Racing': 'Willians Racing',
  'Williams': 'Willians Racing',
  'Visa Cash App RB': 'Toro Bulls GP',
  'Racing Bulls': 'Toro Bulls GP',
  'RB': 'Toro Bulls GP',
  'VCARB': 'Toro Bulls GP',
  'Audi Formula One Team': 'Audis Motorsport',
  'Audi': 'Audis Motorsport',
  'MoneyGram Haas': 'Haass Racing Team',
  'Haas': 'Haass Racing Team',
  'Cadillac Formula 1 Team': 'Cadillax GP',
  'Cadillac': 'Cadillax GP',
  'Sauber': 'Sauberi GP',
  'Kick Sauber': 'Sauberi GP',
  'Alfa Romeo': 'Alfa Rossa',
  'Renault': 'Renaul GP',
  'Force India': 'Force Indya',
  'Racing Point': 'Racing Poin',
  'AlphaTauri': 'Alpha Tauris',
  'Toro Rosso': 'Toro Corsa',
  'Manor': 'Manori GP',
  'Minardi': 'Minardi Corsa'
};

const LEGACY_DRIVER_ALIASES = {
  'Max Verstappen': 'Max Versteeg',
  'Isack Hadjar': 'Isack Haddad',
  'Charles Leclerc': 'Charles Leclair',
  'Lewis Hamilton': 'Lewis Hamlyn',
  'Lando Norris': 'Lando Norwell',
  'Oscar Piastri': 'Oscar Piastro',
  'George Russell': 'George Rushton',
  'Kimi Antonelli': 'Kimi Antones',
  'Fernando Alonso': 'Fernando Alomar',
  'Lance Stroll': 'Lance Stroud',
  'Pierre Gasly': 'Pierre Gaspard',
  'Franco Colapinto': 'Franco Colman',
  'Alexander Albon': 'Alex Alborn',
  'Alex Albon': 'Alex Alborn',
  'Carlos Sainz Jr.': 'Carlos Sainor',
  'Carlos Sainz': 'Carlos Sainor',
  'Liam Lawson': 'Liam Lawford',
  'Arvid Lindblad': 'Arvid Lindholm',
  'Nico Hülkenberg': 'Nico Hulbert',
  'Gabriel Bortoleto': 'Gabriel Borges',
  'Esteban Ocon': 'Esteban Oconnell',
  'Oliver Bearman': 'Oliver Beaumont',
  'Sergio Pérez': 'Sergio Peralta',
  'Valtteri Bottas': 'Valtteri Botnen',
  'Yuki Tsunoda': 'Yuki Tsumoto',
  'Leonardo Fornaroli': 'Leonardo Fontana',
  'Luke Browning': 'Luke Bronson',
  'Paul Aron': 'Paul Aronson',
  'Jak Crawford': 'Jak Cranston',
  'Ayumu Iwasa': 'Ayumu Iwamoto',
  'Frederik Vesti': 'Frederik Vester',
  'Felipe Drugovich': 'Felipe Drumond',
  'Théo Pourchaire': 'Theo Poulin',
  'Robert Shwartzman': 'Robert Shwartzer',
  'Jack Doohan': 'Jack Doolan',
  'Arthur Leclerc': 'Arthur Leconte',
  'Zhou Guanyu': 'Zhou Guanlin',
  'Ryō Hirakawa': 'Ryō Hirakata',
  'Álex Palou': 'Álex Palomo',
  "Pato O'Ward": "Pato O'Walsh",
  'Colton Herta': 'Colton Herrera',
  'Kyle Kirkwood': 'Kyle Kirkwell',
  'Christian Lundgaard': 'Christian Lundmark',
  'Scott McLaughlin': 'Scott McLanahan',
  'Pascal Wehrlein': 'Pascal Wehrmann',
  'Mitch Evans': 'Mitch Evander',
  'Nick Cassidy': 'Nick Cassel',
  'António Félix da Costa': 'António Félix da Costeira',
  'Stoffel Vandoorne': 'Stoffel Vandoren',
  'Nyck de Vries': 'Nyck de Vriend',
  'Mick Schumacher': 'Mick Schuman',
  'Sho Tsuboi': 'Sho Tsubota',
  'Tomoki Nojiri': 'Tomoki Nojima',
  'Rafael Câmara': 'Rafael Câmargo',
  'Victor Martins': 'Victor Marceau',
  'Pepe Martí': 'Pepe Márquez',
  'Nikola Tsolov': 'Nikola Tsonev',
  'Alex Dunne': 'Alex Duncan',
  'Gabriele Minì': 'Gabriele Minervino',
  'Richard Verschoor': 'Richard Vermeer',
  'Dino Beganovic': 'Dino Begovic',
  'Ritomo Miyata': 'Ritomo Miyazaki',
  'Roman Stanek': 'Roman Stankov',
  'Sebastián Montoya': 'Sebastián Montero',
  'Laurens van Hoepen': 'Laurens van Houten',
  'Kush Maini': 'Kush Mainwar',
  'Noel León': 'Noel Leonhart',
  'Martinius Stenshorne': 'Martinius Stenberg',
  'Joshua Dürksen': 'Joshua Durand',
  'Mari Boya': 'Mari Boyero',
  'Oliver Goethe': 'Oliver Goethals',
  'Ugo Ugochukwu': 'Ugo Ugonna',
  'Freddie Slater': 'Freddie Slayton',
  'Tuukka Taponen': 'Tuukka Tapio',
  'Taito Kato': 'Taito Katayama',
  'Théophile Naël': 'Théophile Nael',
  'Charlie Wurz': 'Charlie Wurm',
  'Callum Voisin': 'Callum Voigt',
  'Jin Nakamura': 'Jin Nakamura',
  'Matteo De Palo': 'Matteo De Palo',
  'Enzo Deligny': 'Enzo Deligny',
  'Pedro Clerot': 'Pedro Clerico',
  'Ernesto Rivera': 'Ernesto Rivero',
  'Brando Badoer': 'Brando Badoer',
  'Noah Strømsted': 'Noah Strand',
  'Bruno Del Pino': 'Bruno Del Pinar',
  'Dries Van Langendonck': 'Dries Van Linden',
  'Luka Sammalisto': 'Luka Sampson',
  'Christian Costoya': 'Christian Costa',
  'Kean Nakamura-Berta': 'Kean Nakano',
  'Thomas Strauven': 'Thomas Strasser',
  'Salim Hanna': 'Salim Hannon',
  'Emanuele Olivieri': 'Emanuele Oliva',
  'Alex Powell': 'Alex Powers',
  'Rocco Coronel': 'Rocco Coronado',
  'David Cosma Cristofor': 'David Cosma Cristobal',
  'Kenzo Craigie': 'Kenzo Craigton',
  'Thomas Bearman': 'Thomas Beaumont',
  'Oleksandr Bondarev': 'Oleksandr Bondarenko'
};

function migrateLegacyTeamName(name) {
  if (!name || typeof name !== 'string') return name;
  const trimmed = name.trim();
  if (LEGACY_TEAM_ALIASES[trimmed]) return LEGACY_TEAM_ALIASES[trimmed];
  if (trimmed.includes(' / ')) {
    return trimmed
      .split(' / ')
      .map((part) => LEGACY_TEAM_ALIASES[part.trim()] || part.trim())
      .join(' / ');
  }
  return trimmed;
}

function migrateLegacyDriverName(name) {
  if (!name || typeof name !== 'string') return name;
  const trimmed = name.trim();
  if (LEGACY_DRIVER_ALIASES[trimmed]) return LEGACY_DRIVER_ALIASES[trimmed];
  if (typeof F1_BASE_DRIVERS_2026 !== 'undefined' && typeof FEEDER_AND_RESERVE_DRIVERS !== 'undefined') {
    const allKnown = [...F1_BASE_DRIVERS_2026, ...FEEDER_AND_RESERVE_DRIVERS];
    if (allKnown.some((d) => d.name === trimmed)) return trimmed;
    const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const parts = norm(trimmed).split(/\s+/);
    if (parts.length >= 2) {
      const first = parts[0] === 'alexander' ? 'alex' : parts[0];
      const last = parts[parts.length - 1];
      const looksPreviousFictional = /(?:i|or|ko|ly|ber|ole|ik|re)$/.test(last);
      if (looksPreviousFictional) {
        const last3 = last.replace(/[^a-z]/g, '').slice(0, 3);
        const hit = allKnown.find((d) => {
          const dp = norm(d.name).split(/\s+/);
          const dFirst = dp[0] === 'alexander' ? 'alex' : dp[0];
          const dCode = (driverCodes[d.name] || dp[dp.length - 1].replace(/[^a-z]/g, '').slice(0, 3)).toLowerCase();
          const dLast3 = dp[dp.length - 1].replace(/[^a-z]/g, '').slice(0, 3);
          return dFirst === first && (dLast3 === last3 || dCode === last3 || (parts.length > 2 && parts[1] === 'van' && dp[1] === 'van'));
        });
        if (hit) return hit.name;
      }
    }
  }
  return trimmed;
}

const REALISTIC_TEAM_2026 = {
  mercedes:     { targetPos: 1,  label: 'Campeón Constructores (Top 1)',    minRacePos: 2,  paceDelta: 0.00, baseStats: { motor: 96, aero: 95, chassis: 95, electronics: 96 }, tier: 1 },
  ferrari:      { targetPos: 2,  label: 'Top 2 Constructores (Título)',     minRacePos: 4,  paceDelta: 0.18, baseStats: { motor: 93, aero: 92, chassis: 91, electronics: 92 }, tier: 1 },
  red_bull:     { targetPos: 3,  label: 'Top 3 Constructores',              minRacePos: 5,  paceDelta: 0.28, baseStats: { motor: 91, aero: 91, chassis: 90, electronics: 91 }, tier: 1 },
  mclaren:      { targetPos: 4,  label: 'Top 4 Constructores',              minRacePos: 6,  paceDelta: 0.30, baseStats: { motor: 90, aero: 91, chassis: 90, electronics: 90 }, tier: 1 },
  racing_bulls: { targetPos: 5,  label: 'Top 5 Constructores (Zona Media)', minRacePos: 9,  paceDelta: 0.72, baseStats: { motor: 83, aero: 82, chassis: 81, electronics: 82 }, tier: 2 },
  alpine:       { targetPos: 6,  label: 'Top 6 Constructores',              minRacePos: 10, paceDelta: 0.80, baseStats: { motor: 81, aero: 81, chassis: 80, electronics: 81 }, tier: 2 },
  haas:         { targetPos: 7,  label: 'Top 7 Constructores',              minRacePos: 12, paceDelta: 1.02, baseStats: { motor: 78, aero: 77, chassis: 76, electronics: 77 }, tier: 3 },
  audi:         { targetPos: 8,  label: 'Top 8 Constructores',              minRacePos: 13, paceDelta: 1.06, baseStats: { motor: 77, aero: 76, chassis: 76, electronics: 77 }, tier: 3 },
  williams:     { targetPos: 9,  label: 'Top 9 Constructores',              minRacePos: 14, paceDelta: 1.15, baseStats: { motor: 75, aero: 75, chassis: 74, electronics: 75 }, tier: 3 },
  aston_martin: { targetPos: 10, label: 'Top 10 Constructores',             minRacePos: 16, paceDelta: 1.35, baseStats: { motor: 72, aero: 72, chassis: 71, electronics: 72 }, tier: 4 },
  cadillac:     { targetPos: 11, label: 'Top 11 / Sumar primeros puntos',   minRacePos: 18, paceDelta: 1.55, baseStats: { motor: 69, aero: 68, chassis: 68, electronics: 69 }, tier: 4 }
};

const LEGEND_STARTING_TEAMS = ['cadillac', 'aston_martin', 'williams', 'audi'];

const DNF_REASONS_MECHANICAL = [
  'Fallo en la unidad de potencia',
  'Rotura de caja de cambios',
  'Fallo hidráulico',
  'Sobrecalentamiento de frenos',
  'Pérdida de presión de aceite',
  'Fallo eléctrico en el ERS'
];

const DNF_REASONS_INCIDENT = [
  'Accidente / Salida de pista',
  'Colisión en pista',
  'Daños graves en la suspensión'
];

const STORAGE_DRIVER_CUSTOMIZATIONS_KEY = 'pitwall26_driver_customizations_v1';

let state = null;
let preSeasonDraft = null;
let preEditorSwapState = null;
let preEditorConfirmModalOpen = false;

function loadDriverCustomizations() {
  const merged = {};
  try {
    const raw = localStorage.getItem(STORAGE_DRIVER_CUSTOMIZATIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.entries(parsed).forEach(([id, entry]) => {
          if (!id || !entry || typeof entry !== 'object') return;
          const rawCName = typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim().slice(0, 28) : null;
          merged[id] = {
            name: rawCName ? migrateLegacyDriverName(rawCName) : null,
            ovr: Number.isFinite(Number(entry.ovr)) ? Math.max(60, Math.min(99, Math.round(Number(entry.ovr)))) : null,
            updatedAt: Number(entry.updatedAt) || 0
          };
        });
      }
    }
  } catch (_) {}

  if (state && state.driverCustomizations && typeof state.driverCustomizations === 'object') {
    Object.entries(state.driverCustomizations).forEach(([id, entry]) => {
      if (!id || !entry || typeof entry !== 'object') return;
      const prev = merged[id];
      const nextTs = Number(entry.updatedAt) || 0;
      if (!prev || nextTs >= (Number(prev.updatedAt) || 0)) {
        const rawSName = typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim().slice(0, 28) : null;
        merged[id] = {
          name: rawSName ? migrateLegacyDriverName(rawSName) : (prev?.name || null),
          ovr: Number.isFinite(Number(entry.ovr)) ? Math.max(60, Math.min(99, Math.round(Number(entry.ovr)))) : (prev?.ovr ?? null),
          updatedAt: nextTs || Date.now()
        };
      }
    });
  }
  return merged;
}

function saveDriverCustomizations(map) {
  const clean = {};
  Object.entries(map || {}).forEach(([id, entry]) => {
    if (!id || !entry || typeof entry !== 'object') return;
    clean[id] = {
      name: typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim().slice(0, 28) : null,
      ovr: Number.isFinite(Number(entry.ovr)) ? Math.max(60, Math.min(99, Math.round(Number(entry.ovr)))) : null,
      updatedAt: Number(entry.updatedAt) || Date.now()
    };
  });
  try {
    localStorage.setItem(STORAGE_DRIVER_CUSTOMIZATIONS_KEY, JSON.stringify(clean));
  } catch (_) {}
  if (state) {
    state.driverCustomizations = clean;
  }
  return clean;
}

function clearDriverCustomizations() {
  try {
    localStorage.removeItem(STORAGE_DRIVER_CUSTOMIZATIONS_KEY);
  } catch (_) {}
  if (state) {
    state.driverCustomizations = {};
  }
}

function applyDriverCustomizationToObj(driverObj, customMap = null) {
  if (!driverObj || !driverObj.id || driverObj.id === 'TU' || driverObj.isPlayerSeat) {
    return driverObj ? { ...driverObj } : driverObj;
  }
  const map = customMap || loadDriverCustomizations();
  const custom = map[driverObj.id];
  if (!custom) return { ...driverObj };
  const cleanName = custom.name || driverObj.name;
  const targetOvr = Number.isFinite(Number(custom.ovr))
    ? Math.max(60, Math.min(99, Math.round(Number(custom.ovr))))
    : Math.max(60, Math.min(99, Math.round(safeNum(driverObj.ovr, 78))));
  const prevOvr = safeNum(driverObj.ovr, targetOvr);
  const delta = targetOvr - prevOvr;
  const shiftAttr = (v) => Math.max(55, Math.min(99, Math.round(safeNum(v, targetOvr) + delta)));
  return {
    ...driverObj,
    name: cleanName,
    ovr: targetOvr,
    pot: Math.max(targetOvr, safeNum(driverObj.pot, targetOvr)),
    pace: delta !== 0 ? shiftAttr(driverObj.pace ?? targetOvr) : safeNum(driverObj.pace, targetOvr),
    racecraft: delta !== 0 ? shiftAttr(driverObj.racecraft ?? targetOvr) : safeNum(driverObj.racecraft, targetOvr),
    consistency: delta !== 0 ? shiftAttr(driverObj.consistency ?? targetOvr) : safeNum(driverObj.consistency, targetOvr)
  };
}

function setDriverCustomization(driverId, updates = {}) {
  if (!driverId || driverId === 'TU' || driverId === '__PLAYER__') return;
  const map = loadDriverCustomizations();
  const prev = map[driverId] || {};
  const nextName = typeof updates.name === 'string' && updates.name.trim()
    ? updates.name.trim().slice(0, 28)
    : (prev.name || null);
  const nextOvr = Number.isFinite(Number(updates.ovr))
    ? Math.max(60, Math.min(99, Math.round(Number(updates.ovr))))
    : (Number.isFinite(Number(prev.ovr)) ? Number(prev.ovr) : null);

  map[driverId] = {
    name: nextName,
    ovr: nextOvr,
    updatedAt: Date.now()
  };
  const savedMap = saveDriverCustomizations(map);

  const syncList = (list) => {
    if (!Array.isArray(list)) return;
    list.forEach((item, idx) => {
      if (item && item.id === driverId && !item.isPlayerSeat) {
        const oldName = item.name;
        const updated = applyDriverCustomizationToObj(item, savedMap);
        list[idx] = updated;
        if (state && Array.isArray(state.currentStandings) && oldName && oldName !== updated.name) {
          state.currentStandings.forEach((row) => {
            if (row && row[0] === oldName) row[0] = updated.name;
          });
        }
      }
    });
  };

  if (state) {
    syncList(state.activeGrid);
    syncList(state.feederPool);
  }
  if (preSeasonDraft) {
    (preSeasonDraft.teams || []).forEach((tm) => syncList(tm.drivers));
    syncList(preSeasonDraft.feederPool);
    if (preSeasonDraft.stagedState) {
      syncList(preSeasonDraft.stagedState.activeGrid);
      syncList(preSeasonDraft.stagedState.feederPool);
    }
  }
}

function cloneDefaultCustomTeams() {
  return teams.map(([name, pace, color]) => ({
    id: NAME_TO_TEAM_ID[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
    baseName: name,
    name,
    pace: Number(pace),
    color
  }));
}

function getActiveTeams() {
  if (state && Array.isArray(state.customTeams) && state.customTeams.length === 11) {
    return state.customTeams.map((t) => [t.name, teamPace(t.name), t.color, t.id, t.baseName]);
  }
  return teams;
}

function resolveBaseTeamName(teamNameOrId) {
  if (!teamNameOrId) return teams[0][0];
  if (TEAM_ID_TO_NAME[teamNameOrId]) return TEAM_ID_TO_NAME[teamNameOrId];
  const aliased = migrateLegacyTeamName(teamNameOrId);
  if (NAME_TO_TEAM_ID[teamNameOrId] || teamImages[teamNameOrId]) return teamNameOrId;
  if (NAME_TO_TEAM_ID[aliased] || teamImages[aliased]) return aliased;
  if (preSeasonDraft && Array.isArray(preSeasonDraft.teams)) {
    const foundDraft = preSeasonDraft.teams.find((t) => t.name === teamNameOrId || t.name === aliased || t.id === teamNameOrId);
    if (foundDraft?.baseName) return migrateLegacyTeamName(foundDraft.baseName);
  }
  if (state && Array.isArray(state.customTeams)) {
    const foundState = state.customTeams.find((t) => t.name === teamNameOrId || t.name === aliased || t.id === teamNameOrId);
    if (foundState?.baseName) return migrateLegacyTeamName(foundState.baseName);
  }
  return aliased;
}

function getTeamConfig2026(teamNameOrId) {
  const baseName = resolveBaseTeamName(teamNameOrId);
  const id = REALISTIC_TEAM_2026[teamNameOrId]
    ? teamNameOrId
    : (NAME_TO_TEAM_ID[teamNameOrId] || NAME_TO_TEAM_ID[baseName]);
  return REALISTIC_TEAM_2026[id] || REALISTIC_TEAM_2026.cadillac;
}

const IOC_TO_ISO = {
  NED: 'NL', FRA: 'FR', MON: 'MC', MCO: 'MC', GBR: 'GB', AUS: 'AU', ITA: 'IT',
  ESP: 'ES', CAN: 'CA', ARG: 'AR', THA: 'TH', NZL: 'NZ', GER: 'DE',
  BRA: 'BR', MEX: 'MX', FIN: 'FI', JPN: 'JP', EST: 'EE', USA: 'US',
  DEN: 'DK', CHN: 'CN', BUL: 'BG', IRL: 'IE', SWE: 'SE', NOR: 'NO',
  PAR: 'PY', BEL: 'BE', ROU: 'RO', UKR: 'UA', IND: 'IN', ISR: 'IL',
  POR: 'PT', AUT: 'AT', HUN: 'HU', UAE: 'AE', BHR: 'BH', KSA: 'SA',
  AZE: 'AZ', SGP: 'SG', QAT: 'QA', TUR: 'TR', RUS: 'RU', KOR: 'KR',
  MAS: 'MY', RSA: 'ZA', KUW: 'KW', CZE: 'CZ', COL: 'CO', JAM: 'JM'
};

const F1_BASE_DRIVERS_2026 = [
  { id: 'max_verstappen',    name: 'Max Versteeg',      teamId: 'red_bull',     nat: 'NED', age2026: 28, category: 'F1', ovr: 95, pot: 96, pace: 96, racecraft: 95, consistency: 94, salary: 55.0 },
  { id: 'isack_hadjar',      name: 'Isack Haddad',      teamId: 'red_bull',     nat: 'FRA', age2026: 21, category: 'F1', ovr: 83, pot: 89, pace: 84, racecraft: 83, consistency: 81, salary: 3.5 },
  { id: 'charles_leclerc',   name: 'Charles Leclair',   teamId: 'ferrari',      nat: 'MON', age2026: 28, category: 'F1', ovr: 92, pot: 94, pace: 94, racecraft: 91, consistency: 90, salary: 34.0 },
  { id: 'lewis_hamilton',    name: 'Lewis Hamlyn',      teamId: 'ferrari',      nat: 'GBR', age2026: 41, category: 'F1', ovr: 88, pot: 90, pace: 88, racecraft: 91, consistency: 89, salary: 45.0 },
  { id: 'lando_norris',      name: 'Lando Norwell',     teamId: 'mclaren',      nat: 'GBR', age2026: 26, category: 'F1', ovr: 94, pot: 95, pace: 95, racecraft: 92, consistency: 93, salary: 30.0 },
  { id: 'oscar_piastri',     name: 'Oscar Piastro',     teamId: 'mclaren',      nat: 'AUS', age2026: 25, category: 'F1', ovr: 90, pot: 94, pace: 90, racecraft: 91, consistency: 90, salary: 18.0 },
  { id: 'george_russell',    name: 'George Rushton',    teamId: 'mercedes',     nat: 'GBR', age2026: 28, category: 'F1', ovr: 90, pot: 92, pace: 91, racecraft: 89, consistency: 90, salary: 22.0 },
  { id: 'kimi_antonelli',    name: 'Kimi Antones',      teamId: 'mercedes',     nat: 'ITA', age2026: 19, category: 'F1', ovr: 89, pot: 95, pace: 90, racecraft: 88, consistency: 86, salary: 6.0 },
  { id: 'fernando_alonso',   name: 'Fernando Alomar',   teamId: 'aston_martin', nat: 'ESP', age2026: 44, category: 'F1', ovr: 93, pot: 93, pace: 91, racecraft: 96, consistency: 94, salary: 20.0 },
  { id: 'lance_stroll',      name: 'Lance Stroud',      teamId: 'aston_martin', nat: 'CAN', age2026: 27, category: 'F1', ovr: 79, pot: 81, pace: 79, racecraft: 80, consistency: 77, salary: 10.0 },
  { id: 'pierre_gasly',      name: 'Pierre Gaspard',    teamId: 'alpine',       nat: 'FRA', age2026: 30, category: 'F1', ovr: 86, pot: 87, pace: 86, racecraft: 86, consistency: 85, salary: 12.0 },
  { id: 'franco_colapinto',  name: 'Franco Colman',     teamId: 'alpine',       nat: 'ARG', age2026: 23, category: 'F1', ovr: 80, pot: 87, pace: 81, racecraft: 81, consistency: 78, salary: 2.5 },
  { id: 'alex_albon',        name: 'Alex Alborn',       teamId: 'williams',     nat: 'THA', age2026: 30, category: 'F1', ovr: 84, pot: 86, pace: 84, racecraft: 85, consistency: 84, salary: 9.0 },
  { id: 'carlos_sainz',      name: 'Carlos Sainor',     teamId: 'williams',     nat: 'ESP', age2026: 31, category: 'F1', ovr: 89, pot: 90, pace: 89, racecraft: 90, consistency: 90, salary: 16.0 },
  { id: 'liam_lawson',       name: 'Liam Lawford',      teamId: 'racing_bulls', nat: 'NZL', age2026: 24, category: 'F1', ovr: 80, pot: 85, pace: 81, racecraft: 81, consistency: 79, salary: 2.5 },
  { id: 'arvid_lindblad',    name: 'Arvid Lindholm',    teamId: 'racing_bulls', nat: 'GBR', age2026: 18, category: 'F1', ovr: 77, pot: 90, pace: 79, racecraft: 77, consistency: 75, salary: 1.5 },
  { id: 'nico_hulkenberg',   name: 'Nico Hulbert',      teamId: 'audi',         nat: 'GER', age2026: 38, category: 'F1', ovr: 86, pot: 86, pace: 87, racecraft: 85, consistency: 86, salary: 8.5 },
  { id: 'gabriel_bortoleto', name: 'Gabriel Borges',    teamId: 'audi',         nat: 'BRA', age2026: 21, category: 'F1', ovr: 81, pot: 89, pace: 82, racecraft: 81, consistency: 80, salary: 2.0 },
  { id: 'esteban_ocon',      name: 'Esteban Oconnell',  teamId: 'haas',         nat: 'FRA', age2026: 29, category: 'F1', ovr: 83, pot: 85, pace: 83, racecraft: 84, consistency: 83, salary: 7.0 },
  { id: 'oliver_bearman',    name: 'Oliver Beaumont',   teamId: 'haas',         nat: 'GBR', age2026: 21, category: 'F1', ovr: 82, pot: 90, pace: 83, racecraft: 82, consistency: 80, salary: 2.2 },
  { id: 'sergio_perez',      name: 'Sergio Peralta',    teamId: 'cadillac',     nat: 'MEX', age2026: 36, category: 'F1', ovr: 84, pot: 85, pace: 83, racecraft: 86, consistency: 83, salary: 11.0 },
  { id: 'valtteri_bottas',   name: 'Valtteri Botnen',   teamId: 'cadillac',     nat: 'FIN', age2026: 36, category: 'F1', ovr: 83, pot: 84, pace: 84, racecraft: 81, consistency: 85, salary: 9.0 }
];

const LOCKED_2027_GRID = {
  strictness: 0.92, // >90% de fidelidad a la parrilla confirmada de 2027
  lineups: {
    mclaren:      ['lando_norris', 'oscar_piastri'],
    mercedes:     ['george_russell', 'kimi_antonelli'],
    red_bull:     ['max_verstappen', 'isack_hadjar'],
    ferrari:      ['charles_leclerc', 'lewis_hamilton'],
    aston_martin: ['fernando_alonso', 'lance_stroll'],
    alpine:       ['pierre_gasly', 'franco_colapinto'],
    williams:     ['carlos_sainz', 'alex_albon'],
    racing_bulls: ['liam_lawson', 'arvid_lindblad'],
    audi:         ['nico_hulkenberg', 'gabriel_bortoleto'],
    cadillac:     ['sergio_perez', 'valtteri_bottas'],
    haas:         ['rafael_camara', 'oliver_bearman']
  },
  optionalSeats2027: [
    { teamId: 'haas', slotIndex: 1, defaultDriver: 'oliver_bearman', keepProbability: 0.90 }
  ]
};

const FEEDER_AND_RESERVE_DRIVERS = [
  // --- RESERVAS OFICIALES GP / EXPERIENCIA GP ---
  { id: 'yuki_tsunoda',          name: 'Yuki Tsumoto',               nat: 'JPN', age2026: 26, category: 'F1_RESERVE', academy: 'red_bull',     ovr: 81, pot: 84, pace: 82, racecraft: 80, consistency: 79, debutWindow: [2027, 2029], salary: 3.2, debutPriority: 52 },
  { id: 'leonardo_fornaroli',    name: 'Leonardo Fontana',           nat: 'ITA', age2026: 21, category: 'F1_RESERVE', academy: 'mclaren',      ovr: 78, pot: 89, pace: 78, racecraft: 77, consistency: 81, debutWindow: [2027, 2029], salary: 1.5, debutPriority: 88 },
  { id: 'luke_browning',         name: 'Luke Bronson',               nat: 'GBR', age2026: 24, category: 'F1_RESERVE', academy: 'williams',     ovr: 76, pot: 85, pace: 77, racecraft: 76, consistency: 75, debutWindow: [2027, 2029], salary: 1.3, debutPriority: 82 },
  { id: 'paul_aron',             name: 'Paul Aronson',               nat: 'EST', age2026: 22, category: 'F1_RESERVE', academy: 'alpine',       ovr: 76, pot: 86, pace: 77, racecraft: 75, consistency: 76, debutWindow: [2027, 2029], salary: 1.4, debutPriority: 84 },
  { id: 'jak_crawford',          name: 'Jak Cranston',               nat: 'USA', age2026: 21, category: 'F1_RESERVE', academy: 'aston_martin', ovr: 75, pot: 85, pace: 76, racecraft: 74, consistency: 75, debutWindow: [2027, 2029], salary: 1.3, debutPriority: 82 },
  { id: 'ayumu_iwasa',           name: 'Ayumu Iwamoto',              nat: 'JPN', age2026: 25, category: 'F1_RESERVE', academy: 'racing_bulls', ovr: 76, pot: 84, pace: 77, racecraft: 76, consistency: 75, debutWindow: [2027, 2029], salary: 1.4, debutPriority: 78 },
  { id: 'frederik_vesti',        name: 'Frederik Vester',            nat: 'DEN', age2026: 24, category: 'F1_RESERVE', academy: 'mercedes',     ovr: 75, pot: 83, pace: 75, racecraft: 75, consistency: 76, debutWindow: [2027, 2029], salary: 1.3, debutPriority: 74 },
  { id: 'felipe_drugovich',      name: 'Felipe Drumond',             nat: 'BRA', age2026: 26, category: 'F1_RESERVE', academy: 'aston_martin', ovr: 77, pot: 84, pace: 77, racecraft: 77, consistency: 78, debutWindow: [2027, 2029], salary: 1.6, debutPriority: 76 },
  { id: 'theo_pourchaire',       name: 'Theo Poulin',                nat: 'FRA', age2026: 23, category: 'F1_RESERVE', academy: 'audi',         ovr: 77, pot: 85, pace: 77, racecraft: 78, consistency: 76, debutWindow: [2027, 2029], salary: 1.5, debutPriority: 80 },
  { id: 'arthur_leclerc',        name: 'Arthur Leconte',             nat: 'MON', age2026: 25, category: 'F1_RESERVE', academy: 'ferrari',      ovr: 78, pot: 83, pace: 78, racecraft: 78, consistency: 77, debutWindow: [2027, 2029], salary: 1.5, debutPriority: 72 },
  { id: 'robert_shwartzman',     name: 'Robert Shwartzer',           nat: 'ISR', age2026: 26, category: 'F1_RESERVE', academy: 'ferrari',      ovr: 76, pot: 83, pace: 76, racecraft: 76, consistency: 77, debutWindow: [2027, 2029], salary: 1.4, debutPriority: 68 },
  { id: 'jack_doohan',           name: 'Jack Doolan',                nat: 'AUS', age2026: 23, category: 'F1_RESERVE', academy: 'alpine',       ovr: 77, pot: 84, pace: 78, racecraft: 76, consistency: 76, debutWindow: [2027, 2029], salary: 1.6, debutPriority: 70 },
  { id: 'zhou_guanyu',           name: 'Zhou Guanlin',               nat: 'CHN', age2026: 27, category: 'F1_RESERVE', academy: 'ferrari',      ovr: 76, pot: 79, pace: 75, racecraft: 76, consistency: 78, debutWindow: [2027, 2028], salary: 2.0, debutPriority: 48 },
  { id: 'ryo_hirakawa',          name: 'Ryō Hirakata',               nat: 'JPN', age2026: 32, category: 'F1_RESERVE', academy: 'haas',         ovr: 74, pot: 76, pace: 73, racecraft: 75, consistency: 76, debutWindow: [2027, 2028], salary: 1.2, debutPriority: 52 },

  // --- MONOPLAZAS EE. UU. (INDY) ---
  { id: 'alex_palou',            name: 'Álex Palomo',                nat: 'ESP', age2026: 29, category: 'INDYCAR',    academy: null,           ovr: 86, pot: 90, pace: 86, racecraft: 87, consistency: 88, debutWindow: [2027, 2030], salary: 7.5, debutPriority: 88 },
  { id: 'pato_oward',            name: "Pato O'Walsh",               nat: 'MEX', age2026: 27, category: 'INDYCAR',    academy: 'mclaren',      ovr: 83, pot: 88, pace: 85, racecraft: 83, consistency: 81, debutWindow: [2027, 2030], salary: 5.5, debutPriority: 86 },
  { id: 'colton_herta',          name: 'Colton Herrera',             nat: 'USA', age2026: 26, category: 'INDYCAR',    academy: 'cadillac',     ovr: 79, pot: 85, pace: 81, racecraft: 79, consistency: 76, debutWindow: [2027, 2030], salary: 3.2, debutPriority: 85 },
  { id: 'kyle_kirkwood',         name: 'Kyle Kirkwell',              nat: 'USA', age2026: 27, category: 'INDYCAR',    academy: 'cadillac',     ovr: 80, pot: 85, pace: 81, racecraft: 80, consistency: 79, debutWindow: [2027, 2030], salary: 3.8, debutPriority: 78 },
  { id: 'christian_lundgaard',   name: 'Christian Lundmark',         nat: 'DEN', age2026: 25, category: 'INDYCAR',    academy: null,           ovr: 80, pot: 86, pace: 81, racecraft: 80, consistency: 80, debutWindow: [2027, 2030], salary: 3.5, debutPriority: 80 },
  { id: 'scott_mclaughlin',      name: 'Scott McLanahan',            nat: 'NZL', age2026: 33, category: 'INDYCAR',    academy: null,           ovr: 82, pot: 85, pace: 83, racecraft: 81, consistency: 82, debutWindow: [2027, 2030], salary: 4.5, debutPriority: 72 },

  // --- ELÉCTRICOS / NIPÓN / RESISTENCIA ---
  { id: 'pascal_wehrlein',       name: 'Pascal Wehrmann',            nat: 'GER', age2026: 31, category: 'FE',         academy: null,           ovr: 81, pot: 83, pace: 81, racecraft: 81, consistency: 82, debutWindow: [2027, 2030], salary: 3.0, debutPriority: 55 },
  { id: 'mitch_evans',           name: 'Mitch Evander',              nat: 'NZL', age2026: 32, category: 'FE',         academy: null,           ovr: 80, pot: 83, pace: 81, racecraft: 80, consistency: 80, debutWindow: [2027, 2030], salary: 2.8, debutPriority: 65 },
  { id: 'nick_cassidy',          name: 'Nick Cassel',                nat: 'NZL', age2026: 31, category: 'FE',         academy: null,           ovr: 80, pot: 83, pace: 80, racecraft: 81, consistency: 80, debutWindow: [2027, 2030], salary: 2.8, debutPriority: 65 },
  { id: 'antonio_felix_da_costa', name: 'António Félix da Costeira', nat: 'POR', age2026: 34, category: 'FE',       academy: null,           ovr: 79, pot: 82, pace: 79, racecraft: 80, consistency: 79, debutWindow: [2027, 2030], salary: 2.5, debutPriority: 58 },
  { id: 'stoffel_vandoorne',     name: 'Stoffel Vandoren',           nat: 'BEL', age2026: 34, category: 'FE',         academy: 'aston_martin', ovr: 78, pot: 80, pace: 78, racecraft: 78, consistency: 79, debutWindow: [2027, 2030], salary: 2.2, debutPriority: 50 },
  { id: 'nyck_de_vries',         name: 'Nyck de Vriend',             nat: 'NED', age2026: 31, category: 'FE',         academy: null,           ovr: 77, pot: 80, pace: 77, racecraft: 77, consistency: 78, debutWindow: [2027, 2030], salary: 2.0, debutPriority: 50 },
  { id: 'mick_schumacher',       name: 'Mick Schuman',               nat: 'GER', age2026: 27, category: 'WEC',        academy: null,           ovr: 78, pot: 83, pace: 78, racecraft: 78, consistency: 77, debutWindow: [2027, 2030], salary: 2.4, debutPriority: 60 },
  { id: 'sho_tsuboi',            name: 'Sho Tsubota',                nat: 'JPN', age2026: 31, category: 'SF',         academy: 'haas',         ovr: 79, pot: 83, pace: 80, racecraft: 79, consistency: 80, debutWindow: [2027, 2030], salary: 2.2, debutPriority: 74 },
  { id: 'tomoki_nojiri',         name: 'Tomoki Nojima',              nat: 'JPN', age2026: 36, category: 'SF',         academy: null,           ovr: 79, pot: 81, pace: 80, racecraft: 78, consistency: 81, debutWindow: [2027, 2030], salary: 2.2, debutPriority: 68 },

  // --- SERIE GP2 ---
  { id: 'rafael_camara',         name: 'Rafael Câmargo',             nat: 'BRA', age2026: 21, category: 'F2',         academy: 'ferrari',      ovr: 77, pot: 91, pace: 79, racecraft: 76, consistency: 76, debutWindow: [2027, 2027], salary: 1.2, lockedTeam2027: 'haas', debutPriority: 92 },
  { id: 'victor_martins',        name: 'Victor Marceau',             nat: 'FRA', age2026: 25, category: 'F2',         academy: 'alpine',       ovr: 76, pot: 84, pace: 77, racecraft: 76, consistency: 74, debutWindow: [2027, 2029], salary: 1.2, debutPriority: 78 },
  { id: 'pepe_marti',            name: 'Pepe Márquez',               nat: 'ESP', age2026: 21, category: 'F2',         academy: 'red_bull',     ovr: 75, pot: 86, pace: 76, racecraft: 76, consistency: 73, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 84 },
  { id: 'nikola_tsolov',         name: 'Nikola Tsonev',              nat: 'BUL', age2026: 19, category: 'F2',         academy: 'red_bull',     ovr: 75, pot: 90, pace: 77, racecraft: 75, consistency: 73, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 86 },
  { id: 'alex_dunne',            name: 'Alex Duncan',                nat: 'IRL', age2026: 20, category: 'F2',         academy: 'mclaren',      ovr: 75, pot: 89, pace: 77, racecraft: 76, consistency: 72, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 86 },
  { id: 'gabriele_mini',         name: 'Gabriele Minervino',         nat: 'ITA', age2026: 21, category: 'F2',         academy: 'alpine',       ovr: 75, pot: 88, pace: 76, racecraft: 75, consistency: 74, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 85 },
  { id: 'richard_verschoor',     name: 'Richard Vermeer',            nat: 'NED', age2026: 25, category: 'F2',         academy: null,           ovr: 75, pot: 82, pace: 75, racecraft: 76, consistency: 75, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 65 },
  { id: 'dino_beganovic',        name: 'Dino Begovic',               nat: 'SWE', age2026: 22, category: 'F2',         academy: 'ferrari',      ovr: 74, pot: 87, pace: 75, racecraft: 74, consistency: 74, debutWindow: [2027, 2029], salary: 1.0, debutPriority: 84 },
  { id: 'ritomo_miyata',         name: 'Ritomo Miyazaki',            nat: 'JPN', age2026: 26, category: 'F2',         academy: 'haas',         ovr: 74, pot: 82, pace: 74, racecraft: 75, consistency: 74, debutWindow: [2027, 2029], salary: 1.1, debutPriority: 66 },
  { id: 'roman_stanek',          name: 'Roman Stankov',              nat: 'CZE', age2026: 22, category: 'F2',         academy: null,           ovr: 74, pot: 82, pace: 74, racecraft: 74, consistency: 74, debutWindow: [2027, 2029], salary: 1.0, debutPriority: 68 },
  { id: 'sebastian_montoya',     name: 'Sebastián Montero',          nat: 'COL', age2026: 21, category: 'F2',         academy: null,           ovr: 73, pot: 84, pace: 74, racecraft: 73, consistency: 72, debutWindow: [2027, 2029], salary: 0.95, debutPriority: 72 },
  { id: 'laurens_van_hoepen',    name: 'Laurens van Houten',         nat: 'NED', age2026: 20, category: 'F2',         academy: null,           ovr: 72, pot: 85, pace: 73, racecraft: 72, consistency: 71, debutWindow: [2027, 2029], salary: 0.9, debutPriority: 74 },
  { id: 'kush_maini',            name: 'Kush Mainwar',               nat: 'IND', age2026: 25, category: 'F2',         academy: 'alpine',       ovr: 73, pot: 82, pace: 74, racecraft: 73, consistency: 72, debutWindow: [2027, 2029], salary: 1.0, debutPriority: 64 },
  { id: 'noel_leon',             name: 'Noel Leonhart',              nat: 'MEX', age2026: 21, category: 'F2',         academy: null,           ovr: 73, pot: 85, pace: 74, racecraft: 73, consistency: 72, debutWindow: [2027, 2029], salary: 0.95, debutPriority: 75 },
  { id: 'martinius_stenshorne',  name: 'Martinius Stenberg',         nat: 'NOR', age2026: 20, category: 'F2',         academy: 'mclaren',      ovr: 73, pot: 87, pace: 75, racecraft: 73, consistency: 71, debutWindow: [2027, 2029], salary: 0.95, debutPriority: 82 },
  { id: 'joshua_durksen',        name: 'Joshua Durand',              nat: 'PAR', age2026: 22, category: 'F2',         academy: null,           ovr: 72, pot: 83, pace: 73, racecraft: 72, consistency: 71, debutWindow: [2027, 2029], salary: 0.9, debutPriority: 72 },
  { id: 'mari_boya',             name: 'Mari Boyero',                nat: 'ESP', age2026: 22, category: 'F2',         academy: 'aston_martin', ovr: 72, pot: 85, pace: 73, racecraft: 72, consistency: 71, debutWindow: [2027, 2029], salary: 0.9, debutPriority: 75 },
  { id: 'oliver_goethe',         name: 'Oliver Goethals',            nat: 'GER', age2026: 21, category: 'F2',         academy: 'red_bull',     ovr: 72, pot: 84, pace: 73, racecraft: 71, consistency: 72, debutWindow: [2027, 2029], salary: 0.9, debutPriority: 74 },

  // --- SERIE GP3 (3-6 TEMPORADAS COMPLETAS -> DEBUT 2029-2032) ---
  { id: 'ugo_ugochukwu',         name: 'Ugo Ugonna',                 nat: 'USA', age2026: 19, category: 'F3',         academy: 'mclaren',      ovr: 68, pot: 92, pace: 70, racecraft: 68, consistency: 66, debutWindow: [2029, 2032], salary: 0.85, debutPriority: 88 },
  { id: 'freddie_slater',        name: 'Freddie Slayton',            nat: 'GBR', age2026: 18, category: 'F3',         academy: null,           ovr: 69, pot: 94, pace: 71, racecraft: 69, consistency: 67, debutWindow: [2029, 2032], salary: 0.85, debutPriority: 92 },
  { id: 'tuukka_taponen',        name: 'Tuukka Tapio',               nat: 'FIN', age2026: 19, category: 'F3',         academy: 'ferrari',      ovr: 67, pot: 89, pace: 69, racecraft: 67, consistency: 65, debutWindow: [2029, 2032], salary: 0.8, debutPriority: 84 },
  { id: 'charlie_wurz',          name: 'Charlie Wurm',               nat: 'AUT', age2026: 20, category: 'F3',         academy: null,           ovr: 67, pot: 85, pace: 68, racecraft: 67, consistency: 66, debutWindow: [2029, 2032], salary: 0.8, debutPriority: 76 },
  { id: 'callum_voisin',         name: 'Callum Voigt',               nat: 'GBR', age2026: 20, category: 'F3',         academy: null,           ovr: 67, pot: 85, pace: 68, racecraft: 67, consistency: 66, debutWindow: [2029, 2032], salary: 0.8, debutPriority: 76 },
  { id: 'taito_kato',            name: 'Taito Katayama',             nat: 'JPN', age2026: 18, category: 'F3',         academy: 'red_bull',     ovr: 66, pot: 88, pace: 68, racecraft: 66, consistency: 64, debutWindow: [2029, 2032], salary: 0.8, debutPriority: 82 },
  { id: 'theophile_nael',        name: 'Théophile Nael',             nat: 'FRA', age2026: 19, category: 'F3',         academy: null,           ovr: 66, pot: 86, pace: 67, racecraft: 66, consistency: 65, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 78 },
  { id: 'jin_nakamura',          name: 'Jin Nakamura',               nat: 'JPN', age2026: 20, category: 'F3',         academy: null,           ovr: 65, pot: 85, pace: 66, racecraft: 65, consistency: 64, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 75 },
  { id: 'matteo_de_palo',        name: 'Matteo De Palo',             nat: 'ITA', age2026: 18, category: 'F3',         academy: null,           ovr: 65, pot: 86, pace: 66, racecraft: 65, consistency: 64, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 77 },
  { id: 'enzo_deligny',          name: 'Enzo Deligny',               nat: 'FRA', age2026: 18, category: 'F3',         academy: null,           ovr: 64, pot: 86, pace: 66, racecraft: 64, consistency: 63, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 76 },
  { id: 'pedro_clerot',          name: 'Pedro Clerico',              nat: 'BRA', age2026: 19, category: 'F3',         academy: null,           ovr: 65, pot: 86, pace: 66, racecraft: 65, consistency: 64, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 76 },
  { id: 'ernesto_rivera',        name: 'Ernesto Rivero',             nat: 'MEX', age2026: 17, category: 'F3',         academy: 'red_bull',     ovr: 65, pot: 89, pace: 67, racecraft: 65, consistency: 63, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 82 },
  { id: 'brando_badoer',         name: 'Brando Badoer',              nat: 'ITA', age2026: 19, category: 'F3',         academy: 'mclaren',      ovr: 65, pot: 85, pace: 66, racecraft: 65, consistency: 64, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 76 },
  { id: 'noah_stromsted',        name: 'Noah Strand',                nat: 'DEN', age2026: 19, category: 'F3',         academy: 'mercedes',     ovr: 65, pot: 87, pace: 67, racecraft: 64, consistency: 64, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 80 },
  { id: 'bruno_del_pino',        name: 'Bruno Del Pinar',            nat: 'ESP', age2026: 20, category: 'F3',         academy: null,           ovr: 64, pot: 84, pace: 65, racecraft: 64, consistency: 63, debutWindow: [2029, 2032], salary: 0.75, debutPriority: 72 },

  // --- SERIE GP4 (6-10 TEMPORADAS COMPLETAS -> PRODIGIOS DEBUT 2032-2035) ---
  { id: 'dries_van_langendonck', name: 'Dries Van Linden',           nat: 'BEL', age2026: 16, category: 'F4',         academy: 'mclaren',      ovr: 58, pot: 96, pace: 60, racecraft: 58, consistency: 56, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 92 },
  { id: 'luka_sammalisto',       name: 'Luka Sampson',               nat: 'FIN', age2026: 17, category: 'F4',         academy: null,           ovr: 59, pot: 93, pace: 61, racecraft: 59, consistency: 57, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 88 },
  { id: 'christian_costoya',     name: 'Christian Costa',            nat: 'ESP', age2026: 16, category: 'F4',         academy: 'mclaren',      ovr: 57, pot: 94, pace: 59, racecraft: 57, consistency: 55, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 88 },
  { id: 'kean_nakamura_berta',   name: 'Kean Nakano',                nat: 'GBR', age2026: 18, category: 'F4',         academy: 'alpine',       ovr: 57, pot: 93, pace: 59, racecraft: 57, consistency: 55, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 87 },
  { id: 'thomas_strauven',       name: 'Thomas Strasser',            nat: 'BEL', age2026: 18, category: 'F4',         academy: null,           ovr: 57, pot: 92, pace: 59, racecraft: 57, consistency: 55, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 85 },
  { id: 'salim_hanna',           name: 'Salim Hannon',               nat: 'COL', age2026: 16, category: 'F4',         academy: null,           ovr: 56, pot: 92, pace: 58, racecraft: 56, consistency: 54, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 84 },
  { id: 'emanuele_olivieri',     name: 'Emanuele Oliva',             nat: 'ITA', age2026: 17, category: 'F4',         academy: null,           ovr: 56, pot: 91, pace: 58, racecraft: 56, consistency: 54, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 83 },
  { id: 'alex_powell',           name: 'Alex Powers',                nat: 'JAM', age2026: 18, category: 'F4',         academy: 'mercedes',     ovr: 55, pot: 91, pace: 57, racecraft: 55, consistency: 53, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 82 },
  { id: 'rocco_coronel',         name: 'Rocco Coronado',             nat: 'NED', age2026: 16, category: 'F4',         academy: 'red_bull',     ovr: 57, pot: 93, pace: 59, racecraft: 57, consistency: 55, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 86 },
  { id: 'david_cosma',           name: 'David Cosma Cristobal',      nat: 'ROU', age2026: 17, category: 'F4',         academy: null,           ovr: 57, pot: 91, pace: 58, racecraft: 57, consistency: 56, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 82 },
  { id: 'kenzo_craigie',         name: 'Kenzo Craigton',             nat: 'GBR', age2026: 16, category: 'F4',         academy: 'mercedes',     ovr: 56, pot: 92, pace: 58, racecraft: 56, consistency: 54, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 84 },
  { id: 'thomas_bearman',        name: 'Thomas Beaumont',            nat: 'GBR', age2026: 17, category: 'F4',         academy: 'ferrari',      ovr: 55, pot: 90, pace: 57, racecraft: 55, consistency: 53, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 80 },
  { id: 'oleksandr_bondarev',    name: 'Oleksandr Bondarenko',       nat: 'UKR', age2026: 17, category: 'F4',         academy: 'williams',     ovr: 56, pot: 91, pace: 58, racecraft: 56, consistency: 54, debutWindow: [2032, 2035], salary: 0.65, debutPriority: 82 }
];

// ============================================================================
// HISTORIC DRIVER CAREER STATS (CLOSED AFTER ABU DHABI GP 2025)
// ============================================================================

const ZERO_CAREER_STATS = Object.freeze({
  championships: 0,
  wins: 0,
  podiums: 0,
  poles: 0,
  gps: 0,
  fastestLaps: 0,
  careerPoints: 0
});

const REAL_F1_STATS_ABU_DHABI_2025 = {
  max_verstappen:    { championships: 4, wins: 71,  podiums: 127, poles: 48,  gps: 233, fastestLaps: 36, careerPoints: 3444.5 },
  isack_hadjar:      { championships: 0, wins: 0,   podiums: 1,   poles: 0,   gps: 23,  fastestLaps: 0,  careerPoints: 51 },
  charles_leclerc:   { championships: 0, wins: 8,   podiums: 50,  poles: 27,  gps: 171, fastestLaps: 11, careerPoints: 1672 },
  lewis_hamilton:    { championships: 7, wins: 105, podiums: 202, poles: 104, gps: 380, fastestLaps: 68, careerPoints: 5018.5 },
  lando_norris:      { championships: 1, wins: 11,  podiums: 44,  poles: 16,  gps: 152, fastestLaps: 18, careerPoints: 1430 },
  oscar_piastri:     { championships: 0, wins: 9,   podiums: 26,  poles: 6,   gps: 70,  fastestLaps: 9,  careerPoints: 799 },
  george_russell:    { championships: 0, wins: 5,   podiums: 24,  poles: 7,   gps: 152, fastestLaps: 11, careerPoints: 1033 },
  kimi_antonelli:    { championships: 0, wins: 0,   podiums: 3,   poles: 0,   gps: 24,  fastestLaps: 3,  careerPoints: 150 },
  fernando_alonso:   { championships: 2, wins: 32,  podiums: 106, poles: 22,  gps: 425, fastestLaps: 26, careerPoints: 2393 },
  lance_stroll:      { championships: 0, wins: 0,   podiums: 3,   poles: 1,   gps: 189, fastestLaps: 0,  careerPoints: 325 },
  pierre_gasly:      { championships: 0, wins: 1,   podiums: 5,   poles: 0,   gps: 177, fastestLaps: 3,  careerPoints: 458 },
  franco_colapinto:  { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 26,  fastestLaps: 0,  careerPoints: 5 },
  alex_albon:        { championships: 0, wins: 0,   podiums: 2,   poles: 0,   gps: 128, fastestLaps: 1,  careerPoints: 313 },
  carlos_sainz:      { championships: 0, wins: 4,   podiums: 29,  poles: 6,   gps: 229, fastestLaps: 4,  careerPoints: 1336.5 },
  liam_lawson:       { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 35,  fastestLaps: 0,  careerPoints: 44 },
  arvid_lindblad:    { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 0,   fastestLaps: 0,  careerPoints: 0 },
  nico_hulkenberg:   { championships: 0, wins: 0,   podiums: 1,   poles: 1,   gps: 250, fastestLaps: 2,  careerPoints: 622 },
  gabriel_bortoleto: { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 24,  fastestLaps: 0,  careerPoints: 19 },
  esteban_ocon:      { championships: 0, wins: 1,   podiums: 4,   poles: 0,   gps: 180, fastestLaps: 1,  careerPoints: 483 },
  oliver_bearman:    { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 27,  fastestLaps: 0,  careerPoints: 48 },
  sergio_perez:      { championships: 0, wins: 6,   podiums: 39,  poles: 3,   gps: 281, fastestLaps: 12, careerPoints: 1638 },
  valtteri_bottas:   { championships: 0, wins: 10,  podiums: 67,  poles: 20,  gps: 246, fastestLaps: 19, careerPoints: 1797 },
  yuki_tsunoda:      { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 111, fastestLaps: 1,  careerPoints: 124 },
  zhou_guanyu:       { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 68,  fastestLaps: 2,  careerPoints: 16 },
  jack_doohan:       { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 7,   fastestLaps: 0,  careerPoints: 0 },
  mick_schumacher:   { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 43,  fastestLaps: 0,  careerPoints: 12 },
  nyck_de_vries:     { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 11,  fastestLaps: 0,  careerPoints: 2 },
  stoffel_vandoorne: { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 41,  fastestLaps: 0,  careerPoints: 26 },
  pascal_wehrlein:   { championships: 0, wins: 0,   podiums: 0,   poles: 0,   gps: 39,  fastestLaps: 0,  careerPoints: 6 }
};

function slugifyDriverId(name) {
  return String(name || 'driver')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'custom_driver';
}

function getDriverProfileKey(idOrName, isUserHint = false) {
  if (isUserHint || idOrName === 'TU' || idOrName === '__PLAYER__' || (typeof idOrName === 'string' && idOrName.startsWith('TU ·'))) {
    return 'TU';
  }
  const ident = resolveDriverIdentity(idOrName);
  return ident ? ident.id : String(idOrName || '');
}

function formatDriverCategoryBadge(category, isEn = false) {
  const cat = String(category || 'F1_FREE_AGENT').toUpperCase();
  if (cat === 'F2') return { code: 'GP2', label: isEn ? 'GP2 Series' : 'Serie GP2' };
  if (cat === 'F3') return { code: 'GP3', label: isEn ? 'GP3 Series' : 'Serie GP3' };
  if (cat === 'F4') return { code: 'GP4', label: isEn ? 'GP4 Junior' : 'Serie GP4' };
  if (cat === 'INDYCAR' || cat === 'INDY') return { code: 'INDY', label: isEn ? 'American Open-Wheel' : 'Monoplazas EE. UU.' };
  if (cat === 'FE') return { code: 'ELEC', label: isEn ? 'Electric GP' : 'Serie Eléctrica' };
  if (cat === 'SF') return { code: 'NIPP', label: isEn ? 'Nippon Formula' : 'Fórmula Nipona' };
  if (cat === 'WEC') return { code: 'ENDU', label: isEn ? 'World Endurance' : 'Resistencia Mundial' };
  if (cat === 'F1_RESERVE') return { code: 'GP', label: isEn ? 'GP Reserve' : 'GP · Reserva' };
  return { code: 'GP', label: isEn ? 'GP Free Agent' : 'GP · Agente libre' };
}

function isDriverF1Debutant(driverIdOrName) {
  return getCombinedDriverStats(driverIdOrName).total.gps === 0;
}

function resolveDriverIdentity(idOrName, hintTeam = null) {
  if (!idOrName) return null;
  const rawInput = String(idOrName).trim();
  if (!rawInput) return null;
  const raw = migrateLegacyDriverName(rawInput);
  const migratedHintTeam = hintTeam ? migrateLegacyTeamName(hintTeam) : null;

  const activeGrid = Array.isArray(state?.activeGrid) ? state.activeGrid : [];
  const feederPool = Array.isArray(state?.feederPool) ? state.feederPool : [];

  if (raw === 'TU' || raw === '__PLAYER__' || raw.startsWith('TU ·')) {
    return {
      id: 'TU',
      name: playerFullName(),
      team: state?.selectedTeam || migratedHintTeam || '',
      flag: playerFlag(),
      ovr: driverOverall('TU'),
      isPlayer: true,
      onF1Grid: Boolean(state?.seasonTeamChosen),
      category: 'F1'
    };
  }

  const customMap = loadDriverCustomizations();
  const customMatchedId = Object.entries(customMap).find(([, v]) => v && (v.name === raw || v.name === rawInput))?.[0] || null;
  const findMatch = (list) => list.find((d) => d && (d.id === raw || d.id === rawInput || (customMatchedId && d.id === customMatchedId)))
    || list.find((d) => d && (d.name === raw || d.name === rawInput || migrateLegacyDriverName(d.name) === raw));

  const feederMatch = findMatch(feederPool);
  const rawActiveMatch = findMatch(activeGrid);
  const standingsMatch = (state?.currentStandings || []).find((r) => r[0] === (rawActiveMatch?.name || raw) || r[0] === rawInput);
  const activeMatch = rawActiveMatch && (rawActiveMatch.name !== state?.selectedTeammate || Boolean(standingsMatch)) && !feederMatch
    ? rawActiveMatch
    : null;
  const baseMatch = (activeMatch || feederMatch) ? null : findMatch(F1_BASE_DRIVERS_2026);
  const reserveMatch = (activeMatch || feederMatch || baseMatch) ? null : findMatch(FEEDER_AND_RESERVE_DRIVERS);
  const rawProf = activeMatch || feederMatch || baseMatch || reserveMatch;
  const prof = rawProf ? applyDriverCustomizationToObj(rawProf, customMap) : null;

  if (prof) {
    const standingsRow = standingsMatch || (state?.currentStandings || []).find((r) => r[0] === prof.name || (rawProf && r[0] === rawProf.name));
    const onF1Grid = Boolean(standingsRow || activeMatch || (baseMatch && prof.name !== state?.selectedTeammate && !feederMatch));
    const resolvedTeam = onF1Grid
      ? migrateLegacyTeamName(activeMatch?.team || standingsRow?.[1] || TEAM_ID_TO_NAME[prof.teamId] || migratedHintTeam || '')
      : '';
    const resolvedFlag = prof.nat && IOC_TO_ISO[prof.nat]
      ? isoToFlag(IOC_TO_ISO[prof.nat])
      : driverFlag(prof.name);
    return {
      id: prof.id,
      name: prof.name,
      team: resolvedTeam,
      flag: resolvedFlag,
      ovr: Number.isFinite(Number(prof.ovr)) ? Number(prof.ovr) : driverOverall(prof.name),
      isPlayer: false,
      onF1Grid,
      category: onF1Grid ? 'F1' : (feederMatch?.category || reserveMatch?.category || 'F1_FREE_AGENT')
    };
  }

  if (state?.seasonTeamChosen && raw === playerFullName()) {
    return {
      id: 'TU',
      name: playerFullName(),
      team: state?.selectedTeam || migratedHintTeam || '',
      flag: playerFlag(),
      ovr: driverOverall('TU'),
      isPlayer: true,
      onF1Grid: true,
      category: 'F1'
    };
  }

  const standingsFallback = (state?.currentStandings || []).find((r) => r[0] === raw || r[0] === rawInput);
  return {
    id: slugifyDriverId(raw),
    name: raw,
    team: migrateLegacyTeamName(standingsFallback?.[1] || migratedHintTeam || ''),
    flag: driverFlag(raw),
    ovr: driverOverall(raw),
    isPlayer: false,
    onF1Grid: Boolean(standingsFallback),
    category: standingsFallback ? 'F1' : 'F1_FREE_AGENT'
  };
}

function createEmptyGameStatsEntry() {
  return {
    championships: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    gps: 0,
    fastestLaps: 0,
    careerPoints: 0,
    seasons: []
  };
}

function ensureGameCareerStatsEntry(targetState, driverId) {
  if (!targetState || !driverId) return createEmptyGameStatsEntry();
  if (!targetState.gameCareerStats || typeof targetState.gameCareerStats !== 'object') {
    targetState.gameCareerStats = {};
  }
  const existing = targetState.gameCareerStats[driverId];
  if (!existing || typeof existing !== 'object') {
    targetState.gameCareerStats[driverId] = createEmptyGameStatsEntry();
  } else {
    existing.championships = safeNum(existing.championships, 0);
    existing.wins = safeNum(existing.wins, 0);
    existing.podiums = safeNum(existing.podiums, 0);
    existing.poles = safeNum(existing.poles, 0);
    existing.gps = safeNum(existing.gps, 0);
    existing.fastestLaps = safeNum(existing.fastestLaps, 0);
    existing.careerPoints = Number(safeNum(existing.careerPoints, 0).toFixed(1));
    if (!Array.isArray(existing.seasons)) existing.seasons = [];
  }
  return targetState.gameCareerStats[driverId];
}

function ensureSeasonDriverTally(targetState, driverId) {
  if (!targetState || !driverId) return { gps: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 };
  if (!targetState.seasonDriverTallies || typeof targetState.seasonDriverTallies !== 'object') {
    targetState.seasonDriverTallies = {};
  }
  const cur = targetState.seasonDriverTallies[driverId];
  if (!cur || typeof cur !== 'object') {
    targetState.seasonDriverTallies[driverId] = { gps: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0 };
  }
  return targetState.seasonDriverTallies[driverId];
}

function ensureCareerStatEvents(targetState) {
  if (!targetState.careerStatEvents || typeof targetState.careerStatEvents !== 'object') {
    targetState.careerStatEvents = {
      polesRecorded: [],
      racesRecorded: [],
      seasonsRecorded: [],
      teamPolesRecorded: [],
      teamRacesRecorded: [],
      teamSeasonsRecorded: [],
      sprintRacesRecorded: [],
      h2hQualiRecorded: [],
      h2hRacesRecorded: []
    };
  }
  if (!Array.isArray(targetState.careerStatEvents.polesRecorded)) targetState.careerStatEvents.polesRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.racesRecorded)) targetState.careerStatEvents.racesRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.seasonsRecorded)) targetState.careerStatEvents.seasonsRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.teamPolesRecorded)) targetState.careerStatEvents.teamPolesRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.teamRacesRecorded)) targetState.careerStatEvents.teamRacesRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.teamSeasonsRecorded)) targetState.careerStatEvents.teamSeasonsRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.sprintRacesRecorded)) targetState.careerStatEvents.sprintRacesRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.h2hQualiRecorded)) targetState.careerStatEvents.h2hQualiRecorded = [];
  if (!Array.isArray(targetState.careerStatEvents.h2hRacesRecorded)) targetState.careerStatEvents.h2hRacesRecorded = [];
  return targetState.careerStatEvents;
}

function createZeroH2HBlock() {
  return {
    qualiTu: 0,
    qualiMate: 0,
    raceTu: 0,
    raceMate: 0,
    ptsTu: 0,
    ptsMate: 0,
    podiumsTu: 0,
    podiumsMate: 0
  };
}

function ensureH2HStats(targetState = state) {
  if (!targetState.h2hStats || typeof targetState.h2hStats !== 'object') {
    targetState.h2hStats = { season: createZeroH2HBlock(), career: createZeroH2HBlock() };
  }
  targetState.h2hStats.season = { ...createZeroH2HBlock(), ...(targetState.h2hStats.season || {}) };
  targetState.h2hStats.career = { ...createZeroH2HBlock(), ...(targetState.h2hStats.career || {}) };
  return targetState.h2hStats;
}

function ensureCircuitTrophyStats(targetState = state) {
  if (!targetState.circuitTrophyStats || typeof targetState.circuitTrophyStats !== 'object') {
    targetState.circuitTrophyStats = {};
  }
  return targetState.circuitTrophyStats;
}

function recordSprintPointsCareerStats(finishers, year = state?.currentYear || 2026, round = state?.round || 1) {
  if (!state || !Array.isArray(finishers) || !finishers.length) return;
  const events = ensureCareerStatEvents(state);
  const key = `${year}-R${round}-SPRINT`;
  if (events.sprintRacesRecorded.includes(key)) return;
  events.sprintRacesRecorded.push(key);

  finishers.forEach((entry, index) => {
    const pos = index + 1;
    const pts = entry.retired ? 0 : pointsForSprintPosition(pos);
    if (pts <= 0) return;
    const rawName = entry?.driver?.[0];
    const teamName = entry?.driver?.[1];
    const ident = resolveDriverIdentity(rawName, teamName);
    if (ident) {
      const statsEntry = ensureGameCareerStatsEntry(state, ident.id);
      statsEntry.careerPoints = Number((safeNum(statsEntry.careerPoints, 0) + pts).toFixed(1));
    }
    const teamId = resolveCanonicalTeamId(teamName);
    if (teamId) {
      const tStats = ensureTeamCareerStatsEntry(state, teamId);
      tStats.careerPoints = Number((safeNum(tStats.careerPoints, 0) + pts).toFixed(1));
    }
  });
}

function recordH2HQuali(startingGrid = state?.startingGrid, year = state?.currentYear || 2026, round = state?.round || 1) {
  if (!state || !Array.isArray(startingGrid) || !startingGrid.length) return;
  const events = ensureCareerStatEvents(state);
  const key = `${year}-R${round}`;
  if (events.h2hQualiRecorded.includes(key)) return;
  const team = state.selectedTeam;
  if (!team) return;
  const tuIdx = startingGrid.findIndex((e) => e?.driver?.[0]?.startsWith('TU'));
  const mateIdx = startingGrid.findIndex((e) => !e?.driver?.[0]?.startsWith('TU') && e?.driver?.[1] === team);
  if (tuIdx < 0 || mateIdx < 0) return;
  events.h2hQualiRecorded.push(key);
  const h2h = ensureH2HStats(state);
  if (tuIdx < mateIdx) {
    h2h.season.qualiTu += 1;
    h2h.career.qualiTu += 1;
  } else {
    h2h.season.qualiMate += 1;
    h2h.career.qualiMate += 1;
  }
}

function recordH2HRaceAndCircuitStats(finishers, { isSprint = false, year = state?.currentYear || 2026, round = state?.round || 1 } = {}) {
  if (!state || !Array.isArray(finishers) || !finishers.length) return;
  const events = ensureCareerStatEvents(state);
  const h2hKey = `${year}-R${round}-${isSprint ? 'SPRINT' : 'GP'}`;
  const team = state.selectedTeam;

  if (!events.h2hRacesRecorded.includes(h2hKey) && team) {
    const tuIdx = finishers.findIndex((e) => e?.driver?.[0] === 'TU');
    const mateIdx = finishers.findIndex((e) => e?.driver?.[0] !== 'TU' && e?.driver?.[1] === team);
    if (tuIdx >= 0 && mateIdx >= 0) {
      events.h2hRacesRecorded.push(h2hKey);
      const h2h = ensureH2HStats(state);
      const tuCar = finishers[tuIdx];
      const mateCar = finishers[mateIdx];
      const tuPts = tuCar.retired ? 0 : (isSprint ? pointsForSprintPosition(tuIdx + 1) : (pointsForPosition(tuIdx + 1) + (state.fastestLap?.isUser && state.fastestLap?.pointAwarded ? 1 : 0)));
      const matePts = mateCar.retired ? 0 : (isSprint ? pointsForSprintPosition(mateIdx + 1) : (pointsForPosition(mateIdx + 1) + (state.fastestLap && !state.fastestLap.isUser && state.fastestLap.driver === mateCar.driver[0] && state.fastestLap.pointAwarded ? 1 : 0)));

      if (!tuCar.retired && (mateCar.retired || tuIdx < mateIdx)) {
        h2h.season.raceTu += 1;
        h2h.career.raceTu += 1;
      } else if (!mateCar.retired && (tuCar.retired || mateIdx < tuIdx)) {
        h2h.season.raceMate += 1;
        h2h.career.raceMate += 1;
      }
      h2h.season.ptsTu = Number((h2h.season.ptsTu + tuPts).toFixed(1));
      h2h.career.ptsTu = Number((h2h.career.ptsTu + tuPts).toFixed(1));
      h2h.season.ptsMate = Number((h2h.season.ptsMate + matePts).toFixed(1));
      h2h.career.ptsMate = Number((h2h.career.ptsMate + matePts).toFixed(1));
      if (!isSprint) {
        if (!tuCar.retired && tuIdx < 3) {
          h2h.season.podiumsTu += 1;
          h2h.career.podiumsTu += 1;
        }
        if (!mateCar.retired && mateIdx < 3) {
          h2h.season.podiumsMate += 1;
          h2h.career.podiumsMate += 1;
        }
      }
    }
  }

  if (!isSprint) {
    const cal = getActiveCalendar();
    const race = cal[round - 1];
    const cId = race?.[6];
    const tuIdx = finishers.findIndex((e) => e?.driver?.[0] === 'TU');
    const tuCar = tuIdx >= 0 ? finishers[tuIdx] : null;
    if (cId && tuCar) {
      const map = ensureCircuitTrophyStats(state);
      if (!map[cId]) {
        map[cId] = {
          id: cId,
          country: race[1] || cId,
          circuit: race[2] || '',
          wins: 0,
          podiums: 0,
          poles: 0,
          bestPos: 99,
          races: 0
        };
      }
      const row = map[cId];
      row.country = race[1] || row.country;
      row.circuit = race[2] || row.circuit;
      row.races += 1;
      if (state.poleThisRound) row.poles += 1;
      if (!tuCar.retired) {
        const pos = tuIdx + 1;
        if (pos === 1) row.wins += 1;
        if (pos <= 3) row.podiums += 1;
        if (pos < safeNum(row.bestPos, 99)) row.bestPos = pos;
      }
    }
  }
}

function reconstructH2HAndTrophiesIfNeeded(gs, rawSaved) {
  if (!gs || typeof gs !== 'object') return;
  ensureH2HStats(gs);
  ensureCircuitTrophyStats(gs);
  const hadSavedCircuit = rawSaved && rawSaved.circuitTrophyStats && typeof rawSaved.circuitTrophyStats === 'object' && Object.keys(rawSaved.circuitTrophyStats).length > 0;
  if (!hadSavedCircuit && Array.isArray(gs.completedResults) && gs.completedResults.length) {
    const cal = Array.isArray(gs.calendar) ? gs.calendar : [];
    gs.completedResults.forEach((res) => {
      const race = cal[safeNum(res.round, 1) - 1];
      const cId = res.circuitId || race?.[6] || slugifyDriverId(res.circuit || 'gp');
      if (!cId) return;
      if (!gs.circuitTrophyStats[cId]) {
        gs.circuitTrophyStats[cId] = {
          id: cId,
          country: res.circuit || race?.[1] || cId,
          circuit: res.track || race?.[2] || '',
          wins: 0,
          podiums: 0,
          poles: 0,
          bestPos: 99,
          races: 0
        };
      }
      const row = gs.circuitTrophyStats[cId];
      row.races += 1;
      if (res.pole) row.poles += 1;
      if (!res.driverRetired) {
        const p = safeNum(res.position, 22);
        if (p === 1) row.wins += 1;
        if (p <= 3) row.podiums += 1;
        if (p < row.bestPos) row.bestPos = p;
      }
    });
  }
}

const ZERO_TEAM_CAREER_STATS = {
  constructorsTitles: 0,
  driversTitles: 0,
  wins: 0,
  podiums: 0,
  poles: 0,
  gps: 0,
  careerPoints: 0
};

function createEmptyTeamGameStatsEntry() {
  return {
    constructorsTitles: 0,
    driversTitles: 0,
    wins: 0,
    podiums: 0,
    poles: 0,
    gps: 0,
    careerPoints: 0,
    seasons: []
  };
}

function resolveCanonicalTeamId(teamNameOrId, customTeamsList = null) {
  if (!teamNameOrId) return null;
  const raw = String(teamNameOrId).trim();
  if (!raw) return null;
  if (TEAM_ID_TO_NAME[raw]) return raw;
  if (NAME_TO_TEAM_ID[raw]) return NAME_TO_TEAM_ID[raw];
  const migrated = migrateLegacyTeamName(raw);
  if (NAME_TO_TEAM_ID[migrated]) return NAME_TO_TEAM_ID[migrated];
  const list = Array.isArray(customTeamsList) ? customTeamsList : state?.customTeams;
  if (Array.isArray(list)) {
    const found = list.find((t) => t && (t.id === raw || t.name === raw || t.name === migrated || t.baseName === raw || t.baseName === migrated));
    if (found?.id && TEAM_ID_TO_NAME[found.id]) return found.id;
    if (found?.baseName && NAME_TO_TEAM_ID[migrateLegacyTeamName(found.baseName)]) return NAME_TO_TEAM_ID[migrateLegacyTeamName(found.baseName)];
  }
  const baseName = resolveBaseTeamName(raw);
  if (NAME_TO_TEAM_ID[baseName]) return NAME_TO_TEAM_ID[baseName];
  const lower = raw.toLowerCase();
  const TEAM_ALIAS_FALLBACK = {
    'red bull': 'red_bull',
    'red bull racing': 'red_bull',
    'oracle red bull racing': 'red_bull',
    'red bullion gp': 'red_bull',
    'ferrari': 'ferrari',
    'scuderia ferrari': 'ferrari',
    'scuderia rossa': 'ferrari',
    'mclaren': 'mclaren',
    'mclaren formula 1 team': 'mclaren',
    'mclarei racing': 'mclaren',
    'mercedes': 'mercedes',
    'mercedes-amg petronas': 'mercedes',
    'mercedi amg': 'mercedes',
    'aston martin': 'aston_martin',
    'aston martin aramco': 'aston_martin',
    'aston marti gp': 'aston_martin',
    'alpine': 'alpine',
    'bwt alpine': 'alpine',
    'alpina gp': 'alpine',
    'williams': 'williams',
    'williams racing': 'williams',
    'willians racing': 'williams',
    'racing bulls': 'racing_bulls',
    'visa cash app rb': 'racing_bulls',
    'rb': 'racing_bulls',
    'vcarb': 'racing_bulls',
    'toro bulls gp': 'racing_bulls',
    'audi': 'audi',
    'audi formula one team': 'audi',
    'audis motorsport': 'audi',
    'sauber': 'audi',
    'kick sauber': 'audi',
    'sauberi gp': 'audi',
    'haas': 'haas',
    'moneygram haas': 'haas',
    'haass racing team': 'haas',
    'cadillac': 'cadillac',
    'cadillac formula 1 team': 'cadillac',
    'cadillax gp': 'cadillac'
  };
  if (TEAM_ALIAS_FALLBACK[lower]) return TEAM_ALIAS_FALLBACK[lower];
  return null;
}

function resolveCurrentTeamNameById(teamId, targetState = state) {
  if (!teamId) return '';
  const list = Array.isArray(targetState?.customTeams) ? targetState.customTeams : null;
  const custom = list?.find((t) => t && t.id === teamId);
  return custom?.name || TEAM_ID_TO_NAME[teamId] || teamId;
}

function ensureTeamCareerStatsEntry(targetState, teamId) {
  if (!targetState || !teamId) return createEmptyTeamGameStatsEntry();
  if (!targetState.teamCareerStats || typeof targetState.teamCareerStats !== 'object') {
    targetState.teamCareerStats = {};
  }
  const existing = targetState.teamCareerStats[teamId];
  if (!existing || typeof existing !== 'object') {
    targetState.teamCareerStats[teamId] = createEmptyTeamGameStatsEntry();
  } else {
    existing.constructorsTitles = safeNum(existing.constructorsTitles, 0);
    existing.driversTitles = safeNum(existing.driversTitles, 0);
    existing.wins = safeNum(existing.wins, 0);
    existing.podiums = safeNum(existing.podiums, 0);
    existing.poles = safeNum(existing.poles, 0);
    existing.gps = safeNum(existing.gps, 0);
    existing.careerPoints = Number(safeNum(existing.careerPoints, 0).toFixed(1));
    if (!Array.isArray(existing.seasons)) existing.seasons = [];
  }
  return targetState.teamCareerStats[teamId];
}

function ensureSeasonTeamTally(targetState, teamId) {
  if (!targetState || !teamId) return { gps: 0, wins: 0, podiums: 0, poles: 0 };
  if (!targetState.seasonTeamTallies || typeof targetState.seasonTeamTallies !== 'object') {
    targetState.seasonTeamTallies = {};
  }
  const cur = targetState.seasonTeamTallies[teamId];
  if (!cur || typeof cur !== 'object') {
    targetState.seasonTeamTallies[teamId] = { gps: 0, wins: 0, podiums: 0, poles: 0 };
  }
  return targetState.seasonTeamTallies[teamId];
}

function getRealTeamStats(teamId) {
  const map = typeof REAL_F1_TEAM_STATS_ABU_DHABI_2025 !== 'undefined' ? REAL_F1_TEAM_STATS_ABU_DHABI_2025 : {};
  const real = map[teamId];
  return real ? { ...real, careerPoints: safeNum(real.careerPoints, 0) } : { ...ZERO_TEAM_CAREER_STATS };
}

function getRealTeamSeasons(teamId) {
  const map = typeof REAL_F1_TEAM_SEASONS_ABU_DHABI_2025 !== 'undefined' ? REAL_F1_TEAM_SEASONS_ABU_DHABI_2025 : {};
  const list = map[teamId];
  return Array.isArray(list) ? list.map((s) => ({ ...s })) : [];
}

function getRealDriverSeasons(driverId) {
  const map = typeof REAL_F1_SEASONS_ABU_DHABI_2025 !== 'undefined' ? REAL_F1_SEASONS_ABU_DHABI_2025 : {};
  const list = map[driverId];
  return Array.isArray(list) ? list.map((s) => ({ ...s })) : [];
}

function getGameTeamStats(teamId) {
  const saved = state?.teamCareerStats?.[teamId];
  if (!saved || typeof saved !== 'object') return createEmptyTeamGameStatsEntry();
  return {
    constructorsTitles: safeNum(saved.constructorsTitles, 0),
    driversTitles: safeNum(saved.driversTitles, 0),
    wins: safeNum(saved.wins, 0),
    podiums: safeNum(saved.podiums, 0),
    poles: safeNum(saved.poles, 0),
    gps: safeNum(saved.gps, 0),
    careerPoints: Number(safeNum(saved.careerPoints, 0).toFixed(1)),
    seasons: Array.isArray(saved.seasons) ? saved.seasons.map((s) => ({ ...s })) : []
  };
}

function getTeamActiveDriversForProfile(teamId, teamName) {
  const list = [];
  const baseName = TEAM_ID_TO_NAME[teamId] || resolveBaseTeamName(teamName);
  const playerTeamId = state?.seasonTeamChosen ? resolveCanonicalTeamId(state.selectedTeam) : null;
  const grid = Array.isArray(state?.activeGrid) && state.activeGrid.length ? state.activeGrid : F1_BASE_DRIVERS_2026;
  const customMap = loadDriverCustomizations();
  grid.forEach((d) => {
    if (!d) return;
    const prof = applyDriverCustomizationToObj(d, customMap);
    const dTeamId = prof.teamId || resolveCanonicalTeamId(prof.team);
    if (dTeamId !== teamId && resolveBaseTeamName(prof.team) !== baseName) return;
    if (playerTeamId === teamId && state?.selectedTeammate && prof.name === state.selectedTeammate) return;
    const resolved = resolveDriverIdentity(prof.id || prof.name, teamName);
    list.push({
      id: resolved?.id || prof.id,
      name: resolved?.name || prof.name,
      flag: resolved?.flag || driverFlag(prof.name),
      ovr: resolved?.ovr ?? safeNum(prof.ovr, 75),
      isPlayer: false
    });
  });
  if (playerTeamId === teamId) {
    list.unshift({
      id: 'TU',
      name: playerFullName(),
      flag: playerFlag(),
      ovr: driverOverall('TU'),
      isPlayer: true
    });
  }
  return list.slice(0, 2);
}

function getCombinedTeamStats(teamNameOrId) {
  const teamId = resolveCanonicalTeamId(teamNameOrId) || 'ferrari';
  const baseName = TEAM_ID_TO_NAME[teamId] || resolveBaseTeamName(teamNameOrId);
  const teamName = resolveCurrentTeamNameById(teamId) || baseName;
  const real = getRealTeamStats(teamId);
  const game = getGameTeamStats(teamId);
  const curYear = safeNum(state?.currentYear, 2026);
  const gameSeasons = [...(game.seasons || [])];
  const currentYearArchived = gameSeasons.some((s) => s.year === curYear);

  const orderedConstructors = [...(state?.constructorStandings || [])]
    .sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));
  const curIdx = orderedConstructors.findIndex((r) => resolveCanonicalTeamId(r[0]) === teamId);
  const curPts = curIdx >= 0 ? safeNum(orderedConstructors[curIdx][1], 0) : 0;
  const curTally = state?.seasonTeamTallies?.[teamId] || { gps: 0, wins: 0, podiums: 0, poles: 0 };
  const gpCount = safeNum(curTally.gps, state?.completedResults?.length || 0);
  const hasLiveActivity = !currentYearArchived && (curIdx >= 0 || gpCount > 0) && ((state?.completedResults?.length || 0) > 0 || safeNum(curTally.poles, 0) > 0);

  const historySeasons = [];
  if (hasLiveActivity) {
    historySeasons.push({
      year: curYear,
      team: teamName,
      position: curIdx >= 0 ? curIdx + 1 : '-',
      wins: safeNum(curTally.wins, 0),
      podiums: safeNum(curTally.podiums, 0),
      points: curPts,
      isLive: true,
      champion: false
    });
  }
  gameSeasons
    .filter((s) => !(hasLiveActivity && s.year === curYear))
    .sort((a, b) => b.year - a.year)
    .forEach((s) => {
      historySeasons.push({
        year: s.year,
        team: s.teamName || teamName,
        position: s.position,
        wins: safeNum(s.wins, 0),
        podiums: safeNum(s.podiums, 0),
        points: safeNum(s.points, 0),
        isLive: false,
        champion: Boolean(s.champion || Number(s.position) === 1)
      });
    });
  getRealTeamSeasons(teamId).forEach((s) => {
    if (historySeasons.some((h) => h.year === s.year)) return;
    historySeasons.push({
      year: s.year,
      team: baseName,
      position: s.position,
      wins: safeNum(s.wins, 0),
      podiums: safeNum(s.podiums, 0),
      points: safeNum(s.points, 0),
      isLive: false,
      champion: Boolean(s.champion || Number(s.position) === 1),
      isReal: true
    });
  });
  historySeasons.sort((a, b) => b.year - a.year);

  return {
    teamId,
    teamName,
    baseName,
    flag: teamFlag(teamName),
    carImg: carImage(teamName),
    color: teamColor(teamName),
    accent: teamHexColor(teamName),
    drivers: getTeamActiveDriversForProfile(teamId, teamName),
    real,
    game,
    total: {
      constructorsTitles: real.constructorsTitles + game.constructorsTitles,
      driversTitles: real.driversTitles + game.driversTitles,
      wins: real.wins + game.wins,
      podiums: real.podiums + game.podiums,
      poles: real.poles + game.poles,
      gps: real.gps + game.gps
    },
    historySeasons
  };
}

function getRealDriverStats(driverId) {
  const real = REAL_F1_STATS_ABU_DHABI_2025[driverId];
  return real ? { ...real } : { ...ZERO_CAREER_STATS };
}

function getGameDriverStats(driverId) {
  const saved = state?.gameCareerStats?.[driverId];
  if (!saved || typeof saved !== 'object') return createEmptyGameStatsEntry();
  return {
    championships: safeNum(saved.championships, 0),
    wins: safeNum(saved.wins, 0),
    podiums: safeNum(saved.podiums, 0),
    poles: safeNum(saved.poles, 0),
    gps: safeNum(saved.gps, 0),
    fastestLaps: safeNum(saved.fastestLaps, 0),
    careerPoints: Number(safeNum(saved.careerPoints, 0).toFixed(1)),
    seasons: Array.isArray(saved.seasons) ? saved.seasons.map((s) => ({ ...s })) : []
  };
}

function getCombinedDriverStats(driverIdOrName) {
  const driverId = resolveDriverIdentity(driverIdOrName)?.id || driverIdOrName;
  const real = getRealDriverStats(driverId);
  const game = getGameDriverStats(driverId);
  return {
    real,
    game,
    total: {
      championships: real.championships + game.championships,
      wins: real.wins + game.wins,
      podiums: real.podiums + game.podiums,
      poles: real.poles + game.poles,
      gps: real.gps + game.gps,
      fastestLaps: real.fastestLaps + game.fastestLaps,
      careerPoints: Number((real.careerPoints + game.careerPoints).toFixed(1))
    }
  };
}

function recordQualiPoleStat(poleRawName, year = state?.currentYear || 2026, round = state?.round || 1) {
  if (!state || !poleRawName) return;
  const events = ensureCareerStatEvents(state);
  const key = `${year}-R${round}`;
  const ident = resolveDriverIdentity(poleRawName);

  if (!events.polesRecorded.includes(key) && ident) {
    const entry = ensureGameCareerStatsEntry(state, ident.id);
    const tally = ensureSeasonDriverTally(state, ident.id);
    entry.poles += 1;
    tally.poles += 1;
    events.polesRecorded.push(key);
  }

  if (!events.teamPolesRecorded.includes(key)) {
    const poleTeamId = resolveCanonicalTeamId(
      ident?.team || (state.startingGrid?.[0]?.driver?.[1]) || (state.poleThisRound ? state.selectedTeam : null)
    );
    if (poleTeamId) {
      const teamEntry = ensureTeamCareerStatsEntry(state, poleTeamId);
      const teamTally = ensureSeasonTeamTally(state, poleTeamId);
      teamEntry.poles += 1;
      teamTally.poles += 1;
    }
    events.teamPolesRecorded.push(key);
  }
}

function recordRaceCareerStats(finishers, fl = null, year = state?.currentYear || 2026, round = state?.round || 1) {
  if (!state || !Array.isArray(finishers) || !finishers.length) return;
  const events = ensureCareerStatEvents(state);
  const key = `${year}-R${round}`;

  if (!events.racesRecorded.includes(key)) {
    finishers.forEach((entry, index) => {
      const pos = index + 1;
      const rawName = entry?.driver?.[0];
      const teamName = entry?.driver?.[1];
      const ident = resolveDriverIdentity(rawName, teamName);
      if (!ident) return;

      const statsEntry = ensureGameCareerStatsEntry(state, ident.id);
      const tally = ensureSeasonDriverTally(state, ident.id);
      statsEntry.gps += 1;
      tally.gps += 1;

      let pts = entry.retired ? 0 : pointsForPosition(pos);
      const hasFastestLap = Boolean(fl && !entry.retired && fl.driver === rawName);
      if (hasFastestLap) {
        statsEntry.fastestLaps += 1;
        tally.fastestLaps += 1;
        if (fl.pointAwarded || pos <= 10) {
          pts += 1;
        }
      }

      statsEntry.careerPoints = Number((safeNum(statsEntry.careerPoints, 0) + pts).toFixed(1));
      if (!entry.retired) {
        if (pos === 1) {
          statsEntry.wins += 1;
          tally.wins += 1;
        }
        if (pos <= 3) {
          statsEntry.podiums += 1;
          tally.podiums += 1;
        }
      }
    });

    events.racesRecorded.push(key);
  }

  if (!events.teamRacesRecorded.includes(key)) {
    const seenTeamsForGp = new Set();
    finishers.forEach((entry, index) => {
      const pos = index + 1;
      const rawName = entry?.driver?.[0];
      const teamName = entry?.driver?.[1];
      const teamId = resolveCanonicalTeamId(teamName);
      if (!teamId) return;

      const tStats = ensureTeamCareerStatsEntry(state, teamId);
      const tTally = ensureSeasonTeamTally(state, teamId);
      if (!seenTeamsForGp.has(teamId)) {
        seenTeamsForGp.add(teamId);
        tStats.gps += 1;
        tTally.gps += 1;
      }

      let pts = entry.retired ? 0 : pointsForPosition(pos);
      if (fl && !entry.retired && fl.driver === rawName && (fl.pointAwarded || pos <= 10)) {
        pts += 1;
      }
      tStats.careerPoints = Number((safeNum(tStats.careerPoints, 0) + pts).toFixed(1));
      if (!entry.retired) {
        if (pos === 1) {
          tStats.wins += 1;
          tTally.wins += 1;
        }
        if (pos <= 3) {
          tStats.podiums += 1;
          tTally.podiums += 1;
        }
      }
    });
    events.teamRacesRecorded.push(key);
  }
}

function recordSeasonEndCareerStats(year, orderedDrivers = [], orderedConstructors = null) {
  if (!state) return;
  const events = ensureCareerStatEvents(state);

  const list = Array.isArray(orderedDrivers) && orderedDrivers.length
    ? orderedDrivers
    : [...(state.currentStandings || [])].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));

  if (!events.seasonsRecorded.includes(year)) {
    list.forEach((row, idx) => {
      const pos = idx + 1;
      const ident = resolveDriverIdentity(row[0], row[1]);
      if (!ident) return;
      const statsEntry = ensureGameCareerStatsEntry(state, ident.id);
      const tally = ensureSeasonDriverTally(state, ident.id);
      const isChamp = pos === 1;
      if (isChamp) {
        statsEntry.championships += 1;
      }
      if (!statsEntry.seasons.some((s) => s.year === year)) {
        statsEntry.seasons.push({
          year,
          team: row[1] || ident.team || '',
          position: pos,
          points: safeNum(row[2], 0),
          wins: safeNum(tally.wins, 0),
          podiums: safeNum(tally.podiums, 0),
          poles: safeNum(tally.poles, 0),
          fastestLaps: safeNum(tally.fastestLaps, 0),
          gps: safeNum(tally.gps, 0),
          champion: isChamp
        });
      }
    });

    events.seasonsRecorded.push(year);
  }

  if (!events.teamSeasonsRecorded.includes(year)) {
    const cList = Array.isArray(orderedConstructors) && orderedConstructors.length
      ? orderedConstructors
      : [...(state.constructorStandings || [])].sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));

    const wdcRow = list[0];
    const wdcTeamId = wdcRow ? resolveCanonicalTeamId(wdcRow[1] || (wdcRow[0] === 'TU' ? state.selectedTeam : '')) : null;
    if (wdcTeamId) {
      const wdcTeamStats = ensureTeamCareerStatsEntry(state, wdcTeamId);
      wdcTeamStats.driversTitles += 1;
    }

    cList.forEach((cRow, idx) => {
      const pos = idx + 1;
      const teamId = resolveCanonicalTeamId(cRow[0]);
      if (!teamId) return;
      const tStats = ensureTeamCareerStatsEntry(state, teamId);
      const tTally = ensureSeasonTeamTally(state, teamId);
      const isChamp = pos === 1;
      if (isChamp) {
        tStats.constructorsTitles += 1;
      }
      if (!tStats.seasons.some((s) => s.year === year)) {
        tStats.seasons.push({
          year,
          teamName: cRow[0] || resolveCurrentTeamNameById(teamId),
          position: pos,
          points: safeNum(cRow[1], 0),
          wins: safeNum(tTally.wins, 0),
          podiums: safeNum(tTally.podiums, 0),
          poles: safeNum(tTally.poles, 0),
          gps: safeNum(tTally.gps, 0),
          champion: isChamp
        });
      }
    });

    events.teamSeasonsRecorded.push(year);
  }
}

function reconstructGameCareerStatsIfNeeded(gs, rawSaved) {
  if (!gs || typeof gs !== 'object') return;
  const hasSavedCareerStats = rawSaved && rawSaved.gameCareerStats && typeof rawSaved.gameCareerStats === 'object';
  if (hasSavedCareerStats) {
    ensureCareerStatEvents(gs);
    if (!gs.seasonDriverTallies || typeof gs.seasonDriverTallies !== 'object') {
      gs.seasonDriverTallies = {};
    }
    return;
  }

  gs.gameCareerStats = {};
  gs.careerStatEvents = { polesRecorded: [], racesRecorded: [], seasonsRecorded: [] };
  gs.seasonDriverTallies = {};

  const currentYear = safeNum(gs.currentYear, 2026);
  const careerHistory = Array.isArray(gs.careerHistory) ? gs.careerHistory : [];
  const completedResults = Array.isArray(gs.completedResults) ? gs.completedResults : [];
  const currentStandings = Array.isArray(gs.currentStandings) ? gs.currentStandings : [];
  const calLen = Array.isArray(gs.calendar) && gs.calendar.length ? gs.calendar.length : 24;

  const resolveForState = (idOrName, hintTeam = null) => {
    if (!idOrName) return null;
    const raw = String(idOrName).trim();
    if (raw === 'TU' || raw === '__PLAYER__' || raw.startsWith('TU ·')) {
      return { id: 'TU', name: gs.playerFirstName || gs.playerLastName ? [gs.playerFirstName, gs.playerLastName].filter(Boolean).join(' ') : 'TU', team: gs.selectedTeam || hintTeam || '' };
    }
    const grid = Array.isArray(gs.activeGrid) ? gs.activeGrid : [];
    const pool = Array.isArray(gs.feederPool) ? gs.feederPool : [];
    const match = grid.find((d) => d.id === raw || d.name === raw)
      || pool.find((d) => d.id === raw || d.name === raw)
      || F1_BASE_DRIVERS_2026.find((d) => d.id === raw || d.name === raw)
      || FEEDER_AND_RESERVE_DRIVERS.find((d) => d.id === raw || d.name === raw);
    if (match) return { id: match.id, name: match.name, team: hintTeam || match.team || '' };
    const pName = [gs.playerFirstName, gs.playerLastName].filter(Boolean).join(' ').trim();
    if (pName && raw === pName) return { id: 'TU', name: pName, team: gs.selectedTeam || hintTeam || '' };
    return { id: slugifyDriverId(raw), name: raw, team: hintTeam || '' };
  };

  // 1. Prior archived seasons in careerHistory
  careerHistory.forEach((hist) => {
    const hYear = safeNum(hist.year, currentYear);
    if (!gs.careerStatEvents.seasonsRecorded.includes(hYear)) {
      gs.careerStatEvents.seasonsRecorded.push(hYear);
    }
    if (hYear < currentYear) {
      const tu = ensureGameCareerStatsEntry(gs, 'TU');
      const isChamp = Number(hist.position) === 1;
      if (isChamp) tu.championships += 1;
      tu.wins += safeNum(hist.wins, 0);
      tu.podiums += safeNum(hist.podiums, 0);
      tu.poles += safeNum(hist.poles, 0);
      tu.gps += safeNum(hist.gps, calLen);
      tu.careerPoints = Number((tu.careerPoints + safeNum(hist.points, 0)).toFixed(1));
      tu.seasons.push({
        year: hYear,
        team: hist.team || gs.selectedTeam || '',
        position: safeNum(hist.position, 22),
        points: safeNum(hist.points, 0),
        wins: safeNum(hist.wins, 0),
        podiums: safeNum(hist.podiums, 0),
        poles: safeNum(hist.poles, 0),
        fastestLaps: 0,
        gps: safeNum(hist.gps, calLen),
        champion: isChamp
      });
    }
  });

  // 2. Completed races in current season
  completedResults.forEach((res) => {
    const roundNum = safeNum(res.round, 1);
    const key = `${currentYear}-R${roundNum}`;
    if (!gs.careerStatEvents.racesRecorded.includes(key)) {
      gs.careerStatEvents.racesRecorded.push(key);
    }
    const tu = ensureGameCareerStatsEntry(gs, 'TU');
    const tuTally = ensureSeasonDriverTally(gs, 'TU');
    tu.gps += 1;
    tuTally.gps += 1;
    if (!res.driverRetired && safeNum(res.position, 99) === 1) {
      tu.wins += 1;
      tuTally.wins += 1;
    }
    if (!res.driverRetired && safeNum(res.position, 99) <= 3) {
      tu.podiums += 1;
      tuTally.podiums += 1;
    }
    if (res.pole) {
      tu.poles += 1;
      tuTally.poles += 1;
      if (!gs.careerStatEvents.polesRecorded.includes(key)) {
        gs.careerStatEvents.polesRecorded.push(key);
      }
    }
    if (res.fastestLap?.isUser) {
      tu.fastestLaps += 1;
      tuTally.fastestLaps += 1;
    }

    if (Array.isArray(res.podium)) {
      res.podium.forEach((p, idx) => {
        if (p.isUser || p.driver === 'TU') return;
        const ident = resolveForState(p.driver, p.team);
        if (!ident) return;
        const entry = ensureGameCareerStatsEntry(gs, ident.id);
        const tally = ensureSeasonDriverTally(gs, ident.id);
        entry.podiums += 1;
        tally.podiums += 1;
        if (safeNum(p.position, idx + 1) === 1) {
          entry.wins += 1;
          tally.wins += 1;
        }
      });
    }

    if (res.fastestLap && !res.fastestLap.isUser && res.fastestLap.driver) {
      const flIdent = resolveForState(res.fastestLap.driver, res.fastestLap.team);
      if (flIdent) {
        const entry = ensureGameCareerStatsEntry(gs, flIdent.id);
        const tally = ensureSeasonDriverTally(gs, flIdent.id);
        entry.fastestLaps += 1;
        tally.fastestLaps += 1;
      }
    }
  });

  // 3. Points & GP count from currentStandings for current season
  const gpCount = completedResults.length;
  const sortedStandings = [...currentStandings].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));
  const currentYearArchived = Boolean(gs.seasonCompleted) || careerHistory.some((h) => safeNum(h.year, 0) === currentYear);

  sortedStandings.forEach((row, idx) => {
    const ident = resolveForState(row[0], row[1]);
    if (!ident) return;
    const entry = ensureGameCareerStatsEntry(gs, ident.id);
    const tally = ensureSeasonDriverTally(gs, ident.id);
    if (ident.id !== 'TU' && gpCount > 0) {
      entry.gps += gpCount;
      tally.gps = gpCount;
    }
    entry.careerPoints = Number((entry.careerPoints + safeNum(row[2], 0)).toFixed(1));

    if (currentYearArchived) {
      const pos = idx + 1;
      const isChamp = pos === 1;
      if (isChamp) entry.championships += 1;
      const tuHist = ident.id === 'TU' ? careerHistory.find((h) => safeNum(h.year, 0) === currentYear) : null;
      if (!entry.seasons.some((s) => s.year === currentYear)) {
        entry.seasons.push({
          year: currentYear,
          team: row[1] || ident.team || '',
          position: tuHist ? safeNum(tuHist.position, pos) : pos,
          points: safeNum(row[2], 0),
          wins: tuHist ? safeNum(tuHist.wins, tally.wins) : tally.wins,
          podiums: tuHist ? safeNum(tuHist.podiums, tally.podiums) : tally.podiums,
          poles: tuHist ? safeNum(tuHist.poles, tally.poles) : tally.poles,
          fastestLaps: tally.fastestLaps,
          gps: gpCount,
          champion: isChamp
        });
      }
    }
  });

  if (gs.poleDriverThisRound && gs.startingGrid?.length) {
    const poleKey = `${currentYear}-R${safeNum(gs.round, 1)}`;
    if (!gs.careerStatEvents.polesRecorded.includes(poleKey)) {
      const pIdent = resolveForState(gs.poleDriverThisRound);
      if (pIdent) {
        const entry = ensureGameCareerStatsEntry(gs, pIdent.id);
        const tally = ensureSeasonDriverTally(gs, pIdent.id);
        entry.poles += 1;
        tally.poles += 1;
        gs.careerStatEvents.polesRecorded.push(poleKey);
      }
    }
  }
}

function reconstructTeamCareerStatsIfNeeded(gs, rawSaved) {
  if (!gs || typeof gs !== 'object') return;
  const hasSavedTeamStats = rawSaved && rawSaved.teamCareerStats && typeof rawSaved.teamCareerStats === 'object';
  if (hasSavedTeamStats) {
    ensureCareerStatEvents(gs);
    if (!gs.seasonTeamTallies || typeof gs.seasonTeamTallies !== 'object') {
      gs.seasonTeamTallies = {};
    }
    return;
  }

  ensureCareerStatEvents(gs);
  gs.teamCareerStats = {};
  gs.seasonTeamTallies = {};

  const currentYear = safeNum(gs.currentYear, 2026);
  const careerHistory = Array.isArray(gs.careerHistory) ? gs.careerHistory : [];
  const completedResults = Array.isArray(gs.completedResults) ? gs.completedResults : [];
  const constructorStandings = Array.isArray(gs.constructorStandings) ? gs.constructorStandings : [];
  const calLen = Array.isArray(gs.calendar) && gs.calendar.length ? gs.calendar.length : 24;
  const customTeamsList = Array.isArray(gs.customTeams) && gs.customTeams.length ? gs.customTeams : null;
  const allTeamIds = Object.keys(TEAM_ID_TO_NAME);

  careerHistory.forEach((hist) => {
    const hYear = safeNum(hist.year, currentYear);
    if (!gs.careerStatEvents.teamSeasonsRecorded.includes(hYear)) {
      gs.careerStatEvents.teamSeasonsRecorded.push(hYear);
    }
    if (hYear < currentYear) {
      const tId = resolveCanonicalTeamId(hist.team || gs.selectedTeam, customTeamsList);
      if (tId) {
        const tEntry = ensureTeamCareerStatsEntry(gs, tId);
        const isConChamp = Number(hist.constructorPos) === 1;
        if (isConChamp) tEntry.constructorsTitles += 1;
        if (Number(hist.position) === 1) tEntry.driversTitles += 1;
        tEntry.wins += safeNum(hist.wins, 0);
        tEntry.podiums += safeNum(hist.podiums, 0);
        tEntry.poles += safeNum(hist.poles, 0);
        tEntry.gps += safeNum(hist.gps, calLen);
        tEntry.careerPoints = Number((tEntry.careerPoints + safeNum(hist.points, 0)).toFixed(1));
        tEntry.seasons.push({
          year: hYear,
          teamName: hist.team || resolveCurrentTeamNameById(tId, gs),
          position: safeNum(hist.constructorPos, 11),
          points: safeNum(hist.points, 0),
          wins: safeNum(hist.wins, 0),
          podiums: safeNum(hist.podiums, 0),
          poles: safeNum(hist.poles, 0),
          gps: safeNum(hist.gps, calLen),
          champion: isConChamp
        });
      }
    }
  });

  completedResults.forEach((res) => {
    const roundNum = safeNum(res.round, 1);
    const key = `${currentYear}-R${roundNum}`;
    if (!gs.careerStatEvents.teamRacesRecorded.includes(key)) {
      gs.careerStatEvents.teamRacesRecorded.push(key);
    }
    allTeamIds.forEach((tId) => {
      const tEntry = ensureTeamCareerStatsEntry(gs, tId);
      const tTally = ensureSeasonTeamTally(gs, tId);
      tEntry.gps += 1;
      tTally.gps += 1;
    });
    if (res.pole) {
      const poleTeamId = resolveCanonicalTeamId(res.team || gs.selectedTeam, customTeamsList);
      if (poleTeamId) {
        const tEntry = ensureTeamCareerStatsEntry(gs, poleTeamId);
        const tTally = ensureSeasonTeamTally(gs, poleTeamId);
        tEntry.poles += 1;
        tTally.poles += 1;
        if (!gs.careerStatEvents.teamPolesRecorded.includes(key)) {
          gs.careerStatEvents.teamPolesRecorded.push(key);
        }
      }
    }
    if (Array.isArray(res.podium)) {
      res.podium.forEach((p, idx) => {
        const pTeamId = resolveCanonicalTeamId(p.team || (p.isUser ? gs.selectedTeam : ''), customTeamsList);
        if (!pTeamId) return;
        const tEntry = ensureTeamCareerStatsEntry(gs, pTeamId);
        const tTally = ensureSeasonTeamTally(gs, pTeamId);
        tEntry.podiums += 1;
        tTally.podiums += 1;
        if (safeNum(p.position, idx + 1) === 1) {
          tEntry.wins += 1;
          tTally.wins += 1;
        }
      });
    }
  });

  const sortedConstructors = [...constructorStandings].sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));
  const currentYearArchived = Boolean(gs.seasonCompleted) || careerHistory.some((h) => safeNum(h.year, 0) === currentYear);
  const gpCount = completedResults.length;

  sortedConstructors.forEach((cRow, idx) => {
    const tId = resolveCanonicalTeamId(cRow[0], customTeamsList);
    if (!tId) return;
    const tEntry = ensureTeamCareerStatsEntry(gs, tId);
    const tTally = ensureSeasonTeamTally(gs, tId);
    tEntry.careerPoints = Number((tEntry.careerPoints + safeNum(cRow[1], 0)).toFixed(1));
    if (currentYearArchived) {
      const pos = idx + 1;
      const isChamp = pos === 1;
      if (isChamp) tEntry.constructorsTitles += 1;
      if (!tEntry.seasons.some((s) => s.year === currentYear)) {
        tEntry.seasons.push({
          year: currentYear,
          teamName: cRow[0] || resolveCurrentTeamNameById(tId, gs),
          position: pos,
          points: safeNum(cRow[1], 0),
          wins: safeNum(tTally.wins, 0),
          podiums: safeNum(tTally.podiums, 0),
          poles: safeNum(tTally.poles, 0),
          gps: gpCount,
          champion: isChamp
        });
      }
    }
  });
}

function getEligibleMarketPool(currentYear, feederPool, retiredIds) {
  return (feederPool || []).filter((driver) => {
    if ((retiredIds || []).includes(driver.id)) return false;
    const [minYear, maxYear] = driver.debutWindow || [2027, 2035];
    return currentYear >= minYear && currentYear <= maxYear + 3;
  });
}

function progressFeederDrivers(currentYear, feederPool) {
  return (feederPool || []).map((d) => {
    const yearsElapsed = currentYear - 2026;
    if (yearsElapsed <= 0) return { ...d };
    const age = driverAgeInYear(d, currentYear);
    let growthRate = 1.6;
    if (d.category === 'F4') growthRate = 3.2;
    else if (d.category === 'F3') growthRate = 2.8;
    else if (d.category === 'F2') growthRate = 2.2;
    else if (['INDYCAR', 'SF', 'FE', 'WEC'].includes(d.category)) growthRate = age <= 28 ? 1.5 : 0.8;
    const potCap = safeNum(d.pot, 88);
    const projectedOvr = Math.min(potCap - 2, Math.round(safeNum(d.ovr, 75) + growthRate));
    return {
      ...d,
      ovr: projectedOvr,
      pace: Math.min(potCap - 1, Math.round(safeNum(d.pace, 75) + growthRate)),
      racecraft: Math.min(potCap - 1, Math.round(safeNum(d.racecraft, 75) + growthRate)),
      consistency: Math.min(potCap - 1, Math.round(safeNum(d.consistency, 75) + growthRate))
    };
  });
}

function cloneInitialActiveGrid(useBase = false) {
  const active = useBase ? teams : getActiveTeams();
  const customMap = loadDriverCustomizations();
  return F1_BASE_DRIVERS_2026.map((d) => {
    const custom = active.find((t) => t[3] === d.teamId || t[4] === TEAM_ID_TO_NAME[d.teamId]);
    return applyDriverCustomizationToObj({
      ...d,
      team: custom?.[0] || TEAM_ID_TO_NAME[d.teamId] || active[0][0]
    }, customMap);
  });
}

function cloneInitialFeederPool() {
  const customMap = loadDriverCustomizations();
  return FEEDER_AND_RESERVE_DRIVERS.map((d) => applyDriverCustomizationToObj({ ...d, debutWindow: [...d.debutWindow] }, customMap));
}

function mergeSavedFeederPool(savedPool) {
  const customMap = loadDriverCustomizations();
  const base = cloneInitialFeederPool();
  if (!Array.isArray(savedPool) || !savedPool.length) return base;
  const byId = new Map(savedPool.filter((d) => d && d.id).map((d) => [d.id, d]));
  const merged = base.map((entry) => {
    const saved = byId.get(entry.id);
    if (!saved) return entry;
    const preservedCategory = saved.category === 'F1_FREE_AGENT' ? 'F1_FREE_AGENT' : entry.category;
    return applyDriverCustomizationToObj({
      ...entry,
      ...saved,
      category: preservedCategory,
      debutPriority: Number.isFinite(Number(entry.debutPriority)) ? entry.debutPriority : safeNum(saved.debutPriority, 65),
      debutWindow: Array.isArray(saved.debutWindow) ? [...saved.debutWindow] : [...entry.debutWindow]
    }, customMap);
  });
  savedPool.forEach((saved) => {
    if (saved && saved.id && !base.some((b) => b.id === saved.id)) {
      merged.push(applyDriverCustomizationToObj({
        ...saved,
        debutWindow: Array.isArray(saved.debutWindow) ? [...saved.debutWindow] : [2027, 2035]
      }, customMap));
    }
  });
  return merged;
}

function getActivePlayerTeammate(teamName = state?.selectedTeam, targetState = state) {
  if (!targetState) return null;
  const targetTeam = teamName || targetState.selectedTeam;
  if (!targetTeam) return null;
  const replacedName = targetState.selectedTeammate || '';
  const baseTarget = resolveBaseTeamName(targetTeam);

  const standings = Array.isArray(targetState.currentStandings) ? targetState.currentStandings : [];
  const standingMate = standings.find((r) => r && r[1] === targetTeam && r[0] !== 'TU' && r[0] !== replacedName)
    || standings.find((r) => r && resolveBaseTeamName(r[1]) === baseTarget && r[0] !== 'TU' && r[0] !== replacedName);

  const grid = Array.isArray(targetState.activeGrid) && targetState.activeGrid.length
    ? targetState.activeGrid
    : cloneInitialActiveGrid();

  const findProf = (name) => grid.find((d) => d.name === name)
    || F1_BASE_DRIVERS_2026.find((d) => d.name === name)
    || (targetState.feederPool || []).find((d) => d.name === name)
    || FEEDER_AND_RESERVE_DRIVERS.find((d) => d.name === name)
    || null;

  if (standingMate) {
    const prof = findProf(standingMate[0]);
    return {
      id: prof?.id || slugifyDriverId(standingMate[0]),
      name: standingMate[0],
      ovr: Number.isFinite(Number(prof?.ovr)) ? Number(prof.ovr) : (aiOverall[standingMate[0]] || 75),
      age2026: safeNum(prof?.age2026, 26),
      nat: prof?.nat || '',
      prof
    };
  }

  const gridMate = grid.find((d) => (d.team === targetTeam || TEAM_ID_TO_NAME[d.teamId] === baseTarget) && d.name !== replacedName)
    || grid.find((d) => (d.team === targetTeam || TEAM_ID_TO_NAME[d.teamId] === baseTarget));
  if (!gridMate) return null;
  return {
    id: gridMate.id,
    name: gridMate.name,
    ovr: Number.isFinite(Number(gridMate.ovr)) ? Number(gridMate.ovr) : (aiOverall[gridMate.name] || 75),
    age2026: safeNum(gridMate.age2026, 26),
    nat: gridMate.nat || '',
    prof: gridMate
  };
}

function removeDriverFromFeederPool(targetState, idOrName) {
  if (!targetState || !idOrName || !Array.isArray(targetState.feederPool)) return;
  const raw = String(idOrName).trim();
  if (!raw) return;
  targetState.feederPool = targetState.feederPool.filter((d) => d && d.id !== raw && d.name !== raw);
}

function moveReplacedDriverToFeederPool(targetState, replacedName, teamName = null) {
  if (!targetState || !replacedName || replacedName === 'TU' || String(replacedName).startsWith('__PLAYER_SEAT')) return;
  const curYear = safeNum(targetState.currentYear, 2026);
  const grid = Array.isArray(targetState.activeGrid) ? targetState.activeGrid : [];
  const rawProf = grid.find((d) => d.name === replacedName || d.id === replacedName)
    || F1_BASE_DRIVERS_2026.find((d) => d.name === replacedName || d.id === replacedName)
    || FEEDER_AND_RESERVE_DRIVERS.find((d) => d.name === replacedName || d.id === replacedName);
  if (!rawProf) return;
  const baseProf = applyDriverCustomizationToObj(rawProf);

  if (!Array.isArray(targetState.feederPool)) {
    targetState.feederPool = cloneInitialFeederPool();
  }
  const existingIdx = targetState.feederPool.findIndex((d) => d && (d.id === baseProf.id || d.name === baseProf.name));
  const existing = existingIdx >= 0 ? targetState.feederPool[existingIdx] : null;
  const preserveOriginCat = existing && existing.category && existing.category !== 'F1' && existing.category !== 'F1_FREE_AGENT'
    ? existing.category
    : (baseProf.category && !['F1', 'F1_FREE_AGENT'].includes(baseProf.category) && isDriverF1Debutant(baseProf.id) ? baseProf.category : 'F1_FREE_AGENT');
  const teamId = baseProf.teamId || NAME_TO_TEAM_ID[resolveBaseTeamName(teamName || targetState.selectedTeam || '')] || null;
  const entry = {
    ...baseProf,
    category: preserveOriginCat,
    academy: baseProf.academy || teamId || null,
    debutWindow: [Math.max(2027, curYear), Math.max(2031, curYear + 4)],
    debutPriority: safeNum(baseProf.debutPriority, 55)
  };
  if (existingIdx >= 0) {
    targetState.feederPool[existingIdx] = { ...targetState.feederPool[existingIdx], ...entry };
  } else {
    targetState.feederPool.push(entry);
  }
}

function syncFeederPoolWithGrid(targetState) {
  if (!targetState) return;
  if (!Array.isArray(targetState.feederPool)) {
    targetState.feederPool = cloneInitialFeederPool();
  }
  const grid = Array.isArray(targetState.activeGrid) ? targetState.activeGrid : [];
  const replacedName = targetState.seasonTeamChosen ? (targetState.selectedTeammate || '') : '';
  const standingNames = new Set(
    (Array.isArray(targetState.currentStandings) ? targetState.currentStandings : [])
      .map((r) => r?.[0])
      .filter((n) => n && n !== 'TU')
  );
  const activeGridIds = new Set();
  const activeGridNames = new Set();
  grid.forEach((d) => {
    if (!d) return;
    if (replacedName && d.name === replacedName && !standingNames.has(d.name)) return;
    activeGridIds.add(d.id);
    activeGridNames.add(d.name);
  });
  standingNames.forEach((n) => activeGridNames.add(n));

  if (replacedName) {
    moveReplacedDriverToFeederPool(targetState, replacedName, targetState.selectedTeam);
  }

  const seenIds = new Set();
  targetState.feederPool = targetState.feederPool.filter((d) => {
    if (!d || !d.id) return false;
    if (seenIds.has(d.id)) return false;
    if (activeGridIds.has(d.id) || activeGridNames.has(d.name)) return false;
    seenIds.add(d.id);
    return true;
  });
}

function getOtherDriversPool(targetState = state) {
  const gs = targetState || state;
  const pool = Array.isArray(gs?.feederPool) ? gs.feederPool : cloneInitialFeederPool();
  const grid = Array.isArray(gs?.activeGrid) ? gs.activeGrid : [];
  const replacedName = gs?.seasonTeamChosen ? (gs?.selectedTeammate || '') : '';
  const standingNames = new Set(
    (Array.isArray(gs?.currentStandings) ? gs.currentStandings : [])
      .map((r) => r?.[0])
      .filter((n) => n && n !== 'TU')
  );
  const activeIds = new Set();
  const activeNames = new Set();
  grid.forEach((d) => {
    if (!d) return;
    if (replacedName && d.name === replacedName && !standingNames.has(d.name)) return;
    activeIds.add(d.id);
    activeNames.add(d.name);
  });
  standingNames.forEach((n) => activeNames.add(n));

  const seen = new Set();
  return pool.filter((d) => {
    if (!d || !d.id || seen.has(d.id)) return false;
    if (activeIds.has(d.id) || activeNames.has(d.name)) return false;
    seen.add(d.id);
    return true;
  });
}

function activeGridDrivers() {
  const active = getActiveTeams();
  const grid = Array.isArray(state.activeGrid) && state.activeGrid.length ? state.activeGrid : cloneInitialActiveGrid();
  return grid.map((d) => [d.name, d.team || TEAM_ID_TO_NAME[d.teamId] || active[0][0], '0']);
}

function findCatalogDriver(idOrName) {
  if (!idOrName) return null;
  const migrated = migrateLegacyDriverName(idOrName);
  const customMap = loadDriverCustomizations();
  const customId = Object.entries(customMap).find(([, v]) => v && (v.name === idOrName || v.name === migrated))?.[0] || null;
  const match = (d) => d && (d.id === idOrName || d.name === idOrName || d.name === migrated || migrateLegacyDriverName(d.name) === migrated || (customId && d.id === customId));
  const active = (state?.activeGrid || []).find(match);
  if (active) return applyDriverCustomizationToObj(active, customMap);
  const feeder = (state?.feederPool || []).find(match);
  if (feeder) return applyDriverCustomizationToObj(feeder, customMap);
  const base = F1_BASE_DRIVERS_2026.find(match);
  if (base) return applyDriverCustomizationToObj(base, customMap);
  const res = FEEDER_AND_RESERVE_DRIVERS.find(match);
  return res ? applyDriverCustomizationToObj(res, customMap) : null;
}

function driverAgeInYear(driverObj, year = state.currentYear || 2026) {
  return Math.max(16, safeNum(driverObj?.age2026, 24) + Math.max(0, safeNum(year, 2026) - 2026));
}

const countryFlags = {
  'Melbourne': '🇦🇺',
  'Adelaida': '🇦🇺',
  'Shanghái': '🇨🇳',
  'Mie': '🇯🇵',
  'Shizuoka': '🇯🇵',
  'Tochigi': '🇯🇵',
  'Okayama': '🇯🇵',
  'Florida': '🇺🇸',
  'Texas': '🇺🇸',
  'Nevada': '🇺🇸',
  'Indiana': '🇺🇸',
  'Montreal': '🇨🇦',
  'Montecarlo': '🇲🇨',
  'Cataluña': '🇪🇸',
  'Madrid': '🇪🇸',
  'Andalucía': '🇪🇸',
  'Aragón': '🇪🇸',
  'Estiria': '🇦🇹',
  'Inglaterra': '🇬🇧',
  'Midlands': '🇬🇧',
  'Ardenas': '🇧🇪',
  'Budapest': '🇭🇺',
  'Holanda': '🇳🇱',
  'Lombardía': '🇮🇹',
  'Emilia-Romaña': '🇮🇹',
  'Toscana': '🇮🇹',
  'Bakú': '🇦🇿',
  'Manama': '🇧🇭',
  'Doha': '🇶🇦',
  'Yeda': '🇸🇦',
  'Ciudad de México': '🇲🇽',
  'São Paulo': '🇧🇷',
  'Algarve': '🇵🇹',
  'Lisboa': '🇵🇹',
  'Estambul': '🇹🇷',
  'Baden': '🇩🇪',
  'Eifel': '🇩🇪',
  'Provenza': '🇫🇷',
  'Borgoña': '🇫🇷',
  'Sarthe': '🇫🇷',
  'Sochi': '🇷🇺',
  'Corea': '🇰🇷',
  'Nueva Delhi': '🇮🇳',
  'Johannesburgo': '🇿🇦',
  'Dubái': '🇦🇪',
  'Australia': '🇦🇺',
  'China': '🇨🇳',
  'Japón': '🇯🇵',
  'Miami': '🇺🇸',
  'Canadá': '🇨🇦',
  'Mónaco': '🇲🇨',
  'Barcelona-Cataluña': '🇪🇸',
  'Austria': '🇦🇹',
  'Gran Bretaña': '🇬🇧',
  'Bélgica': '🇧🇪',
  'Hungría': '🇭🇺',
  'Países Bajos': '🇳🇱',
  'Italia': '🇮🇹',
  'España': '🇪🇸',
  'Azerbaiyán': '🇦🇿',
  'Baréin': '🇧🇭',
  'Bahréin': '🇧🇭',
  'Singapur': '🇸🇬',
  'Estados Unidos': '🇺🇸',
  'México': '🇲🇽',
  'Brasil': '🇧🇷',
  'Las Vegas': '🇺🇸',
  'Catar': '🇶🇦',
  'Qatar': '🇶🇦',
  'Abu Dabi': '🇦🇪',
  'Abu Dhabi': '🇦🇪',
  'Arabia Saudí': '🇸🇦',
  'Arabia Saudita': '🇸🇦',
  'Corea del Sur': '🇰🇷',
  'Portugal': '🇵🇹',
  'Turquía': '🇹🇷',
  'Alemania': '🇩🇪',
  'Francia': '🇫🇷',
  'Rusia': '🇷🇺',
  'Malasia': '🇲🇾',
  'India': '🇮🇳',
  'Tailandia': '🇹🇭',
  'Kuwait': '🇰🇼',
  'Emiratos Árabes': '🇦🇪',
  'Emiratos Árabes Unidos': '🇦🇪',
  'Sudáfrica': '🇿🇦',
  'Reino Unido': '🇬🇧',
  'Argentina': '🇦🇷'
};

const WORLD_COUNTRIES = [
  ['AF', 'Afganistán'],
  ['AL', 'Albania'],
  ['DE', 'Alemania'],
  ['AD', 'Andorra'],
  ['AO', 'Angola'],
  ['AG', 'Antigua y Barbuda'],
  ['SA', 'Arabia Saudita'],
  ['DZ', 'Argelia'],
  ['AR', 'Argentina'],
  ['AM', 'Armenia'],
  ['AU', 'Australia'],
  ['AT', 'Austria'],
  ['AZ', 'Azerbaiyán'],
  ['BS', 'Bahamas'],
  ['BD', 'Bangladés'],
  ['BB', 'Barbados'],
  ['BH', 'Baréin'],
  ['BE', 'Bélgica'],
  ['BZ', 'Belice'],
  ['BJ', 'Benín'],
  ['BY', 'Bielorrusia'],
  ['BO', 'Bolivia'],
  ['BA', 'Bosnia y Herzegovina'],
  ['BW', 'Botsuana'],
  ['BR', 'Brasil'],
  ['BN', 'Brunéi'],
  ['BG', 'Bulgaria'],
  ['BF', 'Burkina Faso'],
  ['BI', 'Burundi'],
  ['BT', 'Bután'],
  ['CV', 'Cabo Verde'],
  ['KH', 'Camboya'],
  ['CM', 'Camerún'],
  ['CA', 'Canadá'],
  ['QA', 'Catar'],
  ['TD', 'Chad'],
  ['CL', 'Chile'],
  ['CN', 'China'],
  ['CY', 'Chipre'],
  ['VA', 'Ciudad del Vaticano'],
  ['CO', 'Colombia'],
  ['KM', 'Comoras'],
  ['CG', 'Congo'],
  ['KP', 'Corea del Norte'],
  ['KR', 'Corea del Sur'],
  ['CI', 'Costa de Marfil'],
  ['CR', 'Costa Rica'],
  ['HR', 'Croacia'],
  ['CU', 'Cuba'],
  ['DK', 'Dinamarca'],
  ['DM', 'Dominica'],
  ['EC', 'Ecuador'],
  ['EG', 'Egipto'],
  ['SV', 'El Salvador'],
  ['AE', 'Emiratos Árabes Unidos'],
  ['ER', 'Eritrea'],
  ['SK', 'Eslovaquia'],
  ['SI', 'Eslovenia'],
  ['ES', 'España'],
  ['US', 'Estados Unidos'],
  ['EE', 'Estonia'],
  ['SZ', 'Esuatini'],
  ['ET', 'Etiopía'],
  ['PH', 'Filipinas'],
  ['FI', 'Finlandia'],
  ['FJ', 'Fiyi'],
  ['FR', 'Francia'],
  ['GA', 'Gabón'],
  ['GM', 'Gambia'],
  ['GE', 'Georgia'],
  ['GH', 'Ghana'],
  ['GD', 'Granada'],
  ['GR', 'Grecia'],
  ['GT', 'Guatemala'],
  ['GN', 'Guinea'],
  ['GW', 'Guinea-Bisáu'],
  ['GQ', 'Guinea Ecuatorial'],
  ['GY', 'Guyana'],
  ['HT', 'Haití'],
  ['HN', 'Honduras'],
  ['HK', 'Hong Kong'],
  ['HU', 'Hungría'],
  ['IN', 'India'],
  ['ID', 'Indonesia'],
  ['IQ', 'Irak'],
  ['IR', 'Irán'],
  ['IE', 'Irlanda'],
  ['IS', 'Islandia'],
  ['MH', 'Islas Marshall'],
  ['SB', 'Islas Salomón'],
  ['IL', 'Israel'],
  ['IT', 'Italia'],
  ['JM', 'Jamaica'],
  ['JP', 'Japón'],
  ['JO', 'Jordania'],
  ['KZ', 'Kazajistán'],
  ['KE', 'Kenia'],
  ['KG', 'Kirguistán'],
  ['KI', 'Kiribati'],
  ['XK', 'Kosovo'],
  ['KW', 'Kuwait'],
  ['LA', 'Laos'],
  ['LS', 'Lesoto'],
  ['LV', 'Letonia'],
  ['LB', 'Líbano'],
  ['LR', 'Liberia'],
  ['LY', 'Libia'],
  ['LI', 'Liechtenstein'],
  ['LT', 'Lituania'],
  ['LU', 'Luxemburgo'],
  ['MO', 'Macao'],
  ['MK', 'Macedonia del Norte'],
  ['MG', 'Madagascar'],
  ['MY', 'Malasia'],
  ['MW', 'Malaui'],
  ['MV', 'Maldivas'],
  ['ML', 'Malí'],
  ['MT', 'Malta'],
  ['MA', 'Marruecos'],
  ['MU', 'Mauricio'],
  ['MR', 'Mauritania'],
  ['MX', 'México'],
  ['FM', 'Micronesia'],
  ['MD', 'Moldavia'],
  ['MC', 'Mónaco'],
  ['MN', 'Mongolia'],
  ['ME', 'Montenegro'],
  ['MZ', 'Mozambique'],
  ['MM', 'Myanmar'],
  ['NA', 'Namibia'],
  ['NR', 'Nauru'],
  ['NP', 'Nepal'],
  ['NI', 'Nicaragua'],
  ['NE', 'Níger'],
  ['NG', 'Nigeria'],
  ['NO', 'Noruega'],
  ['NZ', 'Nueva Zelanda'],
  ['OM', 'Omán'],
  ['NL', 'Países Bajos'],
  ['PK', 'Pakistán'],
  ['PW', 'Palaos'],
  ['PS', 'Palestina'],
  ['PA', 'Panamá'],
  ['PG', 'Papúa Nueva Guinea'],
  ['PY', 'Paraguay'],
  ['PE', 'Perú'],
  ['PL', 'Polonia'],
  ['PT', 'Portugal'],
  ['PR', 'Puerto Rico'],
  ['GB', 'Reino Unido'],
  ['CF', 'República Centroafricana'],
  ['CZ', 'República Checa'],
  ['CD', 'República Democrática del Congo'],
  ['DO', 'República Dominicana'],
  ['RW', 'Ruanda'],
  ['RO', 'Rumanía'],
  ['RU', 'Rusia'],
  ['WS', 'Samoa'],
  ['KN', 'San Cristóbal y Nieves'],
  ['SM', 'San Marino'],
  ['VC', 'San Vicente y las Granadinas'],
  ['LC', 'Santa Lucía'],
  ['ST', 'Santo Tomé y Príncipe'],
  ['SN', 'Senegal'],
  ['RS', 'Serbia'],
  ['SC', 'Seychelles'],
  ['SL', 'Sierra Leona'],
  ['SG', 'Singapur'],
  ['SY', 'Siria'],
  ['SO', 'Somalia'],
  ['LK', 'Sri Lanka'],
  ['ZA', 'Sudáfrica'],
  ['SD', 'Sudán'],
  ['SS', 'Sudán del Sur'],
  ['SE', 'Suecia'],
  ['CH', 'Suiza'],
  ['SR', 'Surinam'],
  ['TH', 'Tailandia'],
  ['TW', 'Taiwán'],
  ['TZ', 'Tanzania'],
  ['TJ', 'Tayikistán'],
  ['TL', 'Timor Oriental'],
  ['TG', 'Togo'],
  ['TO', 'Tonga'],
  ['TT', 'Trinidad y Tobago'],
  ['TN', 'Túnez'],
  ['TM', 'Turkmenistán'],
  ['TR', 'Turquía'],
  ['TV', 'Tuvalu'],
  ['UA', 'Ucrania'],
  ['UG', 'Uganda'],
  ['UY', 'Uruguay'],
  ['UZ', 'Uzbekistán'],
  ['VU', 'Vanuatu'],
  ['VE', 'Venezuela'],
  ['VN', 'Vietnam'],
  ['YE', 'Yemen'],
  ['DJ', 'Yibuti'],
  ['ZM', 'Zambia'],
  ['ZW', 'Zimbabue']
];

const circuitTracksById = {
  // 1. Australia (Albert Park) — Trazado curvo original
  albert_park: 'M44.7,63.3 C42.9,74.6 56.1,79.5 57.0,86.0 C57.8,92.5 41.2,97.0 49.9,102.2 C58.7,107.4 98.3,112.8 109.6,117.3 C120.9,121.8 114.1,126.7 117.8,129.2 C121.5,131.7 129.4,131.0 131.7,132.4 C134.1,133.9 131.8,137.9 132.0,138.0 C132.2,138.0 121.5,131.9 133.1,132.6 C144.6,133.2 188.4,141.2 201.3,142.0 C214.3,142.8 208.9,140.4 210.7,137.4 C212.4,134.4 207.3,124.6 211.6,123.9 C215.8,123.2 228.9,135.1 236.2,133.1 C243.4,131.1 258.0,120.5 255.3,112.0 C252.7,103.6 231.5,87.9 220.2,82.6 C208.9,77.4 194.8,79.6 187.6,80.6 C180.4,81.6 184.4,88.6 176.9,88.8 C169.4,89.0 150.0,84.9 142.6,81.8 C135.2,78.8 135.9,77.3 132.5,70.6 C129.2,63.9 128.9,50.5 122.5,41.7 C116.2,33.0 103.3,20.7 94.6,18.0 C85.9,15.3 74.9,25.6 70.5,25.7 C66.0,25.8 72.2,12.1 67.9,18.4 C63.6,24.7 46.5,52.1 44.7,63.3 Z',
  // 2. China (Shanghai) — Trazado curvo original
  shanghai: 'M241.6,45.7 C237.1,41.4 216.7,29.7 203.2,28.2 C189.7,26.8 168.5,36.7 160.6,36.9 C152.6,37.1 154.2,30.4 155.3,29.4 C156.4,28.5 165.0,32.6 167.3,31.2 C169.5,29.8 171.4,23.4 168.6,21.2 C165.7,19.0 155.4,16.2 150.1,18.0 C144.8,19.8 144.5,14.8 136.6,32.2 C128.7,49.6 115.7,107.2 102.6,122.5 C89.5,137.9 67.3,122.4 57.9,124.1 C48.5,125.8 41.3,129.7 46.3,132.7 C51.3,135.6 80.6,141.5 87.9,142.0 C95.2,142.5 63.8,137.3 90.1,136.0 C116.4,134.6 218.5,137.0 245.7,134.1 C273.0,131.2 254.2,123.2 253.7,118.4 C253.2,113.5 247.5,107.1 242.8,104.8 C238.0,102.6 226.6,102.4 225.2,104.8 C223.8,107.3 246.8,117.6 234.2,119.7 C221.6,121.7 164.8,118.7 149.8,117.2 C134.7,115.6 138.9,114.9 143.8,110.3 C148.8,105.8 174.6,98.1 179.2,90.0 C183.8,81.9 171.3,69.0 171.4,61.6 C171.6,54.2 170.5,46.8 180.2,45.6 C190.0,44.4 219.6,54.3 229.8,54.3 C240.0,54.3 246.0,50.0 241.6,45.7 Z',
  // 3. Japón (Suzuka) — Trazado real detallado (First Turn, Eses, Dunlop, Degner, cruce, Hairpin, Spoon, 130R, Casio)
  suzuka: 'M 95,132 L 42,138 C 24,138 22,118 42,116 C 56,115 58,104 70,104 C 82,104 84,113 96,112 C 108,111 110,98 122,98 C 134,98 136,107 148,104 C 162,100 166,84 158,68 L 154,58 C 153,52 158,48 165,50 L 202,62 L 216,78 C 221,83 227,80 225,73 L 214,54 C 210,44 222,34 242,32 L 268,30 C 280,29 282,16 268,16 L 245,20 L 172,56 C 164,61 162,68 164,78 L 172,106 L 164,109 L 165,118 C 165,123 158,125 148,126 Z',
  // 4. Baréin (Sakhir) — Trazado curvo original
  sakhir: 'M86.5,18.0 C78.2,26.6 74.9,77.8 73.5,94.0 C72.1,110.2 79.6,108.7 78.4,115.3 C77.1,121.8 64.6,130.1 65.9,133.5 C67.2,136.9 82.4,133.9 86.1,135.4 C89.8,136.8 87.6,142.0 88.2,142.0 C88.8,142.0 67.1,137.4 89.9,135.4 C112.6,133.3 200.5,134.6 224.5,129.7 C248.6,124.7 234.1,108.9 234.1,105.6 C234.1,102.3 231.9,123.6 224.5,109.7 C217.2,95.7 197.3,36.6 190.1,21.7 C183.0,6.9 186.4,17.6 181.6,20.7 C176.9,23.8 165.6,34.3 161.5,40.1 C157.4,45.9 157.0,51.1 157.3,55.6 C157.5,60.2 156.7,62.5 163.2,67.5 C169.6,72.4 190.3,79.1 196.1,85.2 C201.9,91.2 213.6,100.5 198.0,103.8 C182.4,107.2 117.6,107.0 102.4,105.1 C87.2,103.2 98.1,94.5 106.9,92.2 C115.7,90.0 151.7,95.3 155.3,91.4 C158.9,87.6 133.6,77.3 128.3,69.1 C123.1,61.0 130.6,51.1 123.7,42.6 C116.7,34.1 94.9,9.4 86.5,18.0 Z',
  // 5. Arabia Saudí (Jeddah) — Trazado curvo original
  jeddah: 'M265.9,18.0 C260.4,12.5 223.8,18.2 221.8,18.4 C219.8,18.6 260.7,10.6 253.9,19.0 C247.1,27.5 193.5,59.2 181.0,69.2 C168.5,79.2 185.1,75.2 178.9,79.2 C172.8,83.2 150.9,88.9 144.1,93.1 C137.4,97.3 142.0,102.3 138.5,104.2 C134.9,106.2 128.7,102.4 122.9,105.0 C117.0,107.6 112.5,118.1 103.5,119.9 C94.6,121.6 80.3,114.0 69.0,115.6 C57.7,117.3 41.4,126.0 35.6,130.0 C29.8,133.9 32.7,137.4 34.1,139.4 C35.5,141.4 39.5,144.0 44.0,142.0 C48.6,140.0 54.5,130.2 61.4,127.4 C68.4,124.6 79.5,123.1 86.0,125.1 C92.6,127.1 92.8,136.8 100.7,139.2 C108.7,141.5 133.5,139.2 133.6,139.2 C133.7,139.1 106.7,139.9 101.2,138.8 C95.8,137.7 89.6,140.9 101.1,132.4 C112.7,123.9 157.3,95.5 170.5,88.0 C183.7,80.4 178.6,83.9 180.3,87.1 C182.0,90.3 180.6,106.9 180.7,106.9 C180.8,106.9 178.1,93.1 180.7,87.1 C183.3,81.1 188.6,72.3 196.5,70.7 C204.3,69.1 217.9,80.6 227.7,77.4 C237.5,74.2 248.9,61.6 255.3,51.7 C261.7,41.8 271.5,23.5 265.9,18.0 Z',
  // 6. Miami — Trazado curvo original
  miami: 'M18.0,111.0 C20.5,114.6 34.9,116.1 38.3,118.9 C41.7,121.6 38.2,127.5 38.7,127.5 C39.1,127.5 16.2,117.6 40.8,118.6 C65.3,119.7 148.4,136.7 185.9,133.8 C223.5,130.8 254.2,110.1 265.9,101.2 C277.7,92.3 254.3,85.3 256.5,80.4 C258.7,75.5 274.8,77.7 279.0,71.9 C283.3,66.1 283.9,52.1 282.0,45.5 C280.1,38.9 270.5,33.1 267.4,32.4 C264.3,31.7 295.1,41.2 263.5,41.4 C231.8,41.5 108.7,35.6 77.6,33.1 C46.5,30.6 81.7,25.9 77.1,26.2 C72.5,26.6 54.0,31.1 50.0,35.2 C46.0,39.3 41.7,48.5 53.3,50.9 C64.9,53.3 98.3,43.7 119.7,49.5 C141.2,55.3 173.7,75.3 182.0,85.7 C190.3,96.1 176.3,106.0 169.5,111.8 C162.8,117.6 154.4,123.2 141.4,120.3 C128.4,117.4 104.6,97.6 91.5,94.6 C78.5,91.6 71.5,103.0 63.2,102.4 C54.9,101.7 48.6,91.4 42.0,90.6 C35.3,89.7 27.4,93.8 23.4,97.2 C19.4,100.6 15.5,107.4 18.0,111.0 Z',
  // 7. Canadá (Gilles Villeneuve) — Trazado curvo original
  montreal: 'M36.4,18.0 C34.6,22.5 81.1,48.3 85.5,55.6 C89.9,62.8 62.8,61.4 62.8,61.5 C62.8,61.6 80.7,53.6 85.7,56.2 C90.7,58.8 87.0,69.2 92.8,77.0 C98.5,84.9 110.9,96.3 120.2,103.3 C129.5,110.3 139.8,117.3 148.5,119.3 C157.3,121.2 168.3,111.3 172.6,115.1 C176.9,118.9 174.0,141.7 174.3,142.0 C174.7,142.3 166.2,119.5 174.7,116.6 C183.2,113.8 210.5,127.0 225.3,124.8 C240.1,122.7 257.7,108.4 263.6,103.6 C269.5,98.8 262.9,96.4 260.5,95.9 C258.2,95.4 267.1,108.2 249.4,100.7 C231.7,93.1 170.2,60.7 154.3,50.6 C138.5,40.5 154.4,40.1 154.3,40.0 C154.2,40.0 163.4,52.3 153.7,50.4 C144.0,48.4 115.8,33.8 96.2,28.4 C76.7,23.0 38.2,13.5 36.4,18.0 Z',
  // 8. Mónaco — Trazado curvo original
  monaco: 'M18.0,119.6 C18.3,132.0 42.7,140.5 47.2,136.0 C51.7,131.5 43.1,100.3 44.8,92.4 C46.4,84.6 52.8,94.1 57.1,88.9 C61.5,83.7 65.1,68.3 70.8,61.1 C76.6,53.8 80.7,41.7 91.5,45.3 C102.3,48.9 126.0,77.2 135.7,82.9 C145.5,88.7 143.9,77.9 150.1,79.8 C156.4,81.7 168.7,90.2 173.1,94.2 C177.5,98.2 175.5,103.2 176.3,103.7 C177.2,104.2 173.4,96.4 178.4,97.0 C183.4,97.7 196.7,105.8 206.2,107.4 C215.7,108.9 222.7,111.9 235.3,106.4 C247.9,100.9 276.4,81.3 282.0,74.5 C287.6,67.7 273.4,65.1 268.8,65.7 C264.3,66.2 254.6,80.1 254.6,77.9 C254.6,75.7 267.4,57.6 268.8,52.4 C270.3,47.2 272.0,46.1 263.1,46.7 C254.2,47.2 224.6,49.8 215.3,55.8 C206.0,61.7 210.9,77.0 207.3,82.4 C203.7,87.7 213.2,97.5 193.6,87.8 C174.0,78.1 114.4,28.3 89.7,24.0 C65.0,19.6 57.5,45.8 45.6,61.7 C33.6,77.7 17.7,107.2 18.0,119.6 Z',
  // 9. Barcelona-Cataluña — Trazado curvo original
  barcelona: 'M18.0,63.4 C15.1,70.5 18.8,76.3 24.1,81.7 C29.5,87.1 45.1,90.5 50.2,95.8 C55.4,101.1 46.7,109.0 55.2,113.4 C63.7,117.7 67.8,121.5 101.4,121.8 C134.9,122.0 226.4,119.6 256.5,115.0 C286.6,110.5 280.8,100.9 282.0,94.5 C283.2,88.1 266.7,83.6 263.6,76.6 C260.4,69.6 269.7,57.8 263.0,52.3 C256.2,46.9 230.5,43.2 223.1,43.9 C215.7,44.6 216.8,52.3 218.7,56.5 C220.7,60.8 231.4,64.1 234.9,69.6 C238.5,75.1 253.7,94.3 240.0,89.5 C226.4,84.8 171.6,45.9 152.9,41.1 C134.3,36.3 132.5,60.1 128.2,60.6 C123.9,61.1 130.0,38.1 127.0,44.1 C124.0,50.0 117.7,87.9 110.0,96.3 C102.4,104.7 91.1,98.4 81.1,94.5 C71.2,90.6 47.1,78.0 50.4,72.9 C53.7,67.8 91.1,67.3 100.8,64.0 C110.4,60.8 108.1,57.5 108.2,53.2 C108.3,48.9 112.4,40.5 101.4,38.2 C90.3,36.0 55.6,35.4 41.7,39.6 C27.8,43.8 20.9,56.4 18.0,63.4 Z',
  // 10. Austria (Red Bull Ring) — Trazado curvo original
  red_bull_ring: 'M73.9,30.7 C57.6,34.9 74.1,47.2 73.0,49.7 C71.9,52.2 65.9,43.4 67.4,45.7 C68.8,48.0 69.3,58.6 82.0,63.7 C94.6,68.8 127.9,75.5 143.4,76.3 C158.9,77.0 168.2,68.7 175.0,68.2 C181.7,67.7 181.5,69.1 183.9,73.3 C186.4,77.4 189.5,88.3 189.8,93.0 C190.2,97.7 194.8,101.6 186.2,101.5 C177.6,101.4 149.0,92.5 138.2,92.4 C127.4,92.3 124.2,97.8 121.5,100.7 C118.8,103.6 108.4,103.6 121.9,110.0 C135.3,116.4 183.7,133.8 202.2,139.1 C220.6,144.4 228.4,143.7 232.6,142.0 C236.9,140.3 227.9,132.1 227.9,129.2 C227.8,126.2 232.8,124.4 232.5,124.2 C232.2,124.1 228.9,130.4 226.0,128.0 C223.1,125.7 221.7,127.2 215.1,110.3 C208.6,93.3 195.3,41.8 186.8,26.4 C178.3,11.1 167.0,18.3 164.3,18.0 C161.6,17.7 185.8,22.7 170.7,24.8 C155.6,26.9 90.2,26.6 73.9,30.7 Z',
  // 11. Gran Bretaña (Silverstone) — Trazado curvo original
  silverstone: 'M48.4,69.4 C44.7,78.9 50.2,84.4 64.2,93.5 C78.1,102.6 118.6,116.4 132.2,123.9 C145.8,131.5 140.8,137.6 146.0,138.8 C151.2,140.1 157.5,131.1 163.5,131.7 C169.5,132.2 177.5,142.1 181.9,142.0 C186.2,141.9 179.9,133.9 189.6,130.8 C199.3,127.7 229.5,126.3 239.8,123.3 C250.2,120.4 250.8,124.3 251.6,113.0 C252.4,101.8 250.7,68.8 244.7,55.9 C238.8,43.0 222.1,38.6 216.0,35.5 C209.9,32.4 209.8,35.8 208.3,37.5 C206.8,39.2 204.6,43.5 207.1,45.8 C209.6,48.2 220.3,49.2 223.2,51.6 C226.1,53.9 232.6,48.7 224.3,59.9 C216.1,71.1 185.4,110.1 173.5,119.0 C161.7,128.0 154.3,116.1 153.4,113.6 C152.6,111.0 168.8,109.2 168.4,103.8 C168.0,98.5 154.2,89.9 151.1,81.4 C148.1,73.0 158.2,63.9 150.0,53.3 C141.8,42.7 112.5,23.0 101.8,18.0 C91.0,13.0 88.0,20.4 85.4,23.5 C82.9,26.5 92.7,28.7 86.6,36.4 C80.4,44.0 52.1,59.9 48.4,69.4 Z',
  // 12. Bélgica (Spa-Francorchamps) — Trazado curvo original
  spa: 'M246.1,43.9 C243.6,38.3 232.1,23.9 223.9,19.6 C215.7,15.2 215.1,11.3 196.9,18.0 C178.6,24.7 128.5,55.9 114.5,60.0 C100.4,64.1 113.5,41.9 112.6,42.7 C111.8,43.5 117.6,54.8 109.4,64.5 C101.1,74.2 69.8,94.4 63.2,100.8 C56.6,107.1 71.3,96.4 69.7,102.6 C68.2,108.8 48.8,137.2 53.9,137.8 C58.9,138.5 89.3,109.7 100.0,106.5 C110.7,103.3 115.8,117.9 118.0,118.5 C120.1,119.1 106.3,114.1 112.9,110.0 C119.5,105.9 145.9,94.8 157.3,93.8 C168.7,92.7 172.4,96.6 181.3,103.7 C190.1,110.7 201.8,129.5 210.5,135.9 C219.2,142.3 228.2,144.8 233.6,142.0 C239.1,139.2 245.2,125.0 243.4,119.3 C241.6,113.6 226.6,112.8 222.7,107.8 C218.9,102.8 226.8,94.3 220.3,89.4 C213.8,84.4 190.7,82.7 183.7,78.2 C176.7,73.7 171.4,68.6 178.3,62.3 C185.2,56.0 215.0,41.8 225.1,40.2 C235.2,38.7 235.3,52.4 238.8,53.0 C242.4,53.6 248.6,49.4 246.1,43.9 Z',
  // 13. Hungría (Hungaroring) — Trazado curvo original
  hungaroring: 'M91.3,18.0 C88.0,26.5 83.8,63.8 83.2,72.8 C82.6,81.8 86.5,61.8 87.6,71.9 C88.6,82.0 87.8,122.5 89.6,133.4 C91.4,144.3 95.4,137.4 98.2,137.3 C100.9,137.2 104.3,139.2 106.1,132.8 C108.0,126.3 107.8,104.9 109.2,98.6 C110.6,92.2 112.5,94.3 114.5,94.7 C116.4,95.2 120.1,94.3 120.9,101.4 C121.6,108.4 111.0,130.2 118.9,137.0 C126.9,143.8 158.9,145.0 168.4,142.0 C177.9,139.0 170.2,125.3 176.1,119.2 C181.9,113.1 200.2,111.7 203.6,105.6 C207.1,99.6 194.6,90.0 196.8,82.8 C199.0,75.6 214.0,71.0 216.8,62.6 C219.6,54.2 215.5,38.1 213.3,32.5 C211.2,26.9 208.6,26.5 203.7,28.9 C198.9,31.3 196.9,42.0 184.4,46.7 C171.8,51.4 140.4,51.9 128.4,56.9 C116.4,62.0 115.8,81.3 112.3,76.8 C108.8,72.3 109.1,39.2 107.5,30.0 C106.0,20.9 105.6,23.7 102.9,21.7 C100.2,19.7 94.6,9.5 91.3,18.0 Z',
  // 14. Países Bajos (Zandvoort) — Trazado curvo original
  zandvoort: 'M221.3,31.0 C225.6,10.3 212.3,19.5 206.0,18.0 C199.7,16.5 186.7,13.3 183.3,21.7 C179.9,30.1 199.0,59.3 185.3,68.5 C171.6,77.6 111.3,79.7 101.0,76.7 C90.6,73.8 123.8,52.2 123.2,50.9 C122.5,49.7 98.5,64.1 97.2,69.3 C95.9,74.6 100.6,82.2 115.4,82.4 C130.2,82.7 174.5,80.6 186.1,70.8 C197.6,61.1 180.2,31.4 184.7,24.1 C189.2,16.8 207.5,23.4 212.9,27.0 C218.3,30.7 222.7,27.7 216.9,46.0 C211.1,64.3 181.9,131.0 178.2,136.7 C174.5,142.4 209.7,87.5 194.8,80.1 C179.9,72.7 108.0,92.9 88.9,92.3 C69.8,91.6 78.7,84.2 80.3,76.3 C81.8,68.3 90.9,49.1 98.0,44.8 C105.1,40.6 122.4,51.1 122.7,50.5 C123.0,49.9 107.1,35.4 99.8,41.2 C92.5,47.1 76.6,76.3 78.7,85.5 C80.9,94.6 93.9,96.7 113.0,96.2 C132.1,95.7 184.0,76.3 193.5,82.3 C203.1,88.4 172.3,122.7 170.0,132.6 C167.7,142.6 171.1,158.9 179.6,142.0 C188.1,125.1 216.9,51.7 221.3,31.0 Z',
  // 15. Italia (Monza) — Trazado curvo original
  monza: 'M52.6,37.2 C49.6,40.2 50.6,39.1 52.2,45.2 C53.8,51.3 59.7,68.0 62.3,73.7 C65.0,79.4 66.1,72.5 67.9,79.5 C69.8,86.5 71.5,108.0 73.3,115.7 C75.1,123.5 76.5,123.2 78.7,125.9 C81.0,128.5 81.7,130.1 86.7,131.5 C91.8,132.8 103.8,134.8 108.9,134.1 C114.0,133.5 114.0,127.8 117.4,127.6 C120.8,127.4 127.3,130.5 129.3,132.9 C131.3,135.3 129.1,142.1 129.4,142.0 C129.7,141.9 114.9,134.2 131.3,132.3 C147.6,130.4 209.2,131.8 227.4,130.5 C245.6,129.3 237.2,127.2 240.6,124.9 C244.0,122.6 246.9,119.9 247.8,116.8 C248.7,113.7 248.7,108.8 246.2,106.4 C243.7,104.0 236.0,104.4 232.7,102.7 C229.4,101.0 226.5,96.2 226.5,96.3 C226.4,96.4 243.0,101.9 232.3,103.2 C221.7,104.5 177.2,104.6 162.6,104.0 C148.0,103.4 154.2,106.2 144.7,99.3 C135.2,92.5 115.7,74.3 105.7,62.9 C95.7,51.6 90.6,37.2 84.7,31.3 C78.9,25.4 73.1,29.7 70.7,27.5 C68.4,25.2 70.8,18.0 70.7,18.0 C70.7,18.0 73.5,24.3 70.5,27.5 C67.4,30.7 55.6,34.2 52.6,37.2 Z',
  // 16. España (Madring Sur) — Trazado curvo original
  madring: 'M246.6,30.2 C244.6,26.8 240.2,24.0 235.6,23.5 C231.0,22.9 223.8,27.8 219.1,26.9 C214.3,26.0 213.1,18.7 207.1,18.0 C201.1,17.3 188.3,22.6 183.1,22.6 C177.9,22.6 181.5,16.8 176.0,18.1 C170.5,19.4 160.1,29.5 149.9,30.5 C139.7,31.4 125.0,23.1 114.7,24.0 C104.5,24.8 98.9,28.8 88.6,35.5 C78.2,42.3 55.8,47.6 52.5,64.5 C49.1,81.4 64.2,124.1 68.5,137.0 C72.8,150.0 72.9,142.0 78.3,142.0 C83.7,142.0 96.3,138.5 100.8,136.8 C105.2,135.0 104.8,134.5 105.1,131.5 C105.4,128.4 97.1,122.0 102.5,118.5 C108.0,115.0 131.7,115.2 137.9,110.4 C144.1,105.5 136.1,95.3 139.8,89.4 C143.4,83.5 156.6,80.7 159.7,74.8 C162.9,68.9 158.0,58.9 158.7,54.1 C159.4,49.3 159.9,47.8 163.9,46.1 C168.0,44.4 177.4,46.6 183.0,44.0 C188.6,41.5 190.4,29.6 197.6,30.7 C204.8,31.8 219.7,46.9 226.3,50.4 C232.9,53.9 233.8,52.9 237.3,51.8 C240.9,50.7 246.0,47.3 247.5,43.7 C249.1,40.1 248.6,33.6 246.6,30.2 Z',
  // 17. Azerbaiyán (Bakú) — Trazado curvo original
  baku: 'M32.7,41.4 C31.0,50.6 31.1,74.0 42.3,79.7 C53.6,85.4 90.4,75.0 100.3,75.4 C110.1,75.9 101.1,82.2 101.5,82.3 C101.9,82.4 96.5,75.5 102.6,75.9 C108.6,76.4 131.6,82.0 138.0,84.9 C144.5,87.8 140.4,93.0 141.1,93.3 C141.7,93.6 138.7,86.7 141.7,86.8 C144.7,86.9 155.8,91.5 158.9,93.9 C162.1,96.4 160.1,101.3 160.5,101.4 C160.9,101.6 146.6,88.1 161.1,94.9 C175.7,101.6 232.2,134.4 247.8,142.0 C263.4,149.6 251.6,144.4 254.7,140.8 C257.7,137.1 263.9,121.7 265.9,119.9 C267.8,118.2 266.2,132.6 266.4,130.2 C266.6,127.9 279.5,116.3 267.3,105.6 C255.2,94.9 208.7,69.4 193.6,66.2 C178.5,62.9 184.1,84.7 176.7,85.9 C169.4,87.2 155.3,75.0 149.7,73.8 C144.1,72.5 150.7,79.5 143.1,78.6 C135.6,77.8 109.1,73.1 104.2,68.9 C99.3,64.6 112.7,58.5 113.8,53.1 C114.9,47.6 117.1,41.8 110.9,36.0 C104.6,30.2 86.2,19.9 76.3,18.0 C66.5,16.1 59.3,20.7 52.0,24.6 C44.7,28.5 34.3,32.2 32.7,41.4 Z',
  // 18. Singapur (Marina Bay) — Trazado curvo original
  singapore: 'M239.7,26.5 C234.7,22.3 224.1,16.3 219.0,18.0 C213.9,19.7 208.6,31.1 209.2,37.0 C209.8,42.9 220.7,47.8 222.6,53.4 C224.4,59.1 230.3,68.8 220.2,71.0 C210.2,73.1 178.9,70.9 162.2,66.3 C145.5,61.7 129.8,43.1 119.9,43.3 C110.0,43.5 109.4,66.1 102.7,67.3 C96.1,68.6 88.9,45.5 80.1,51.1 C71.4,56.7 51.1,87.3 50.1,101.0 C49.2,114.6 71.3,126.4 74.4,133.1 C77.4,139.9 68.5,141.6 68.6,141.6 C68.7,141.7 71.7,133.3 74.9,133.3 C78.1,133.4 82.8,151.8 87.9,142.0 C93.0,132.2 97.3,82.2 105.3,74.6 C113.2,67.0 120.4,92.1 135.6,96.3 C150.9,100.4 186.0,97.1 196.9,99.3 C207.8,101.6 196.5,107.5 201.1,110.0 C205.7,112.5 220.6,111.5 224.6,114.5 C228.5,117.5 224.8,128.0 224.9,127.9 C225.0,127.8 227.4,116.7 225.1,114.0 C222.8,111.2 208.8,111.8 211.4,111.5 C213.9,111.1 233.9,114.3 240.3,111.8 C246.7,109.3 248.4,107.7 249.9,96.3 C251.3,84.9 250.8,54.9 249.1,43.3 C247.5,31.7 244.8,30.7 239.7,26.5 Z',
  // 19. Estados Unidos (Austin) — Trazado curvo original
  austin: 'M256.6,18.0 C238.1,18.8 153.1,40.3 132.4,42.4 C111.6,44.6 132.0,31.1 131.9,31.1 C131.7,31.1 133.9,39.7 131.7,42.4 C129.5,45.2 118.5,43.2 118.7,47.5 C118.8,51.8 131.6,64.8 132.6,68.3 C133.5,71.7 127.1,70.2 124.2,68.2 C121.2,66.1 117.9,57.6 114.9,55.9 C112.0,54.1 105.9,53.6 106.4,57.4 C106.9,61.2 116.6,73.2 117.9,78.5 C119.2,83.8 118.0,87.1 114.2,89.3 C110.4,91.4 101.4,94.5 95.0,91.2 C88.6,88.0 84.7,70.6 76.1,69.8 C67.5,69.1 36.2,74.7 43.4,86.7 C50.7,98.7 107.6,137.8 119.8,142.0 C132.0,146.2 113.4,119.4 116.6,111.7 C119.7,104.0 131.6,103.6 138.7,95.8 C145.7,88.0 151.7,69.6 159.0,64.8 C166.2,60.0 176.2,68.7 182.3,67.1 C188.5,65.5 192.0,56.3 195.8,55.3 C199.7,54.2 199.9,60.9 205.3,61.0 C210.7,61.0 222.2,59.4 228.5,55.6 C234.7,51.7 239.6,39.8 243.0,37.9 C246.3,36.0 248.7,44.0 248.8,43.9 C248.8,43.8 242.0,41.7 243.3,37.4 C244.6,33.1 275.1,17.2 256.6,18.0 Z',
  // 20. México — Trazado curvo original
  mexico: 'M242.8,58.6 C246.8,42.7 242.7,34.1 236.4,28.4 C230.2,22.8 210.6,26.2 205.3,24.5 C200.1,22.7 205.2,18.0 205.1,18.0 C205.0,18.0 227.0,23.1 204.6,24.4 C182.2,25.6 95.2,22.6 70.7,25.4 C46.1,28.3 58.9,37.9 57.2,41.4 C55.5,44.9 56.5,45.6 60.3,46.2 C64.2,46.8 75.9,42.1 80.3,45.0 C84.6,47.9 74.0,59.1 86.3,63.6 C98.6,68.2 141.6,69.1 154.1,72.4 C166.5,75.6 157.5,81.0 161.0,83.1 C164.6,85.1 172.9,82.2 175.3,84.7 C177.7,87.2 176.0,95.7 175.3,98.1 C174.6,100.4 170.9,98.7 171.0,98.8 C171.1,98.9 174.9,101.2 175.7,98.8 C176.5,96.4 174.3,86.7 175.8,84.5 C177.3,82.3 180.6,83.1 184.9,85.7 C189.3,88.3 198.9,91.2 201.7,100.1 C204.6,109.0 201.1,132.0 201.9,139.0 C202.6,146.0 203.3,143.4 206.3,142.0 C209.3,140.6 218.9,133.9 220.0,130.8 C221.0,127.7 208.9,135.4 212.7,123.4 C216.5,111.4 238.8,74.4 242.8,58.6 Z',
  // 21. Brasil (Interlagos) — Sentido antihorario, S de Senna, Reta Oposta, sector central y Subida dos Boxes
  interlagos: 'M 158 16 L 24 54 Q 16 58 22 66 L 32 74 Q 36 80 30 92 Q 22 112 28 128 Q 34 142 54 148 L 184 184 Q 196 186 198 174 L 198 152 Q 198 142 188 134 L 126 76 Q 118 66 124 50 Q 130 36 146 34 L 162 32 Q 170 32 166 42 L 158 58 Q 156 68 168 68 Q 178 68 192 54 L 210 40 Q 220 36 218 48 L 200 78 Q 192 92 202 104 L 240 136 Q 250 142 256 130 L 260 104 Q 260 80 242 46 Q 234 32 214 26 L 158 16 Z',
  // 22. Las Vegas — Trazado curvo original
  las_vegas: 'M48.8,95.1 C47.4,99.2 36.9,101.5 48.0,108.7 C59.1,115.9 106.0,133.1 115.5,138.0 C125.0,143.0 83.3,137.9 104.8,138.6 C126.3,139.2 219.8,143.6 244.3,142.0 C268.9,140.4 250.8,144.1 252.0,129.1 C253.2,114.1 253.4,67.8 251.4,52.2 C249.4,36.6 245.7,41.2 240.0,35.7 C234.3,30.3 221.7,21.3 217.0,19.7 C212.4,18.0 212.5,23.4 212.1,26.0 C211.7,28.7 215.1,32.9 214.6,35.3 C214.2,37.8 209.3,40.5 209.4,40.6 C209.5,40.6 213.3,35.6 215.1,35.7 C217.0,35.9 220.5,38.5 220.4,41.3 C220.2,44.2 230.0,50.4 214.2,52.7 C198.4,55.0 140.6,58.5 125.6,55.4 C110.5,52.3 125.4,39.4 124.0,33.9 C122.7,28.5 120.3,25.3 117.5,22.6 C114.7,19.9 110.4,17.8 107.2,18.0 C104.0,18.2 101.7,23.4 98.4,23.7 C95.1,24.0 90.5,12.5 87.7,19.8 C84.8,27.0 86.6,56.6 81.3,67.2 C76.0,77.9 61.5,78.9 56.0,83.6 C50.6,88.2 50.1,90.9 48.8,95.1 Z',
  // 23. Catar (Losail) — Recta principal larga a la derecha + secuencia fluida de curvas medias/rápidas
  lusail: 'M242,24 L242,126 L188,128 L168,105 L125,118 L85,102 L105,78 L62,68 L45,45 L95,35 L138,52 L175,28 Z',
  // 24. Abu Dabi (Yas Marina) — Trazado curvo original
  yas_marina: 'M18.0,122.8 C15.5,133.4 24.2,134.3 29.5,136.9 C34.9,139.4 46.1,145.7 50.3,138.3 C54.4,131.0 49.2,102.7 54.4,92.7 C59.6,82.8 76.6,78.1 81.5,78.5 C86.5,78.9 80.8,91.9 84.2,95.1 C87.5,98.3 97.9,104.4 101.7,97.6 C105.4,90.9 101.9,63.2 106.7,54.5 C111.5,45.9 125.0,33.4 130.4,45.6 C135.8,57.9 132.2,114.7 139.3,128.0 C146.3,141.3 163.6,129.7 172.7,125.5 C181.9,121.3 185.4,104.8 194.0,102.8 C202.7,100.8 213.0,112.7 224.6,113.5 C236.1,114.2 255.4,104.1 263.3,107.2 C271.3,110.4 270.6,131.1 272.1,132.4 C273.5,133.7 270.4,119.5 272.1,115.2 C273.7,110.9 305.3,122.2 282.0,106.7 C258.7,91.1 159.6,33.5 132.2,21.7 C104.7,9.8 123.9,34.7 117.5,35.7 C111.1,36.7 96.2,27.7 93.5,27.7 C90.9,27.8 109.8,28.4 101.7,36.0 C93.5,43.6 58.7,58.9 44.8,73.3 C30.9,87.8 20.5,112.2 18.0,122.8 Z',

  // Circuitos rotativos adicionales (F1 recientes + Clásicos + Inéditos)
  imola: 'M 115 165 L 222 168 Q 238 168 245 152 L 262 88 Q 266 72 278 54 C 288 40 282 24 266 26 L 206 28 Q 192 28 192 44 L 196 76 Q 198 92 182 92 L 122 92 L 114 86 L 104 92 L 42 142 C 26 154 24 174 42 176 L 96 162 Q 106 160 115 165 Z',
  mugello: 'M 135 102 L 32 54 C 18 46 20 30 36 34 L 58 38 Q 68 38 74 26 C 80 16 96 18 106 26 L 142 50 Q 152 56 162 46 C 172 38 186 42 196 52 L 224 74 Q 234 84 234 98 C 234 112 248 116 268 122 C 286 128 292 168 274 176 L 214 178 Q 200 178 196 162 L 190 144 Q 186 134 172 134 L 122 134 C 106 134 106 114 124 114 L 164 128 Q 178 132 190 124 L 264 166 C 276 172 282 158 268 148 L 135 102 Z',
  portimao: 'M 195 172 L 42 172 Q 30 172 36 160 L 44 150 Q 48 144 36 138 Q 26 132 32 120 L 44 92 C 50 80 60 82 62 96 L 66 122 Q 68 130 82 130 L 168 130 C 180 130 182 118 170 114 L 134 98 Q 124 94 112 98 L 86 106 Q 74 108 68 94 L 62 74 C 58 62 70 56 84 60 L 138 76 Q 152 80 162 66 L 184 36 C 192 26 210 28 210 44 L 210 92 Q 210 104 224 110 L 246 120 C 258 126 264 114 254 102 L 234 74 C 226 62 238 50 252 58 L 278 108 C 290 132 280 172 252 172 Z',
  istanbul: 'M 108 184 L 138 184 Q 146 184 146 172 L 146 158 Q 148 144 166 140 L 224 138 Q 238 138 240 124 L 242 114 Q 244 108 254 114 Q 268 120 268 106 L 266 94 L 208 48 C 198 40 206 30 220 36 L 268 56 C 286 62 296 38 286 22 C 278 10 258 12 238 14 L 182 20 Q 174 22 178 34 L 140 106 Q 134 116 120 120 L 26 148 Q 16 152 24 160 L 34 164 Q 38 168 30 176 Q 24 184 36 184 Z',
  hockenheim: 'M 118 152 L 74 126 Q 66 120 70 108 L 92 68 Q 96 60 104 68 L 112 76 Q 118 80 132 78 C 184 74 228 54 270 24 C 276 20 280 24 274 32 L 244 64 Q 238 70 226 72 L 198 78 Q 192 80 198 88 L 214 98 Q 220 104 214 114 L 184 140 Q 176 146 164 142 L 126 130 Q 118 128 120 138 L 132 148 L 148 148 L 162 156 L 150 168 Q 144 172 136 166 Z',
  nurburgring: 'M 234 144 L 168 92 Q 162 86 172 86 L 194 94 C 204 98 206 86 200 74 L 192 58 Q 186 52 182 62 L 182 74 L 108 68 Q 98 68 94 80 L 88 92 Q 82 98 76 90 L 24 32 C 16 24 24 16 34 22 L 72 52 Q 80 56 90 50 L 158 62 Q 166 62 170 50 L 174 36 C 178 26 190 28 200 36 L 234 66 L 262 132 L 270 130 L 282 166 C 286 176 276 180 266 172 Z',
  paul_ricard: 'M 162 112 L 106 74 Q 98 70 92 78 Q 84 86 74 78 L 32 44 L 32 34 L 16 32 L 24 16 Q 32 14 38 24 L 44 38 L 174 88 L 182 82 L 190 90 L 274 128 C 284 134 286 146 286 162 C 286 178 264 182 260 168 C 258 158 274 152 272 142 C 270 134 256 146 242 146 C 228 146 218 132 212 134 Q 204 138 204 148 Z',
  sochi: 'M 254 62 L 260 30 Q 262 24 270 28 L 278 34 Q 282 38 276 46 L 238 94 L 150 114 L 144 102 C 122 84 94 92 92 118 Q 92 132 100 138 L 52 162 Q 44 164 40 154 L 34 134 L 38 118 L 80 110 L 84 98 L 72 72 Q 70 66 78 64 C 118 54 148 74 182 84 L 210 78 L 216 90 L 232 84 L 238 72 L 234 64 Z',
  yeongam: 'M 194 158 L 266 182 Q 272 184 272 174 L 272 166 L 114 54 Q 108 48 118 48 L 242 44 Q 248 42 244 36 L 222 32 Q 218 28 226 22 Q 232 18 220 18 C 192 18 172 24 156 32 Q 148 34 140 26 Q 130 18 118 24 L 84 44 Q 78 48 82 56 L 88 68 L 42 72 Q 34 74 34 86 L 34 94 Q 36 100 46 100 Q 56 100 56 112 L 56 126 L 90 142 L 88 162 L 110 162 C 118 142 144 138 156 150 Z',
  sepang: 'M 158 92 L 108 166 C 102 174 114 176 118 166 Q 122 154 110 156 L 66 142 Q 58 138 60 126 L 66 78 Q 68 70 78 72 L 128 84 Q 136 86 142 74 C 148 62 138 48 148 40 L 206 28 Q 214 26 220 34 L 226 42 L 194 98 Q 190 106 202 100 C 222 92 244 104 252 122 Q 254 128 244 132 L 194 146 Q 188 150 188 160 C 186 172 154 176 154 164 L 196 52 C 198 44 184 44 180 54 Z',
  fuji: 'M 142 92 L 264 22 Q 270 18 270 28 L 270 38 L 232 76 Q 228 82 234 90 C 246 104 242 118 222 118 Q 210 118 204 110 L 188 98 Q 182 94 178 102 L 178 128 Q 178 138 170 148 L 122 178 Q 116 182 116 174 L 116 168 L 100 168 L 82 156 Q 78 152 84 148 L 98 138 Q 102 134 96 130 Q 90 126 84 132 L 54 144 Q 46 148 54 140 Z',
  buddh: 'M 185 134 L 240 128 Q 244 128 244 134 L 244 148 Q 246 162 264 170 L 280 176 Q 284 182 276 182 L 62 188 Q 54 188 60 180 L 120 116 Q 126 108 118 96 L 112 88 Q 108 84 100 86 L 78 78 Q 74 74 72 64 Q 68 56 54 52 C 24 46 14 34 24 22 C 34 12 52 16 58 28 L 84 64 Q 90 68 98 64 L 108 58 L 150 74 Q 156 78 152 88 L 114 130 Q 110 138 120 140 Z',
  kyalami: 'M 236 134 L 294 80 Q 298 74 298 64 L 298 26 Q 296 18 286 12 L 276 6 Q 270 4 266 12 L 208 90 Q 198 100 184 100 Q 170 100 162 88 L 136 54 Q 130 48 124 56 L 92 98 Q 88 106 92 116 L 96 128 Q 96 138 84 148 L 62 158 L 14 172 Q 4 176 10 184 Q 18 192 32 186 L 94 162 Q 106 156 108 142 L 114 96 Q 116 88 124 94 L 170 126 Q 174 130 168 136 L 176 184 Q 178 190 184 184 Z',
  estoril: 'M 102 181 L 270 184 C 296 184 304 148 292 120 C 284 100 268 94 252 96 Q 244 96 244 82 L 240 48 Q 236 32 216 24 Q 208 20 208 30 L 208 40 Q 206 46 198 40 L 180 28 Q 174 26 168 32 L 144 52 Q 138 60 142 74 Q 144 84 156 86 L 228 116 C 246 124 246 166 228 164 L 112 118 L 48 138 C 36 138 36 112 48 108 L 82 96 Q 88 92 86 80 Q 84 70 74 72 L 32 78 Q 26 80 24 88 L 6 168 Q 4 178 14 180 Z',
  indianapolis: 'M 184 186 L 62 186 Q 54 186 54 176 L 54 164 Q 54 158 44 158 L 24 158 Q 18 156 14 146 L 8 122 Q 6 112 18 108 L 46 108 Q 52 108 56 116 L 72 146 Q 80 154 88 142 Q 92 132 84 116 Q 80 102 94 98 L 200 96 Q 206 96 206 88 L 204 66 Q 206 60 212 66 L 218 74 Q 224 76 224 68 L 220 20 Q 220 12 232 10 C 266 10 292 22 296 64 L 298 134 C 298 168 278 184 248 186 Z',
  jerez: 'M 146 58 L 122 18 Q 120 12 130 12 L 178 12 Q 186 12 182 20 L 166 28 Q 160 32 162 42 L 166 66 Q 168 76 182 78 L 266 92 C 280 94 280 112 266 118 L 144 186 Q 134 192 132 182 L 162 128 L 96 86 Q 86 82 78 90 Q 70 98 60 92 L 32 136 Q 28 142 36 146 L 52 152 Q 60 154 64 146 L 86 104 Q 92 96 102 104 L 176 142 Q 184 146 180 136 Z',
  magny_cours: 'M 162 148 L 114 134 Q 100 132 88 140 L 54 166 C 32 184 4 176 4 150 C 4 130 22 106 46 84 C 82 50 116 36 168 24 L 240 6 Q 248 4 244 12 L 106 88 Q 98 92 90 88 Q 82 84 74 92 L 40 128 Q 34 136 44 142 Q 54 146 60 134 L 68 120 Q 74 114 86 112 L 198 56 Q 206 54 214 58 Q 222 62 230 56 L 270 18 Q 278 14 280 26 C 282 54 256 96 256 132 L 266 184 Q 266 190 256 188 L 238 184 Q 232 182 234 172 Z',
  le_mans_bugatti: 'M 260 94 L 156 168 Q 142 176 128 168 L 102 150 Q 96 146 90 152 Q 84 158 76 152 L 22 130 C 8 122 8 98 26 96 Q 42 96 62 104 L 92 114 Q 102 116 100 100 Q 98 84 82 80 L 12 64 Q 4 62 4 52 Q 4 42 16 42 L 152 60 Q 160 60 164 50 Q 168 42 178 40 L 230 22 Q 242 20 242 34 L 240 54 Q 242 66 256 66 L 282 58 Q 290 58 292 68 Q 294 76 284 82 Z',
  aragon: 'M 236 122 L 278 156 Q 284 164 276 172 Q 268 178 258 174 L 52 110 C 30 100 16 80 12 56 L 10 20 Q 10 8 24 8 L 48 16 Q 54 20 46 24 Q 40 28 42 36 L 52 80 Q 54 88 64 82 L 82 62 Q 86 54 88 42 Q 90 32 98 36 L 112 46 Q 116 50 118 58 L 122 90 Q 124 96 132 98 L 160 106 Q 168 106 174 98 L 186 84 Q 190 80 196 86 Z',
  buriram: 'M 17 156 L 58 20 Q 62 12 72 16 L 196 50 L 290 82 C 298 86 298 104 288 104 L 102 68 Q 92 68 84 78 L 46 132 C 38 144 48 160 64 160 Q 76 160 82 148 L 100 112 Q 104 104 116 106 L 178 116 Q 186 118 188 128 L 192 178 C 192 190 176 192 168 182 L 154 168 Q 146 162 136 170 L 122 182 Q 114 188 102 188 L 12 194 Q 4 194 8 184 Z',
  kuwait: 'M 54 114 L 94 168 Q 100 174 112 174 L 282 176 Q 292 176 288 164 L 274 128 Q 270 122 264 118 L 262 94 C 258 72 224 70 222 94 C 220 112 234 118 244 120 Q 252 122 250 134 Q 248 144 236 146 L 222 148 Q 214 148 206 142 Q 198 138 190 144 Q 180 150 170 144 L 154 128 Q 148 124 138 124 L 100 124 Q 92 124 86 116 L 82 106 L 82 68 Q 82 60 90 52 L 98 44 Q 104 40 112 46 L 126 58 L 136 76 Q 144 86 156 82 Q 164 78 162 64 L 156 22 Q 154 10 140 12 L 20 36 Q 10 38 16 48 Z',
  dubai: 'M 162 174 L 36 166 Q 26 164 26 152 L 32 130 L 26 92 Q 26 74 42 62 L 68 54 L 82 36 Q 94 28 106 38 Q 114 48 110 62 Q 108 68 96 68 L 64 72 Q 50 76 52 94 Q 54 110 72 106 L 230 34 Q 242 30 238 44 L 226 66 Q 224 76 236 86 L 272 110 Q 280 118 270 124 Q 258 128 242 122 L 184 94 Q 174 92 162 96 L 140 106 Q 134 112 140 122 Q 146 130 156 122 L 166 112 Q 174 110 182 120 L 210 160 Q 216 172 202 176 Z',
  donington: 'M 84 146 L 20 174 Q 8 176 8 160 L 14 126 Q 20 112 38 104 L 60 92 L 88 56 Q 96 48 108 52 L 140 62 Q 150 62 162 56 L 188 40 L 204 14 Q 212 6 224 12 L 274 40 Q 284 48 278 64 Q 272 74 256 82 L 158 132 Q 154 136 162 144 L 82 192 Q 72 194 74 184 L 128 134 Q 136 130 136 140 L 126 146 Q 116 142 104 140 Z',
  motegi: 'M 126 174 L 94 174 Q 88 174 88 164 Q 88 156 98 154 L 160 146 Q 168 144 166 134 Q 164 124 152 126 L 94 146 Q 84 148 88 136 L 100 106 Q 104 100 114 100 L 142 98 Q 148 96 148 86 Q 148 76 160 76 L 182 92 Q 190 94 188 84 L 178 30 Q 178 22 186 24 Q 192 26 194 34 L 212 140 Q 214 148 204 148 L 186 148 L 174 160 Q 178 174 166 174 Z',
  okayama: 'M 174 148 L 140 150 Q 132 150 134 138 L 148 106 Q 150 96 138 90 L 114 78 Q 104 76 96 80 Q 86 82 78 76 L 62 72 Q 54 66 60 54 Q 66 48 80 50 L 184 90 Q 192 94 188 102 Q 184 106 174 100 Q 164 96 162 106 L 162 122 Q 162 128 172 128 L 208 126 Q 216 124 214 116 L 202 108 Q 196 102 204 98 L 230 102 Q 236 104 238 114 L 242 134 Q 244 144 232 144 Z',
  termas_rio_hondo: 'M 66 120 L 40 72 Q 36 62 48 58 Q 58 56 64 68 L 80 102 Q 86 110 92 102 L 96 76 Q 100 62 124 58 L 252 58 Q 262 58 262 66 Q 262 74 250 76 L 218 86 Q 210 92 208 108 L 204 160 Q 202 168 190 166 Q 182 164 180 150 L 178 110 Q 178 100 166 100 L 154 98 L 136 86 Q 124 84 114 94 Q 108 104 108 122 L 106 148 L 94 174 Q 88 180 84 172 Q 84 162 88 154 L 80 142 Z',
  adelaide: 'M 232 148 L 188 114 Q 184 112 178 116 L 166 110 Q 156 108 144 116 L 96 142 Q 90 144 86 134 L 76 114 Q 72 110 64 114 L 48 122 Q 42 122 38 112 L 30 92 Q 28 84 38 80 L 162 22 Q 170 20 180 24 L 248 52 Q 254 56 248 62 L 222 72 Q 214 78 214 90 Q 214 98 224 108 L 234 116 L 268 132 Q 274 136 278 146 L 286 170 Q 288 178 278 176 Z'
};

const circuitTracks = {
  1: circuitTracksById.albert_park,
  2: circuitTracksById.shanghai,
  3: circuitTracksById.suzuka,
  4: circuitTracksById.miami,
  5: circuitTracksById.montreal,
  6: circuitTracksById.monaco,
  7: circuitTracksById.barcelona,
  8: circuitTracksById.red_bull_ring,
  9: circuitTracksById.silverstone,
  10: circuitTracksById.spa,
  11: circuitTracksById.hungaroring,
  12: circuitTracksById.zandvoort,
  13: circuitTracksById.monza,
  14: circuitTracksById.madring,
  15: circuitTracksById.baku,
  16: circuitTracksById.sakhir,
  17: circuitTracksById.singapore,
  18: circuitTracksById.austin,
  19: circuitTracksById.mexico,
  20: circuitTracksById.interlagos,
  21: circuitTracksById.las_vegas,
  22: circuitTracksById.lusail,
  23: circuitTracksById.yas_marina
};

// ============================================================================
// SISTEMA DE CALENDARIO ROTATIVO DINÁMICO (14 FIJOS + 9 ROTATIVOS = 23 GPs)
// ============================================================================
const ALL_CIRCUITS = [
  // --- 14 CIRCUITOS FIJOS ---
  { id: 'albert_park',     country: 'Melbourne',        nation: 'AUS', circuit: 'Victoria Park',                      laps: 58, rain: 0.25, temp: 22, fixed: true,  regionOrder: 1,  baseLapTime: 78.5 },
  { id: 'suzuka',          country: 'Mie',              nation: 'JPN', circuit: 'Circuito de Ise Bay',                laps: 53, rain: 0.45, temp: 16, fixed: true,  regionOrder: 3,  baseLapTime: 89.5 },
  { id: 'montreal',        country: 'Montreal',         nation: 'CAN', circuit: 'Île Saint-Laurent Circuit',          laps: 70, rain: 0.40, temp: 22, fixed: true,  regionOrder: 7,  baseLapTime: 72.8 },
  { id: 'monaco',          country: 'Montecarlo',       nation: 'MCO', circuit: 'Circuito del Principado',            laps: 78, rain: 0.30, temp: 24, fixed: true,  regionOrder: 8,  baseLapTime: 70.5 },
  { id: 'barcelona',       country: 'Cataluña',         nation: 'ESP', circuit: 'Autódromo del Vallès',               laps: 66, rain: 0.15, temp: 27, fixed: true,  regionOrder: 9,  baseLapTime: 73.5 },
  { id: 'red_bull_ring',   country: 'Estiria',          nation: 'AUT', circuit: 'Alpenring (Estiria)',                laps: 71, rain: 0.35, temp: 24, fixed: true,  regionOrder: 10, baseLapTime: 65.2 },
  { id: 'silverstone',     country: 'Inglaterra',       nation: 'GBR', circuit: 'Towcester Grand Prix Circuit',       laps: 52, rain: 0.30, temp: 21, fixed: true,  regionOrder: 11, baseLapTime: 86.8 },
  { id: 'spa',             country: 'Ardenas',          nation: 'BEL', circuit: 'Circuito de las Ardenas',            laps: 44, rain: 0.45, temp: 20, fixed: true,  regionOrder: 12, baseLapTime: 103.5 },
  { id: 'hungaroring',     country: 'Budapest',         nation: 'HUN', circuit: 'Danube Valley Ring',                 laps: 70, rain: 0.25, temp: 28, fixed: true,  regionOrder: 13, baseLapTime: 76.8 },
  { id: 'zandvoort',       country: 'Holanda',          nation: 'NED', circuit: 'North Sea Dunes Circuit',            laps: 72, rain: 0.35, temp: 21, fixed: true,  regionOrder: 14, baseLapTime: 70.8 },
  { id: 'monza',           country: 'Lombardía',        nation: 'ITA', circuit: 'Parco Reale di Brianza',             laps: 53, rain: 0.20, temp: 26, fixed: true,  regionOrder: 15, baseLapTime: 79.2 },
  { id: 'madring',         country: 'Madrid',           nation: 'ESP', circuit: 'Madrid Urban Ring',                  laps: 57, rain: 0.10, temp: 28, fixed: true,  regionOrder: 16, baseLapTime: 84.6 },
  { id: 'interlagos',      country: 'São Paulo',        nation: 'BRA', circuit: 'Autódromo dos Lagos',                laps: 71, rain: 0.50, temp: 24, fixed: true,  regionOrder: 21, baseLapTime: 70.2 },
  { id: 'yas_marina',      country: 'Abu Dabi',         nation: 'UAE', circuit: 'Crescent Island Circuit',            laps: 58, rain: 0.01, temp: 28, fixed: true,  regionOrder: 24, baseLapTime: 83.4 },

  // --- BOLSA ROTATIVA (CIRCUITOS PARA PLAZAS ROTATIVAS) ---
  // 10 circuitos rotativos actuales / ciclo reciente
  { id: 'shanghai',        country: 'Shanghái',         nation: 'CHN', circuit: 'Autódromo del Dragón',               laps: 56, rain: 0.35, temp: 18, fixed: false, regionOrder: 2,  baseLapTime: 93.5 },
  { id: 'sakhir',          country: 'Manama',           nation: 'BHR', circuit: 'Desert Pearl Circuit',               laps: 57, rain: 0.01, temp: 32, fixed: false, regionOrder: 4,  baseLapTime: 89.4 },
  { id: 'jeddah',          country: 'Yeda',             nation: 'KSA', circuit: 'Red Sea Corniche Circuit',           laps: 50, rain: 0.02, temp: 27, fixed: false, regionOrder: 5,  baseLapTime: 87.8 },
  { id: 'miami',           country: 'Florida',          nation: 'USA', circuit: 'Miami Bay Autodrome',                laps: 57, rain: 0.35, temp: 30, fixed: false, regionOrder: 6,  baseLapTime: 88.2 },
  { id: 'baku',            country: 'Bakú',             nation: 'AZE', circuit: 'Caspian Boulevard Circuit',          laps: 51, rain: 0.05, temp: 25, fixed: false, regionOrder: 17, baseLapTime: 101.8 },
  { id: 'singapore',       country: 'Singapur',         nation: 'SGP', circuit: 'Harbour Bay Street Circuit',         laps: 62, rain: 0.55, temp: 30, fixed: false, regionOrder: 18, baseLapTime: 92.5 },
  { id: 'austin',          country: 'Texas',            nation: 'USA', circuit: 'Lone Star Hills Circuit',            laps: 56, rain: 0.25, temp: 24, fixed: false, regionOrder: 19, baseLapTime: 93.8 },
  { id: 'mexico',          country: 'Ciudad de México', nation: 'MEX', circuit: 'Autódromo del Valle de México',      laps: 71, rain: 0.30, temp: 23, fixed: false, regionOrder: 20, baseLapTime: 76.5 },
  { id: 'las_vegas',       country: 'Nevada',           nation: 'USA', circuit: 'Mojave Neon Strip',                  laps: 50, rain: 0.05, temp: 14, fixed: false, regionOrder: 22, baseLapTime: 92.4 },
  { id: 'lusail',          country: 'Doha',             nation: 'QAT', circuit: 'Al-Shahaniya International',         laps: 57, rain: 0.01, temp: 26, fixed: false, regionOrder: 23, baseLapTime: 81.8 },

  // 8 circuitos recientes que salieron del calendario
  { id: 'imola',           country: 'Emilia-Romaña',    nation: 'ITA', circuit: 'Autódromo del Santerno',             laps: 63, rain: 0.30, temp: 22, fixed: false, regionOrder: 9,  baseLapTime: 75.2 },
  { id: 'mugello',         country: 'Toscana',          nation: 'ITA', circuit: 'Circuito del Valle Tosco',           laps: 59, rain: 0.20, temp: 25, fixed: false, regionOrder: 14, baseLapTime: 76.5 },
  { id: 'portimao',        country: 'Algarve',          nation: 'POR', circuit: 'Autódromo da Serra do Sul',          laps: 66, rain: 0.15, temp: 24, fixed: false, regionOrder: 10, baseLapTime: 77.8 },
  { id: 'istanbul',        country: 'Estambul',         nation: 'TUR', circuit: 'Bosphorus Ridge Park',               laps: 58, rain: 0.25, temp: 21, fixed: false, regionOrder: 17, baseLapTime: 83.4 },
  { id: 'hockenheim',      country: 'Baden',            nation: 'GER', circuit: 'Rheinwald Motodrom',                 laps: 67, rain: 0.35, temp: 24, fixed: false, regionOrder: 11, baseLapTime: 72.4 },
  { id: 'nurburgring',     country: 'Eifel',            nation: 'GER', circuit: 'Eifelring Grand Prix',               laps: 60, rain: 0.45, temp: 17, fixed: false, regionOrder: 12, baseLapTime: 86.5 },
  { id: 'paul_ricard',     country: 'Provenza',         nation: 'FRA', circuit: 'Plateau du Castellet',               laps: 53, rain: 0.10, temp: 27, fixed: false, regionOrder: 11, baseLapTime: 90.8 },
  { id: 'sochi',           country: 'Sochi',            nation: 'RUS', circuit: 'Black Sea Olympic Park',             laps: 53, rain: 0.20, temp: 21, fixed: false, regionOrder: 17, baseLapTime: 92.6 },

  // 9 clásicos Grado 1
  { id: 'yeongam',         country: 'Corea',            nation: 'KOR', circuit: 'Jeollanam Harbour Circuit',          laps: 55, rain: 0.30, temp: 21, fixed: false, regionOrder: 18, baseLapTime: 96.2 },
  { id: 'sepang',          country: 'Malasia',          nation: 'MAS', circuit: 'Kuala South International',          laps: 56, rain: 0.65, temp: 33, fixed: false, regionOrder: 3,  baseLapTime: 91.2 },
  { id: 'fuji',            country: 'Shizuoka',         nation: 'JPN', circuit: 'Oyama Mountain Ring',                laps: 67, rain: 0.45, temp: 19, fixed: false, regionOrder: 18, baseLapTime: 78.4 },
  { id: 'buddh',           country: 'Nueva Delhi',      nation: 'IND', circuit: 'Yamuna Grand Prix Circuit',          laps: 60, rain: 0.05, temp: 29, fixed: false, regionOrder: 19, baseLapTime: 84.8 },
  { id: 'kyalami',         country: 'Johannesburgo',    nation: 'RSA', circuit: 'Highveld Grand Prix Ring',           laps: 72, rain: 0.15, temp: 25, fixed: false, regionOrder: 4,  baseLapTime: 71.4 },
  { id: 'estoril',         country: 'Lisboa',           nation: 'POR', circuit: 'Circuito da Costa Atlântica',        laps: 71, rain: 0.20, temp: 22, fixed: false, regionOrder: 9,  baseLapTime: 74.6 },
  { id: 'indianapolis',    country: 'Indiana',          nation: 'USA', circuit: 'Midwest Brickyard Road',             laps: 73, rain: 0.20, temp: 24, fixed: false, regionOrder: 19, baseLapTime: 72.2 },
  { id: 'jerez',           country: 'Andalucía',        nation: 'ESP', circuit: 'Circuito de la Campiña Sur',         laps: 69, rain: 0.10, temp: 26, fixed: false, regionOrder: 15, baseLapTime: 75.9 },
  { id: 'magny_cours',     country: 'Borgoña',          nation: 'FRA', circuit: 'Circuito de Nivernais',              laps: 70, rain: 0.25, temp: 23, fixed: false, regionOrder: 11, baseLapTime: 74.8 },

  // 5 trazados Grado 1 que NUNCA han estado en la categoría reina (bonus x2.5)
  { id: 'le_mans_bugatti', country: 'Sarthe',           nation: 'FRA', circuit: 'Circuito de la Sarthe Norte',        laps: 68, rain: 0.35, temp: 21, fixed: false, regionOrder: 10, neverInF1: true, baseLapTime: 76.4 },
  { id: 'aragon',          country: 'Aragón',           nation: 'ESP', circuit: 'Circuito del Bajo Ebro',             laps: 58, rain: 0.10, temp: 25, fixed: false, regionOrder: 15, neverInF1: true, baseLapTime: 88.2 },
  { id: 'buriram',         country: 'Tailandia',        nation: 'THA', circuit: 'Isan Thunder Circuit',               laps: 67, rain: 0.45, temp: 32, fixed: false, regionOrder: 3,  neverInF1: true, baseLapTime: 77.5 },
  { id: 'kuwait',          country: 'Kuwait',           nation: 'KUW', circuit: 'Gulf Desert Speedway',               laps: 55, rain: 0.01, temp: 33, fixed: false, regionOrder: 23, neverInF1: true, baseLapTime: 85.6 },
  { id: 'dubai',           country: 'Dubái',            nation: 'UAE', circuit: 'Emirates Dunes Autodrome',           laps: 57, rain: 0.01, temp: 31, fixed: false, regionOrder: 23, neverInF1: true, baseLapTime: 86.4 },
  { id: 'donington',       country: 'Midlands',         nation: 'GBR', circuit: 'East Midlands Park',                 laps: 76, lengthKm: 4.020, rain: 0.35, temp: 19, fixed: false, regionOrder: 11, baseLapTime: 68.5 },
  { id: 'motegi',          country: 'Tochigi',          nation: 'JPN', circuit: 'Kanto Twin Oval Road',               laps: 64, lengthKm: 4.801, rain: 0.30, temp: 21, fixed: false, regionOrder: 18, neverInF1: true, baseLapTime: 78.2 },
  { id: 'okayama',         country: 'Okayama',          nation: 'JPN', circuit: 'Mimasaka Valley Circuit',            laps: 82, lengthKm: 3.703, rain: 0.30, temp: 22, fixed: false, regionOrder: 18, baseLapTime: 67.4 },
  { id: 'termas_rio_hondo', country: 'Argentina',       nation: 'ARG', circuit: 'Autódromo del Río Dulce',            laps: 64, lengthKm: 4.806, rain: 0.20, temp: 26, fixed: false, regionOrder: 21, neverInF1: true, baseLapTime: 79.4 },
  { id: 'adelaide',        country: 'Adelaida',         nation: 'AUS', circuit: 'Torrens River Street',               laps: 81, lengthKm: 3.780, rain: 0.15, temp: 24, fixed: false, regionOrder: 1,  baseLapTime: 70.6 }
];

const LEGACY_CIRCUIT_ALIASES = {
  'albert park (melbourne)': 'albert_park',
  'circuito de suzuka': 'suzuka',
  'circuito gilles villeneuve (montreal)': 'montreal',
  'circuito de monaco': 'monaco',
  'circuito de barcelona-cataluna': 'barcelona',
  'red bull ring (spielberg)': 'red_bull_ring',
  'circuito de silverstone': 'silverstone',
  'circuito de spa-francorchamps': 'spa',
  'hungaroring (mogyorod)': 'hungaroring',
  'circuito de zandvoort': 'zandvoort',
  'autodromo nazionale de monza': 'monza',
  'madring sur (madrid)': 'madring',
  'interlagos (sao paulo)': 'interlagos',
  'yas marina circuit': 'yas_marina',
  'circuito internacional de shanghai': 'shanghai',
  'circuito internacional de barein (sakhir)': 'sakhir',
  'jeddah corniche circuit': 'jeddah',
  'autodromo internacional de miami': 'miami',
  'circuito urbano de baku': 'baku',
  'circuito urbano marina bay': 'singapore',
  'circuito de las americas (austin)': 'austin',
  'autodromo hermanos rodriguez': 'mexico',
  'las vegas strip circuit': 'las_vegas',
  'circuito internacional de losail': 'lusail',
  'autodromo enzo e dino ferrari (imola)': 'imola',
  'autodromo internazionale del mugello': 'mugello',
  'autodromo internacional do algarve (portimao)': 'portimao',
  'intercity istanbul park': 'istanbul',
  'hockenheimring': 'hockenheim',
  'nurburgring gp-strecke': 'nurburgring',
  'circuit paul ricard (le castellet)': 'paul_ricard',
  'sochi autodrom': 'sochi',
  'korea international circuit (yeongam)': 'yeongam',
  'sepang international circuit': 'sepang',
  'fuji speedway': 'fuji',
  'buddh international circuit': 'buddh',
  'kyalami grand prix circuit': 'kyalami',
  'autodromo do estoril': 'estoril',
  'indianapolis motor speedway (road course)': 'indianapolis',
  'circuito de jerez-angel nieto': 'jerez',
  'circuit de nevers magny-cours': 'magny_cours',
  'circuit bugatti (le mans)': 'le_mans_bugatti',
  'motorland aragon (alcaniz)': 'aragon',
  'chang international circuit (buriram)': 'buriram',
  'kuwait motor town': 'kuwait',
  'dubai autodrome': 'dubai',
  'donington park': 'donington',
  'twin ring motegi': 'motegi',
  'okayama international circuit': 'okayama',
  'circuito de termas de rio hondo': 'termas_rio_hondo',
  'adelaide street circuit': 'adelaide',
  'australia': 'albert_park',
  'austria': 'red_bull_ring',
  'gran bretana': 'silverstone',
  'belgica': 'spa',
  'hungria': 'hungaroring',
  'paises bajos': 'zandvoort',
  'barcelona-cataluna': 'barcelona',
  'barein': 'sakhir',
  'bahrein': 'sakhir',
  'arabia saudi': 'jeddah',
  'arabia saudita': 'jeddah',
  'estados unidos': 'austin',
  'catar': 'lusail',
  'qatar': 'lusail',
  'las vegas': 'las_vegas',
  'miami': 'miami',
  'mexico': 'mexico',
  'brasil': 'interlagos',
  'japon': 'suzuka',
  'canada': 'montreal',
  'monaco': 'monaco',
  'italia': 'monza',
  'espana': 'madring',
  'china': 'shanghai',
  'azerbaiyan': 'baku',
  'alemania': 'hockenheim',
  'francia': 'paul_ricard',
  'rusia': 'sochi',
  'corea del sur': 'yeongam',
  'india': 'buddh',
  'sudafrica': 'kyalami',
  'reino unido': 'donington',
  'emiratos arabes': 'dubai',
  'portugal': 'portimao',
  'turquia': 'istanbul'
};

const DEFAULT_CUSTOM_CIRCUIT_SVG = 'M46,90 C66,44 118,30 176,38 C226,46 260,72 248,104 C236,132 184,136 142,120 C104,106 62,126 44,108 Z';

const CIRCUIT_TRAITS_BY_ID = {
  albert_park: { tyreWear: 0.96, overtake: 0.6 },
  shanghai: { tyreWear: 1.08, overtake: 1.4 },
  suzuka: { tyreWear: 1.14, overtake: -0.6 },
  sakhir: { tyreWear: 1.15, overtake: 1.8 },
  jeddah: { tyreWear: 0.92, overtake: 1.0 },
  miami: { tyreWear: 1.02, overtake: 1.0 },
  montreal: { tyreWear: 0.94, overtake: 1.4 },
  monaco: { tyreWear: 0.80, overtake: -3.5 },
  barcelona: { tyreWear: 1.16, overtake: -0.5 },
  red_bull_ring: { tyreWear: 0.98, overtake: 1.5 },
  silverstone: { tyreWear: 1.15, overtake: 0.8 },
  spa: { tyreWear: 1.10, overtake: 1.8 },
  hungaroring: { tyreWear: 1.04, overtake: -2.0 },
  zandvoort: { tyreWear: 1.12, overtake: -1.8 },
  monza: { tyreWear: 0.88, overtake: 2.0 },
  madring: { tyreWear: 1.00, overtake: 0.7 },
  baku: { tyreWear: 0.92, overtake: 1.9 },
  singapore: { tyreWear: 1.02, overtake: -2.2 },
  austin: { tyreWear: 1.10, overtake: 1.3 },
  mexico: { tyreWear: 0.90, overtake: 0.8 },
  interlagos: { tyreWear: 1.04, overtake: 1.8 },
  las_vegas: { tyreWear: 0.90, overtake: 1.9 },
  lusail: { tyreWear: 1.18, overtake: 0.4 },
  yas_marina: { tyreWear: 0.96, overtake: 0.6 },
  imola: { tyreWear: 0.98, overtake: -1.2 },
  mugello: { tyreWear: 1.14, overtake: -0.8 },
  portimao: { tyreWear: 1.04, overtake: 0.8 },
  istanbul: { tyreWear: 1.12, overtake: 1.2 },
  hockenheim: { tyreWear: 0.98, overtake: 1.4 },
  nurburgring: { tyreWear: 1.02, overtake: 0.2 },
  paul_ricard: { tyreWear: 1.04, overtake: 0.8 },
  sochi: { tyreWear: 0.90, overtake: 0.2 },
  yeongam: { tyreWear: 1.06, overtake: 0.5 },
  sepang: { tyreWear: 1.14, overtake: 1.5 },
  fuji: { tyreWear: 1.02, overtake: 1.1 },
  buddh: { tyreWear: 1.08, overtake: 1.0 },
  kyalami: { tyreWear: 1.06, overtake: 0.4 },
  estoril: { tyreWear: 1.04, overtake: 0.2 },
  indianapolis: { tyreWear: 1.00, overtake: 1.1 },
  jerez: { tyreWear: 1.06, overtake: -0.9 },
  magny_cours: { tyreWear: 1.00, overtake: -0.4 },
  le_mans_bugatti: { tyreWear: 0.98, overtake: 0.4 },
  aragon: { tyreWear: 1.06, overtake: 0.9 },
  buriram: { tyreWear: 1.04, overtake: 1.1 },
  kuwait: { tyreWear: 1.08, overtake: 0.7 },
  dubai: { tyreWear: 1.02, overtake: 0.8 },
  donington: { tyreWear: 1.04, overtake: 0.3 },
  motegi: { tyreWear: 1.06, overtake: 0.4 },
  okayama: { tyreWear: 1.02, overtake: -0.4 },
  termas_rio_hondo: { tyreWear: 1.05, overtake: 0.9 },
  adelaide: { tyreWear: 0.96, overtake: 0.7 }
};

const circuitMetaById = Object.fromEntries(ALL_CIRCUITS.map((c) => [c.id, {
  ...c,
  svgPath: circuitTracksById[c.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
  tyreWear: CIRCUIT_TRAITS_BY_ID[c.id]?.tyreWear ?? 1.0,
  overtake: CIRCUIT_TRAITS_BY_ID[c.id]?.overtake ?? 0
}]));
const circuitLapTimesById = Object.fromEntries(ALL_CIRCUITS.map((c) => [c.id, c.baseLapTime]));
const customCircuitRegistry = {};

function slugifyCircuitId(rawId, fallbackName = '') {
  const src = String(rawId || fallbackName || 'custom_circuit')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return src || 'custom_circuit';
}

function normalizeMasterCircuitEntry(raw, fallbackIdx = 0, sourceTag = '') {
  if (!raw) return null;
  let id = '';
  let country = '';
  let circuit = '';
  let laps = 57;
  let rain = 0.15;
  let temp = 24;
  let fixed = false;
  let baseLapTime = 85.0;
  let svgPath = '';
  let flag = '';
  let tyreWear = 1.0;
  let overtake = 0;
  let neverInF1 = false;
  let isCustom = Boolean(sourceTag === 'custom');

  if (Array.isArray(raw)) {
    country = String(raw[1] || '').trim();
    circuit = String(raw[2] || '').trim();
    laps = safeNum(raw[3], 57);
    rain = Number.isFinite(Number(raw[4])) ? Number(raw[4]) : 0.15;
    temp = safeNum(raw[5], 24);
    const metaGuess = (typeof raw[6] === 'string' && circuitMetaById[raw[6]]) || resolveCircuitMeta(country, circuit);
    id = (typeof raw[6] === 'string' && raw[6].trim()) ? raw[6].trim() : (metaGuess?.id || slugifyCircuitId('', circuit || country || `custom_${fallbackIdx + 1}`));
    fixed = typeof raw[7] === 'boolean' ? raw[7] : Boolean(metaGuess?.fixed);
    const candLap = Number(raw[8]);
    const legLap = typeof raw[6] === 'number' ? Number(raw[6]) : NaN;
    baseLapTime = (Number.isFinite(candLap) && candLap > 30) ? candLap : ((Number.isFinite(legLap) && legLap > 30) ? legLap : (metaGuess?.baseLapTime || 85.0));
    svgPath = typeof raw[9] === 'string' && raw[9].trim() ? raw[9].trim() : (metaGuess?.svgPath || '');
    flag = typeof raw[10] === 'string' ? raw[10].trim() : '';
  } else if (typeof raw === 'object') {
    circuit = String(raw.circuit || raw.name || raw.trackName || raw.title || '').trim();
    country = String(raw.country || raw.pais || raw.gp || raw.location || circuit || '').trim();
    const metaGuess = (typeof raw.id === 'string' && circuitMetaById[raw.id]) || resolveCircuitMeta(country, circuit);
    id = String(raw.id || metaGuess?.id || slugifyCircuitId('', circuit || country || `custom_${fallbackIdx + 1}`)).trim();
    laps = safeNum(raw.laps ?? raw.vueltas, metaGuess?.laps || 57);
    const rawRain = Number(raw.rain ?? raw.rainChance ?? raw.lluvia);
    rain = Number.isFinite(rawRain) ? (rawRain > 1 ? rawRain / 100 : rawRain) : (metaGuess?.rain ?? 0.15);
    temp = safeNum(raw.temp ?? raw.temperature, metaGuess?.temp || 24);
    fixed = Boolean(raw.fixed ?? metaGuess?.fixed);
    const rawBase = Number(raw.baseLapTime ?? raw.lapTime ?? raw.baseTime);
    baseLapTime = Number.isFinite(rawBase) && rawBase > 30 ? rawBase : (metaGuess?.baseLapTime || 85.0);
    svgPath = String(raw.svgPath || raw.svg || raw.trackPath || raw.path || metaGuess?.svgPath || '').trim();
    flag = String(raw.flag || raw.bandera || '').trim();
    const rawWear = Number(raw.tyreWear ?? raw.wear ?? raw.degradation);
    tyreWear = Number.isFinite(rawWear) && rawWear >= 0.5 && rawWear <= 1.6 ? rawWear : (CIRCUIT_TRAITS_BY_ID[id]?.tyreWear ?? 1.0);
    const rawOvt = Number(raw.overtake ?? raw.overtaking);
    overtake = Number.isFinite(rawOvt) ? Math.max(-5, Math.min(5, rawOvt)) : (CIRCUIT_TRAITS_BY_ID[id]?.overtake ?? 0);
    neverInF1 = Boolean(raw.neverInF1 ?? metaGuess?.neverInF1);
    isCustom = Boolean(raw.isCustom ?? (sourceTag === 'custom' || !circuitMetaById[id]));
  } else {
    return null;
  }

  if (!id || (!circuit && !country)) return null;
  const knownMeta = circuitMetaById[id];
  const resolvedSvg = circuitTracksById[id] || knownMeta?.svgPath || svgPath || DEFAULT_CUSTOM_CIRCUIT_SVG;
  const resolvedWear = Number.isFinite(Number(knownMeta?.tyreWear)) && !isCustom ? knownMeta.tyreWear : tyreWear;
  const resolvedOvertake = Number.isFinite(Number(knownMeta?.overtake)) && !isCustom ? knownMeta.overtake : overtake;
  const rawLengthKm = !Array.isArray(raw) ? Number(raw.lengthKm ?? raw.length ?? raw.distanceKm ?? knownMeta?.lengthKm) : Number(knownMeta?.lengthKm);
  const resolvedLengthKm = Number.isFinite(rawLengthKm) && rawLengthKm > 0 ? Number(rawLengthKm.toFixed(3)) : null;
  const rawDownforce = !Array.isArray(raw) ? (raw.downforce ?? raw.aero ?? raw.aeroLoad ?? knownMeta?.downforce ?? '') : (knownMeta?.downforce ?? '');
  const resolvedDownforce = typeof rawDownforce === 'string' ? rawDownforce.trim() : '';

  const entry = {
    id,
    country: country || knownMeta?.country || 'Custom GP',
    nation: knownMeta?.nation || '',
    flag: flag || '',
    circuit: circuit || knownMeta?.circuit || country,
    laps: Math.max(10, Math.min(90, Math.round(laps))),
    rain: Math.max(0, Math.min(1, rain)),
    temp: Math.max(5, Math.min(48, Math.round(temp))),
    fixed,
    baseLapTime: Number(Math.max(45, Math.min(140, baseLapTime)).toFixed(1)),
    svgPath: resolvedSvg,
    tyreWear: Number(resolvedWear.toFixed(2)),
    overtake: Number(resolvedOvertake.toFixed(2)),
    neverInF1: Boolean(neverInF1 || knownMeta?.neverInF1),
    isBase2026: false,
    isCustom: Boolean(!knownMeta || isCustom)
  };
  if (resolvedLengthKm !== null) entry.lengthKm = resolvedLengthKm;
  if (resolvedDownforce) entry.downforce = resolvedDownforce;
  return entry;
}

function collectStoredCustomCircuits() {
  const collected = [];
  const tryPushList = (arr) => {
    if (!Array.isArray(arr)) return;
    arr.forEach((item, idx) => {
      const norm = normalizeMasterCircuitEntry(item, idx, 'custom');
      if (norm && !circuitMetaById[norm.id]) {
        collected.push(norm);
      }
    });
  };

  if (state) {
    tryPushList(state.customCircuits);
    tryPushList(state.calendar);
    tryPushList(state.seasonCalendar);
  }

  const directKeys = ['pitwall26_custom_circuits', 'pitwall26_circuits', 'customCircuits', 'circuits'];
  directKeys.forEach((key) => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) tryPushList(parsed);
      else if (parsed && typeof parsed === 'object') {
        tryPushList(parsed.circuits || parsed.customCircuits || Object.values(parsed));
      }
    } catch (_) {}
  });

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || (!key.startsWith('pitwall26') && !key.toLowerCase().includes('circuit'))) continue;
      if (directKeys.includes(key)) continue;
      const raw = localStorage.getItem(key);
      if (!raw || raw[0] !== '{' && raw[0] !== '[') continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (key === STORAGE_SAVES_KEY) {
          parsed.forEach((slot) => {
            if (slot?.gameState) {
              tryPushList(slot.gameState.customCircuits);
              tryPushList(slot.gameState.calendar);
              tryPushList(slot.gameState.seasonCalendar);
            }
          });
        } else {
          tryPushList(parsed);
        }
      } else if (parsed && typeof parsed === 'object') {
        tryPushList(parsed.customCircuits);
        tryPushList(parsed.circuits);
        tryPushList(parsed.calendar);
        tryPushList(parsed.seasonCalendar);
        if (Array.isArray(parsed.slots)) {
          parsed.slots.forEach((slot) => {
            if (slot?.gameState) {
              tryPushList(slot.gameState.customCircuits);
              tryPushList(slot.gameState.calendar);
              tryPushList(slot.gameState.seasonCalendar);
            }
          });
        }
      }
    }
  } catch (_) {}

  return collected;
}

function getUnifiedCircuitCatalog() {
  const catalog = [];
  const seenIds = new Set();
  const seenNames = new Set();

  const pushUnique = (entry, markBase2026 = false) => {
    if (!entry || !entry.id) return;
    const idKey = String(entry.id).trim().toLowerCase();
    const nameKey = normalizeSearch(entry.circuit);
    if (seenIds.has(idKey) || (nameKey && seenNames.has(nameKey))) return;
    seenIds.add(idKey);
    if (nameKey) seenNames.add(nameKey);
    const enriched = {
      ...entry,
      isBase2026: Boolean(markBase2026),
      svgPath: entry.svgPath || circuitTracksById[entry.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
      tyreWear: Number.isFinite(Number(entry.tyreWear)) ? Number(entry.tyreWear) : (CIRCUIT_TRAITS_BY_ID[entry.id]?.tyreWear ?? 1.0),
      overtake: Number.isFinite(Number(entry.overtake)) ? Number(entry.overtake) : (CIRCUIT_TRAITS_BY_ID[entry.id]?.overtake ?? 0)
    };
    if (enriched.isCustom) {
      customCircuitRegistry[enriched.id] = enriched;
    }
    catalog.push(enriched);
  };

  // 1. Los 24 circuitos base oficiales (23 de BASE_2026_RACES en su orden oficial + Jeddah como R24)
  BASE_2026_RACES.forEach((row, idx) => {
    const meta = resolveCircuitMeta(row[1], row[2]);
    const id = meta?.id || `gp_${idx + 1}`;
    const fullMeta = circuitMetaById[id] || meta;
    pushUnique({
      id,
      country: row[1],
      nation: fullMeta?.nation || '',
      flag: '',
      circuit: row[2],
      laps: safeNum(row[3], fullMeta?.laps || 57),
      rain: Number.isFinite(Number(row[4])) ? Number(row[4]) : (fullMeta?.rain ?? 0.15),
      temp: safeNum(row[5], fullMeta?.temp || 24),
      fixed: Boolean(fullMeta?.fixed),
      baseLapTime: safeNum(row[6], fullMeta?.baseLapTime || 85.0),
      svgPath: circuitTracksById[id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
      tyreWear: CIRCUIT_TRAITS_BY_ID[id]?.tyreWear ?? 1.0,
      overtake: CIRCUIT_TRAITS_BY_ID[id]?.overtake ?? 0,
      hasSprint: DEFAULT_2026_SPRINT_IDS.has(id),
      neverInF1: false,
      isCustom: false
    }, true);
  });

  if (circuitMetaById.jeddah) {
    pushUnique({
      ...circuitMetaById.jeddah,
      flag: '',
      hasSprint: DEFAULT_2026_SPRINT_IDS.has('jeddah'),
      isCustom: false
    }, true);
  }

  // 2. Todos los circuitos adicionales/clásicos/inéditos de ALL_CIRCUITS
  ALL_CIRCUITS.forEach((c) => {
    pushUnique({
      ...c,
      flag: '',
      svgPath: circuitTracksById[c.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
      tyreWear: CIRCUIT_TRAITS_BY_ID[c.id]?.tyreWear ?? 1.0,
      overtake: CIRCUIT_TRAITS_BY_ID[c.id]?.overtake ?? 0,
      hasSprint: DEFAULT_2026_SPRINT_IDS.has(c.id),
      isCustom: false
    }, false);
  });

  // 3. Cualquier circuito personalizado guardado en localStorage o en la partida activa
  collectStoredCustomCircuits().forEach((custom) => {
    pushUnique(custom, false);
  });

  return catalog;
}

function getCircuitEntryById(circuitId) {
  if (!circuitId) return null;
  if (circuitMetaById[circuitId]) return circuitMetaById[circuitId];
  if (state && Array.isArray(state.customCircuits)) {
    const found = state.customCircuits.find((c) => c && c.id === circuitId);
    if (found) return found;
  }
  if (customCircuitRegistry[circuitId]) return customCircuitRegistry[circuitId];
  return null;
}

function getCircuitTraits(circuitId) {
  const entry = getCircuitEntryById(circuitId);
  if (entry) {
    return {
      tyreWear: Number.isFinite(Number(entry.tyreWear)) ? Number(entry.tyreWear) : 1.0,
      overtake: Number.isFinite(Number(entry.overtake)) ? Number(entry.overtake) : 0
    };
  }
  return CIRCUIT_TRAITS_BY_ID[circuitId] || { tyreWear: 1.0, overtake: 0 };
}

function resolveCircuitMeta(country, circuit) {
  const cNorm = normalizeSearch(circuit);
  const byCircuit = ALL_CIRCUITS.find((c) => {
    const tNorm = normalizeSearch(c.circuit);
    return tNorm === cNorm || (cNorm.length >= 6 && (tNorm.includes(cNorm) || cNorm.includes(tNorm)));
  });
  if (byCircuit) return byCircuit;
  if (cNorm && LEGACY_CIRCUIT_ALIASES[cNorm] && circuitMetaById[LEGACY_CIRCUIT_ALIASES[cNorm]]) {
    return circuitMetaById[LEGACY_CIRCUIT_ALIASES[cNorm]];
  }
  const customMatch = Object.values(customCircuitRegistry).find((c) => {
    const tNorm = normalizeSearch(c.circuit);
    return tNorm && (tNorm === cNorm || (cNorm.length >= 6 && (tNorm.includes(cNorm) || cNorm.includes(tNorm))));
  });
  if (customMatch) return customMatch;
  const countryNorm = normalizeSearch(country);
  const byCountry = ALL_CIRCUITS.find((c) => normalizeSearch(c.country) === countryNorm);
  if (byCountry) return byCountry;
  if (countryNorm && LEGACY_CIRCUIT_ALIASES[countryNorm] && circuitMetaById[LEGACY_CIRCUIT_ALIASES[countryNorm]]) {
    return circuitMetaById[LEGACY_CIRCUIT_ALIASES[countryNorm]];
  }
  return null;
}

function normalizeCalendarRow(row, index) {
  if (!Array.isArray(row)) return null;
  const gpLabel = `GP ${index + 1}`;
  const rawCountry = String(row[1] || 'Melbourne');
  const rawCircuit = String(row[2] || 'Circuito');
  const idGuess = typeof row[6] === 'string' && row[6] ? row[6] : '';
  const meta = (idGuess && getCircuitEntryById(idGuess)) || resolveCircuitMeta(rawCountry, rawCircuit);
  const id = idGuess || meta?.id || `gp_${index + 1}`;
  const knownMeta = circuitMetaById[id];
  const country = (knownMeta && (LEGACY_CIRCUIT_ALIASES[normalizeSearch(rawCountry)] || normalizeSearch(rawCountry) === normalizeSearch(knownMeta.country)))
    ? knownMeta.country
    : rawCountry;
  const circuit = (knownMeta && (LEGACY_CIRCUIT_ALIASES[normalizeSearch(rawCircuit)] || normalizeSearch(rawCircuit) === normalizeSearch(knownMeta.circuit)))
    ? knownMeta.circuit
    : rawCircuit;
  const fixed = typeof row[7] === 'boolean' ? row[7] : Boolean(meta?.fixed);
  const candidateLap = Number(row[8]);
  const legacyLap = typeof row[6] === 'number' ? Number(row[6]) : NaN;
  const baseLap = Number.isFinite(candidateLap) && candidateLap > 30
    ? candidateLap
    : Number.isFinite(legacyLap) && legacyLap > 30
      ? legacyLap
      : (circuitLapTimesById[id] || meta?.baseLapTime || 85.0);
  const svgPath = typeof row[9] === 'string' ? row[9] : '';
  const hasSprint = typeof row[10] === 'boolean'
    ? row[10]
    : DEFAULT_2026_SPRINT_IDS.has(id);

  return [
    gpLabel,
    country,
    circuit,
    safeNum(row[3], meta?.laps || 57),
    Number.isFinite(Number(row[4])) ? Number(row[4]) : (meta?.rain ?? 0.15),
    safeNum(row[5], meta?.temp || 24),
    id,
    fixed,
    baseLap,
    svgPath,
    hasSprint
  ];
}

function buildSeasonCalendar(year, previousYearIds = []) {
  // Temporada inicial 2026: respeta exactamente las 23 carreras actuales + 6 Sprints por defecto
  if (year === 2026) {
    return BASE_2026_RACES.map((row, idx) => {
      const meta = resolveCircuitMeta(row[1], row[2]);
      const id = meta?.id || `gp_${idx + 1}`;
      return [
        row[0],
        row[1],
        row[2],
        row[3],
        row[4],
        row[5],
        id,
        Boolean(meta?.fixed),
        safeNum(row[6], meta?.baseLapTime || 85.0),
        '',
        DEFAULT_2026_SPRINT_IDS.has(id)
      ];
    });
  }

  // Temporadas 2027+: 14 fijos + 9 rotativos sorteados = 23 GPs
  const fixedTracks = ALL_CIRCUITS.filter((c) => c.fixed);
  const rotatingPool = ALL_CIRCUITS.filter((c) => !c.fixed);

  // Contar países ya presentes en los 14 fijos (ej. ESP ya tiene 2: Barcelona y Madring)
  const nationCount = {};
  fixedTracks.forEach((t) => {
    nationCount[t.nation] = (nationCount[t.nation] || 0) + 1;
  });

  // Ponderación:
  // - neverInF1: true => x2.5
  // - No corrido el año anterior => x1.8
  const candidates = rotatingPool.map((track) => {
    let weight = 1.0;
    if (track.neverInF1) weight *= 2.5;
    if (!previousYearIds.includes(track.id)) weight *= 1.8;
    return { track, weight };
  });

  const selectedRotating = [];
  const remaining = [...candidates];

  while (selectedRotating.length < 9 && remaining.length > 0) {
    // Filtrar por límite máximo de país (2 por país, salvo ESP hasta 3 para Aragón/Jerez)
    const eligible = remaining.filter(({ track }) => {
      const maxPerNation = track.nation === 'ESP' ? 3 : 2;
      return (nationCount[track.nation] || 0) < maxPerNation;
    });

    const poolToDraw = eligible.length ? eligible : remaining;
    const totalWeight = poolToDraw.reduce((sum, item) => sum + item.weight, 0);
    let pick = Math.random() * totalWeight;
    let chosenIdx = 0;

    for (let i = 0; i < poolToDraw.length; i++) {
      pick -= poolToDraw[i].weight;
      if (pick <= 0) {
        chosenIdx = i;
        break;
      }
    }

    const chosen = poolToDraw[chosenIdx].track;
    selectedRotating.push(chosen);
    nationCount[chosen.nation] = (nationCount[chosen.nation] || 0) + 1;

    const remIdx = remaining.findIndex((item) => item.track.id === chosen.id);
    if (remIdx >= 0) remaining.splice(remIdx, 1);
  }

  // Ordenar los 23 GPs por orden geográfico natural (Melbourne primero, Abu Dabi final)
  const fullSeason = [...fixedTracks, ...selectedRotating].sort((a, b) =>
    a.regionOrder - b.regionOrder || (a.fixed === b.fixed ? a.id.localeCompare(b.id) : (a.fixed ? -1 : 1))
  );

  return fullSeason.map((track, idx) => [
    `GP ${idx + 1}`,
    track.country,
    track.circuit,
    track.laps,
    track.rain,
    track.temp,
    track.id,
    track.fixed,
    track.baseLapTime || 85.0,
    '',
    DEFAULT_2026_SPRINT_IDS.has(track.id)
  ]);
}

let races = buildSeasonCalendar(2026);

function getActiveCalendar() {
  if (state && Array.isArray(state.calendar) && state.calendar.length >= 17 && state.calendar.length <= 24) {
    return state.calendar;
  }
  if (state && Array.isArray(state.seasonCalendar) && state.seasonCalendar.length >= 17 && state.seasonCalendar.length <= 24) {
    return state.seasonCalendar;
  }
  return races;
}

function setActiveCalendar(nextCalendar) {
  const normalized = (Array.isArray(nextCalendar) ? nextCalendar : [])
    .map((row, idx) => normalizeCalendarRow(row, idx))
    .filter(Boolean);
  if (normalized.length) {
    races = normalized;
    if (state) {
      state.calendar = normalized.map((r) => [...r]);
      state.seasonCalendar = normalized.map((r) => [...r]);
    }
  }
  return races;
}

function cloneDefaultTeamRatings(customTeamList = null) {
  const source = Array.isArray(customTeamList) && customTeamList.length
    ? customTeamList.map((t) => [t.name, t.pace, t.color, t.baseName])
    : teams;
  const out = {};
  source.forEach(([name, pace, , baseName]) => {
    const baseKey = baseName || resolveBaseTeamName(name);
    const base = teamCarStats[baseKey] || { motor: 80, aero: 80, chassis: 80, electronics: 80 };
    out[name] = {
      pace: Number(pace),
      motor: base.motor,
      aero: base.aero,
      chassis: base.chassis,
      electronics: base.electronics
    };
  });
  return out;
}

function getDifficultyConfig(diffId = state?.difficulty) {
  return DIFFICULTY_CONFIG[diffId] || DIFFICULTY_CONFIG.hard;
}

function createDefaultState(diff = 'hard', slotIndex = 0) {
  const safeDiff = DIFFICULTY_CONFIG[diff] ? diff : 'hard';
  const diffCfg = DIFFICULTY_CONFIG[safeDiff];
  return {
    view: 'home',
    activeSaveSlot: Number.isInteger(slotIndex) && slotIndex >= 0 && slotIndex < 3 ? slotIndex : 0,
    difficulty: safeDiff,
    currentYear: 2026,
    seasonYear: 2026,
    round: 1,
    seasonCompleted: false,
    upgradePoints: 0,
    xp: 0,
    money: Math.round(5000000 * diffCfg.budgetMult),
    moral: 82,
    teamTab: 'car',
    seasonTab: 'calendar',
    statsTab: 'drivers',
    seasonTeamChosen: false,
    selectedTeam: null,
    teamName: null,
    selectedTeammate: null,
    driverCustomizations: loadDriverCustomizations(),
    playerFirstName: '',
    firstName: '',
    playerLastName: '',
    lastName: '',
    playerCountryCode: 'ES',
    country: 'ES',
    countrySearch: '',
    racePhase: null,
    selectedTyre: null,
    pitTyre: null,
    lightTimer: false,
    qualiSector: 0,
    qualiScores: [],
    qualiFinalPosition: null,
    poleThisRound: false,
    poleDriverThisRound: null,
    gridPreview: false,
    startingGrid: [],
    gridPosition: null,
    startReady: false,
    raceLap: 1,
    paceMode: 'neutral',
    raceSimSpeed: 1,
    raceSpeed: 1,
    racePaused: false,
    raceStarted: false,
    lightsSequenceRunning: false,
    lightsIntervalId: null,
    pendingPenaltySeconds: 0,
    fastestLap: null,
    radarStep: 0,
    raceInfo: 'positions',
    raceGapMode: 'leader',
    raceWeather: 'seco',
    weatherCondition: 'seco',
    weatherAlert: null,
    weekendStage: 'gp',
    rainPercent: 0,
    weatherForecast: null,
    weatherRadarOpen: false,
    strategy: {
      configured: false,
      mode: 'auto',
      startTyre: 'M',
      stops: 1,
      pit1Lap: 24,
      pit1Tyre: 'H',
      pit2Lap: 42,
      pit2Tyre: 'S',
      dismissedTriggerLap: 0
    },
    strategyModalOpen: false,
    radioCall: null,
    scActive: false,
    scLapsRemaining: 0,
    redFlag: false,
    needsPit: false,
    dnfSinceSafetyCar: 0,
    dnfSinceRedFlag: 0,
    nextSCThreshold: 2,
    nextRedFlagThreshold: 5,
    racePositions: [],
    raceResult: null,
    raceTimerId: null,
    radarTimerId: null,
    pitTimerId: null,
    pitTimeoutId: null,
    qualiTickId: null,
    qualiDelayId: null,
    toastTimerId: null,
    confirmReset: false,
    teamRatings: cloneDefaultTeamRatings(),
    customTeams: cloneDefaultCustomTeams(),
    simGpModalOpen: false,
    regulationNotice: null,
    careerHistory: [],
    activeGrid: cloneInitialActiveGrid(true),
    feederPool: cloneInitialFeederPool(),
    retiredDriverIds: [],
    marketLog: [],
    marketFilter: 'eligible',
    marketSearch: '',
    pendingTeamTransfer: null,
    pendingLegendTeamTransfer: null,
    pendingTeammateSigning: null,
    teamInterest: createInitialTeamInterest(null, null, true),
    teamConfidence: 62,
    contractModalOpen: false,
    contractOffers: null,
    contractConfirmModal: null,
    midSeasonMarketShownYear: null,
    endSeasonMarketShownYear: null,
    lastInterestSummary: '',
    hadRainInRace: false,
    lastDnfRadio: '',
    lightsAutoTimeoutId: null,
    carUpgrades: { motor: 0, aero: 0, chassis: 0, electronics: 0 },
    carStats: { motor: 83, aero: 79, chassis: 76, electronics: 71 },
    driverStats: createDefaultPlayerStats(),
    teammateRndProgress: 0,
    sponsors: { year: 2026, confirmed: false, primaryId: null, secondaryIds: [] },
    sponsorModalOpen: false,
    sponsorDraftPrimary: null,
    sponsorDraftSecondary: [],
    pendingStartAfterSponsors: false,
    staff: { agent: 1, psychologist: 1, trainer: 1 },
    currentStandings: F1_BASE_DRIVERS_2026.map((d) => [d.name, TEAM_ID_TO_NAME[d.teamId], '0']),
    constructorStandings: teams.map((t) => [t[0], '0']),
    completedResults: [],
    calendar: races.map((r) => [...r]),
    seasonCalendar: races.map((r) => [...r]),
    customCircuits: [],
    calendarCustomized: false,
    pendingNextSeasonEditor: false,
    previousYearCircuitIds: races.map((r) => r[6]),
    seasonPoints: { driver: 0, constructor: 0 },
    seasonPoles: 0,
    racePoints: 0,
    gameCareerStats: {},
    teamCareerStats: {},
    careerStatEvents: {
      polesRecorded: [],
      racesRecorded: [],
      seasonsRecorded: [],
      teamPolesRecorded: [],
      teamRacesRecorded: [],
      teamSeasonsRecorded: [],
      sprintRacesRecorded: [],
      h2hQualiRecorded: [],
      h2hRacesRecorded: []
    },
    seasonDriverTallies: {},
    seasonTeamTallies: {},
    h2hStats: { season: createZeroH2HBlock(), career: createZeroH2HBlock() },
    circuitTrophyStats: {}
  };
}

function createDefaultPlayerStats() {
  return {
    pace: 75,
    overtake: 75,
    defend: 75,
    consistency: 75,
    tyreMgmt: 75,
    wetSkill: 75
  };
}

function normalizePlayerDriverStats(raw) {
  const def = createDefaultPlayerStats();
  if (!raw || typeof raw !== 'object') return def;
  const hasNewKeys = ['pace', 'consistency', 'tyreMgmt', 'wetSkill'].some((k) => k in raw);
  if (hasNewKeys) {
    return {
      pace: Math.max(50, Math.min(100, safeNum(raw.pace, 75))),
      overtake: Math.max(50, Math.min(100, safeNum(raw.overtake, 75))),
      defend: Math.max(50, Math.min(100, safeNum(raw.defend, 75))),
      consistency: Math.max(50, Math.min(100, safeNum(raw.consistency, 75))),
      tyreMgmt: Math.max(50, Math.min(100, safeNum(raw.tyreMgmt, 75))),
      wetSkill: Math.max(50, Math.min(100, safeNum(raw.wetSkill, 75)))
    };
  }
  const boost = (v) => {
    const n = safeNum(v, 70);
    return n <= 70 ? 75 : Math.min(100, n + 5);
  };
  return {
    pace: boost(raw.quali),
    overtake: boost(raw.overtake),
    defend: boost(raw.defend),
    consistency: boost(raw.race),
    tyreMgmt: boost(raw.tyres),
    wetSkill: 75
  };
}

const SPONSOR_CATALOG = {
  primary: [
    {
      id: 'apex_telemetry',
      name: 'APEX TELEMETRY',
      tierLabel: 'EXIGENTE',
      targetOffset: -1,
      seasonBonus: 14000000,
      podiumBonus: 450000,
      desc: (targetPos) => `Meta: Top ${Math.max(1, targetPos - 1)} Constructores`
    },
    {
      id: 'orion_energy',
      name: 'ORION ENERGY',
      tierLabel: 'EQUILIBRADO',
      targetOffset: 0,
      seasonBonus: 10500000,
      podiumBonus: 300000,
      desc: (targetPos) => `Meta: Top ${Math.max(1, targetPos)} Constructores`
    },
    {
      id: 'titanium_cloud',
      name: 'TITANIUM CLOUD',
      tierLabel: 'SEGURO',
      targetOffset: 2,
      seasonBonus: 7500000,
      podiumBonus: 200000,
      desc: (targetPos) => `Meta: Top ${Math.min(11, targetPos + 2)} Constructores`
    },
    {
      id: 'vanguard_mobility',
      name: 'VANGUARD MOBILITY',
      tierLabel: 'ALTO RIESGO',
      targetOffset: -2,
      seasonBonus: 16500000,
      podiumBonus: 550000,
      desc: (targetPos) => `Meta: Top ${Math.max(1, targetPos - 2)} Constructores`
    }
  ],
  secondary: [
    {
      id: 'chrono_swiss',
      name: 'CHRONO SWISS',
      tierLabel: 'RENDIMIENTO',
      fixedPerRace: 240000,
      bonusPerRace: 320000,
      goalOffset: -2,
      desc: (minRacePos) => `€240K/GP + €320K si P≤${Math.max(1, minRacePos - 2)}`
    },
    {
      id: 'kinetic_lubes',
      name: 'KINETIC LUBES',
      tierLabel: 'ESTÁNDAR',
      fixedPerRace: 210000,
      bonusPerRace: 260000,
      goalOffset: 0,
      desc: (minRacePos) => `€210K/GP + €260K si P≤${minRacePos}`
    },
    {
      id: 'hyperion_aero',
      name: 'HYPERION AERO',
      tierLabel: 'AMBICIOSO',
      fixedPerRace: 260000,
      bonusPerRace: 400000,
      goalOffset: -3,
      desc: (minRacePos) => `€260K/GP + €400K si P≤${Math.max(1, minRacePos - 3)}`
    },
    {
      id: 'nexus_crypto',
      name: 'NEXUS FINTECH',
      tierLabel: 'PODIO',
      fixedPerRace: 180000,
      bonusPerRace: 500000,
      fixedGoalPos: 3,
      desc: () => '€180K/GP + €500K por Podio (P≤3)'
    },
    {
      id: 'veloce_wear',
      name: 'VELOCE WEAR',
      tierLabel: 'FIJO ALTO',
      fixedPerRace: 280000,
      bonusPerRace: 180000,
      goalOffset: 2,
      desc: (minRacePos) => `€280K/GP + €180K si P≤${Math.min(18, minRacePos + 2)}`
    },
    {
      id: 'solaris_fuels',
      name: 'SOLARIS FUELS',
      tierLabel: 'DUELO BOX',
      fixedPerRace: 220000,
      bonusPerRace: 290000,
      goalOffset: 0,
      beatTeammate: true,
      desc: (minRacePos) => `€220K/GP + €290K si P≤${minRacePos} y ganas al compañero`
    },
    {
      id: 'aether_bank',
      name: 'AETHER BANK',
      tierLabel: 'INGRESO SEGURO',
      fixedPerRace: 300000,
      bonusPerRace: 210000,
      goalOffset: 1,
      desc: (minRacePos) => `€300K/GP + €210K si P≤${Math.min(16, minRacePos + 1)}`
    },
    {
      id: 'pulse_media',
      name: 'PULSE MEDIA',
      tierLabel: 'TOP 10',
      fixedPerRace: 190000,
      bonusPerRace: 350000,
      fixedGoalPos: 10,
      desc: () => '€190K/GP + €350K si sumas puntos (P≤10)'
    }
  ]
};

function getPrimarySponsorById(id) {
  return SPONSOR_CATALOG.primary.find((s) => s.id === id) || null;
}

function getSecondarySponsorById(id) {
  return SPONSOR_CATALOG.secondary.find((s) => s.id === id) || null;
}

function hasConfirmedSeasonSponsors() {
  const sp = state?.sponsors;
  return Boolean(
    sp &&
    sp.confirmed &&
    safeNum(sp.year, 0) === safeNum(state?.currentYear, 2026) &&
    getPrimarySponsorById(sp.primaryId) &&
    Array.isArray(sp.secondaryIds) &&
    sp.secondaryIds.length === 2 &&
    sp.secondaryIds.every((id) => Boolean(getSecondarySponsorById(id)))
  );
}

function openSponsorSelectionModal(afterStart = false) {
  const year = safeNum(state?.currentYear, 2026);
  const existing = state?.sponsors?.year === year ? state.sponsors : null;
  state.sponsorDraftPrimary = existing?.primaryId || SPONSOR_CATALOG.primary[1].id;
  state.sponsorDraftSecondary = Array.isArray(existing?.secondaryIds) && existing.secondaryIds.length === 2
    ? [...existing.secondaryIds]
    : [SPONSOR_CATALOG.secondary[0].id, SPONSOR_CATALOG.secondary[1].id];
  state.pendingStartAfterSponsors = Boolean(afterStart);
  state.sponsorModalOpen = true;
}

const LEGEND_STARTER_TEAM_NAMES = LEGEND_STARTING_TEAMS.map((id) => TEAM_ID_TO_NAME[id]);

function isLegendStarterTeam(teamName) {
  return LEGEND_STARTER_TEAM_NAMES.includes(resolveBaseTeamName(teamName));
}

function createInitialTeamInterest(startTeam = null, customTeamList = null, useBase = false) {
  const out = {};
  const list = Array.isArray(customTeamList) && customTeamList.length
    ? customTeamList.map((t) => [t.name])
    : (useBase ? teams : (state ? getActiveTeams() : teams));
  list.forEach(([tName]) => {
    out[tName] = tName === startTeam ? 62 : 0;
  });
  return out;
}

state = createDefaultState();

let appScreen = 'menu'; // 'menu' | 'continue' | 'newGame' | 'preSeasonEditor' | 'settings' | 'game'
let settingsReturnScreen = 'menu';
let tutorialOpen = false;
let tutorialStep = 0;
let confirmDeleteSlotIndex = null;
let newGameDraft = {
  slotIndex: 0,
  firstName: '',
  lastName: '',
  countryCode: 'ES',
  countrySearch: '',
  team: teams[0][0],
  teammate: null,
  difficulty: 'medium'
};

const app = document.querySelector('#app');
const toast = document.querySelector('#toast');

/* ---------- Helpers ---------- */

function safeNum(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeSearch(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function isoToFlag(iso) {
  const clean = String(iso || '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return '🏁';
  return String.fromCodePoint(
    127397 + clean.charCodeAt(0),
    127397 + clean.charCodeAt(1)
  );
}

function countryEntry(code) {
  const upper = String(code || 'ES').trim().toUpperCase();
  return WORLD_COUNTRIES.find((c) => c[0] === upper) || ['ES', 'España'];
}

function countryName(code) {
  return countryEntry(code)[1];
}

function playerFlag() {
  return isoToFlag(countryEntry(state.playerCountryCode)[0]);
}

function playerFullName() {
  const first = String(state.playerFirstName || '').trim();
  const last = String(state.playerLastName || '').trim();
  const combined = [first, last].filter(Boolean).join(' ');
  return combined || 'TU';
}

function playerDisplayCode() {
  const last = String(state.playerLastName || '').trim();
  const first = String(state.playerFirstName || '').trim();
  const source = last || first;
  if (!source) return 'TU';
  const cleaned = source
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase();
  return cleaned ? cleaned.slice(0, 3) : 'TU';
}

function filterCountries(query) {
  const q = normalizeSearch(query);
  if (!q) return WORLD_COUNTRIES;
  return WORLD_COUNTRIES.filter(([iso, name]) =>
    normalizeSearch(name).includes(q) || iso.toLowerCase().includes(q)
  );
}

function teamRatingEntry(team) {
  const saved = state?.teamRatings?.[team];
  if (saved && Number.isFinite(Number(saved.pace))) return saved;
  const baseName = resolveBaseTeamName(team);
  const customMatch = state?.customTeams?.find((t) => t.name === team || t.baseName === baseName);
  const found = teams.find((item) => item[0] === baseName);
  const stats = teamCarStats[baseName] || { motor: 80, aero: 80, chassis: 80, electronics: 80 };
  return {
    pace: customMatch ? Number(customMatch.pace) : (found ? Number(found[1]) : 80),
    motor: stats.motor,
    aero: stats.aero,
    chassis: stats.chassis,
    electronics: stats.electronics
  };
}

function teamCarStatProfile(team) {
  const entry = teamRatingEntry(team);
  return {
    motor: safeNum(entry.motor, 80),
    aero: safeNum(entry.aero, 80),
    chassis: safeNum(entry.chassis, 80),
    electronics: safeNum(entry.electronics, 80)
  };
}

function teamPace(team) {
  return safeNum(teamRatingEntry(team).pace, 80);
}

function teamColor(team) {
  const baseName = resolveBaseTeamName(team);
  const customMatch = state?.customTeams?.find((t) => t.name === team || t.baseName === baseName);
  if (customMatch?.color) return customMatch.color;
  const found = teams.find((item) => item[0] === baseName);
  return found ? found[2] : 'red';
}

function teamHexColor(team) {
  const palette = {
    blue: '#1e41ff',
    red: '#e4232e',
    orange: '#ff8000',
    black: '#586577',
    green: '#229971',
    alpine: '#8dd7ef',
    navy: '#2d66d4',
    rb: '#3668e6',
    silver: '#cfd5dc',
    white: '#ffffff',
    cadillac: '#e5e7eb'
  };
  return palette[teamColor(team)] || '#e4232e';
}

function teamFlag(team) {
  if (!team || typeof team !== 'string') return '🏁';
  const migrated = migrateLegacyTeamName(team);
  if (teamFlags[team]) return teamFlags[team];
  if (teamFlags[migrated]) return teamFlags[migrated];
  if (migrated.includes(' / ')) {
    const parts = migrated.split(' / ').map((p) => p.trim()).filter(Boolean);
    for (let i = parts.length - 1; i >= 0; i--) {
      if (teamFlags[parts[i]]) return teamFlags[parts[i]];
    }
  }
  const baseName = resolveBaseTeamName(migrated);
  return teamFlags[baseName] || '🏁';
}

function driverFlag(driverName) {
  if (!driverName || driverName === 'TU' || driverName.startsWith('TU ·')) {
    return playerFlag();
  }
  const migrated = migrateLegacyDriverName(driverName);
  if (driverFlags[driverName]) return driverFlags[driverName];
  if (driverFlags[migrated]) return driverFlags[migrated];
  const prof = findCatalogDriver(migrated);
  if (prof?.nat && IOC_TO_ISO[prof.nat]) {
    return isoToFlag(IOC_TO_ISO[prof.nat]);
  }
  return '🏁';
}

function flagFor(country, circuitId = null) {
  if (circuitId) {
    const byId = getCircuitEntryById(circuitId);
    if (byId?.flag) return byId.flag;
    if (byId?.nation && IOC_TO_ISO[byId.nation]) return isoToFlag(IOC_TO_ISO[byId.nation]);
  }
  if (countryFlags[country]) return countryFlags[country];
  const norm = normalizeSearch(country);
  const found = Object.entries(countryFlags).find(([k]) => normalizeSearch(k) === norm);
  if (found) return found[1];
  const worldMatch = WORLD_COUNTRIES.find(([, label]) => normalizeSearch(label) === norm);
  if (worldMatch) return isoToFlag(worldMatch[0]);
  const circuitMatch = ALL_CIRCUITS.find((c) => normalizeSearch(c.country) === norm || normalizeSearch(c.circuit) === norm)
    || (LEGACY_CIRCUIT_ALIASES[norm] ? circuitMetaById[LEGACY_CIRCUIT_ALIASES[norm]] : null);
  if (circuitMatch?.nation && IOC_TO_ISO[circuitMatch.nation]) {
    return isoToFlag(IOC_TO_ISO[circuitMatch.nation]);
  }
  const customMatch = Object.values(customCircuitRegistry).find((c) => normalizeSearch(c.country) === norm && c.flag);
  if (customMatch) return customMatch.flag;
  return '🏁';
}

function carImage(team) {
  const baseName = resolveBaseTeamName(team);
  return teamImages[team] || teamImages[baseName] || '';
}

function carTopImage(team) {
  const baseName = resolveBaseTeamName(team);
  return teamTopImages[team] || teamTopImages[baseName] || '';
}

function carThumb(team) {
  const src = carImage(team);
  if (!src) return '';
  return `<img class="championship-car" src="${src}" alt="Coche ${team}" onerror="this.classList.add('img-missing')">`;
}

function iconTeam(color = 'red') {
  return `<i class="team-tag ${color}"></i>`;
}

function driverOverall(name) {
  if (name === 'TU' || (typeof name === 'string' && name.startsWith('TU ·'))) {
    const vals = Object.values(state.driverStats || createDefaultPlayerStats());
    if (!vals.length) return 75;
    return Math.round(vals.reduce((sum, val) => sum + safeNum(val, 75), 0) / vals.length);
  }
  const migrated = migrateLegacyDriverName(name);
  const prof = findCatalogDriver(migrated);
  if (prof && Number.isFinite(Number(prof.ovr))) return Number(prof.ovr);
  return aiOverall[name] ?? aiOverall[migrated] ?? 80;
}

function driverOvertake(name) {
  if (name === 'TU' || (typeof name === 'string' && name.startsWith('TU ·'))) {
    return safeNum(state.driverStats?.overtake, 75);
  }
  const migrated = migrateLegacyDriverName(name);
  const prof = findCatalogDriver(migrated);
  if (prof && Number.isFinite(Number(prof.racecraft))) return Math.min(99, Math.max(55, Number(prof.racecraft)));
  return Math.min(99, Math.max(65, safeNum(aiOverall[name] ?? aiOverall[migrated], 80) + 1));
}

function driverDefend(name) {
  if (name === 'TU' || (typeof name === 'string' && name.startsWith('TU ·'))) {
    return safeNum(state.driverStats?.defend, 75);
  }
  const migrated = migrateLegacyDriverName(name);
  const prof = findCatalogDriver(migrated);
  if (prof && Number.isFinite(Number(prof.consistency))) {
    return Math.min(99, Math.max(55, Math.round((safeNum(prof.racecraft, 75) + safeNum(prof.consistency, 75)) / 2)));
  }
  return Math.min(99, Math.max(65, safeNum(aiOverall[name] ?? aiOverall[migrated], 80)));
}

function moralPaceBonus() {
  const m = safeNum(state.moral, 80);
  if (m > 85) return Number(((m - 85) * 0.2).toFixed(2));
  if (m < 45) return Number(((m - 45) * 0.08).toFixed(2));
  return 0;
}

function playerEffectiveCarPace() {
  const team = state.selectedTeam || getActiveTeams()[0][0];
  const baseStats = teamCarStatProfile(team);
  const baseAvg = (baseStats.motor + baseStats.aero + baseStats.chassis + baseStats.electronics) / 4;
  const curAvg = (
    safeNum(state.carStats.motor, baseStats.motor) +
    safeNum(state.carStats.aero, baseStats.aero) +
    safeNum(state.carStats.chassis, baseStats.chassis) +
    safeNum(state.carStats.electronics, baseStats.electronics)
  ) / 4;
  return teamPace(team) + (curAvg - baseAvg) + moralPaceBonus();
}

function applyCarUpgradesToProfile(baseProfile, upgrades = state?.carUpgrades) {
  const up = upgrades || {};
  return {
    motor: Math.min(100, safeNum(baseProfile?.motor, 80) + Math.max(0, safeNum(up.motor, 0))),
    aero: Math.min(100, safeNum(baseProfile?.aero, 80) + Math.max(0, safeNum(up.aero, 0))),
    chassis: Math.min(100, safeNum(baseProfile?.chassis, 80) + Math.max(0, safeNum(up.chassis, 0))),
    electronics: Math.min(100, safeNum(baseProfile?.electronics, 80) + Math.max(0, safeNum(up.electronics, 0)))
  };
}

function teamPaceDelta(teamName) {
  const cfg = getTeamConfig2026(teamName);
  const basePace = Math.round((cfg.baseStats.motor + cfg.baseStats.aero + cfg.baseStats.chassis + cfg.baseStats.electronics) / 4);
  const currentPace = teamPace(teamName);
  return Math.max(0, Number((cfg.paceDelta - (currentPace - basePace) * 0.045).toFixed(3)));
}

function retireCar(car, isIncident = false) {
  if (!car || car.retired || car.dnf) return;
  const pool = isIncident ? DNF_REASONS_INCIDENT : DNF_REASONS_MECHANICAL;
  const reason = pool[Math.floor(Math.random() * pool.length)];
  car.retired = true;
  car.dnf = true;
  car.retiredLap = state.raceLap;
  car.dnfReason = reason;
  const isUser = car.isPlayer || (car.driver && car.driver[0] === 'TU');
  if (isUser) {
    state.needsPit = false;
    state.radioCall = null;
    state.lastDnfRadio = `🚨 ABANDONO (V${state.raceLap}): ${reason}. Coche retirado.`;
    showToast(`🚨 ABANDONO: ${reason}`);
  } else if (car.driver) {
    showToast(`Abandono: ${car.driver[0]} (${reason})`);
  }
}

function hasTwoCompoundPenalty(car) {
  if (isSprintSession()) return false;
  if (!car || car.retired || car.dnf) return false;
  const used = Array.isArray(car.usedCompounds) && car.usedCompounds.length
    ? car.usedCompounds
    : Array.isArray(car.compounds) && car.compounds.length
      ? car.compounds
      : [car.tyre || 'M'];
  if (used.includes('I') || used.includes('W') || Boolean(state.hadRainInRace) || rainCategory() !== 'dry') {
    return false;
  }
  const dryUsed = new Set(used.filter((c) => ['S', 'M', 'H'].includes(c)));
  return dryUsed.size < 2;
}

function teamObjective(team) {
  if (!team) {
    return { type: 'constructor_top', target: 5, label: 'Elegir escudería', raceGoalPos: 10 };
  }
  const cfg = getTeamConfig2026(team);
  return {
    type: cfg.targetPos === 11 ? 'points_min' : 'constructor_top',
    target: cfg.targetPos === 11 ? 1 : cfg.targetPos,
    targetPos: cfg.targetPos,
    label: cfg.label,
    raceGoalPos: cfg.minRacePos
  };
}

function evaluateTeamObjective() {
  const team = state.selectedTeam;
  if (!team) return { label: 'Sin objetivo', met: false, progressText: 'Elige equipo' };
  const obj = teamObjective(team);
  const orderedCons = [...(state.constructorStandings || [])].sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));
  const consIdx = orderedCons.findIndex((r) => r[0] === team);
  const consPos = consIdx >= 0 ? consIdx + 1 : 11;
  const consPts = consIdx >= 0 ? safeNum(orderedCons[consIdx][1], 0) : 0;
  const driverPts = safeNum(state.seasonPoints?.driver, 0);

  if (obj.type === 'points_min') {
    const totalPts = Math.max(driverPts, consPts);
    const met = totalPts >= obj.target;
    return {
      ...obj,
      met,
      consPos,
      consPts,
      progressText: `Actual: ${consPos}º Constructores (${totalPts} pts)`
    };
  }
  const met = consPos <= obj.target && (state.completedResults?.length > 0 || consPts > 0);
  return {
    ...obj,
    met,
    consPos,
    consPts,
    progressText: `Actual: ${consPos}º Constructores (${consPts} pts)`
  };
}

function getDriverCode(fullName) {
  const cleaned = String(fullName || '')
    .replace(/\b(Jr\.?|Sr\.?|II|III)\b/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/);
  const lastName = parts[parts.length - 1] || 'DRV';
  return lastName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z]/g, '')
    .substring(0, 3)
    .toUpperCase() || 'DRV';
}

function driverCode(name) {
  if (!name || name === 'TU' || name.startsWith('TU ·')) return playerDisplayCode();
  const migrated = migrateLegacyDriverName(name);
  if (driverCodes[name]) return driverCodes[name];
  if (driverCodes[migrated]) return driverCodes[migrated];
  return getDriverCode(migrated);
}

function circuitTrackPath() {
  const cal = getActiveCalendar();
  const currentRace = cal[state.round - 1];
  const circuitId = currentRace?.[6];
  if (circuitId) {
    if (circuitTracksById[circuitId]) return circuitTracksById[circuitId];
    const customEntry = getCircuitEntryById(circuitId);
    if (customEntry?.svgPath) return customEntry.svgPath;
    if (typeof currentRace?.[9] === 'string' && currentRace[9].trim()) return currentRace[9].trim();
    return DEFAULT_CUSTOM_CIRCUIT_SVG;
  }
  return circuitTracks[state.round] || circuitTracks[1];
}

function circuitBaseTime(roundNum = state.round) {
  const cal = getActiveCalendar();
  const row = cal[roundNum - 1];
  const explicitBase = Number(row?.[8]);
  if (Number.isFinite(explicitBase) && explicitBase > 30) return explicitBase;
  const id = row?.[6];
  if (id && Number.isFinite(circuitLapTimesById[id])) return circuitLapTimesById[id];
  const customEntry = id ? getCircuitEntryById(id) : null;
  if (customEntry && Number.isFinite(Number(customEntry.baseLapTime)) && Number(customEntry.baseLapTime) > 30) {
    return Number(customEntry.baseLapTime);
  }
  const legacyBase = Number(row?.[6]);
  if (Number.isFinite(legacyBase) && legacyBase > 30) return legacyBase;
  return 85.0;
}

function isSprintRound(roundNum = state?.round) {
  const cal = getActiveCalendar();
  const idx = Math.max(0, safeNum(roundNum, 1) - 1);
  return Boolean(cal[idx]?.[10]);
}

function isSprintSession() {
  return state?.weekendStage === 'sprint';
}

function raceTotalLaps() {
  const cal = getActiveCalendar();
  const baseLaps = cal[state.round - 1]?.[3] || 57;
  if (isSprintSession()) {
    return Math.max(8, Math.round(baseLaps / 3));
  }
  return baseLaps;
}

function tyreDot(code) {
  const colors = { S: '#e10600', M: '#ffd400', H: '#f2f2f2', I: '#00a651', W: '#0057ff' };
  return `<i class="tyre-dot tyre-dot-mid" style="background:${colors[code] || '#888'}" title="${code || 'M'}"></i>`;
}

const TYRE_NEUTRAL_LIFE = { S: 21, M: 29, H: 38, I: 38, W: 38 };

function tyreLife(code) {
  const ranges = { S: [20, 22], M: [27, 31], H: [35, 40], I: [35, 40], W: [35, 40] };
  const range = ranges[code] || ranges.M;
  const life = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
  return Number.isFinite(life) ? life : 29;
}

function tyreMax(code) {
  const maxMap = { S: 22, M: 31, H: 40, I: 40, W: 40 };
  const val = maxMap[code] || 31;
  return Number.isFinite(val) ? val : 31;
}

function getSmartAutoTyreRecommendation(remainingLaps, rainCat = rainCategory(), currentTyre = 'M', usedCompounds = []) {
  if (rainCat === 'wet') return 'W';
  if (rainCat === 'inter') return 'I';
  const rem = Math.max(1, safeNum(remainingLaps, 15));
  const dryUsed = new Set((Array.isArray(usedCompounds) ? usedCompounds : []).filter((c) => ['S', 'M', 'H'].includes(c)));
  const needDifferent = dryUsed.size < 2 && ['S', 'M', 'H'].includes(currentTyre);

  let ideal;
  if (rem <= 20) ideal = 'S';
  else if (rem <= 30) ideal = 'M';
  else ideal = 'H';

  if (needDifferent && ideal === currentTyre) {
    if (currentTyre === 'S') ideal = rem > 28 ? 'H' : 'M';
    else if (currentTyre === 'M') ideal = rem <= 22 ? 'S' : 'H';
    else ideal = rem <= 21 ? 'S' : 'M';
  }
  return ideal;
}

function evaluateSafetyCarAutoCall(userCar, remainingLaps) {
  if (!userCar || userCar.retired || userCar.dnf) return { shouldPit: false };
  const curTyre = userCar.tyre || 'M';
  const rainCat = rainCategory();
  if (rainCat === 'wet' && curTyre !== 'W') {
    return { shouldPit: true, recommendedTyre: 'W', reason: 'sc' };
  }
  if (rainCat === 'inter' && curTyre !== 'I' && curTyre !== 'W') {
    return { shouldPit: true, recommendedTyre: 'I', reason: 'sc' };
  }
  if (rainCat === 'dry' && (curTyre === 'I' || curTyre === 'W')) {
    return {
      shouldPit: true,
      recommendedTyre: getSmartAutoTyreRecommendation(remainingLaps, 'dry', curTyre, userCar.compounds),
      reason: 'sc'
    };
  }
  const maxLife = TYRE_NEUTRAL_LIFE[curTyre] || tyreMax(curTyre) || 29;
  const lifeLeft = safeNum(userCar.tyreLaps, 0);
  const wearUsed = 1 - Math.max(0, Math.min(1, lifeLeft / maxLife));
  const twoCompoundPending = hasTwoCompoundPenalty(userCar);

  if (!twoCompoundPending && ((lifeLeft >= remainingLaps + 2 && lifeLeft > 12) || (wearUsed < 0.28 && lifeLeft >= remainingLaps))) {
    return { shouldPit: false };
  }
  if (twoCompoundPending || wearUsed >= 0.28 || lifeLeft < remainingLaps + 2) {
    return {
      shouldPit: true,
      recommendedTyre: getSmartAutoTyreRecommendation(remainingLaps, rainCat, curTyre, userCar.compounds),
      reason: 'sc'
    };
  }
  return { shouldPit: false };
}

function executeAIPitStop(entry, nextTyre) {
  const pitLoss = state.scActive ? (10.0 + Math.random() * 0.8) : (20.8 + Math.random() * 0.6);
  entry.tyre = nextTyre;
  entry.tyreLaps = tyreLife(nextTyre);
  entry.stintLaps = 0;
  entry.pitStops = safeNum(entry.pitStops, 0) + 1;
  entry.gap = Math.max(0, safeNum(entry.gap, 0) + pitLoss);
  if (state.scActive) entry.pittedThisSC = true;
  if (!Array.isArray(entry.compounds)) entry.compounds = [];
  if (!entry.compounds.includes(nextTyre)) entry.compounds.push(nextTyre);
  if (nextTyre === 'I' || nextTyre === 'W') {
    state.hadRainInRace = true;
    entry.compoundPitDone = true;
  } else if (new Set(entry.compounds.filter((c) => ['S', 'M', 'H'].includes(c))).size >= 2) {
    entry.compoundPitDone = true;
  }
  return pitLoss;
}

function resolveWeatherCondition(targetState = state) {
  if (!targetState) return 'seco';
  const explicit = targetState.weatherCondition;
  if (['seco', 'nublado', 'lluvia_ligera', 'lluvia_intensa'].includes(explicit)) {
    return explicit;
  }
  if (targetState.raceWeather === 'lluvia') {
    const p = safeNum(targetState.rainPercent, 0);
    if (p > 70) return 'lluvia_intensa';
    if (p > 10) return 'lluvia_ligera';
  }
  return 'seco';
}

function rainCategory() {
  const cond = resolveWeatherCondition();
  if (cond === 'lluvia_intensa') return 'wet';
  if (cond === 'lluvia_ligera') return 'inter';
  return 'dry';
}

function weatherLabel() {
  const cond = resolveWeatherCondition();
  const p = Math.round(Math.max(0, Math.min(100, safeNum(state?.rainPercent, 0))));
  if (cond === 'lluvia_intensa') return { icon: '⛈️', text: `${t('weatherHeavyRain')} ${Math.max(72, p)}%` };
  if (cond === 'lluvia_ligera') return { icon: '🌧️', text: `${t('weatherLightRain')} ${Math.max(15, p)}%` };
  if (cond === 'nublado') return { icon: '⛅', text: t('weatherCloudy') };
  return { icon: '☀️', text: t('weatherDry') };
}

function compoundPaceModifier(entry) {
  const code = entry?.tyre || 'M';
  const maxLife = tyreMax(code);
  const safeMax = Number.isFinite(maxLife) && maxLife > 0 ? maxLife : 25;
  const currentLaps = safeNum(entry?.tyreLaps, 0);
  const wearFrac = Math.max(0, Math.min(1, currentLaps / safeMax));
  const cat = rainCategory();
  let mod = 0;

  if (code === 'S' || code === 'M' || code === 'H') {
    const dryBase = { S: 3, M: 1, H: 0 };
    const dryDegrade = { S: 5, M: 2.5, H: 1 };
    mod = (dryBase[code] || 0) - (1 - wearFrac) * (dryDegrade[code] || 0);
    if (cat === 'inter') mod -= 6.5;
    if (cat === 'wet') mod -= 12.5;
  } else if (code === 'I') {
    mod = cat === 'inter' ? 2.2 : cat === 'wet' ? -3.2 : -8.5;
  } else if (code === 'W') {
    mod = cat === 'wet' ? 2.2 : cat === 'inter' ? -2.4 : -10.5;
  }

  return Number.isFinite(mod) ? mod : 0;
}

function wrongTyreWearMultiplier(tyreCode, cond = resolveWeatherCondition()) {
  const isSlick = ['S', 'M', 'H'].includes(tyreCode);
  if (isSlick) {
    if (cond === 'lluvia_intensa') return 1.75;
    if (cond === 'lluvia_ligera') return 1.45;
    return 1.0;
  }
  if (tyreCode === 'W') {
    if (cond === 'seco' || cond === 'nublado') return 1.85;
    if (cond === 'lluvia_ligera') return 1.25;
    return 1.0;
  }
  if (tyreCode === 'I') {
    if (cond === 'seco' || cond === 'nublado') return 1.55;
    if (cond === 'lluvia_intensa') return 1.25;
    return 1.0;
  }
  return 1.0;
}

function pointsForPosition(position) {
  return [25, 18, 15, 12, 10, 8, 6, 4, 2, 1][position - 1] || 0;
}

function pointsForSprintPosition(position) {
  return [8, 7, 6, 5, 4, 3, 2, 1][position - 1] || 0;
}

function generateRaceWeatherTimeline(totalLaps, baseRainProb) {
  const laps = Math.max(8, safeNum(totalLaps, 57));
  const prob = Math.max(0, Math.min(1, Number(baseRainProb) || 0.15));
  const timeline = [];
  const rainingStart = Math.random() < prob * 0.42;
  let rainStartLap = null;
  let rainEndLap = null;

  if (!rainingStart && Math.random() < Math.min(0.92, prob * 1.15)) {
    rainStartLap = Math.max(3, Math.floor(laps * (0.20 + Math.random() * 0.42)));
    rainEndLap = Math.min(laps, rainStartLap + Math.max(4, Math.floor(laps * (0.18 + Math.random() * 0.24))));
  } else if (rainingStart) {
    rainStartLap = 1;
    rainEndLap = Math.max(4, Math.floor(laps * (0.28 + Math.random() * 0.36)));
  }

  // Nubes previas / posteriores y posibilidad de cielo nublado sin lluvia
  const hasCloudySpell = rainStartLap === null && Math.random() < Math.min(0.75, 0.25 + prob);
  const cloudWindowStart = hasCloudySpell ? Math.max(2, Math.floor(laps * 0.18)) : null;
  const cloudWindowEnd = hasCloudySpell ? Math.min(laps, cloudWindowStart + Math.max(4, Math.floor(laps * 0.35))) : null;

  const heavyPeakStart = rainStartLap !== null
    ? rainStartLap + Math.floor((rainEndLap - rainStartLap) * 0.3)
    : null;
  const heavyPeakEnd = rainStartLap !== null
    ? Math.max(heavyPeakStart, rainStartLap + Math.floor((rainEndLap - rainStartLap) * 0.72))
    : null;
  const reachesHeavy = rainStartLap !== null && Math.random() < Math.min(0.85, 0.28 + prob * 0.85);

  let rolling = rainingStart ? (32 + Math.random() * 48) : 0;
  for (let lap = 1; lap <= laps; lap++) {
    const isWet = rainStartLap !== null && lap >= rainStartLap && lap <= rainEndLap;
    let condition = 'seco';
    let rainIntensity = 0;

    if (isWet) {
      const inPeak = reachesHeavy && heavyPeakStart !== null && lap >= heavyPeakStart && lap <= heavyPeakEnd;
      if (inPeak) {
        rolling = Math.max(74, Math.min(96, (rolling || 76) + (Math.random() - 0.35) * 14));
      } else {
        rolling = Math.max(22, Math.min(64, (rolling || 38) + (Math.random() - 0.45) * 16));
      }
      rainIntensity = Math.round(rolling);
      condition = rainIntensity > 70 ? 'lluvia_intensa' : 'lluvia_ligera';
    } else {
      rolling = 0;
      const nearRain = rainStartLap !== null && (
        (lap >= Math.max(1, rainStartLap - 3) && lap < rainStartLap) ||
        (rainEndLap !== null && lap > rainEndLap && lap <= Math.min(laps, rainEndLap + 3))
      );
      const inCloudWindow = hasCloudySpell && lap >= cloudWindowStart && lap <= cloudWindowEnd;
      if (nearRain || inCloudWindow) {
        condition = 'nublado';
      }
    }

    timeline.push({
      lap,
      rainIntensity,
      condition
    });
  }

  return { timeline, rainStartLap, rainEndLap };
}

function sanitizeRacePositions(list) {
  if (!Array.isArray(list)) return [];
  return list.map((entry, idx) => {
    const tyre = ['S', 'M', 'H', 'I', 'W'].includes(entry?.tyre) ? entry.tyre : 'M';
    const rawGap = Number(entry?.gap);
    const gap = Number.isFinite(rawGap) && rawGap >= 0 ? rawGap : 0;
    const rawLap = Number(entry?.lap);
    const rawProg = Number(entry?.lapProgress);
    const lap = Number.isFinite(rawLap) && rawLap >= 1 ? rawLap : 1;
    const lapProgress = Number.isFinite(rawProg) ? ((rawProg % 1) + 1) % 1 : 0;
    return {
      driver: Array.isArray(entry?.driver) ? entry.driver : ['IA', getActiveTeams()[0][0], '0'],
      position: Number.isFinite(Number(entry?.position)) ? Number(entry.position) : idx + 1,
      gap,
      lap,
      lapProgress,
      totalDistance: Number.isFinite(Number(entry?.totalDistance)) ? Number(entry.totalDistance) : (lap - 1 + lapProgress),
      tyre,
      tyreLaps: Number.isFinite(Number(entry?.tyreLaps)) ? Number(entry.tyreLaps) : tyreMax(tyre),
      stintLaps: Math.max(0, Math.round(safeNum(entry?.stintLaps, 0))),
      pitStops: Number.isFinite(Number(entry?.pitStops)) ? Number(entry.pitStops) : 0,
      pace: Number.isFinite(Number(entry?.pace)) ? Number(entry.pace) : 85,
      drsActive: Boolean(entry?.drsActive),
      lastLapTime: Number.isFinite(Number(entry?.lastLapTime)) ? Number(entry.lastLapTime) : null,
      retired: Boolean(entry?.retired || entry?.dnf),
      dnf: Boolean(entry?.retired || entry?.dnf),
      dnfReason: typeof entry?.dnfReason === 'string' ? entry.dnfReason : null,
      retiredLap: entry?.retiredLap || null,
      compounds: Array.isArray(entry?.compounds) && entry.compounds.length ? entry.compounds : [tyre],
      compoundPitDone: Boolean(entry?.compoundPitDone),
      pittedThisSC: Boolean(entry?.pittedThisSC)
    };
  });
}

/* ---------- Timers & Persistence ---------- */

function stopRaceTicker() {
  if (state.raceTimerId) {
    clearInterval(state.raceTimerId);
    state.raceTimerId = null;
  }
  if (state.radarTimerId) {
    clearInterval(state.radarTimerId);
    state.radarTimerId = null;
  }
}

function stopPitTimer() {
  if (state?.pitTimerId) {
    clearInterval(state.pitTimerId);
    state.pitTimerId = null;
  }
  if (state?.pitTimeoutId) {
    clearTimeout(state.pitTimeoutId);
    state.pitTimeoutId = null;
  }
  if (state?.pitCountdownId) {
    clearTimeout(state.pitCountdownId);
    state.pitCountdownId = null;
  }
  if (Array.isArray(state?.pitCountdownTimeouts)) {
    state.pitCountdownTimeouts.forEach((id) => clearTimeout(id));
    state.pitCountdownTimeouts = [];
  }
}

function clearQualiTimers() {
  if (state.qualiTickId) {
    clearInterval(state.qualiTickId);
    state.qualiTickId = null;
  }
  if (state.qualiDelayId) {
    clearTimeout(state.qualiDelayId);
    state.qualiDelayId = null;
  }
  if (state.gridDelayId) {
    clearTimeout(state.gridDelayId);
    state.gridDelayId = null;
  }
  if (state.lightsFadeId) {
    clearTimeout(state.lightsFadeId);
    state.lightsFadeId = null;
  }
  if (state.lightsAutoTimeoutId) {
    clearTimeout(state.lightsAutoTimeoutId);
    state.lightsAutoTimeoutId = null;
  }
  if (state.lightsIntervalId) {
    clearInterval(state.lightsIntervalId);
    state.lightsIntervalId = null;
  }
  state.lightsSequenceRunning = false;
  document.querySelector('#startLightsScreen')?.remove();
}

function updateTrackRadar() {
  const pathEl = document.querySelector('#liveTrackPath');
  const layerEl = document.querySelector('#trackRadarLayer');
  if (!pathEl || !layerEl || typeof pathEl.getTotalLength !== 'function') return;

  const totalLen = pathEl.getTotalLength();
  if (!Number.isFinite(totalLen) || totalLen <= 0) return;

  const active = (state.racePositions || []).filter((e) => !e.retired);
  if (!active.length) {
    layerEl.innerHTML = '';
    return;
  }

  const baseTime = Math.max(40, circuitBaseTime());
  const leaderProg = ((safeNum(state.radarStep, 0) % 1) + 1) % 1;
  const startPt = pathEl.getPointAtLength(0);

  const ordered = [...active].sort((a, b) => {
    const aIsUser = a.driver[0] === 'TU' ? 1 : 0;
    const bIsUser = b.driver[0] === 'TU' ? 1 : 0;
    return aIsUser - bIsUser;
  });

  const dotsHtml = ordered.map((entry) => {
    const isUser = entry.driver[0] === 'TU';
    const gap = Number.isFinite(entry.gap) ? entry.gap : 0;
    const frac = (((leaderProg - gap / baseTime) % 1) + 1) % 1;
    entry.lapProgress = frac;
    const pt = pathEl.getPointAtLength(frac * totalLen);
    if (!pt) return '';
    const fill = teamHexColor(entry.driver[1]);
    const drvId = isUser ? 'player' : driverCode(entry.driver[0]);
    if (isUser) {
      return `<g class="radar-user-marker" id="car-dot-${drvId}">
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="7.5" fill="none" stroke="#ffd400" stroke-width="1.6" opacity="0.85"></circle>
        <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4.8" fill="${fill}" stroke="#ffffff" stroke-width="1.6"></circle>
      </g>`;
    }
    return `<circle id="car-dot-${drvId}" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.2" fill="${fill}" stroke="#11151d" stroke-width="0.9"></circle>`;
  }).join('');

  const sfLine = startPt
    ? `<circle cx="${startPt.x.toFixed(1)}" cy="${startPt.y.toFixed(1)}" r="2.6" fill="#e4232e" stroke="#ffffff" stroke-width="0.8" opacity="0.95"></circle>`
    : '';

  layerEl.innerHTML = sfLine + dotsHtml;
}

function enterPitFromRace(preselectedCode = null) {
  const userCar = (state.racePositions || []).find((e) => e.driver && e.driver[0] === 'TU');
  if (userCar && (userCar.retired || userCar.dnf)) {
    state.needsPit = false;
    state.radioCall = null;
    showToast('Tu coche ya está retirado de la carrera');
    return;
  }
  stopRaceTicker();
  stopPitTimer();
  state.radioCall = null;
  state.racePhase = 'pit';
  const validCodes = ['S', 'M', 'H', 'I', 'W'];
  state.pitTyre = validCodes.includes(preselectedCode) ? preselectedCode : null;
  render();
}

function updateCarsOnTrack(dtSeconds, speedMult = 1) {
  if (state.racePhase !== 'race' || state.racePaused) return;

  // Countdown para llamada de radio BOX, BOX en modo AUTO
  if (state.radioCall && state.radioCall.active && state.strategy?.mode === 'auto') {
    state.radioCall.countdownSec = Math.max(0, safeNum(state.radioCall.countdownSec, 4) - dtSeconds);
    const cdEl = document.querySelector('#radioCountdownBadge');
    if (cdEl) cdEl.textContent = `${Math.ceil(state.radioCall.countdownSec)}s`;
    if (state.radioCall.countdownSec <= 0) {
      enterPitFromRace(state.radioCall.recommendedTyre);
      return;
    }
  }

  if (state.needsPit) {
    updateTrackRadar();
    return;
  }

  const baseTime = Math.max(45, circuitBaseTime());
  // Escalado jugable: 1x ≈ 5.8-7.5s por vuelta completa en el trazado SVG; 2x/4x multiplican el avance continuo
  const realSecPerLap = state.scActive ? (baseTime * 1.38) / (14 * speedMult) : baseTime / (14 * speedMult);
  const deltaProgress = dtSeconds / Math.max(0.4, realSecPerLap);

  // En Safety Car, agrupar visual y cronométricamente los coches en fila (~0.35s entre coches)
  if (state.scActive) {
    const active = (state.racePositions || []).filter((e) => !e.retired).sort((a, b) => a.position - b.position);
    active.forEach((entry, idx) => {
      const targetGap = idx * 0.35;
      const curGap = Number.isFinite(entry.gap) ? entry.gap : targetGap;
      entry.gap = Number((curGap + (targetGap - curGap) * 0.08).toFixed(3));
    });
  }

  const prevProg = safeNum(state.radarStep, 0);
  const nextProg = prevProg + deltaProgress;
  state.radarStep = nextProg % 1;

  updateTrackRadar();

  // Al completar 1 vuelta completa al circuito SVG (progress >= 1.0), avanza 1 vuelta real en carrera
  if (nextProg >= 1.0) {
    advanceLiveLap();
  }
}

function onRaceTick(dtSeconds) {
  if (state.racePhase !== 'race' || !state.raceStarted || state.racePaused) return;
  const mult = [1, 2, 4].includes(safeNum(state.raceSpeed, 1)) ? safeNum(state.raceSpeed, 1) : 1;
  updateCarsOnTrack(dtSeconds, mult);
}

function startRaceTicker() {
  stopRaceTicker();
  state.radarTimerId = setInterval(() => {
    if (state.racePhase !== 'race') {
      stopRaceTicker();
      return;
    }
    onRaceTick(0.1);
  }, 100);
}

function showToast(text) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(state.toastTimerId);
  state.toastTimerId = setTimeout(() => toast.classList.remove('show'), 2200);
}

function getSaveSlots() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_SAVES_KEY));
    if (Array.isArray(raw) && raw.length === 3) return raw;
  } catch (err) {
    // Ignore
  }
  return [null, null, null];
}

function hasAnySave() {
  return getSaveSlots().some((slot) => slot !== null);
}

function getDriverStandingsSorted(rows = state.currentStandings) {
  const ordered = [...(rows || [])].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));
  const fullName = playerFullName();
  return ordered.map((row) => {
    const isPlayer = row[0] === 'TU';
    return {
      name: isPlayer ? fullName : row[0],
      rawName: row[0],
      team: row[1],
      points: safeNum(row[2], 0),
      isPlayer
    };
  });
}

function saveCurrentCareerToSlot(slotIndex = state?.activeSaveSlot) {
  const idx = Number.isInteger(slotIndex) && slotIndex >= 0 && slotIndex < 3 ? slotIndex : 0;
  state.activeSaveSlot = idx;
  state.firstName = state.playerFirstName || state.firstName || '';
  state.lastName = state.playerLastName || state.lastName || '';
  state.country = state.playerCountryCode || state.country || 'ES';
  state.teamName = state.selectedTeam || state.teamName || '';
  state.seasonYear = state.currentYear || 2026;

  const slots = getSaveSlots();
  const standingsList = getDriverStandingsSorted();
  const playerIdx = standingsList.findIndex((d) => d.isPlayer || d.name === `${state.firstName} ${state.lastName}`.trim());
  const position = playerIdx !== -1 ? playerIdx + 1 : 22;
  const points = playerIdx !== -1 ? standingsList[playerIdx].points : safeNum(state.racePoints, 0);

  const activeCal = getActiveCalendar();
  const cleanSnapshot = {
    ...state,
    calendar: activeCal.map((r) => [...r]),
    seasonCalendar: activeCal.map((r) => [...r]),
    countrySearch: '',
    marketSearch: '',
    raceTimerId: null,
    radarTimerId: null,
    pitTimerId: null,
    pitTimeoutId: null,
    pitCountdownId: null,
    pitCountdownTimeouts: [],
    qualiTickId: null,
    qualiDelayId: null,
    toastTimerId: null,
    confirmReset: false
  };

  slots[idx] = {
    slotIndex: idx,
    updatedAt: Date.now(),
    meta: {
      firstName: state.playerFirstName || '',
      lastName: state.playerLastName || '',
      country: countryEntry(state.playerCountryCode)[0],
      teamName: state.selectedTeam || getActiveTeams()[0][0],
      seasonYear: state.currentYear || 2026,
      round: state.round || 1,
      totalRaces: activeCal.length,
      position,
      points,
      difficulty: DIFFICULTY_CONFIG[state.difficulty] ? state.difficulty : 'hard'
    },
    gameState: JSON.parse(JSON.stringify(cleanSnapshot))
  };

  try {
    localStorage.setItem(STORAGE_SAVES_KEY, JSON.stringify(slots));
  } catch (err) {
    // Ignore storage quota errors
  }
}

function deleteSaveSlot(slotIndex) {
  const idx = Number(slotIndex);
  if (!Number.isInteger(idx) || idx < 0 || idx > 2) return;
  const slots = getSaveSlots();
  slots[idx] = null;
  try {
    localStorage.setItem(STORAGE_SAVES_KEY, JSON.stringify(slots));
  } catch (err) {
    // Ignore
  }
}

function migrateLegacyTeamRecordMap(mapObj) {
  if (!mapObj || typeof mapObj !== 'object') return mapObj;
  const out = {};
  Object.entries(mapObj).forEach(([k, v]) => {
    const newKey = LEGACY_TEAM_ALIASES[k] || k;
    if (!(newKey in out)) out[newKey] = v;
  });
  return out;
}

function migrateLegacyStateEntityNames(gs) {
  if (!gs || typeof gs !== 'object') return gs;

  if (Array.isArray(gs.customTeams)) {
    gs.customTeams = gs.customTeams.map((t, i) => {
      if (!t || typeof t !== 'object') return t;
      const baseName = migrateLegacyTeamName(t.baseName || TEAM_ID_TO_NAME[t.id] || teams[i]?.[0] || 'Team');
      const name = LEGACY_TEAM_ALIASES[String(t.name || '').trim()]
        ? LEGACY_TEAM_ALIASES[String(t.name || '').trim()]
        : (t.name || baseName);
      return { ...t, baseName, name };
    });
  }

  if (typeof gs.selectedTeam === 'string') gs.selectedTeam = migrateLegacyTeamName(gs.selectedTeam);
  if (typeof gs.teamName === 'string') gs.teamName = migrateLegacyTeamName(gs.teamName);
  if (typeof gs.pendingTeamTransfer === 'string') gs.pendingTeamTransfer = migrateLegacyTeamName(gs.pendingTeamTransfer);
  if (typeof gs.pendingLegendTeamTransfer === 'string') gs.pendingLegendTeamTransfer = migrateLegacyTeamName(gs.pendingLegendTeamTransfer);
  if (typeof gs.selectedTeammate === 'string') gs.selectedTeammate = migrateLegacyDriverName(gs.selectedTeammate);

  if (gs.pendingTeammateSigning && typeof gs.pendingTeammateSigning === 'object') {
    if (typeof gs.pendingTeammateSigning.name === 'string') {
      gs.pendingTeammateSigning.name = migrateLegacyDriverName(gs.pendingTeammateSigning.name);
    }
  }

  if (gs.teamRatings && typeof gs.teamRatings === 'object') {
    gs.teamRatings = migrateLegacyTeamRecordMap(gs.teamRatings);
  }
  if (gs.teamInterest && typeof gs.teamInterest === 'object') {
    gs.teamInterest = migrateLegacyTeamRecordMap(gs.teamInterest);
  }

  if (gs.driverCustomizations && typeof gs.driverCustomizations === 'object') {
    Object.values(gs.driverCustomizations).forEach((entry) => {
      if (entry && typeof entry.name === 'string' && LEGACY_DRIVER_ALIASES[entry.name.trim()]) {
        entry.name = LEGACY_DRIVER_ALIASES[entry.name.trim()];
      }
    });
    saveDriverCustomizations(gs.driverCustomizations);
  }

  if (Array.isArray(gs.activeGrid)) {
    gs.activeGrid = gs.activeGrid.map((d) => {
      if (!d || typeof d !== 'object') return d;
      const migratedName = LEGACY_DRIVER_ALIASES[String(d.name || '').trim()] || d.name;
      return {
        ...d,
        name: migratedName,
        team: typeof d.team === 'string' ? migrateLegacyTeamName(d.team) : d.team
      };
    });
  }

  if (Array.isArray(gs.feederPool)) {
    gs.feederPool = gs.feederPool.map((d) => {
      if (!d || typeof d !== 'object') return d;
      const migratedName = LEGACY_DRIVER_ALIASES[String(d.name || '').trim()] || d.name;
      return {
        ...d,
        name: migratedName,
        team: typeof d.team === 'string' ? migrateLegacyTeamName(d.team) : d.team
      };
    });
  }

  if (Array.isArray(gs.currentStandings)) {
    gs.currentStandings = gs.currentStandings.map((r) => {
      if (!Array.isArray(r)) return r;
      const copy = [...r];
      if (copy[0] && copy[0] !== 'TU') copy[0] = migrateLegacyDriverName(copy[0]);
      if (copy[1]) copy[1] = migrateLegacyTeamName(copy[1]);
      return copy;
    });
  }

  if (Array.isArray(gs.constructorStandings)) {
    gs.constructorStandings = gs.constructorStandings.map((r) => {
      if (!Array.isArray(r)) return r;
      const copy = [...r];
      if (copy[0]) copy[0] = migrateLegacyTeamName(copy[0]);
      return copy;
    });
  }

  const migrateCalList = (cal) => {
    if (!Array.isArray(cal)) return;
    cal.forEach((r) => {
      if (!Array.isArray(r)) return;
      const cId = typeof r[6] === 'string' && r[6] ? r[6] : resolveCircuitMeta(r[1], r[2])?.id;
      const known = cId ? circuitMetaById[cId] : null;
      if (known) {
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(r[1])] || normalizeSearch(r[1]) === normalizeSearch(known.country)) {
          r[1] = known.country;
        }
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(r[2])] || normalizeSearch(r[2]) === normalizeSearch(known.circuit)) {
          r[2] = known.circuit;
        }
      }
    });
  };
  migrateCalList(gs.calendar);
  migrateCalList(gs.seasonCalendar);

  if (Array.isArray(gs.completedResults)) {
    gs.completedResults = gs.completedResults.map((res) => {
      if (!res || typeof res !== 'object') return res;
      const next = { ...res };
      if (next.team) next.team = migrateLegacyTeamName(next.team);
      const cId = next.circuitId || resolveCircuitMeta(next.circuit, next.track)?.id;
      const known = cId ? circuitMetaById[cId] : null;
      if (known) {
        if (!next.circuitId) next.circuitId = known.id;
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(next.circuit)]) next.circuit = known.country;
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(next.track)]) next.track = known.circuit;
      }
      if (Array.isArray(next.podium)) {
        next.podium = next.podium.map((p) => ({
          ...p,
          driver: p?.isUser || p?.driver === 'TU' ? p.driver : migrateLegacyDriverName(p?.driver),
          team: p?.team ? migrateLegacyTeamName(p.team) : p?.team
        }));
      }
      if (next.fastestLap && typeof next.fastestLap === 'object') {
        next.fastestLap = {
          ...next.fastestLap,
          driver: next.fastestLap.isUser || next.fastestLap.driver === 'TU'
            ? next.fastestLap.driver
            : migrateLegacyDriverName(next.fastestLap.driver)
        };
      }
      return next;
    });
  }

  if (Array.isArray(gs.careerHistory)) {
    gs.careerHistory = gs.careerHistory.map((h) => (
      h && typeof h === 'object'
        ? { ...h, team: h.team ? migrateLegacyTeamName(h.team) : h.team }
        : h
    ));
  }

  if (gs.circuitTrophyStats && typeof gs.circuitTrophyStats === 'object') {
    Object.values(gs.circuitTrophyStats).forEach((row) => {
      if (!row || typeof row !== 'object') return;
      const known = row.id ? circuitMetaById[row.id] : resolveCircuitMeta(row.country, row.circuit);
      if (known) {
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(row.country)]) row.country = known.country;
        if (LEGACY_CIRCUIT_ALIASES[normalizeSearch(row.circuit)]) row.circuit = known.circuit;
      }
    });
  }

  if (Array.isArray(gs.racePositions)) {
    gs.racePositions = gs.racePositions.map((entry) => {
      if (!entry || !Array.isArray(entry.driver)) return entry;
      const d = [...entry.driver];
      if (d[0] && d[0] !== 'TU') d[0] = migrateLegacyDriverName(d[0]);
      if (d[1]) d[1] = migrateLegacyTeamName(d[1]);
      return { ...entry, driver: d };
    });
  }

  if (gs.fastestLap && typeof gs.fastestLap === 'object' && !gs.fastestLap.isUser && gs.fastestLap.driver) {
    gs.fastestLap = { ...gs.fastestLap, driver: migrateLegacyDriverName(gs.fastestLap.driver) };
  }

  if (gs.gameCareerStats && typeof gs.gameCareerStats === 'object') {
    Object.values(gs.gameCareerStats).forEach((entry) => {
      if (entry && Array.isArray(entry.seasons)) {
        entry.seasons = entry.seasons.map((s) => (
          s && typeof s === 'object' && s.team
            ? { ...s, team: migrateLegacyTeamName(s.team) }
            : s
        ));
      }
    });
  }

  if (Array.isArray(gs.marketLog)) {
    gs.marketLog = gs.marketLog.map((m) => (
      m && typeof m === 'object'
        ? {
            ...m,
            tag: typeof m.tag === 'string' ? m.tag.replace(/\bF1\b/gi, 'GP') : m.tag,
            text: typeof m.text === 'string' ? m.text.replace(/Fórmula 1|Formula 1/gi, 'la categoría reina') : m.text
          }
        : m
    ));
  }

  return gs;
}

function hydrateStateObject(saved, slotIndex = 0) {
  const diff = DIFFICULTY_CONFIG[saved?.difficulty] ? saved.difficulty : 'hard';
  const defaults = createDefaultState(diff, slotIndex);
  const savedYear = Math.max(2026, safeNum(saved?.currentYear || saved?.seasonYear, 2026));
  const savedPrevIds = Array.isArray(saved?.previousYearCircuitIds)
    ? saved.previousYearCircuitIds
    : [];
  const rawSavedCal = Array.isArray(saved?.calendar) && saved.calendar.length >= 17 && saved.calendar.length <= 24
    ? saved.calendar
    : (Array.isArray(saved?.seasonCalendar) && saved.seasonCalendar.length >= 17 && saved.seasonCalendar.length <= 24
      ? saved.seasonCalendar
      : null);
  const normalizedSavedCalendar = rawSavedCal
    ? rawSavedCal.map((r, idx) => normalizeCalendarRow(r, idx)).filter(Boolean)
    : null;

  let hydratedCustomCircuits = Array.isArray(saved?.customCircuits) ? saved.customCircuits : [];
  if (hydratedCustomCircuits.length) {
    hydratedCustomCircuits = hydratedCustomCircuits.map((cc, idx) => {
      const norm = normalizeMasterCircuitEntry(cc, idx, cc && circuitMetaById[cc.id] ? 'builtin' : 'custom');
      if (!norm) return cc;
      if (circuitTracksById[norm.id]) {
        const updated = { ...(typeof cc === 'object' ? cc : {}), ...norm, svgPath: circuitTracksById[norm.id] };
        if ('svg' in updated) updated.svg = circuitTracksById[norm.id];
        if ('trackPath' in updated) updated.trackPath = circuitTracksById[norm.id];
        if ('path' in updated) updated.path = circuitTracksById[norm.id];
        return updated;
      }
      if (!circuitMetaById[norm.id]) {
        customCircuitRegistry[norm.id] = norm;
      }
      return norm;
    });
  }

  races = normalizedSavedCalendar && normalizedSavedCalendar.length >= 17 && normalizedSavedCalendar.length <= 24
    ? normalizedSavedCalendar
    : buildSeasonCalendar(savedYear, savedPrevIds);

  const hydratedCustomTeams = Array.isArray(saved?.customTeams) && saved.customTeams.length === 11
    ? saved.customTeams.map((t, i) => ({
        id: t?.id || NAME_TO_TEAM_ID[teams[i]?.[0]] || `team_${i}`,
        baseName: migrateLegacyTeamName(t?.baseName || TEAM_ID_TO_NAME[t?.id] || teams[i]?.[0] || 'Team'),
        name: LEGACY_TEAM_ALIASES[String(t?.name || '').trim()]
          ? LEGACY_TEAM_ALIASES[String(t?.name || '').trim()]
          : (String(t?.name || teams[i]?.[0] || 'Team').trim() || teams[i]?.[0] || 'Team'),
        pace: Math.max(55, Math.min(99, safeNum(t?.pace, teams[i]?.[1] || 80))),
        color: t?.color || teams[i]?.[2] || 'red'
      }))
    : cloneDefaultCustomTeams();

  const first = typeof saved?.playerFirstName === 'string'
    ? saved.playerFirstName
    : (typeof saved?.firstName === 'string' ? saved.firstName : '');
  const last = typeof saved?.playerLastName === 'string'
    ? saved.playerLastName
    : (typeof saved?.lastName === 'string' ? saved.lastName : '');
  const countryIso = countryEntry(saved?.playerCountryCode || saved?.country || defaults.playerCountryCode)[0];
  const rawSelTeam = saved?.selectedTeam || saved?.teamName || null;
  const selTeam = rawSelTeam ? migrateLegacyTeamName(rawSelTeam) : null;

  const hydrated = {
    ...defaults,
    ...(saved || {}),
    activeSaveSlot: slotIndex,
    difficulty: diff,
    currentYear: savedYear,
    seasonYear: savedYear,
    round: Math.max(1, Math.min(races.length, safeNum(saved?.round, 1))),
    calendar: races.map((r) => [...r]),
    seasonCalendar: races.map((r) => [...r]),
    customCircuits: hydratedCustomCircuits,
    calendarCustomized: Boolean(saved?.calendarCustomized),
    pendingNextSeasonEditor: Boolean(saved?.pendingNextSeasonEditor),
    previousYearCircuitIds: savedPrevIds.length ? savedPrevIds : races.map((r) => r[6]),
    customTeams: hydratedCustomTeams,
    simGpModalOpen: false,
    playerFirstName: first,
    firstName: first,
    playerLastName: last,
    lastName: last,
    playerCountryCode: countryIso,
    country: countryIso,
    selectedTeam: selTeam,
    teamName: selTeam,
    countrySearch: '',
    marketSearch: '',
    marketFilter: typeof saved?.marketFilter === 'string' ? saved.marketFilter : 'eligible',
    paceMode: ['conserve', 'neutral', 'attack'].includes(saved?.paceMode) ? saved.paceMode : 'neutral',
    raceSimSpeed: [1, 2, 4].includes(Number(saved?.raceSpeed ?? saved?.raceSimSpeed)) ? Number(saved?.raceSpeed ?? saved?.raceSimSpeed) : 1,
    raceSpeed: [1, 2, 4].includes(Number(saved?.raceSpeed ?? saved?.raceSimSpeed)) ? Number(saved?.raceSpeed ?? saved?.raceSimSpeed) : 1,
    racePaused: false,
    raceStarted: saved?.racePhase === 'race',
    lightsSequenceRunning: false,
    lightsIntervalId: null,
    pendingPenaltySeconds: Math.max(0, safeNum(saved?.pendingPenaltySeconds, 0)),
    fastestLap: saved?.fastestLap && typeof saved.fastestLap === 'object' ? saved.fastestLap : null,
    weatherForecast: saved?.weatherForecast && typeof saved.weatherForecast === 'object' ? saved.weatherForecast : null,
    weatherRadarOpen: false,
    strategy: saved?.strategy && typeof saved.strategy === 'object'
      ? { ...defaults.strategy, ...saved.strategy }
      : defaults.strategy,
    strategyModalOpen: false,
    radioCall: null,
    pitTyre: saved?.racePhase === 'pit' ? null : saved?.pitTyre,
    teamRatings: saved?.teamRatings && typeof saved.teamRatings === 'object'
      ? { ...cloneDefaultTeamRatings(hydratedCustomTeams), ...migrateLegacyTeamRecordMap(saved.teamRatings) }
      : cloneDefaultTeamRatings(hydratedCustomTeams),
    careerHistory: Array.isArray(saved?.careerHistory) ? saved.careerHistory : [],
    activeGrid: Array.isArray(saved?.activeGrid) && saved.activeGrid.length === 22
      ? saved.activeGrid.map((d) => applyDriverCustomizationToObj(d))
      : defaults.activeGrid,
    feederPool: mergeSavedFeederPool(saved?.feederPool),
    driverCustomizations: (() => {
      const mergedMap = { ...loadDriverCustomizations(), ...(saved?.driverCustomizations && typeof saved.driverCustomizations === 'object' ? saved.driverCustomizations : {}) };
      Object.values(mergedMap).forEach((entry) => {
        if (entry && typeof entry.name === 'string' && LEGACY_DRIVER_ALIASES[entry.name.trim()]) {
          entry.name = LEGACY_DRIVER_ALIASES[entry.name.trim()];
        }
      });
      saveDriverCustomizations(mergedMap);
      return mergedMap;
    })(),
    retiredDriverIds: Array.isArray(saved?.retiredDriverIds) ? saved.retiredDriverIds : [],
    marketLog: Array.isArray(saved?.marketLog) ? saved.marketLog : [],
    pendingTeamTransfer: typeof saved?.pendingTeamTransfer === 'string' ? migrateLegacyTeamName(saved.pendingTeamTransfer) : null,
    pendingLegendTeamTransfer: typeof saved?.pendingLegendTeamTransfer === 'string' ? migrateLegacyTeamName(saved.pendingLegendTeamTransfer) : null,
    pendingTeammateSigning: saved?.pendingTeammateSigning && typeof saved.pendingTeammateSigning === 'object'
      ? saved.pendingTeammateSigning
      : null,
    teamInterest: saved?.teamInterest && typeof saved.teamInterest === 'object'
      ? { ...createInitialTeamInterest(selTeam, hydratedCustomTeams), ...migrateLegacyTeamRecordMap(saved.teamInterest) }
      : createInitialTeamInterest(selTeam, hydratedCustomTeams),
    teamConfidence: Math.max(10, Math.min(100, safeNum(saved?.teamConfidence, 62))),
    contractModalOpen: false,
    contractOffers: null,
    contractConfirmModal: null,
    midSeasonMarketShownYear: safeNum(saved?.midSeasonMarketShownYear, 0) || null,
    endSeasonMarketShownYear: safeNum(saved?.endSeasonMarketShownYear, 0) || null,
    lastInterestSummary: '',
    hadRainInRace: Boolean(saved?.hadRainInRace),
    lastDnfRadio: typeof saved?.lastDnfRadio === 'string' ? saved.lastDnfRadio : '',
    lightsAutoTimeoutId: null,
    carUpgrades: saved?.carUpgrades && typeof saved.carUpgrades === 'object'
      ? {
          motor: Math.max(0, safeNum(saved.carUpgrades.motor, 0)),
          aero: Math.max(0, safeNum(saved.carUpgrades.aero, 0)),
          chassis: Math.max(0, safeNum(saved.carUpgrades.chassis, 0)),
          electronics: Math.max(0, safeNum(saved.carUpgrades.electronics, 0))
        }
      : { ...defaults.carUpgrades },
    carStats: { ...defaults.carStats, ...(saved?.carStats || {}) },
    driverStats: normalizePlayerDriverStats(saved?.driverStats),
    teammateRndProgress: Math.max(0, Math.min(99, safeNum(saved?.teammateRndProgress, 0))),
    sponsors: saved?.sponsors && typeof saved.sponsors === 'object'
      ? {
          year: safeNum(saved.sponsors.year, savedYear),
          confirmed: Boolean(saved.sponsors.confirmed),
          primaryId: saved.sponsors.primaryId || null,
          secondaryIds: Array.isArray(saved.sponsors.secondaryIds) ? saved.sponsors.secondaryIds.slice(0, 2) : []
        }
      : { year: savedYear, confirmed: false, primaryId: null, secondaryIds: [] },
    sponsorModalOpen: false,
    sponsorDraftPrimary: null,
    sponsorDraftSecondary: [],
    pendingStartAfterSponsors: false,
    staff: { ...defaults.staff, ...(saved?.staff || {}) },
    seasonPoints: { ...defaults.seasonPoints, ...(saved?.seasonPoints || {}) },
    seasonPoles: Math.max(0, safeNum(saved?.seasonPoles, 0)),
    currentStandings: Array.isArray(saved?.currentStandings) && saved.currentStandings.length
      ? saved.currentStandings
      : defaults.currentStandings,
    constructorStandings: Array.isArray(saved?.constructorStandings) && saved.constructorStandings.length
      ? saved.constructorStandings
      : defaults.constructorStandings,
    completedResults: Array.isArray(saved?.completedResults) ? saved.completedResults : [],
    racePositions: sanitizeRacePositions(saved?.racePositions),
    gameCareerStats: saved?.gameCareerStats && typeof saved.gameCareerStats === 'object'
      ? saved.gameCareerStats
      : {},
    teamCareerStats: saved?.teamCareerStats && typeof saved.teamCareerStats === 'object'
      ? saved.teamCareerStats
      : {},
    careerStatEvents: saved?.careerStatEvents && typeof saved.careerStatEvents === 'object'
      ? {
          polesRecorded: Array.isArray(saved.careerStatEvents.polesRecorded) ? [...saved.careerStatEvents.polesRecorded] : [],
          racesRecorded: Array.isArray(saved.careerStatEvents.racesRecorded) ? [...saved.careerStatEvents.racesRecorded] : [],
          seasonsRecorded: Array.isArray(saved.careerStatEvents.seasonsRecorded) ? [...saved.careerStatEvents.seasonsRecorded] : [],
          teamPolesRecorded: Array.isArray(saved.careerStatEvents.teamPolesRecorded) ? [...saved.careerStatEvents.teamPolesRecorded] : [],
          teamRacesRecorded: Array.isArray(saved.careerStatEvents.teamRacesRecorded) ? [...saved.careerStatEvents.teamRacesRecorded] : [],
          teamSeasonsRecorded: Array.isArray(saved.careerStatEvents.teamSeasonsRecorded) ? [...saved.careerStatEvents.teamSeasonsRecorded] : [],
          sprintRacesRecorded: Array.isArray(saved.careerStatEvents.sprintRacesRecorded) ? [...saved.careerStatEvents.sprintRacesRecorded] : [],
          h2hQualiRecorded: Array.isArray(saved.careerStatEvents.h2hQualiRecorded) ? [...saved.careerStatEvents.h2hQualiRecorded] : [],
          h2hRacesRecorded: Array.isArray(saved.careerStatEvents.h2hRacesRecorded) ? [...saved.careerStatEvents.h2hRacesRecorded] : []
        }
      : {
          polesRecorded: [],
          racesRecorded: [],
          seasonsRecorded: [],
          teamPolesRecorded: [],
          teamRacesRecorded: [],
          teamSeasonsRecorded: [],
          sprintRacesRecorded: [],
          h2hQualiRecorded: [],
          h2hRacesRecorded: []
        },
    seasonDriverTallies: saved?.seasonDriverTallies && typeof saved.seasonDriverTallies === 'object'
      ? saved.seasonDriverTallies
      : {},
    seasonTeamTallies: saved?.seasonTeamTallies && typeof saved.seasonTeamTallies === 'object'
      ? saved.seasonTeamTallies
      : {},
    weekendStage: saved?.weekendStage === 'sprint' ? 'sprint' : 'gp',
    weatherCondition: ['seco', 'nublado', 'lluvia_ligera', 'lluvia_intensa'].includes(saved?.weatherCondition)
      ? saved.weatherCondition
      : (saved?.raceWeather === 'lluvia' ? (safeNum(saved?.rainPercent, 0) > 70 ? 'lluvia_intensa' : 'lluvia_ligera') : 'seco'),
    weatherAlert: saved?.weatherAlert && typeof saved.weatherAlert === 'object' ? saved.weatherAlert : null,
    h2hStats: saved?.h2hStats && typeof saved.h2hStats === 'object'
      ? {
          season: { ...createZeroH2HBlock(), ...(saved.h2hStats.season || {}) },
          career: { ...createZeroH2HBlock(), ...(saved.h2hStats.career || {}) }
        }
      : { season: createZeroH2HBlock(), career: createZeroH2HBlock() },
    circuitTrophyStats: saved?.circuitTrophyStats && typeof saved.circuitTrophyStats === 'object'
      ? saved.circuitTrophyStats
      : {},
    raceTimerId: null,
    radarTimerId: null,
    pitTimerId: null,
    pitTimeoutId: null,
    pitCountdownId: null,
    pitCountdownTimeouts: [],
    qualiTickId: null,
    qualiDelayId: null,
    toastTimerId: null,
    lightTimer: false,
    startReady: false,
    confirmReset: false
  };
  migrateLegacyStateEntityNames(hydrated);
  reconstructGameCareerStatsIfNeeded(hydrated, saved);
  reconstructTeamCareerStatsIfNeeded(hydrated, saved);
  reconstructH2HAndTrophiesIfNeeded(hydrated, saved);
  syncFeederPoolWithGrid(hydrated);
  return hydrated;
}

function loadCareerFromSlot(slotIndex) {
  const idx = Number(slotIndex);
  const slots = getSaveSlots();
  const slot = slots[idx];
  if (!slot || !slot.gameState) return false;

  stopRaceTicker();
  stopPitTimer();
  clearQualiTimers();
  state = hydrateStateObject(slot.gameState, idx);
  appScreen = 'game';
  if (state.racePhase === 'race' && !state.needsPit) {
    startRaceTicker();
  }
  return true;
}

function saveGame() {
  saveCurrentCareerToSlot(state?.activeSaveSlot ?? 0);
}

function migrateLegacySaveIfNeeded() {
  try {
    if (hasAnySave()) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object' || !saved.seasonTeamChosen) return;
    state = hydrateStateObject(saved, 0);
    saveCurrentCareerToSlot(0);
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // Ignore
  }
}

function migrateLegacyCircuitEntrySvg(item) {
  if (!item) return false;
  if (Array.isArray(item)) {
    const idGuess = typeof item[6] === 'string' && item[6] ? item[6] : resolveCircuitMeta(item[1], item[2])?.id;
    const latestSvg = idGuess && circuitTracksById[idGuess];
    if (latestSvg && typeof item[9] === 'string' && item[9] !== latestSvg) {
      item[9] = latestSvg;
      return true;
    }
    return false;
  }
  if (typeof item === 'object') {
    const rawId = typeof item.id === 'string' ? item.id.trim() : '';
    const knownById = rawId && (circuitMetaById[rawId] || circuitTracksById[rawId]);
    const matchedId = knownById
      ? rawId
      : (!rawId ? (resolveCircuitMeta(item.country || item.pais || item.gp, item.circuit || item.name || item.trackName || item.title)?.id || '') : '');
    const latestSvg = matchedId && circuitTracksById[matchedId];
    if (!latestSvg) return false;
    let changed = false;
    ['svgPath', 'svg', 'trackPath', 'path'].forEach((field) => {
      if (typeof item[field] === 'string' && item[field] !== latestSvg) {
        item[field] = latestSvg;
        changed = true;
      }
    });
    if (!item.svgPath && !item.svg && !item.trackPath && !item.path) {
      item.svgPath = latestSvg;
      changed = true;
    }
    return changed;
  }
  return false;
}

function migrateLegacyCircuitSvgsInGameState(gs) {
  if (!gs || typeof gs !== 'object') return false;
  let changed = false;
  ['customCircuits', 'circuits', 'calendar', 'seasonCalendar', 'draftCalendar'].forEach((prop) => {
    if (Array.isArray(gs[prop])) {
      gs[prop].forEach((entry) => {
        if (migrateLegacyCircuitEntrySvg(entry)) changed = true;
      });
    }
  });
  if (Array.isArray(gs.draftCalendar)) {
    const existingIds = new Set(gs.draftCalendar.map((e) => (Array.isArray(e) ? e[6] : e?.id)).filter(Boolean));
    ALL_CIRCUITS.forEach((c) => {
      if (!existingIds.has(c.id)) {
        gs.draftCalendar.push({
          ...c,
          flag: '',
          svgPath: circuitTracksById[c.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
          tyreWear: CIRCUIT_TRAITS_BY_ID[c.id]?.tyreWear ?? 1.0,
          overtake: CIRCUIT_TRAITS_BY_ID[c.id]?.overtake ?? 0,
          isBase2026: false,
          isCustom: false,
          enabled: false
        });
        changed = true;
      }
    });
  }
  return changed;
}

function migrateLegacyCircuitSvgsInStorage() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || (!key.startsWith('pitwall26') && !key.toLowerCase().includes('circuit'))) continue;
      const raw = localStorage.getItem(key);
      if (!raw || (raw[0] !== '{' && raw[0] !== '[')) continue;
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (_) {
        continue;
      }
      let changed = false;
      if (Array.isArray(parsed)) {
        parsed.forEach((item) => {
          if (item && typeof item === 'object' && item.gameState) {
            if (migrateLegacyCircuitSvgsInGameState(item.gameState)) changed = true;
          } else if (migrateLegacyCircuitEntrySvg(item)) {
            changed = true;
          }
        });
      } else if (parsed && typeof parsed === 'object') {
        if (migrateLegacyCircuitSvgsInGameState(parsed)) changed = true;
        if (Array.isArray(parsed.slots)) {
          parsed.slots.forEach((slot) => {
            if (slot && typeof slot === 'object' && slot.gameState) {
              if (migrateLegacyCircuitSvgsInGameState(slot.gameState)) changed = true;
            }
          });
        }
      }
      if (changed) {
        localStorage.setItem(key, JSON.stringify(parsed));
      }
    }
  } catch (_) {
    // Ignore storage migration errors
  }
}

function loadGame() {
  migrateLegacySaveIfNeeded();
  migrateLegacyCircuitSvgsInStorage();
  const slots = getSaveSlots();
  const activeIdx = Number.isInteger(state?.activeSaveSlot) ? state.activeSaveSlot : 0;
  const chosenSlot = slots[activeIdx] || slots.find((s) => s !== null);
  if (chosenSlot?.gameState) {
    state = hydrateStateObject(chosenSlot.gameState, chosenSlot.slotIndex ?? 0);
  }
}

let backupImportOpen = false;
let backupStatus = null;

function collectPitwallStorageMap() {
  const knownKeys = new Set([
    STORAGE_SAVES_KEY,
    STORAGE_SETTINGS_KEY,
    STORAGE_VOLUME_KEY,
    STORAGE_SFX_KEY,
    STORAGE_KEY,
    STORAGE_DRIVER_CUSTOMIZATIONS_KEY,
    STORAGE_QUICK_GUIDE_KEY
  ]);
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('pitwall26')) knownKeys.add(k);
    }
  } catch (_) {
    // Ignore
  }
  const storageMap = {};
  knownKeys.forEach((k) => {
    try {
      const raw = localStorage.getItem(k);
      if (raw === null) return;
      const trimmed = String(raw).replace(/^\uFEFF/, '').trim();
      if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
        try {
          storageMap[k] = JSON.parse(trimmed);
          return;
        } catch (_) {
          // Keep raw string if not JSON
        }
      }
      storageMap[k] = raw;
    } catch (_) {
      // Ignore
    }
  });
  return storageMap;
}

function serializeGameState(srcState = state) {
  if (!srcState || typeof srcState !== 'object') return null;
  const activeCal = (Array.isArray(srcState.calendar) && srcState.calendar.length)
    ? srcState.calendar
    : getActiveCalendar();
  return JSON.parse(JSON.stringify({
    ...srcState,
    calendar: activeCal.map((r) => (Array.isArray(r) ? [...r] : r)),
    seasonCalendar: activeCal.map((r) => (Array.isArray(r) ? [...r] : r)),
    countrySearch: '',
    marketSearch: '',
    raceTimerId: null,
    radarTimerId: null,
    pitTimerId: null,
    pitTimeoutId: null,
    pitCountdownId: null,
    pitCountdownTimeouts: [],
    qualiTickId: null,
    qualiDelayId: null,
    toastTimerId: null,
    lightsIntervalId: null,
    lightsAutoTimeoutId: null,
    lightsFadeId: null,
    confirmReset: false
  }));
}

function buildBackupJsonString() {
  const activeSlotIdx = Number.isInteger(state?.activeSaveSlot) ? state.activeSaveSlot : 0;
  if (typeof state !== 'undefined' && state) {
    if (state.driverCustomizations && typeof state.driverCustomizations === 'object') {
      saveDriverCustomizations({ ...loadDriverCustomizations(), ...state.driverCustomizations });
    }
    if (state.seasonTeamChosen || state.selectedTeam) {
      saveCurrentCareerToSlot(activeSlotIdx);
    }
  }
  saveAppSettings();

  const storageMap = collectPitwallStorageMap();
  const snapshotState = state ? serializeGameState(state) : null;
  const customizations = loadDriverCustomizations();

  const payload = {
    app: 'PITWALL26',
    version: 2,
    exportedAt: new Date().toISOString(),
    activeSaveSlot: activeSlotIdx,
    settings: { ...appSettings },
    musicVolume: clampMusicVolume(appSettings.musicVolume),
    driverCustomizations: customizations,
    teams: snapshotState?.customTeams || cloneDefaultCustomTeams(),
    drivers: snapshotState?.activeGrid || cloneInitialActiveGrid(),
    otherDrivers: snapshotState?.feederPool || cloneInitialFeederPool(),
    calendar: snapshotState?.calendar || getActiveCalendar(),
    currentState: snapshotState,
    storage: storageMap
  };
  return JSON.stringify(payload, null, 2);
}

function copyTextToClipboard(text) {
  if (typeof window !== 'undefined' && window.PitwallNative && typeof window.PitwallNative.copyToClipboard === 'function') {
    try {
      window.PitwallNative.copyToClipboard(text);
      return Promise.resolve(true);
    } catch (_) {
      // Fallback below
    }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopyText(text));
  }
  return Promise.resolve(fallbackCopyText(text));
}

function fallbackCopyText(text) {
  if (typeof document === 'undefined' || !document.createElement || !document.body) return false;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = typeof document.execCommand === 'function' ? document.execCommand('copy') : false;
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch (_) {
    return false;
  }
}

function exportPitwallBackup() {
  const jsonText = buildBackupJsonString();
  let downloaded = false;

  if (typeof window !== 'undefined' && window.PitwallNative && typeof window.PitwallNative.saveBackupJson === 'function') {
    window.onNativeBackupSaved = (savedOk) => {
      if (savedOk) {
        backupStatus = { type: 'ok', text: t('backupExportNativeOk') };
        showToast(t('backupExportNativeOk'));
        if (appScreen === 'settings') render();
      }
    };
    copyTextToClipboard(jsonText);
    try {
      window.PitwallNative.saveBackupJson('pitwall26_backup.json', jsonText);
      downloaded = true;
    } catch (_) {
      downloaded = false;
    }
    backupStatus = { type: 'ok', text: t('backupClipboardOk') };
    showToast(t('backupClipboardOk'));
    if (appScreen === 'settings') render();
    return { ok: true, jsonText, downloaded };
  }

  if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && typeof document !== 'undefined' && document.body) {
    try {
      const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pitwall26_backup.json';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      downloaded = true;
    } catch (_) {
      downloaded = false;
    }
  }

  copyTextToClipboard(jsonText).then((copied) => {
    const msg = downloaded || copied ? t('backupExportOk') : t('backupClipboardOk');
    backupStatus = { type: 'ok', text: msg };
    showToast(msg);
    if (appScreen === 'settings') render();
  });

  return { ok: true, jsonText, downloaded };
}

function cleanRawBackupJsonText(rawText) {
  if (typeof rawText !== 'string') return '';
  let text = rawText.replace(/^\uFEFF/, '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  const fencedMatch = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fencedMatch && fencedMatch[1]) {
    text = fencedMatch[1].trim();
  }
  return text;
}

function normalizeImportedGameState(rawObj, fallbackRoot = null, slotIdx = 0) {
  const src = (rawObj && typeof rawObj === 'object' && !Array.isArray(rawObj)) ? { ...rawObj } : {};
  const root = (fallbackRoot && typeof fallbackRoot === 'object' && !Array.isArray(fallbackRoot)) ? fallbackRoot : {};

  if (!src.customTeams && Array.isArray(src.teams)) {
    src.customTeams = src.teams;
  } else if (!src.customTeams && Array.isArray(root.teams)) {
    src.customTeams = root.teams;
  }
  if (!src.activeGrid && Array.isArray(src.drivers)) {
    src.activeGrid = src.drivers;
  } else if (!src.activeGrid && Array.isArray(root.drivers)) {
    src.activeGrid = root.drivers;
  }
  if (!src.feederPool && Array.isArray(src.otherDrivers)) {
    src.feederPool = src.otherDrivers;
  } else if (!src.feederPool && Array.isArray(root.otherDrivers)) {
    src.feederPool = root.otherDrivers;
  }
  if (!src.calendar && Array.isArray(root.calendar)) {
    src.calendar = root.calendar;
  }
  if (!src.driverCustomizations && root.driverCustomizations && typeof root.driverCustomizations === 'object') {
    src.driverCustomizations = root.driverCustomizations;
  }
  if (src.seasonTeamChosen === undefined && src.selectedTeam) {
    src.seasonTeamChosen = true;
  }
  return hydrateStateObject(src, slotIdx);
}

function buildImportedSlotEntry(hydrated, slotIdx, existingSlot = null) {
  const gs = serializeGameState(hydrated);
  const standings = Array.isArray(hydrated.currentStandings) ? [...hydrated.currentStandings] : [];
  standings.sort((a, b) => safeNum(b?.[2], 0) - safeNum(a?.[2], 0));
  const tuIdx = standings.findIndex((r) => r && r[0] === 'TU');
  const existingMeta = (existingSlot?.meta && typeof existingSlot.meta === 'object') ? existingSlot.meta : {};
  const totalRaces = Array.isArray(gs?.calendar) && gs.calendar.length ? gs.calendar.length : 23;
  return {
    slotIndex: slotIdx,
    updatedAt: Number.isFinite(Number(existingSlot?.updatedAt)) ? Number(existingSlot.updatedAt) : Date.now(),
    meta: {
      firstName: existingMeta.firstName || hydrated.playerFirstName || '',
      lastName: existingMeta.lastName || hydrated.playerLastName || '',
      country: existingMeta.country || countryEntry(hydrated.playerCountryCode)[0],
      teamName: existingMeta.teamName || existingSlot?.teamName || hydrated.selectedTeam || getActiveTeams()[0][0],
      seasonYear: safeNum(existingMeta.seasonYear, hydrated.currentYear || 2026),
      round: safeNum(existingMeta.round, hydrated.round || 1),
      totalRaces: safeNum(existingMeta.totalRaces, totalRaces),
      position: tuIdx >= 0 ? tuIdx + 1 : safeNum(existingMeta.position, 22),
      points: tuIdx >= 0 ? safeNum(standings[tuIdx][2], 0) : safeNum(existingMeta.points, hydrated.seasonPoints?.driver || 0),
      difficulty: DIFFICULTY_CONFIG[existingMeta.difficulty] ? existingMeta.difficulty : hydrated.difficulty
    },
    gameState: gs
  };
}

function normalizeImportedSlotsArray(rawSlots, fallbackRoot = null) {
  const out = [null, null, null];
  const arr = Array.isArray(rawSlots) ? rawSlots : [];
  for (let i = 0; i < 3; i++) {
    const slot = arr[i];
    if (!slot || typeof slot !== 'object' || Array.isArray(slot)) continue;
    const rawGs = (slot.gameState && typeof slot.gameState === 'object' && !Array.isArray(slot.gameState))
      ? slot.gameState
      : ((slot.selectedTeam || slot.customTeams || slot.teams || slot.activeGrid || slot.drivers || slot.calendar) ? slot : null);
    if (!rawGs) continue;
    const hydrated = normalizeImportedGameState(rawGs, fallbackRoot, i);
    out[i] = buildImportedSlotEntry(hydrated, i, slot);
  }
  return out;
}

function parseJsonSafeMaybe(val) {
  if (typeof val !== 'string') return val;
  const cleaned = cleanRawBackupJsonText(val);
  if (!cleaned) return null;
  try {
    return JSON.parse(cleaned);
  } catch (_) {
    return val;
  }
}

function parseAndValidateBackup(rawText) {
  const cleaned = cleanRawBackupJsonText(rawText);
  if (!cleaned) {
    return { valid: false, error: t('backupImportInvalid') };
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    const detail = err && err.message ? ` (${err.message})` : '';
    return { valid: false, error: `${t('backupImportInvalid')}${detail}` };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { valid: false, error: t('backupImportInvalid') };
  }

  // Unwrap optional container envelopes like { data: ... } or { backup: ... }
  if (!Array.isArray(parsed) && !parsed.storage && !Object.keys(parsed).some((k) => k.startsWith('pitwall26'))) {
    if (parsed.data && typeof parsed.data === 'object') parsed = parsed.data;
    else if (parsed.backup && typeof parsed.backup === 'object') parsed = parsed.backup;
  }

  const validated = {};
  let preferredSlotIdx = Number.isInteger(parsed?.activeSaveSlot) ? Math.max(0, Math.min(2, parsed.activeSaveSlot)) : -1;

  // Case 1: Array of save slots directly
  if (Array.isArray(parsed)) {
    const normalizedSlots = normalizeImportedSlotsArray(parsed);
    if (!normalizedSlots.some(Boolean)) {
      return { valid: false, error: t('backupImportInvalid') };
    }
    validated[STORAGE_SAVES_KEY] = JSON.stringify(normalizedSlots);
    return { valid: true, storage: validated, preferredSlotIdx: 0 };
  }

  // Extract storage map whether nested in parsed.storage or directly at top level
  let rawStorage = {};
  if (parsed.storage && typeof parsed.storage === 'object' && !Array.isArray(parsed.storage)) {
    rawStorage = { ...parsed.storage };
  }
  Object.entries(parsed).forEach(([k, v]) => {
    if (typeof k === 'string' && k.startsWith('pitwall26') && rawStorage[k] === undefined) {
      rawStorage[k] = v;
    }
  });

  // Process all pitwall26* keys gracefully
  Object.entries(rawStorage).forEach(([key, rawVal]) => {
    if (typeof key !== 'string' || !key.startsWith('pitwall26') || rawVal === null || rawVal === undefined) return;
    const val = parseJsonSafeMaybe(rawVal);

    if (key === STORAGE_SAVES_KEY) {
      const slotList = Array.isArray(val) ? val : (Array.isArray(val?.slots) ? val.slots : [val]);
      const normalized = normalizeImportedSlotsArray(slotList, parsed);
      if (normalized.some(Boolean)) {
        validated[STORAGE_SAVES_KEY] = JSON.stringify(normalized);
      }
    } else if (/save/i.test(key) && key !== STORAGE_KEY && (Array.isArray(val) || Array.isArray(val?.slots))) {
      const slotList = Array.isArray(val) ? val : val.slots;
      const normalized = normalizeImportedSlotsArray(slotList, parsed);
      if (normalized.some(Boolean) && !validated[STORAGE_SAVES_KEY]) {
        validated[STORAGE_SAVES_KEY] = JSON.stringify(normalized);
      }
    } else if (key === STORAGE_KEY) {
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        const hydrated = normalizeImportedGameState(val, parsed, 0);
        if (!validated[STORAGE_SAVES_KEY]) {
          const singleSlot = normalizeImportedSlotsArray([{ slotIndex: 0, updatedAt: Date.now(), gameState: hydrated }], parsed);
          validated[STORAGE_SAVES_KEY] = JSON.stringify(singleSlot);
        }
      }
    } else if (key === STORAGE_SETTINGS_KEY) {
      const obj = (val && typeof val === 'object' && !Array.isArray(val)) ? val : {};
      validated[key] = JSON.stringify({
        darkMode: typeof obj.darkMode === 'boolean' ? obj.darkMode : Boolean(appSettings.darkMode),
        lang: obj.lang === 'en' ? 'en' : 'es',
        musicVolume: clampMusicVolume(obj.musicVolume ?? parsed.musicVolume ?? appSettings.musicVolume),
        sfxEnabled: typeof obj.sfxEnabled === 'boolean' ? obj.sfxEnabled : (appSettings.sfxEnabled !== false)
      });
    } else if (key === STORAGE_VOLUME_KEY) {
      validated[key] = String(clampMusicVolume(val));
    } else if (key === STORAGE_SFX_KEY) {
      validated[key] = String(val === false || val === 'false' || val === '0' ? false : true);
    } else if (key === STORAGE_DRIVER_CUSTOMIZATIONS_KEY) {
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        validated[key] = JSON.stringify(val);
      }
    } else {
      validated[key] = typeof rawVal === 'string' ? rawVal : JSON.stringify(rawVal);
    }
  });

  // Case 2: Flat JSON fields (currentState, gameState, state, slots, teams, drivers, otherDrivers, calendar, settings, driverCustomizations)
  if (!validated[STORAGE_DRIVER_CUSTOMIZATIONS_KEY] && parsed.driverCustomizations && typeof parsed.driverCustomizations === 'object' && !Array.isArray(parsed.driverCustomizations)) {
    validated[STORAGE_DRIVER_CUSTOMIZATIONS_KEY] = JSON.stringify(parsed.driverCustomizations);
  }
  if (!validated[STORAGE_SETTINGS_KEY] && (parsed.settings || parsed.appSettings)) {
    const sObj = (parsed.settings && typeof parsed.settings === 'object') ? parsed.settings : parsed.appSettings;
    if (sObj && typeof sObj === 'object') {
      validated[STORAGE_SETTINGS_KEY] = JSON.stringify({
        darkMode: typeof sObj.darkMode === 'boolean' ? sObj.darkMode : Boolean(appSettings.darkMode),
        lang: sObj.lang === 'en' ? 'en' : 'es',
        musicVolume: clampMusicVolume(sObj.musicVolume ?? parsed.musicVolume ?? appSettings.musicVolume),
        sfxEnabled: typeof sObj.sfxEnabled === 'boolean' ? sObj.sfxEnabled : (appSettings.sfxEnabled !== false)
      });
    }
  }
  if (!validated[STORAGE_VOLUME_KEY] && parsed.musicVolume !== undefined) {
    validated[STORAGE_VOLUME_KEY] = String(clampMusicVolume(parsed.musicVolume));
  }

  // If no valid saves array yet, inspect slots/currentState/gameState/state or flat game fields
  const hasAnyValidSaveSlot = () => {
    if (!validated[STORAGE_SAVES_KEY]) return false;
    try {
      const arr = JSON.parse(validated[STORAGE_SAVES_KEY]);
      return Array.isArray(arr) && arr.some((s) => s && s.gameState);
    } catch (_) {
      return false;
    }
  };

  if (!hasAnyValidSaveSlot()) {
    if (Array.isArray(parsed.slots)) {
      const fromSlots = normalizeImportedSlotsArray(parsed.slots, parsed);
      if (fromSlots.some(Boolean)) {
        validated[STORAGE_SAVES_KEY] = JSON.stringify(fromSlots);
      }
    }
  }

  if (!hasAnyValidSaveSlot()) {
    const flatCandidate = (parsed.currentState && typeof parsed.currentState === 'object')
      ? parsed.currentState
      : ((parsed.gameState && typeof parsed.gameState === 'object')
        ? parsed.gameState
        : ((parsed.state && typeof parsed.state === 'object')
          ? parsed.state
          : ((parsed.teams || parsed.customTeams || parsed.drivers || parsed.activeGrid || parsed.otherDrivers || parsed.feederPool || parsed.calendar || parsed.seasonCalendar || parsed.selectedTeam || parsed.currentStandings || parsed.round || parsed.currentYear) ? parsed : null)));

    if (flatCandidate) {
      const slotIdx = preferredSlotIdx >= 0 ? preferredSlotIdx : 0;
      const hydrated = normalizeImportedGameState(flatCandidate, parsed, slotIdx);
      const slotsArr = [null, null, null];
      slotsArr[slotIdx] = buildImportedSlotEntry(hydrated, slotIdx, null);
      validated[STORAGE_SAVES_KEY] = JSON.stringify(slotsArr);
      preferredSlotIdx = slotIdx;
    }
  }

  // Even if JSON only contained settings or driverCustomizations, preserve cleanly if any recognized data exists
  if (Object.keys(validated).length === 0) {
    // Last fallback: wrap generic object as a gameState with defaults filled in
    const hydrated = normalizeImportedGameState(parsed, parsed, 0);
    const slotsArr = [null, null, null];
    slotsArr[0] = buildImportedSlotEntry(hydrated, 0, null);
    validated[STORAGE_SAVES_KEY] = JSON.stringify(slotsArr);
    preferredSlotIdx = 0;
  }

  return { valid: true, storage: validated, preferredSlotIdx };
}

function importPitwallBackup(rawText) {
  const check = parseAndValidateBackup(rawText);
  if (!check.valid) {
    backupStatus = { type: 'err', text: check.error };
    showToast(check.error);
    if (appScreen === 'settings') render();
    return false;
  }

  try {
    const existingKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('pitwall26')) existingKeys.push(k);
    }
    existingKeys.forEach((k) => localStorage.removeItem(k));
    Object.entries(check.storage).forEach(([k, v]) => {
      localStorage.setItem(k, String(v));
    });
  } catch (err) {
    const msg = `${t('backupImportInvalid')} (${err?.message || 'Storage error'})`;
    backupStatus = { type: 'err', text: msg };
    showToast(msg);
    if (appScreen === 'settings') render();
    return false;
  }

  stopRaceTicker();
  stopPitTimer();
  clearQualiTimers();
  preSeasonDraft = null;
  preEditorSwapState = null;
  preEditorConfirmModalOpen = false;

  appSettings = loadAppSettings();
  applyTheme();
  setMusicVolume(appSettings.musicVolume);

  const initialCal = buildSeasonCalendar(2026);
  state = createDefaultState('hard', 0);
  state.driverCustomizations = loadDriverCustomizations();
  setActiveCalendar(initialCal);

  migrateLegacyCircuitSvgsInStorage();
  const slots = getSaveSlots();
  let bestSlotIdx = (Number.isInteger(check.preferredSlotIdx) && slots[check.preferredSlotIdx]?.gameState)
    ? check.preferredSlotIdx
    : -1;
  let bestUpdatedAt = -1;
  if (bestSlotIdx === -1) {
    slots.forEach((slot, idx) => {
      if (slot && slot.gameState) {
        const ts = safeNum(slot.updatedAt, 0);
        if (bestSlotIdx === -1 || ts > bestUpdatedAt) {
          bestSlotIdx = idx;
          bestUpdatedAt = ts;
        }
      }
    });
  }

  backupImportOpen = false;
  backupStatus = { type: 'ok', text: t('backupImportOk') };

  if (bestSlotIdx !== -1 && loadCareerFromSlot(bestSlotIdx)) {
    appScreen = 'game';
    render();
  } else {
    loadGame();
    appScreen = 'menu';
    render();
  }

  showToast(t('backupImportOk'));
  return true;
}

function resetSeason() {
  stopRaceTicker();
  stopPitTimer();
  clearQualiTimers();
  const keepSlot = Number.isInteger(state?.activeSaveSlot) ? state.activeSaveSlot : 0;
  const keepDiff = DIFFICULTY_CONFIG[state?.difficulty] ? state.difficulty : 'hard';
  const keepFirst = state?.playerFirstName || '';
  const keepLast = state?.playerLastName || '';
  const keepCountry = state?.playerCountryCode || 'ES';
  const freshCal = buildSeasonCalendar(2026);
  races = freshCal;
  state = createDefaultState(keepDiff, keepSlot);
  setActiveCalendar(freshCal);
  state.playerFirstName = keepFirst;
  state.firstName = keepFirst;
  state.playerLastName = keepLast;
  state.lastName = keepLast;
  state.playerCountryCode = keepCountry;
  state.country = keepCountry;
  saveGame();
  showToast(appSettings.lang === 'en' ? 'Season reset · new 2026 campaign started' : 'Temporada reiniciada · comienza una nueva campaña 2026');
  render();
}

/* ---------- Header & Shared Tables ---------- */

function updateHeader() {
  const roundEl = document.querySelector('#roundLabel');
  const weatherEl = document.querySelector('#weather');
  const backBtn = document.querySelector('#backToMenuBtn');
  const settingsBtn = document.querySelector('#openSettingsBtn');
  const bottomNav = document.querySelector('#bottomNav');

  const inGame = appScreen === 'game';
  const inSession = inGame && Boolean(state.racePhase);
  if (document.body && document.body.classList) {
    document.body.classList.toggle('in-session', inSession);
  }
  if (bottomNav) {
    bottomNav.style.display = inGame && !state.racePhase ? 'flex' : 'none';
  }
  if (backBtn) {
    backBtn.style.display = inGame ? 'inline-flex' : 'none';
    backBtn.textContent = `⌂ ${t('backToMenu')}`;
  }
  if (settingsBtn) {
    settingsBtn.title = t('settings');
    settingsBtn.setAttribute('aria-label', t('settings'));
  }

  document.querySelectorAll('.nav-item').forEach((btn) => {
    const viewKey = btn.dataset.view;
    const labelMap = { home: t('navHome'), season: t('navSeason'), stats: t('navStats'), team: t('navTeam') };
    const smallEl = btn.querySelector('small');
    if (smallEl && labelMap[viewKey]) smallEl.textContent = labelMap[viewKey];
  });

  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[cal.length - 1];
  const temp = race ? race[5] : 24;
  const rainChance = Math.round(((race?.[4] ?? 0.1) * 100));

  const statusDotEl = document.querySelector('.topbar .status-dot');
  if (statusDotEl) {
    statusDotEl.style.display = inSession ? 'none' : '';
  }

  if (roundEl) {
    const sprintTag = inSession && isSprintSession() ? ' ⚡ SPRINT' : '';
    roundEl.textContent = inGame
      ? `${state.currentYear || 2026} · R${String(state.round).padStart(2, '0')}/${cal.length}${sprintTag}`
      : 'PITWALL 26';
  }
  if (weatherEl) {
    if (inSession) {
      weatherEl.style.display = 'none';
      weatherEl.onclick = null;
    } else {
      weatherEl.style.display = '';
      if (inGame) {
        const status = rainChance >= 40 ? `${t('weatherRain').toUpperCase()} ${rainChance}%` : rainChance >= 20 ? `${t('weatherCloudy').toUpperCase()} ${rainChance}%` : `${t('weatherDry').toUpperCase()} ${rainChance}%`;
        weatherEl.textContent = `${temp}°C · ${status}`;
      } else {
        weatherEl.textContent = appSettings.darkMode ? 'DARK TELEMETRY' : 'PITWALL 26';
      }
      weatherEl.classList.remove('header-weather-clickable');
      weatherEl.onclick = null;
    }
  }
}

function standings(rows = state.currentStandings) {
  const ordered = [...rows].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));
  const customName = playerFullName();
  return `<div class="table championship-table">
    <div class="table-row head">
      <span>${t('colPos')}</span>
      <span>${t('colNat')}</span>
      <span>${t('colTeam')}</span>
      <span>${t('colDriverTeam')}</span>
      <span style="text-align:right">${t('colCar')}</span>
      <span style="text-align:right">${t('colPts')}</span>
    </div>
    ${ordered.map((d, i) => {
      const isUser = d[0] === 'TU';
      const displayName = isUser ? escapeHtml(customName) : escapeHtml(d[0]);
      const badge = isUser && customName !== 'TU' ? `<span class="user-badge-pill">${t('youBadge')}</span>` : '';
      const drvKey = getDriverProfileKey(d[0], isUser);
      return `<div class="table-row driver-clickable ${isUser ? 'user-row' : ''}" data-driver-profile="${escapeHtml(drvKey)}">
        <b class="pos">${String(i + 1).padStart(2, '0')}</b>
        <span class="country-flag">${driverFlag(d[0])}</span>
        <span>${iconTeam(teamColor(d[1]))}</span>
        <span class="driver-name">${displayName}${badge}<small>${teamFlag(d[1])} ${d[1]}</small></span>
        <span>${carThumb(d[1])}</span>
        <b class="points">${safeNum(d[2], 0)}</b>
      </div>`;
    }).join('')}
  </div>`;
}

function renderConstructorStats() {
  const ordered = [...state.constructorStandings].sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));
  return `<div class="table championship-table">
    <div class="table-row head">
      <span>${t('colPos')}</span>
      <span>${t('colNat')}</span>
      <span>${t('colTeam')}</span>
      <span>${t('colConstructor')}</span>
      <span style="text-align:right">${t('colCar')}</span>
      <span style="text-align:right">${t('colPts')}</span>
    </div>
    ${ordered.map((row, index) => {
      const isUserTeam = state.selectedTeam && row[0] === state.selectedTeam;
      const tKey = resolveCanonicalTeamId(row[0]) || row[0];
      return `<div class="table-row team-clickable ${isUserTeam ? 'user-row' : ''}" data-team-profile="${escapeHtml(tKey)}">
        <b class="pos">${String(index + 1).padStart(2, '0')}</b>
        <span class="country-flag">${teamFlag(row[0])}</span>
        <span>${iconTeam(teamColor(row[0]))}</span>
        <span class="driver-name">${escapeHtml(row[0])}<small>${t('colConstructor')}</small></span>
        <span>${carThumb(row[0])}</span>
        <b class="points">${safeNum(row[1], 0)} pts</b>
      </div>`;
    }).join('')}
  </div>`;
}

/* ---------- Main Views ---------- */

function renderHomePodiums() {
  const cal = getActiveCalendar();
  const completed = state.completedResults || [];
  if (!completed.length) {
    return `<div class="section-head">
      <h2>${t('previousResults')}</h2>
      <span class="muted">0 / ${cal.length} ${t('podiumsCount')}</span>
    </div>
    <div class="panel podium-empty">
      <strong>${t('noCompletedGPs')}</strong>
      <small>${t('noCompletedGPsDesc')}</small>
    </div>`;
  }

  const ordered = [...completed].reverse();
  return `<div class="section-head">
    <h2>${t('previousResults')}</h2>
    <span class="muted">${completed.length} / ${cal.length} ${t('podiumsCount')}</span>
  </div>
  <div class="podiums-grid">
    ${ordered.map((result) => {
      const gpFlag = flagFor(result.circuit, result.circuitId || resolveCircuitMeta(result.circuit, result.track)?.id);
      const podiumList = Array.isArray(result.podium) ? result.podium.slice(0, 3) : [];
      const userPos = safeNum(result.position, 0);
      const isTop3 = userPos >= 1 && userPos <= 3;

      const stepsHtml = podiumList.length
        ? podiumList.map((entry, idx) => {
            const pos = safeNum(entry.position, idx + 1);
            const isUser = Boolean(entry.isUser) || entry.driver === 'TU';
            const dName = isUser ? playerFullName() : (entry.driver || 'Piloto');
            const dFlag = isUser ? playerFlag() : (entry.flag || driverFlag(entry.driver));
            const medalClass = pos === 1 ? 'p1' : pos === 2 ? 'p2' : 'p3';
            const drvKey = getDriverProfileKey(entry.driver, isUser);
            return `<div class="podium-step driver-clickable ${isUser ? 'user-podium' : ''}" data-driver-profile="${escapeHtml(drvKey)}">
              <span class="podium-medal ${medalClass}">${pos}º</span>
              <span class="country-flag">${dFlag}</span>
              ${iconTeam(teamColor(entry.team))}
              <div class="podium-driver-info">
                <strong>${escapeHtml(dName)}${isUser && dName !== 'TU' ? `<span class="user-badge-pill">${t('youBadge')}</span>` : ''}</strong>
                <small>${teamFlag(entry.team)} ${escapeHtml(entry.team || '')}</small>
              </div>
            </div>`;
          }).join('')
        : `<div class="podium-step user-podium driver-clickable" data-driver-profile="TU">
            <span class="podium-medal p1">P${userPos || '-'}</span>
            <span class="country-flag">${playerFlag()}</span>
            ${iconTeam(teamColor(result.team))}
            <div class="podium-driver-info">
              <strong>${escapeHtml(playerFullName())}</strong>
              <small>${teamFlag(result.team)} ${escapeHtml(result.team || '')} · ${safeNum(result.points, 0)} pts</small>
            </div>
          </div>`;

      return `<article class="podium-card">
        <div class="podium-card-head">
          <div class="podium-gp-title">
            <span class="country-flag">${gpFlag}</span>
            <div>
              <strong>R${String(result.round).padStart(2, '0')} · ${escapeHtml(result.circuit)}</strong>
              <small>${escapeHtml(result.track || '')}</small>
            </div>
          </div>
          <span class="podium-user-pill ${isTop3 ? 'top3' : ''}">P${userPos || '-'} · ${safeNum(result.points, 0)} pts</span>
        </div>
        <div class="podium-steps">${stepsHtml}</div>
      </article>`;
    }).join('')}
  </div>`;
}

function renderRegulationNotice() {
  const notice = state.regulationNotice;
  if (!notice) return '';
  return `<div class="regulation-banner">
    <h3>⚡ NUEVO REGLAMENTO TÉCNICO ${notice.year}</h3>
    <p>${escapeHtml(notice.summary)}</p>
    <div class="regulation-chips">
      ${(notice.highlights || []).map((h) => `<span class="regulation-chip">${escapeHtml(h)}</span>`).join('')}
    </div>
  </div>`;
}

function renderSeasonEndPanel(customPilot, team) {
  const hist = (state.careerHistory || []).find((h) => h.year === state.currentYear);
  const obj = evaluateTeamObjective();
  const nextYear = (state.currentYear || 2026) + 1;
  const regIncoming = nextYear === 2029 || nextYear === 2033;
  const pos = hist?.position || '-';
  const pts = hist?.points ?? safeNum(state.racePoints, 0);
  const wins = hist?.wins ?? 0;
  const podiums = hist?.podiums ?? 0;
  const spName = hist?.primarySponsorName || getPrimarySponsorById(state.sponsors?.primaryId)?.name || null;
  const spBonus = safeNum(hist?.primarySponsorBonus, 0);

  return `<div class="season-end-panel">
    <div class="race-kicker">
      <span>TEMPORADA ${state.currentYear || 2026} COMPLETADA</span>
      <b>${obj.met ? '✓ OBJETIVO CUMPLIDO' : '• OBJETIVO PENDIENTE'}</b>
    </div>
    <h3>RESUMEN ANUAL · ${escapeHtml(customPilot)}</h3>
    <p style="font-size:12px;color:#c7ccd4;margin:0 0 8px">
      ${teamFlag(team)} ${escapeHtml(team)} · ${obj.label} (${obj.progressText})
      ${spName ? `<br><span style="color:${spBonus > 0 ? '#5ef29d' : '#fca5a5'}">🏷️ ${escapeHtml(spName)}: ${spBonus > 0 ? `✓ Meta cumplida (+€${(spBonus / 1000000).toFixed(1)}M)` : '✗ Meta anual no alcanzada'}</span>` : ''}
      ${regIncoming ? `<br><b style="color:var(--yellow)">⚡ En ${nextYear} entra un NUEVO REGLAMENTO TÉCNICO que reordenará la parrilla.</b>` : ''}
    </p>
    <div class="season-end-stats">
      <div class="season-end-stat"><b>P${pos}</b><small>${t('champPos')}</small></div>
      <div class="season-end-stat"><b>${pts}</b><small>${t('pts')}</small></div>
      <div class="season-end-stat"><b>${wins}</b><small>Wins</small></div>
      <div class="season-end-stat"><b>${podiums}</b><small>${t('podiumsCount')}</small></div>
    </div>
    <div class="action-row">
      <button class="primary-btn" data-action="nextSeasonSame">${regIncoming ? `CONTINUAR A ${nextYear} (NUEVO REGLAMENTO) →` : `CONTINUAR A LA SIGUIENTE TEMPORADA (${nextYear}) →`}</button>
      <button class="ghost-btn" style="color:#fff;border-color:#59636e" data-action="nextSeasonSwitch">CAMBIAR DE ESCUDERÍA (${nextYear})</button>
    </div>
  </div>`;
}

function renderHome() {
  const cal = getActiveCalendar();
  const next = cal[state.round - 1] || cal[cal.length - 1];
  const team = state.selectedTeam || 'SIN EQUIPO';
  const points = safeNum(state.racePoints, 0);
  const flag = flagFor(next[1], next[6]);
  const finishedSeason = Boolean(state.seasonCompleted);
  const nextIsSprint = !finishedSeason && Boolean(next?.[10]);
  const customPilot = playerFullName();
  const obj = state.seasonTeamChosen ? evaluateTeamObjective() : null;
  const mBonus = moralPaceBonus();
  const year = state.currentYear || 2026;
  const diffId = getDifficultyConfig().id;

  return `<div class="content">
    <div class="eyebrow" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <span>${t('activeCampaign')} · ${year}</span>
      <span class="diff-badge diff-${diffId}">${t(`diff_${diffId}`)}</span>
    </div>
    <h1 class="page-title">${t('heroTitle')}</h1>
    <div class="hero-grid">
      <section class="panel next-race" data-round="${String(state.round).padStart(2, '0')}">
        <div class="race-kicker">
          <span>${finishedSeason ? t('seasonFinishedLabel', { year }) : t('nextRaceLabel')}</span>
          <b>${nextIsSprint ? `<span class="sprint-pill-badge">${t('sprintBadge')}</span> ` : ''}R ${String(state.round).padStart(2, '0')} / ${cal.length}</b>
        </div>
        <div class="race-name">
          <span class="flag-emoji">${flag}</span> ${next[1].toUpperCase()}<br>
          <span>${finishedSeason ? t('endOfSeason') : (nextIsSprint ? 'SPRINT + GRAND PRIX' : 'GRAND PRIX')}</span>
        </div>
        <div class="race-meta">
          <span class="driver-inline-link driver-clickable" data-driver-profile="TU">${playerFlag()} ${escapeHtml(customPilot)}</span>
          ${state.selectedTeam ? `<span class="driver-inline-link team-clickable" data-team-profile="${escapeHtml(resolveCanonicalTeamId(team) || team)}">${teamFlag(team)} ${escapeHtml(team)}</span>` : `<span>${team}</span>`}
          <span>◎ ${next[3]} ${t('lapsWord')} · ~${formatLapTime(circuitBaseTime())}</span>
          <span>🌡️ ${next[5]}°C · 🌧️ ${Math.round(next[4] * 100)}%</span>
        </div>
        ${finishedSeason
          ? `<button class="primary-btn" data-action="nextSeasonSame">${t('startSeasonBtn', { year: year + 1 })}</button>`
          : state.seasonTeamChosen
            ? `<div class="next-race-actions">
                <button class="primary-btn" data-action="start">${t('prepareWeekend')}</button>
                <button type="button" class="sim-gp-btn" data-action="openSimGpConfirm">⏩ ${t('simulateGpBtn')}</button>
              </div>`
            : `<button class="primary-btn" data-action="start">${t('chooseTeamStart')}</button>`
        }
      </section>
      <section class="panel">
        <div class="stat-tile driver-clickable" data-driver-profile="TU">
          <div><small>${t('pilotAndTeam')}</small><strong style="font-size:18px">${playerFlag()} ${escapeHtml(customPilot)}</strong>${state.selectedTeam ? `<span class="muted team-clickable team-inline-link" data-team-profile="${escapeHtml(resolveCanonicalTeamId(team) || team)}" style="display:inline-block;margin-top:2px">${teamFlag(team)} ${escapeHtml(team)}</span>` : `<span class="muted" style="display:block;margin-top:2px">${team}</span>`}</div>
          <span class="driver-tile-chevron">›</span>
        </div>
        <div class="stat-tile">
          <div><small>${t('seasonPoints')}</small><strong>${points}</strong></div>
          <span class="muted">${state.completedResults.length}/${cal.length} GP</span>
        </div>
        <div class="stat-tile">
          <div><small>XP · Moral (${safeNum(state.moral, 80)}%)</small><strong>${safeNum(state.xp, 0)} XP</strong></div>
          <span class="muted">€${(safeNum(state.money, 0) / 1000000).toFixed(1)}M${mBonus ? ` · ${mBonus > 0 ? '+' : ''}${mBonus}` : ''}</span>
        </div>
      </section>
    </div>
    ${finishedSeason ? renderSeasonEndPanel(customPilot, team) : ''}
    ${state.seasonTeamChosen && !finishedSeason && !hasConfirmedSeasonSponsors() ? `<div class="sponsor-banner-alert">
      <div>
        <strong>🏷️ PATROCINADORES DE ${year} PENDIENTES</strong>
        <small style="display:block;color:var(--muted)">Elige 1 patrocinador principal y 2 secundarios antes de correr la R01.</small>
      </div>
      <button type="button" class="primary-btn" data-action="openSponsorModal">ELEGIR PATROCINADORES</button>
    </div>` : ''}
    ${renderRegulationNotice()}
    ${obj && !finishedSeason ? `<div class="objective-banner">
      <div>
        <strong>${t('objectiveWord')} ${year}: ${escapeHtml(obj.label.toUpperCase())}</strong>
        <small>${escapeHtml(obj.progressText)} · Moral ${safeNum(state.moral, 80)}%${mBonus > 0 ? ` (+${mBonus})` : mBonus < 0 ? ` (${mBonus})` : ''}</small>
      </div>
      <span class="objective-status-pill ${obj.met ? 'met' : ''}">${obj.met ? t('inTarget') : t('inProgress')}</span>
    </div>` : ''}
    ${state.confirmReset ? renderResetConfirmation() : ''}
    ${renderHomePodiums()}
  </div>`;
}

function renderMarket() {
  const year = state.currentYear || 2026;
  const nextYear = year + 1;
  const targetTeam = state.pendingTeamTransfer || state.selectedTeam;
  const isLegend = state.difficulty === 'legend';
  const interestMap = state.teamInterest && Object.keys(state.teamInterest).length
    ? state.teamInterest
    : createInitialTeamInterest(state.selectedTeam);
  const readyOfferCount = getActiveTeams().filter(([tName]) => tName !== state.selectedTeam && safeNum(interestMap[tName], 0) >= 75).length;

  const isEn = appSettings.lang === 'en';
  const retiredSet = new Set(Array.isArray(state.retiredDriverIds) ? state.retiredDriverIds : []);
  const otherPool = getOtherDriversPool(state);
  const filterKey = state.marketFilter || 'eligible';
  const searchTerm = normalizeSearch(state.marketSearch || '');

  const filteredPool = otherPool
    .filter((d) => {
      if (retiredSet.has(d.id)) return false;
      const cat = String(d.category || '').toUpperCase();
      if (filterKey === 'eligible') {
        const [minYear, maxYear] = d.debutWindow || [2027, 2035];
        if (!(nextYear >= minYear && nextYear <= maxYear + 3)) return false;
      } else if (filterKey === 'f1') {
        if (cat !== 'F1_RESERVE' && cat !== 'F1_FREE_AGENT' && cat !== 'F1') return false;
      } else if (filterKey === 'feeder') {
        if (cat !== 'F2' && cat !== 'F3' && cat !== 'F4') return false;
      } else if (filterKey === 'world') {
        if (cat !== 'INDYCAR' && cat !== 'FE' && cat !== 'SF' && cat !== 'WEC') return false;
      } else if (filterKey === 'debut') {
        if (!isDriverF1Debutant(d.id)) return false;
      }
      if (searchTerm) {
        const catInfo = formatDriverCategoryBadge(d.category, isEn);
        const hay = normalizeSearch(`${d.name} ${d.nat} ${catInfo.code} ${catInfo.label} ${TEAM_ID_TO_NAME[d.academy] || ''}`);
        if (!hay.includes(searchTerm)) return false;
      }
      return true;
    })
    .sort((a, b) => safeNum(b.ovr, 70) - safeNum(a.ovr, 70) || safeNum(b.pot, 80) - safeNum(a.pot, 80));

  const filterChips = [
    ['eligible', isEn ? `Eligible ${nextYear}` : `Elegibles ${nextYear}`],
    ['all', isEn ? 'All' : 'Todos'],
    ['f1', isEn ? 'GP Free / Res.' : 'GP Libres / Res.'],
    ['feeder', 'GP2 / GP3 / GP4'],
    ['world', 'Indy / Elec / Nipp / Endu'],
    ['debut', isEn ? 'Rookies (0 GP)' : 'Debutantes (0 GP)']
  ];
  const pendingMate = state.pendingTeammateSigning;
  const recentMoves = Array.isArray(state.marketLog) ? [...state.marketLog].slice(-8).reverse() : [];

  return `<div class="market-contract-banner">
    <div>
      <strong>MERCADO DE ESCUDERÍAS · RUMBO A ${nextYear}</strong>
      <small>
        ${targetTeam ? `Escudería ${nextYear}: ${teamFlag(targetTeam)} ${escapeHtml(targetTeam)}` : 'Sin escudería asignada'}
        · Presupuesto: €${(safeNum(state.money, 0) / 1000000).toFixed(1)}M
        ${isLegend ? ` · Confianza equipo: ${safeNum(state.teamConfidence, 62)}%` : ''}
      </small>
    </div>
    <div class="action-row" style="margin-top:0">
      ${isLegend && state.seasonTeamChosen ? `<button class="primary-btn" data-action="openLegendContracts">CONTRATOS (${readyOfferCount} OFERTAS)</button>` : ''}
      ${state.pendingTeamTransfer ? `<button class="ghost-btn" style="color:#fff;border-color:#59636e" data-action="cancelTeamTransfer">ANULAR PRECONTRATO</button>` : ''}
    </div>
  </div>
  ${pendingMate ? `<div class="market-contract-banner" style="margin-top:-4px">
    <div>
      <strong>🤝 COMPAÑERO FICHADO PARA ${nextYear}: ${escapeHtml(pendingMate.name)}</strong>
      <small>Cláusula pagada: €${(safeNum(pendingMate.fee, 0) / 1000000).toFixed(1)}M · Se incorporará al arrancar ${nextYear}.</small>
    </div>
    <button type="button" class="ghost-btn" style="color:#fff;border-color:#59636e" data-action="cancelTeammateSign">CANCELAR FICHAJE</button>
  </div>` : ''}
  <div class="section-head">
    <h2>INTERÉS DE ESCUDERÍAS (${nextYear})</h2>
    <span class="muted">${isLegend ? '≥75% DESBLOQUEA OFERTA' : 'PRECONTRATOS Y OFERTAS'}</span>
  </div>
  <div class="interest-grid">
    ${[...getActiveTeams()].sort((a, b) => safeNum(interestMap[b[0]], 0) - safeNum(interestMap[a[0]], 0)).map(([tName]) => {
      const isCurrent = tName === state.selectedTeam && !state.pendingTeamTransfer;
      const isPending = state.pendingTeamTransfer === tName;
      const pct = Math.max(0, Math.min(100, Math.round(safeNum(tName === state.selectedTeam ? state.teamConfidence : interestMap[tName], 0))));
      const ready = tName !== state.selectedTeam && pct >= 75;
      const lockedByLegend = isLegend && tName !== state.selectedTeam && pct < 75;
      return `<div class="interest-card ${ready || isPending ? 'ready' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <strong class="team-clickable team-inline-link" data-team-profile="${escapeHtml(resolveCanonicalTeamId(tName) || tName)}" style="font-size:12px">${teamFlag(tName)} ${escapeHtml(tName)}</strong>
          <span class="interest-pill ${ready ? 'ready' : ''}">${tName === state.selectedTeam ? `CONF. ${pct}%` : ready ? `OFERTA ${pct}%` : `${pct}%`}</span>
        </div>
        <div class="interest-bar"><i style="width:${pct}%"></i></div>
        <small class="muted">RITMO ${teamPace(tName)} · ${escapeHtml(teamObjective(tName).label)}</small>
        ${state.seasonTeamChosen ? `<button class="ghost-btn" style="margin-top:6px" data-action="signTeamOffer" data-offer-team="${escapeHtml(tName)}" ${isCurrent || isPending || lockedByLegend ? 'disabled' : ''}>
          ${isPending ? `✓ FIRMADO PARA ${nextYear}` : isCurrent ? 'TU EQUIPO ACTUAL' : lockedByLegend ? `🔒 INTERÉS ${pct}% / 75%` : `FIRMAR PARA ${nextYear}`}
        </button>` : ''}
      </div>`;
    }).join('')}
  </div>

  <div class="section-head">
    <h2>OTROS PILOTOS · MERCADO (${nextYear})</h2>
    <span class="muted">${filteredPool.length} / ${otherPool.length}</span>
  </div>
  <div class="market-filters">
    ${filterChips.map(([key, label]) => `<button type="button" class="market-chip ${filterKey === key ? 'active' : ''}" data-market-filter="${key}">${escapeHtml(label)}</button>`).join('')}
  </div>
  <div class="market-search-row">
    <input type="search" id="marketSearch" class="pre-editor-input" value="${escapeHtml(state.marketSearch || '')}" placeholder="${isEn ? 'Search driver, category or country...' : 'Buscar piloto, categoría (GP2, INDY, ELEC, ENDU) o país...'}" />
  </div>
  <div class="market-grid">
    ${filteredPool.length ? filteredPool.map((d) => {
      const catInfo = formatDriverCategoryBadge(d.category, isEn);
      const isDebut = isDriverF1Debutant(d.id);
      const isSigned = pendingMate?.id === d.id;
      const age = driverAgeInYear(d, year);
      const fee = Math.round(Math.max(0.8, safeNum(d.salary, 1.5)) * 1000000);
      const feeM = (fee / 1000000).toFixed(1);
      const academyName = d.academy ? (TEAM_ID_TO_NAME[d.academy] || d.academy) : '';
      return `<article class="market-card driver-clickable ${isSigned ? 'signed' : ''}" data-driver-profile="${escapeHtml(d.id)}">
        <div class="market-card-head">
          <div class="market-driver-id">
            <span class="flag-emoji" style="font-size:22px">${driverFlag(d.name)}</span>
            <div>
              <strong>${escapeHtml(d.name)}</strong>
              <small>${age} ${isEn ? 'yrs' : 'años'} · ${escapeHtml(catInfo.label)}</small>
            </div>
          </div>
          <div class="market-ovr-box">
            <div class="market-stat-pill" title="OVR">${safeNum(d.ovr, 75)}</div>
            <div class="market-stat-pill pot" title="POT">POT ${safeNum(d.pot, 82)}</div>
          </div>
        </div>
        <div class="market-badges">
          <span class="driver-cat-pill cat-${catInfo.code.toLowerCase()}">${catInfo.code}</span>
          ${isDebut ? `<span class="driver-debut-pill">DEBUT</span>` : ''}
          ${academyName ? `<span class="market-tag academy">🏫 ${escapeHtml(academyName)}</span>` : ''}
        </div>
        <div class="market-bars">
          <div class="market-mini-stat"><b>${safeNum(d.pace, d.ovr)}</b><small>${isEn ? 'PACE' : 'RITMO'}</small></div>
          <div class="market-mini-stat"><b>${safeNum(d.racecraft, d.ovr)}</b><small>${isEn ? 'RACE' : 'DUELO'}</small></div>
          <div class="market-mini-stat"><b>${safeNum(d.consistency, d.ovr)}</b><small>${isEn ? 'CONS.' : 'CONST.'}</small></div>
        </div>
        ${state.seasonTeamChosen ? `<button type="button" class="${isSigned ? 'primary-btn' : 'ghost-btn'}" data-action="${isSigned ? 'cancelTeammateSign' : 'signTeammate'}" data-driver-id="${escapeHtml(d.id)}" data-fee="${fee}">
          ${isSigned ? `✓ FICHADO PARA ${nextYear} (CANCELAR)` : `FICHAR COMPAÑERO ${nextYear} · €${feeM}M`}
        </button>` : ''}
      </article>`;
    }).join('') : `<div class="panel empty-results" style="grid-column:1 / -1">
      <strong>${isEn ? 'NO DRIVERS MATCH THIS FILTER' : 'NO HAY PILOTOS CON ESTE FILTRO'}</strong>
      <small>${isEn ? 'Try switching category filters or clearing search.' : 'Prueba con otro filtro de categoría o limpia la búsqueda.'}</small>
    </div>`}
  </div>

  ${recentMoves.length ? `<div class="section-head">
    <h2>${isEn ? 'RECENT MOVES' : 'MOVIMIENTOS RECIENTES'}</h2>
    <span class="muted">${recentMoves.length}</span>
  </div>
  <div class="market-moves-list">
    ${recentMoves.map((m) => `<div class="market-move-item">
      <small>${m.year || year} · ${escapeHtml(m.tag || 'MERCADO')}</small>
      ${escapeHtml(m.text || '')}
    </div>`).join('')}
  </div>` : ''}`;
}

function renderSeason() {
  const tabs = [
    ['calendar', t('tabCalendar')],
    ['teams', t('tabTeamPace')],
    ['drivers', t('tabDriverPace')],
    ['market', t('tabMarket')]
  ];
  const completedCount = state.completedResults.length;
  const year = state.currentYear || 2026;
  let body = '';

  if (state.seasonTab === 'calendar') {
    const cal = getActiveCalendar();
    body = `<div class="section-head">
      <h2>${t('officialCalendar')} ${year}</h2>
      <span class="muted">${completedCount}/${cal.length} ${t('completedWord')}</span>
    </div>
    <div class="calendar-grid">
      ${cal.map((race, index) => {
        const isDone = index < state.round - 1 || (state.seasonCompleted && index === cal.length - 1);
        const isCurrent = !state.seasonCompleted && index === state.round - 1;
        const statusText = isDone ? t('doneStatus') : isCurrent ? t('nextStatus') : t('pendingStatus');
        const hasSprint = Boolean(race[10]);
        return `<div class="calendar-card ${isCurrent ? 'current' : ''}">
          <b>${race[0]}</b>
          <div>
            <strong>${race[1]} ${hasSprint ? `<span class="calendar-sprint-pill">${t('sprintBadge')}</span>` : ''}</strong>
            <small>${race[2]}</small>
            <small>${race[3]} v. · ${formatLapTime(circuitBaseTime(index + 1))} · ${race[5]}°C · 🌧️ ${Math.round(race[4] * 100)}% · ${statusText}</small>
          </div>
          <button type="button" class="calendar-flag circuit-flag-btn flag-emoji" data-preview-circuit-id="${escapeHtml(race[6] || '')}" data-preview-round="${index + 1}" title="${escapeHtml(race[1])}" aria-label="${escapeHtml(race[1])} — ${escapeHtml(race[2])}">${flagFor(race[1], race[6])}</button>
        </div>`;
      }).join('')}
    </div>`;
  } else if (state.seasonTab === 'teams') {
    const ordered = [...getActiveTeams()]
      .map((tm) => [tm[0], teamPace(tm[0]), tm[2]])
      .sort((a, b) => Number(b[1]) - Number(a[1]));
    body = `<div class="section-head">
      <h2>${t('tabTeamPace')} (${year})</h2>
      <span class="muted">${t('colCar')}</span>
    </div>
    <div class="panel">
      ${ordered.map((team, index) => `<div class="rhythm team-clickable" data-team-profile="${escapeHtml(resolveCanonicalTeamId(team[0]) || team[0])}">
        <strong>${index + 1}</strong>
        <span class="stats-team-name">
          <span class="flag-emoji">${teamFlag(team[0])}</span>
          ${iconTeam(team[2])}
          <span>${escapeHtml(team[0])}</span>
        </span>
        <div class="bar"><i style="width:${team[1]}%"></i></div>
        <b>${team[1]}</b>
      </div>`).join('')}
    </div>`;
  } else if (state.seasonTab === 'market') {
    body = renderMarket();
  } else if (state.seasonTab === 'drivers') {
    const list = activeGridDrivers().filter((driver) => driver[0] !== state.selectedTeammate);
    if (state.seasonTeamChosen) {
      list.push(['TU', state.selectedTeam || getActiveTeams()[0][0], '0']);
    }
    const ordered = list.sort((a, b) => driverOverall(b[0]) - driverOverall(a[0]));
    const customName = playerFullName();
    const isEn = appSettings.lang === 'en';
    const otherDrivers = getOtherDriversPool(state)
      .slice()
      .sort((a, b) => safeNum(b.ovr, 70) - safeNum(a.ovr, 70) || safeNum(b.pot, 80) - safeNum(a.pot, 80));

    body = `<div class="section-head">
      <h2>${t('tabDriverPace')} (${year})</h2>
      <span class="muted">OVR</span>
    </div>
    <div class="panel">
      ${ordered.map((driver, index) => {
        const isUser = driver[0] === 'TU';
        const drvKey = getDriverProfileKey(driver[0], isUser);
        return `<div class="rhythm driver-clickable" data-driver-profile="${escapeHtml(drvKey)}">
          <strong>${index + 1}</strong>
          <span class="stats-team-name">
            <span class="flag-emoji">${driverFlag(driver[0])}</span>
            ${iconTeam(teamColor(driver[1]))}
            <span>${isUser ? escapeHtml(customName) : escapeHtml(driver[0])}</span>
          </span>
          <div class="bar"><i style="width:${driverOverall(driver[0])}%"></i></div>
          <b>${driverOverall(driver[0])}</b>
        </div>`;
      }).join('')}
    </div>
    <div class="section-head">
      <h2>OTROS PILOTOS</h2>
      <span class="muted">${otherDrivers.length} ${isEn ? 'off-grid' : 'fuera de parrilla'}</span>
    </div>
    <div class="panel">
      ${otherDrivers.map((d, index) => {
        const catInfo = formatDriverCategoryBadge(d.category, isEn);
        const isDebut = isDriverF1Debutant(d.id);
        return `<div class="rhythm driver-clickable" data-driver-profile="${escapeHtml(d.id)}">
          <strong>${index + 1}</strong>
          <span class="stats-team-name" style="flex-wrap:wrap">
            <span class="flag-emoji">${driverFlag(d.name)}</span>
            <span>${escapeHtml(d.name)}</span>
            <span class="driver-cat-pill cat-${catInfo.code.toLowerCase()}">${catInfo.code}</span>
            ${isDebut ? `<span class="driver-debut-pill">DEBUT</span>` : ''}
          </span>
          <div class="bar"><i style="width:${safeNum(d.ovr, 75)}%"></i></div>
          <b>${safeNum(d.ovr, 75)}</b>
        </div>`;
      }).join('')}
    </div>`;
  }

  return `<div class="content">
    <div class="eyebrow">TEMPORADA · ${year}</div>
    <h1 class="page-title">SEASON <span>CONTROL</span></h1>
    <div class="tabs">
      ${tabs.map((tab) => `<button class="tab ${state.seasonTab === tab[0] ? 'active' : ''}" data-season="${tab[0]}">${tab[1]}</button>`).join('')}
    </div>
    ${renderRegulationNotice()}
    ${body}
  </div>`;
}

function renderPalmares() {
  const history = Array.isArray(state.careerHistory) ? state.careerHistory : [];
  if (!history.length) {
    return `<div class="section-head">
      <h2>PALMARÉS HISTÓRICO</h2>
      <span class="muted">0 TEMPORADAS</span>
    </div>
    <div class="panel empty-results">
      <strong>AÚN NO HAY TEMPORADAS ARCHIVADAS</strong>
      <small>Al completar los ${getActiveCalendar().length} Grandes Premios de ${state.currentYear || 2026}, tu historial aparecerá aquí año a año.</small>
    </div>`;
  }

  const totalTitles = history.filter((h) => Number(h.position) === 1).length;
  const totalWins = history.reduce((sum, h) => sum + safeNum(h.wins, 0), 0);
  const totalPodiums = history.reduce((sum, h) => sum + safeNum(h.podiums, 0), 0);
  const totalPoints = history.reduce((sum, h) => sum + safeNum(h.points, 0), 0);

  return `<div class="section-head">
    <h2>PALMARÉS HISTÓRICO</h2>
    <span class="muted">${history.length} TEMPORADA${history.length === 1 ? '' : 'S'}</span>
  </div>
  <div class="palmares-kpis">
    <div class="palmares-kpi"><strong>${totalTitles}</strong><small>Mundiales</small></div>
    <div class="palmares-kpi"><strong>${totalWins}</strong><small>Victorias</small></div>
    <div class="palmares-kpi"><strong>${totalPodiums}</strong><small>Podios</small></div>
    <div class="palmares-kpi"><strong>${totalPoints}</strong><small>Puntos</small></div>
  </div>
  ${[...history].reverse().map((item) => {
    const isChamp = Number(item.position) === 1;
    const imgSrc = carImage(item.team);
    return `<article class="palmares-card">
      <div class="palmares-card-head">
        <div class="palmares-year-left">
          <span class="palmares-year-badge ${isChamp ? 'champ' : ''}">${item.year}</span>
          <div>
            <strong class="team-clickable team-inline-link" data-team-profile="${escapeHtml(resolveCanonicalTeamId(item.team) || item.team)}" style="display:inline-block;font-size:14px">${teamFlag(item.team)} ${escapeHtml(item.team || 'Sin equipo')}</strong>
            <small class="muted">${item.objectiveMet ? '✓ Objetivo cumplido' : '• Objetivo no cumplido'}${item.regulationYear ? ' · ⚡ Cambio de Reglamento Técnico' : ''}</small>
          </div>
        </div>
        ${imgSrc ? `<img class="championship-car" src="${imgSrc}" alt="Coche ${escapeHtml(item.team)}" onerror="this.classList.add('img-missing')">` : ''}
      </div>
      <div class="palmares-metrics">
        <div class="palmares-metric"><b>P${item.position || '-'}</b><small>Mundial</small></div>
        <div class="palmares-metric"><b>${safeNum(item.points, 0)}</b><small>Puntos</small></div>
        <div class="palmares-metric"><b>${safeNum(item.wins, 0)}</b><small>Victorias</small></div>
        <div class="palmares-metric"><b>${safeNum(item.podiums, 0)}</b><small>Podios</small></div>
        <div class="palmares-metric"><b>${safeNum(item.poles, 0)}</b><small>Poles</small></div>
        <div class="palmares-metric"><b>${safeNum(item.dnfs, 0)}</b><small>DNFs</small></div>
      </div>
    </article>`;
  }).join('')}`;
}

function renderStats() {
  const tabs = [
    ['drivers', t('tabDrivers')],
    ['constructors', t('tabConstructors')],
    ['results', t('tabResults')],
    ['palmares', t('tabPalmares')]
  ];
  let body = '';

  if (state.statsTab === 'drivers') {
    body = `<div class="section-head">
      <h2>${t('driversWorldChamp')} ${state.currentYear || 2026}</h2>
      <span class="muted">${t('pts')}</span>
    </div>
    ${standings(state.currentStandings)}`;
  } else if (state.statsTab === 'constructors') {
    body = `<div class="section-head">
      <h2>${t('tabConstructors')}</h2>
      <span class="muted">11</span>
    </div>
    ${renderConstructorStats()}`;
  } else if (state.statsTab === 'palmares') {
    body = renderPalmares();
  } else {
    const rows = state.completedResults.length
      ? state.completedResults.map((result) => {
          const podiumText = Array.isArray(result.podium) && result.podium.length
            ? ` · ${t('podiumsCount')}: ${result.podium.map((p, idx) => {
                const pName = p.isUser ? playerFullName() : p.driver;
                const pFlag = p.isUser ? playerFlag() : (p.flag || driverFlag(p.driver));
                const drvKey = getDriverProfileKey(p.driver, Boolean(p.isUser));
                return `<span class="driver-inline-link driver-clickable" data-driver-profile="${escapeHtml(drvKey)}">${idx + 1}º ${pFlag} ${escapeHtml(pName)}</span>`;
              }).join(' · ')}`
            : '';
          const flKey = result.fastestLap ? getDriverProfileKey(result.fastestLap.driver, Boolean(result.fastestLap.isUser)) : '';
          const vrText = result.fastestLap
            ? ` · ⚡ VR: <span class="driver-inline-link driver-clickable" data-driver-profile="${escapeHtml(flKey)}">${result.fastestLap.isUser ? escapeHtml(playerFullName()) : escapeHtml(result.fastestLap.driver)}</span> (${formatLapTime(result.fastestLap.time)})`
            : '';
          return `<div class="car-card">
            <div>
              <strong><span class="inline-flag">${flagFor(result.circuit, result.circuitId || resolveCircuitMeta(result.circuit, result.track)?.id)}</span>R${String(result.round).padStart(2, '0')} · ${escapeHtml(result.circuit)}</strong>
              <small>${escapeHtml(result.track)} · ${teamFlag(result.team)} ${escapeHtml(result.team)}${podiumText}${vrText}</small>
            </div>
            <b class="result-position">${result.driverRetired ? 'DNF' : `P${result.position}`} · ${result.points} pts</b>
          </div>`;
        }).join('')
      : `<div class="empty-results">
          <strong>${t('noCompletedGPs')}</strong>
          <small>${t('noCompletedGPsDesc')}</small>
        </div>`;

    body = `<div class="section-head">
      <h2>${t('tabResults')}</h2>
      <span class="muted">${state.completedResults.length} / ${getActiveCalendar().length} ${t('racesWord')}</span>
    </div>
    <div class="panel">${rows}</div>`;
  }

  return `<div class="content">
    <div class="eyebrow">PITWALL TELEMETRY · ${state.currentYear || 2026}</div>
    <h1 class="page-title">${t('statsTitle')}</h1>
    <div class="tabs">
      ${tabs.map((tab) => `<button class="tab ${state.statsTab === tab[0] ? 'active' : ''}" data-stats="${tab[0]}">${tab[1]}</button>`).join('')}
    </div>
    ${body}
  </div>`;
}

function renderResetConfirmation() {
  return `<div class="reset-box">
    <div>
      <strong>REINICIAR TEMPORADA</strong>
      <small>${state.confirmReset ? '¿Seguro? Se borrarán los puntos, mejoras y resultados guardados.' : 'Empieza una nueva campaña desde el primer Gran Premio (R01).'}</small>
    </div>
    <div class="action-row">
      ${state.confirmReset
        ? `<button class="danger-btn solid" data-action="confirmReset">CONFIRMAR REINICIO</button>
           <button class="ghost-btn" data-action="cancelReset">CANCELAR</button>`
        : `<button class="danger-btn" data-action="askReset">REINICIAR TEMPORADA</button>`
      }
    </div>
  </div>`;
}

function renderCountryOptionsHtml(query = '') {
  const filtered = filterCountries(query);
  const selectedIso = countryEntry(state.playerCountryCode)[0];
  if (!filtered.length) {
    return '<div class="country-empty">No se encontraron países con ese filtro.</div>';
  }
  return filtered.map(([iso, name]) => `<button type="button" class="country-option ${iso === selectedIso ? 'selected' : ''}" data-country-iso="${iso}">
    <span class="flag-emoji">${isoToFlag(iso)}</span>
    <span>${escapeHtml(name)}</span>
  </button>`).join('');
}

function renderPilotCustomizer() {
  const [selectedIso, selectedCountryName] = countryEntry(state.playerCountryCode);
  const filtered = filterCountries(state.countrySearch);
  return `<div class="pilot-editor">
    <div class="pilot-preview-banner driver-clickable" data-driver-profile="TU">
      <div class="pilot-preview-left">
        <span class="pilot-preview-flag flag-emoji" id="pilotPreviewFlag">${isoToFlag(selectedIso)}</span>
        <div class="pilot-preview-text">
          <strong id="pilotPreviewName">${escapeHtml(playerFullName())}</strong>
          <small id="pilotPreviewCountry">${escapeHtml(selectedCountryName)} (${selectedIso})</small>
        </div>
      </div>
      <span class="pilot-code-badge" id="pilotPreviewCode">${escapeHtml(playerDisplayCode())}</span>
    </div>
    <div class="pilot-inputs">
      <div class="pilot-field">
        <label for="pilotFirstName">Nombre</label>
        <input class="pilot-input" id="pilotFirstName" type="text" maxlength="24" placeholder="Ej. Carlos" value="${escapeHtml(state.playerFirstName || '')}">
      </div>
      <div class="pilot-field">
        <label for="pilotLastName">Apellido</label>
        <input class="pilot-input" id="pilotLastName" type="text" maxlength="24" placeholder="Ej. Vega" value="${escapeHtml(state.playerLastName || '')}">
      </div>
    </div>
    <div class="country-picker">
      <div class="country-picker-head">
        <span>Bandera nacional (${WORLD_COUNTRIES.length} países del mundo)</span>
        <span id="countryCount">${filtered.length} mostrados</span>
      </div>
      <input class="pilot-input" id="countrySearch" type="search" placeholder="Buscar país o código (ej. España, México, Japón, AR...)" value="${escapeHtml(state.countrySearch || '')}">
      <div class="country-list" id="countryList">
        ${renderCountryOptionsHtml(state.countrySearch)}
      </div>
    </div>
  </div>`;
}

function renderTeam() {
  const team = state.selectedTeam || 'SIN EQUIPO';
  const tabs = `
    <div class="tabs">
      <button class="tab ${state.teamTab === 'car' ? 'active' : ''}" data-team="car">${t('tabCar')}</button>
      <button class="tab ${state.teamTab === 'staff' ? 'active' : ''}" data-team="staff">${t('tabStaff')}</button>
      <button class="tab ${state.teamTab === 'driver' ? 'active' : ''}" data-team="driver">${t('tabDriver')}</button>
    </div>`;

  let body = '';

  if (state.teamTab === 'car') {
    const items = [
      ['motor', 'MOTOR', 'Potencia en recta'],
      ['aero', 'AERODINÁMICA', 'Carga y eficiencia'],
      ['chassis', 'CHASIS', 'Equilibrio en curva'],
      ['electronics', 'ELECTRÓNICA', 'Gestión de energía']
    ];
    const avg = Math.round(
      (safeNum(state.carStats.motor) +
        safeNum(state.carStats.aero) +
        safeNum(state.carStats.chassis) +
        safeNum(state.carStats.electronics)) / 4
    );
    const rndProg = Math.round(safeNum(state.teammateRndProgress, 0));
    const activeMate = getActivePlayerTeammate(team);
    const mateName = activeMate?.name || 'Compañero';
    const mateOvr = activeMate ? activeMate.ovr : 75;
    const mateKey = activeMate ? getDriverProfileKey(activeMate.id || activeMate.name, false) : '';
    body = `<div class="section-head">
      <h2>${team} / R&D</h2>
      <span class="muted">AVG ${avg} · ${safeNum(state.upgradePoints, 0)} ${t('pts')}</span>
    </div>
    <div class="panel" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
        <strong style="font-size:13px">🔧 Aporte I+D del compañero (<span ${mateKey ? `class="driver-inline-link driver-clickable" data-driver-profile="${escapeHtml(mateKey)}"` : ''}>${escapeHtml(mateName)}</span> · OVR ${mateOvr})</strong>
        <span class="muted">${rndProg}% / 100%</span>
      </div>
      <div class="bar"><i style="width:${Math.min(100, rndProg)}%"></i></div>
      <small class="muted" style="display:block;margin-top:6px">La experiencia y OVR de tu compañero suman progreso técnico cada GP para desbloquear +1 Punto I+D extra.</small>
    </div>
    <div class="panel">
      ${items.map((item) => `<div class="car-card">
        <div>
          <strong>${item[1]}</strong>
          <small>${item[2]}</small>
          <div class="bar"><i style="width:${safeNum(state.carStats[item[0]], 75)}%"></i></div>
        </div>
        <div>
          <div class="level">${safeNum(state.carStats[item[0]], 75)}</div>
          <button type="button" class="car-upgrade-btn" data-action="upgrade" data-upgrade="${item[0]}" ${state.upgradePoints ? '' : 'disabled'}>${state.upgradePoints ? '+1 · MEJORAR' : '0 PTS'}</button>
        </div>
      </div>`).join('')}
    </div>`;
  } else if (state.teamTab === 'staff') {
    const upgrades = [
      ['agent', 'AGENTE', 'Contrato y objetivos', '€4M'],
      ['psychologist', 'PSICÓLOGO', 'Moral y rendimiento', '€2M'],
      ['trainer', 'ENTRENADOR', 'Media del piloto', '€2M']
    ];
    const agentLevel = safeNum(state.staff.agent, 1);
    const agentIncome = agentLevel <= 5 ? 0.5 : agentLevel <= 10 ? 1 : agentLevel <= 15 ? 1.5 : 2;
    const spConfirmed = hasConfirmedSeasonSponsors();
    const priSp = getPrimarySponsorById(state.sponsors?.primaryId);
    const secSps = (state.sponsors?.secondaryIds || []).map((id) => getSecondarySponsorById(id)).filter(Boolean);
    const objTargetPos = teamObjective(team).targetPos || 5;
    const minRacePos = teamObjective(team).raceGoalPos || 10;

    body = `<div class="section-head">
      <h2>${t('tabStaff')}</h2>
      <span class="muted">€${(safeNum(state.money, 0) / 1000000).toFixed(1)}M · MAX 20</span>
    </div>
    <div class="staff-grid">
      ${upgrades.map((u) => `<div class="staff-card">
        <div>
          <div class="staff-icon">${u[0] === 'agent' ? '⌁' : u[0] === 'psychologist' ? '◎' : '↗'}</div>
          <strong>${u[1]} · NV ${safeNum(state.staff[u[0]], 1)}/20</strong>
          <p>${u[2]}${u[0] === 'agent' ? ` · +€${agentIncome}M / GP` : ''}.</p>
        </div>
        <button class="ghost-btn" data-action="staff" data-staff="${u[0]}">${safeNum(state.staff[u[0]], 1) >= 20 ? 'MAX' : `+1 · ${u[3]}`}</button>
      </div>`).join('')}
    </div>
    <div class="section-head">
      <h2>PATROCINADORES (${state.currentYear || 2026})</h2>
      <span class="muted">${spConfirmed ? '1 PRINCIPAL + 2 SECUNDARIOS' : 'SIN ELEGIR'}</span>
    </div>
    <div class="panel">
      ${spConfirmed && priSp ? `<div class="car-card">
          <div>
            <strong>⭐ ${priSp.name} <span class="sponsor-tier-badge">${priSp.tierLabel}</span></strong>
            <small>${priSp.desc(objTargetPos)} · Fin de temporada: +€${(priSp.seasonBonus / 1000000).toFixed(1)}M · Podio: +€${Math.round(priSp.podiumBonus / 1000)}K</small>
          </div>
          <b style="color:var(--green);text-align:right">PRINCIPAL</b>
        </div>
        ${secSps.map((sp) => `<div class="car-card">
          <div>
            <strong>${sp.name} <span class="sponsor-tier-badge">${sp.tierLabel}</span></strong>
            <small>${sp.desc(minRacePos)}</small>
          </div>
          <b style="color:var(--yellow);text-align:right">SECUNDARIO</b>
        </div>`).join('')}`
        : `<div class="empty-results">
            <strong>NO HAS ELEGIDO PATROCINADORES PARA ${state.currentYear || 2026}</strong>
            <small>Selecciona 1 patrocinador principal y 2 secundarios antes de empezar el campeonato.</small>
            <button type="button" class="primary-btn" style="margin-top:10px" data-action="openSponsorModal">SELECCIONAR PATROCINADORES</button>
          </div>`}
    </div>`;
  } else {
    const attrs = [
      ['pace', 'RITMO PURO'],
      ['overtake', 'ADELANTAR'],
      ['defend', 'DEFENDER'],
      ['consistency', 'CONSISTENCIA'],
      ['tyreMgmt', 'GESTIÓN GOMAS'],
      ['wetSkill', 'CONDUCCIÓN LLUVIA']
    ];
    const avg = driverOverall('TU');
    body = `<div class="panel" style="margin-bottom:14px">
      <div class="section-head" style="margin-top:0">
        <h2>OVR</h2>
        <strong class="level" style="color:var(--red)">${avg} / 100</strong>
      </div>
      <p style="font-size:12px;color:var(--muted);margin:0 0 10px">XP disponible: <b style="color:var(--ink)">${safeNum(state.xp, 0)}</b> · Coste de mejora: <b>5 XP</b></p>
      ${attrs.map((attr) => {
        const val = safeNum(state.driverStats?.[attr[0]], 75);
        const disabled = safeNum(state.xp, 0) < 5 || val >= 100;
        return `<div class="car-card">
          <div>
            <strong>${attr[1]}</strong>
            <small>5 XP / +1</small>
            <div class="bar"><i style="width:${val}%"></i></div>
          </div>
          <div class="driver-stat-actions">
            <div class="level" style="margin-bottom:0">${val}</div>
            <button type="button" class="btn-stat-plus" data-action="driver" data-driver="${attr[0]}" aria-label="Mejorar ${attr[1]}" ${disabled ? 'disabled' : ''}>+</button>
          </div>
        </div>`;
      }).join('')}
    </div>
    <div class="panel">
      <div class="section-head" style="margin-top:0">
        <h2>${t('tabDriver')}</h2>
        <span class="muted">${t('driverCountry')}</span>
      </div>
      ${renderPilotCustomizer()}
    </div>`;
  }

  const mBonus = moralPaceBonus();
  const obj = state.selectedTeam ? teamObjective(state.selectedTeam) : null;
  const diffId = getDifficultyConfig().id;

  return `<div class="content">
    <div class="eyebrow" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      ${state.selectedTeam ? `<span class="team-clickable team-inline-link" data-team-profile="${escapeHtml(resolveCanonicalTeamId(team) || team)}">${teamFlag(team)} ${escapeHtml(team)}</span>` : '<span>HQ</span>'}
      <span class="diff-badge diff-${diffId}">${t(`diff_${diffId}`)}</span>
    </div>
    <h1 class="page-title">TEAM <span>HQ</span></h1>
    <div class="panel hero-dark-panel" style="margin-bottom:18px">
      <div class="race-kicker">
        ${state.selectedTeam ? `<span class="driver-inline-link team-clickable" data-team-profile="${escapeHtml(resolveCanonicalTeamId(team) || team)}">${teamFlag(team)} ${escapeHtml(team)}</span>` : '<span>TEAM</span>'}
        <b>PACE ${state.selectedTeam ? Math.round(playerEffectiveCarPace()) : '-'}</b>
      </div>
      <div class="race-name" style="margin-top:16px">${t('teamHeroTitle')}</div>
      <div class="race-meta">
        <span id="teamHeroPilot" class="driver-inline-link driver-clickable" data-driver-profile="TU">${playerFlag()} ${escapeHtml(playerFullName())}</span>
        <span>◉ MORAL ${safeNum(state.moral, 80)}%${mBonus ? ` (${mBonus > 0 ? '+' : ''}${mBonus})` : ''}</span>
        ${obj ? `<span>🎯 ${escapeHtml(obj.label)}</span>` : ''}
        <span>¤ €${(safeNum(state.money, 0) / 1000000).toFixed(1)}M</span>
      </div>
    </div>
    <div class="team-trophy-bar">
      <button type="button" class="team-trophy-btn" id="openTrophyRoomBtn" data-action="openTrophyRoom">${t('trophyRoomBtn')}</button>
    </div>
    ${tabs}
    ${body}
    ${renderResetConfirmation()}
  </div>`;
}

/* ---------- Team Selection ---------- */

function renderTeamSelect() {
  const isLegendStart = state.difficulty === 'legend' && (state.currentYear || 2026) === 2026;
  if (isLegendStart && state.selectedTeam && !isLegendStarterTeam(state.selectedTeam)) {
    state.selectedTeam = null;
    state.selectedTeammate = null;
  }
  const selected = state.selectedTeam;
  const currentRoster = activeGridDrivers();
  const roster = selected ? currentRoster.filter((driver) => driver[1] === selected) : [];
  const year = state.currentYear || 2026;

  return `<div class="race-screen">
    <div class="race-top">
      <span>CONTRATO ${year}</span>
      <span>PILOTO Y ESCUDERÍA</span>
    </div>
    <h1 class="race-title">ELIGE TU <span style="color:var(--red)">ESCUDERÍA.</span></h1>
    <div class="mini-game">
      <div class="race-kicker">
        <span>TU FICHA DE PILOTO</span>
        <b>NOMBRE, APELLIDO Y BANDERA</b>
      </div>
      ${renderPilotCustomizer()}
    </div>
    <div class="mini-game">
      <div class="race-kicker">
        <span>${getActiveTeams().length} EQUIPOS OFICIALES (${year})</span>
        <b>${selected ? `${teamFlag(selected)} ${escapeHtml(selected)}` : 'SELECCIONA UNO'}</b>
      </div>
      ${isLegendStart ? `<div class="legend-info-banner" style="color:#ffd070">🏆 <b>MODO LEYENDA:</b> Empiezas únicamente en los 4 equipos con menor rendimiento (Cadillax GP, Aston Marti GP, Willians Racing o Audis Motorsport) y subirás de escudería según tu rendimiento en pista.</div>` : ''}
      <div class="team-choice-grid">
        ${getActiveTeams().map((team) => {
          const stats = teamCarStatProfile(team[0]);
          const pace = teamPace(team[0]);
          const obj = teamObjective(team[0]);
          const imgSrc = carImage(team[0]);
          const locked = isLegendStart && !isLegendStarterTeam(team[0]);
          const statBars = [
            ['Motor', stats.motor],
            ['Aerodinámica', stats.aero],
            ['Chasis', stats.chassis],
            ['Electrónica', stats.electronics]
          ];
          return `<button class="team-choice team-choice-car ${selected === team[0] ? 'selected' : ''} ${locked ? 'locked' : ''}" data-team-choice="${team[0]}" ${locked ? 'disabled' : ''}>
            <div class="team-choice-car-wrap">
              ${imgSrc ? `<img class="team-select-car" src="${imgSrc}" alt="Coche ${team[0]}" onerror="this.classList.add('img-missing')">` : ''}
            </div>
            <div class="team-choice-head">
              <span class="flag-emoji">${teamFlag(team[0])}</span>
              ${iconTeam(team[2])}
              <strong>${team[0]}</strong>
              <span class="team-pace-pill">RITMO ${pace}</span>
            </div>
            ${locked ? `<span class="legend-lock-pill">🔒 BLOQUEADO EN LEYENDA</span>` : ''}
            <div style="font-size:10px;color:#aeb3bb;margin-top:2px">🎯 Meta: ${escapeHtml(obj.label)}</div>
            <div class="team-stats-mini">
              ${statBars.map((sb) => `<div class="team-stat-row">
                <div class="team-stat-row-top"><span>${sb[0]}</span><b>${sb[1]}</b></div>
                <div class="team-stat-bar"><i style="width:${sb[1]}%"></i></div>
              </div>`).join('')}
            </div>
          </button>`;
        }).join('')}
      </div>
    </div>
    ${selected ? `<div class="mini-game">
      <div class="race-kicker">
        <span>PILOTOS TITULARES · ${teamFlag(selected)} ${selected}</span>
        <b>ELIGE A QUIÉN SUSTITUIR</b>
      </div>
      <div class="teammate-choice">
        ${roster.map((driver) => `<button class="team-choice ${state.selectedTeammate === driver[0] ? 'selected' : ''}" data-teammate-choice="${driver[0]}">
          <div class="teammate-card">
            <span class="country-flag">${driverFlag(driver[0])}</span>
            ${iconTeam(teamColor(selected))}
            <div>
              <strong>${driver[0]}</strong>
              <small>Media general: ${driverOverall(driver[0])} · Sustituir</small>
            </div>
          </div>
        </button>`).join('')}
      </div>
      <button class="pedal" id="confirmTeam" ${state.selectedTeammate ? '' : 'disabled'}>
        ${state.selectedTeammate ? `FIRMAR CON ${selected.toUpperCase()} Y COMENZAR` : 'SELECCIONA AL PILOTO QUE SUSTITUYES'}
      </button>
    </div>` : ''}
  </div>`;
}

/* ---------- Qualifying, Grid, Live Race, Pit, Results ---------- */

function bestTeamPace() {
  return Math.max(...getActiveTeams().map((t) => teamPace(t[0])));
}

function qualiCeiling(gap) {
  if (gap <= 5) return 1;
  if (gap <= 9) return 5;
  if (gap <= 13) return 10;
  return Math.min(22, 10 + Math.round((gap - 13) * 1.2));
}

function classifySectorMs(ms) {
  const safeMs = Math.max(0, safeNum(ms, 999));
  if (safeMs <= 200) return { tier: 'purple', label: 'MORADO', points: 3 };
  if (safeMs <= 375) return { tier: 'green', label: 'VERDE', points: 2 };
  return { tier: 'yellow', label: 'AMARILLO', points: 1 };
}

function sectorBand(ms) {
  return classifySectorMs(ms);
}

function calculateTheoreticalGridPos() {
  const diffCfg = getDifficultyConfig();
  const team = state.selectedTeam || getActiveTeams()[0][0];
  const paceAssistBoost = (-diffCfg.paceBonus) * 6;
  const userRating = playerEffectiveCarPace() + driverOverall('TU') / 5 + paceAssistBoost;
  const currentRoster = activeGridDrivers();
  const replacedDriver = state.selectedTeammate || (currentRoster.find((d) => d[1] === team)?.[0] || '');

  const field = currentRoster
    .filter((d) => d[0] !== replacedDriver)
    .map((d) => ({
      isUser: false,
      rating: teamPace(d[1]) + driverOverall(d[0]) / 5
    }));
  field.push({ isUser: true, rating: userRating });
  field.sort((a, b) => b.rating - a.rating);
  const idx = field.findIndex((f) => f.isUser);
  return Math.max(1, Math.min(22, idx >= 0 ? idx + 1 : 11));
}

function resolveQualifyingGridWithSectors(theoreticalPos, teamTier, sectorResults) {
  const theo = Math.max(1, Math.min(22, Math.round(safeNum(theoreticalPos, 11))));
  const tier = Math.max(1, Math.min(4, safeNum(teamTier, 3)));
  const list = Array.isArray(sectorResults) ? sectorResults : [];
  const purples = list.filter((s) => s?.tier === 'purple').length;
  const greens = list.filter((s) => s?.tier === 'green').length;
  const yellows = list.filter((s) => s?.tier === 'yellow').length;

  let finalPos = theo;
  if (purples === 3) {
    finalPos = 1;
  } else if (yellows >= 2) {
    finalPos = theo;
  } else if (purples === 2 && greens === 1) {
    if (tier === 1) finalPos = 1;
    else if (tier === 2) finalPos = Math.max(1, Math.min(4, theo - 6));
    else finalPos = Math.max(4, theo - 9);
  } else if (greens === 2 && purples === 1) {
    finalPos = tier === 1 ? 1 : Math.max(2, theo - 5);
  } else if (greens === 3) {
    finalPos = (tier === 1 && theo <= 4) ? 1 : Math.max(2, theo - 3);
  } else if (greens === 2 && yellows === 1) {
    finalPos = Math.max(1, theo - 1);
  } else if (purples === 2 && yellows === 1) {
    finalPos = Math.max(2, theo - 4);
  } else if (purples === 1 && greens === 1 && yellows === 1) {
    finalPos = Math.max(2, theo - 2);
  }
  return Math.max(1, Math.min(22, finalPos));
}

function formatLapTime(totalSeconds) {
  const safeSec = Math.max(55, safeNum(totalSeconds, 85));
  const minutes = Math.floor(safeSec / 60);
  const seconds = (safeSec - minutes * 60).toFixed(3);
  return `${minutes}:${seconds.padStart(6, '0')}`;
}

function lapTimeToSeconds(t) {
  const [m, s] = String(t || '1:28.000').split(':');
  return parseInt(m, 10) * 60 + parseFloat(s);
}

function finalizeQuali() {
  const diffCfg = getDifficultyConfig();
  const team = state.selectedTeam || getActiveTeams()[0][0];
  const theoreticalPos = state.qualiTheoreticalPos || calculateTheoreticalGridPos();
  state.qualiTheoreticalPos = theoreticalPos;
  const teamTier = getTeamConfig2026(team).tier;
  const targetPos = resolveQualifyingGridWithSectors(theoreticalPos, teamTier, state.qualiScores || []);

  const weatherOffset = rainCategory() === 'wet' ? 7.5 : rainCategory() === 'inter' ? 3.5 : 0;
  const baseTime = circuitBaseTime() + weatherOffset + (Math.random() - 0.5) * 0.35;
  const currentRoster = activeGridDrivers();
  const replacedDriver = state.selectedTeammate || (currentRoster.find((d) => d[1] === team)?.[0] || '');

  const aiEntries = currentRoster
    .filter((driver) => driver[0] !== replacedDriver)
    .map((driver) => ({
      driver,
      pace: teamPace(driver[1]) + driverOverall(driver[0]) / 5 + (Math.random() - 0.5) * (diffCfg.realisticGaps ? 3.4 : 5.2)
    }))
    .sort((a, b) => b.pace - a.pace);

  const maxPace = aiEntries.length ? aiEntries[0].pace : 100;
  const spread = diffCfg.realisticGaps ? 0.085 * diffCfg.gapSpread : 0.048 * diffCfg.gapSpread;
  const aiGrid = aiEntries
    .map((entry, idx) => {
      const sec = baseTime + (maxPace - entry.pace) * spread + (idx ? Math.random() * 0.09 : 0);
      const formatted = formatLapTime(sec);
      return { driver: entry.driver, time: formatted, timeSeconds: lapTimeToSeconds(formatted) };
    })
    .sort((a, b) => a.timeSeconds - b.timeSeconds);

  // Garantizar tiempos estrictamente crecientes entre pilotos IA para evitar empates al insertar al jugador
  for (let i = 1; i < aiGrid.length; i++) {
    if (aiGrid[i].timeSeconds <= aiGrid[i - 1].timeSeconds + 0.004) {
      aiGrid[i].timeSeconds = Number((aiGrid[i - 1].timeSeconds + 0.008).toFixed(3));
      aiGrid[i].time = formatLapTime(aiGrid[i].timeSeconds);
    }
  }

  const targetIndex = Math.max(0, Math.min(aiGrid.length, targetPos - 1));
  let playerSec;
  if (aiGrid.length === 0) {
    playerSec = baseTime;
  } else if (targetIndex <= 0) {
    playerSec = Math.max(55, aiGrid[0].timeSeconds - (0.045 + Math.random() * 0.09));
  } else if (targetIndex >= aiGrid.length) {
    playerSec = aiGrid[aiGrid.length - 1].timeSeconds + 0.06;
  } else {
    playerSec = (aiGrid[targetIndex - 1].timeSeconds + aiGrid[targetIndex].timeSeconds) / 2;
  }
  const playerFormatted = formatLapTime(playerSec);
  const playerEntry = {
    driver: ['TU · ' + team, team, '0'],
    time: playerFormatted,
    timeSeconds: lapTimeToSeconds(playerFormatted)
  };

  const combined = [...aiGrid];
  combined.splice(targetIndex, 0, playerEntry);
  for (let i = 1; i < combined.length; i++) {
    if (combined[i].timeSeconds < combined[i - 1].timeSeconds) {
      combined[i].timeSeconds = Number((combined[i - 1].timeSeconds + 0.002).toFixed(3));
      combined[i].time = formatLapTime(combined[i].timeSeconds);
    }
  }

  const poleSeconds = combined.length ? combined[0].timeSeconds : baseTime;
  state.startingGrid = combined.map((entry, index) => ({
    driver: entry.driver,
    time: entry.time,
    timeSeconds: Number(entry.timeSeconds.toFixed(3)),
    gapSeconds: index === 0 ? 0 : Math.max(0, Number((entry.timeSeconds - poleSeconds).toFixed(3))),
    status: index < 10 ? 'Q3' : index < 16 ? 'Q2' : 'Q1'
  }));
  state.gridPosition = state.startingGrid.findIndex((entry) => entry.driver[0].startsWith('TU')) + 1;
  state.qualiFinalPosition = state.gridPosition;
  const sprintSess = isSprintSession();
  state.poleThisRound = !sprintSess && state.gridPosition === 1;
  state.poleDriverThisRound = sprintSess ? null : (state.startingGrid[0]?.driver?.[0] || null);
  if (!sprintSess) {
    if (state.poleThisRound) {
      state.seasonPoles = safeNum(state.seasonPoles, 0) + 1;
    }
    recordQualiPoleStat(state.startingGrid[0]?.driver?.[0] || null, state.currentYear || 2026, state.round);
    recordH2HQuali(state.startingGrid, state.currentYear || 2026, state.round);
  }
  state.gridPreview = true;
}

function renderQuali() {
  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[0];
  const flag = flagFor(race[1], race[6]);
  const theoreticalPos = state.qualiTheoreticalPos || calculateTheoreticalGridPos();
  const sprintSess = isSprintSession();
  const isEn = appSettings.lang === 'en';

  if (state.gridPreview && state.startingGrid.length) {
    const grid = state.startingGrid;
    return `<div class="race-screen">
      <div class="race-top">
        <span>${flag} R ${String(state.round).padStart(2, '0')} / ${cal.length} · ${race[1].toUpperCase()}</span>
        <span class="race-header-actions">
          <span>${sprintSess ? `⚡ ${t('sprintQualiTitle')}` : 'CLASIFICACIÓN FINAL'}</span>
          <button type="button" class="btn-skip-track" data-action="skipTrack" title="${t('skipTrackLabel')}" aria-label="${t('skipTrackLabel')}">⏭</button>
        </span>
      </div>
      <h1 class="race-title">${sprintSess ? 'PARRILLA <span style="color:var(--yellow)">SPRINT.</span>' : 'PARRILLA <span style="color:var(--red)">COMPLETA.</span>'}</h1>
      <div class="quali-theory-banner">
        <span>📊 Posición Teórica del Coche: <b>P${theoreticalPos}</b></span>
        <strong>SALIDA P${state.gridPosition || '-'}</strong>
      </div>
      <div class="mini-game">
        <div class="race-kicker">
          <span>22 POSICIONES · ${sprintSess ? 'SPRINT SHOOTOUT' : 'Q3 FINAL'}</span>
          <b>${weatherLabel().icon} ${weatherLabel().text.toUpperCase()}</b>
        </div>
        <div class="qualifying-list">
          ${grid.slice(0, 22).map((entry, index) => {
            const isUser = entry.driver[0].startsWith('TU');
            const gapSec = safeNum(entry.gapSeconds, 0);
            const displayName = isUser ? escapeHtml(playerFullName()) : escapeHtml(entry.driver[0]);
            const drvKey = getDriverProfileKey(entry.driver[0], isUser);
            return `<div class="table-row driver-clickable ${isUser ? 'user-row' : ''}" data-driver-profile="${escapeHtml(drvKey)}">
              <b class="pos">P${index + 1}</b>
              <span class="driver-name">
                <span class="inline-flag">${driverFlag(entry.driver[0])}</span>
                ${iconTeam(teamColor(entry.driver[1]))}
                ${displayName}${isUser && playerFullName() !== 'TU' ? '<span class="user-badge-pill">TÚ</span>' : ''}
                <small>${teamFlag(entry.driver[1])} ${entry.driver[1]} · ${entry.status}</small>
              </span>
              <span>${carThumb(entry.driver[1])}</span>
              <b style="text-align:right">${entry.time}</b>
              <span class="muted" style="text-align:right">${index ? '+' + gapSec.toFixed(3) : 'POLE'}</span>
            </div>`;
          }).join('')}
        </div>
        <button class="pedal" id="confirmGrid">${sprintSess ? (isEn ? 'CONFIRM SPRINT GRID & TYRES' : 'CONFIRMAR PARRILLA SPRINT Y NEUMÁTICOS') : 'CONFIRMAR PARRILLA Y ELEGIR NEUMÁTICOS'}</button>
      </div>
    </div>`;
  }

  const sector = state.qualiSector + 1;
  const lastScore = state.qualiScores[state.qualiScores.length - 1];
  return `<div class="race-screen">
    <div class="race-top">
      <span>${flag} R ${String(state.round).padStart(2, '0')} / ${cal.length} · ${race[1].toUpperCase()}</span>
      <span class="race-header-actions">
        <span>${sprintSess ? `⚡ ${t('sprintQualiTitle')}` : 'CLASIFICACIÓN'} · SECTOR ${sector}/3</span>
        <button type="button" class="btn-skip-track" data-action="skipTrack" title="${t('skipTrackLabel')}" aria-label="${t('skipTrackLabel')}">⏭</button>
      </span>
    </div>
    <h1 class="race-title">${sprintSess ? 'SPRINT <span style="color:var(--yellow)">SHOOTOUT.</span>' : 'TIEMPO DE <span style="color:var(--red)">REACCIÓN.</span>'}</h1>
    <div class="quali-theory-banner">
      <span>📊 Posición Teórica de tu coche en esta pista</span>
      <strong>P${theoreticalPos}</strong>
    </div>
    <div class="mini-game">
      <div class="race-kicker">
        <span>SECTOR ${sector} · CRONÓMETRO 2000 MS</span>
        <b id="qualStatus">${lastScore ? `${lastScore.label} · ${lastScore.ms} MS` : 'LISTO'}</b>
      </div>
      <p class="muted" style="color:#aeb3bb">Pulsa para lanzar el sector y vuelve a pulsar cuando la luz se ponga verde. 0-200ms = MORADO, 201-375ms = VERDE, 376ms+ = AMARILLO.</p>
      <div class="sector-box">
        <div class="sector-light" id="sectorLight"></div>
        <div class="stopwatch" id="stopwatch">0 MS</div>
      </div>
      <button class="pedal" id="qualButton">LANZAR SECTOR ${sector}</button>
    </div>
    <div class="mini-game">
      <div class="race-kicker">
        <span>VUELTA ACTUAL</span>
        <b>${state.qualiScores.length}/3 SECTORES</b>
      </div>
      <div class="sector-progress">
        ${[0, 1, 2].map((i) => `<i class="${state.qualiScores[i] ? 'done sector-' + state.qualiScores[i].tier : ''}">S${i + 1}</i>`).join('')}
      </div>
    </div>
  </div>`;
}

function renderGrid() {
  const tyres = [
    ['S', 'BLANDO', 'SECO'],
    ['M', 'MEDIO', 'SECO'],
    ['H', 'DURO', 'SECO'],
    ['I', 'INTER', 'LLUVIA'],
    ['W', 'EXTREMA', 'LLUVIA']
  ];
  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[0];
  const totalLaps = raceTotalLaps();
  const sprintSess = isSprintSession();
  const team = state.selectedTeam || getActiveTeams()[0][0];
  const list = state.startingGrid && state.startingGrid.length ? state.startingGrid : [];
  const gapOf = (entry) => {
    const g = Number(entry?.gapSeconds);
    return Number.isFinite(g) && g >= 0 ? g : 0;
  };
  const strat = state.strategy || { mode: 'auto', startTyre: 'M', stops: 1, pit1Lap: 24, pit1Tyre: 'H' };

  return `<div class="race-screen grid-screen">
    <div class="race-broadcast-grid">
      <div class="timing-tower">
        <div class="timing-tower-head">
          <span>${state.redFlag ? 'RED FLAG' : (sprintSess ? 'SPRINT' : 'GRID')}</span>
          <span>GAP</span>
        </div>
        ${list.map((entry, index) => {
          const isUser = entry.driver[0].startsWith('TU');
          return `<div class="timing-row ${isUser ? 'is-player' : ''}">
            <b>P${index + 1}</b>
            ${entry.tyre ? tyreDot(entry.tyre) : '<i class="tyre-dot" style="background:#555"></i>'}
            <span class="timing-code"><span class="flag-emoji">${driverFlag(entry.driver[0])}</span>${isUser ? escapeHtml(playerDisplayCode()) : driverCode(entry.driver[0])}</span>
            <small class="timing-gap">${index ? '+' + gapOf(entry).toFixed(2) : 'POLE'}</small>
          </div>`;
        }).join('')}
      </div>
      <div class="circuit-center-stage">
        <div class="grid-header">
          <span>${sprintSess ? `<span class="sprint-pill-badge">${t('sprintBadge')}</span> ` : ''}${flagFor(race[1], race[6])} R ${String(state.round).padStart(2, '0')}/${cal.length} · ${race[1]}</span>
          <span class="race-header-actions">
            <b>${race[2]} · ${race[5]}°C</b>
            <button type="button" class="btn-skip-track" data-action="skipTrack" title="${t('skipTrackLabel')}" aria-label="${t('skipTrackLabel')}">⏭</button>
          </span>
        </div>
        <div class="grid-driver">
          <strong>${playerFlag()} ${escapeHtml(playerFullName())}</strong>
          <span>${state.redFlag ? 'RELANZAMIENTO BANDERA ROJA' : `${teamFlag(team)} ${team}`}</span>
        </div>
        <div class="grid-track">
          <svg viewBox="0 0 300 200" class="track-svg">
            <path d="${circuitTrackPath()}" fill="none" stroke="#8a93a0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="grid-badges">
          <button type="button" class="grid-badge weather clickable-weather" data-action="openWeatherRadar">
            ${weatherLabel().icon}<span>${weatherLabel().text}</span><span class="weather-tap-hint">${t('weatherTapHint')}</span>
          </button>
          <div class="grid-badge position">P${state.gridPosition || '-'}<span>POS</span></div>
          <div class="grid-badge laps">${state.redFlag ? state.raceLap : 0}/${totalLaps}<span>LAP</span></div>
        </div>
        <div class="strategy-control-bar">
          <button type="button" class="strategy-mode-btn ${strat.mode === 'auto' ? 'auto' : 'manual'}" data-action="toggleStrategyMode">
            ${strat.mode === 'auto' ? '🤖 AUTO' : '🎛 MANUAL'}
          </button>
          <span class="strategy-summary-chip">
            ${strat.stops}P · ${strat.startTyre}${strat.stops > 0 ? ` → V${strat.pit1Lap} ${strat.pit1Tyre}${strat.stops === 2 ? ` → V${strat.pit2Lap} ${strat.pit2Tyre}` : ''}` : ` (${sprintSess ? 'SPRINT' : '0P'})`}
          </span>
          <button type="button" class="speed-pill-btn" data-action="openStrategyModal">${t('strategyBtn')}</button>
        </div>
        <div class="mini-game" style="margin:2px 0">
          <div class="race-kicker">
            <span>NEUMÁTICOS DE SALIDA</span>
            <b>${weatherLabel().icon} ${weatherLabel().text}</b>
          </div>
          <div class="tyre-options start-tyres-grid">
            ${tyres.map((ty) => {
              const cat = rainCategory();
              const recommended =
                (cat === 'wet' && ty[0] === 'W') ||
                (cat === 'inter' && ty[0] === 'I') ||
                (cat === 'dry' && ['S', 'M', 'H'].includes(ty[0]));
              return `<button class="tyre ${state.selectedTyre === ty[1] ? 'selected' : ''}" data-tyre="${ty[1]}">
                <b>${ty[0]}</b><br>${ty[1]}
                <small>${ty[2]}${recommended ? ' ✓' : ''}</small>
              </button>`;
            }).join('')}
          </div>
        </div>
        <div class="start-lights-box">
          <div class="race-kicker" style="margin:0">
            <span>SEMÁFORO DE SALIDA</span>
            <b id="startStatus">${state.lightsSequenceRunning ? 'SECUENCIA EN CURSO...' : state.selectedTyre ? 'LISTO PARA SALIR' : 'ELIGE NEUMÁTICO'}</b>
          </div>
          <button type="button" class="btn-start-race" id="btnStartRace" ${state.lightsSequenceRunning ? 'disabled' : ''}>
            ${state.lightsSequenceRunning ? 'PREPARANDO SALIDA...' : (state.redFlag ? '🚦 RELANZAR CARRERA' : '🚦 INICIAR CARRERA')}
          </button>
        </div>
      </div>
    </div>
  </div>`;
}

function startLiveRace(initialPenalty = 0) {
  stopRaceTicker();
  state.raceStarted = true;
  state.racePaused = false;
  state.lightsSequenceRunning = false;
  state.raceLap = 1;
  state.paceMode = 'neutral';
  state.pendingPenaltySeconds = Math.max(0, safeNum(initialPenalty, 0));
  state.fastestLap = null;
  state.radarStep = 0;
  state.radioCall = null;
  state.weatherAlert = null;
  state.weatherCondition = resolveWeatherCondition(state);
  state.weatherRadarOpen = false;
  state.strategyModalOpen = false;
  if (state.strategy) state.strategy.dismissedTriggerLap = 0;
  state.dnfSinceSafetyCar = 0;
  state.dnfSinceRedFlag = 0;
  state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
  state.nextRedFlagThreshold = 5 + Math.floor(Math.random() * 2);
  state.scLapsRemaining = 0;
  state.needsPit = false;
  state.scActive = false;
  state.redFlag = false;

  const tyreCodeMap = { BLANDO: 'S', MEDIO: 'M', DURO: 'H', INTER: 'I', EXTREMA: 'W' };
  const playerTyre = tyreCodeMap[state.selectedTyre] || state.strategy?.startTyre || 'M';
  state.hadRainInRace = rainCategory() !== 'dry' || state.raceWeather === 'lluvia' || playerTyre === 'I' || playerTyre === 'W';
  state.lastDnfRadio = '';
  const chosenTeam = state.selectedTeam || getActiveTeams()[0][0];
  const currentRoster = activeGridDrivers();
  const chosenTeammate = state.selectedTeammate || (currentRoster.find((d) => d[1] === chosenTeam)?.[0] || '');

  const gridSource = state.startingGrid && state.startingGrid.length === 22
    ? state.startingGrid
    : null;

  const aiCat = rainCategory();
  const aiStartTyre = () => (aiCat === 'wet' ? 'W' : aiCat === 'inter' ? 'I' : ['S', 'M', 'H'][Math.floor(Math.random() * 3)]);

  const diffCfg = getDifficultyConfig();
  if (gridSource) {
    state.racePositions = gridSource.map((entry, idx) => {
      const isUser = entry.driver[0].startsWith('TU');
      const tyre = isUser ? playerTyre : aiStartTyre();
      const baseDriver = isUser ? ['TU', chosenTeam, '0'] : entry.driver;
      const paceVal = isUser
        ? playerEffectiveCarPace() + driverOverall('TU') / 5
        : teamPace(baseDriver[1]) + driverOverall(baseDriver[0]) / 5;
      const initGap = idx === 0
        ? 0
        : diffCfg.realisticGaps
          ? Math.max(0.2, safeNum(entry.gapSeconds, idx * 0.65) * 1.15)
          : idx * 0.65;
      return {
        driver: baseDriver,
        position: idx + 1,
        gap: Number(initGap.toFixed(3)),
        tyre,
        tyreLaps: tyreLife(tyre),
        stintLaps: 0,
        pitStops: 0,
        pace: Number.isFinite(paceVal) ? paceVal : 85,
        drsActive: false,
        lastLapTime: null,
        retired: false,
        dnf: false,
        dnfReason: null,
        retiredLap: null,
        compounds: [tyre],
        compoundPitDone: tyre === 'I' || tyre === 'W',
        pittedThisSC: false
      };
    });
  } else {
    const gridDrivers = [...currentRoster]
      .filter((driver) => driver[0] !== chosenTeammate)
      .sort((a, b) => (teamPace(b[1]) - teamPace(a[1])) + (Math.random() - 0.5) * 5)
      .slice(0, 21);
    const paceRank = getActiveTeams().slice().sort((a, b) => teamPace(b[0]) - teamPace(a[0])).findIndex((t) => t[0] === chosenTeam) + 1;
    const playerPos = Math.max(1, Math.min(22, paceRank + Math.floor(Math.random() * 3) - 1));

    const positions = [
      {
        driver: ['TU', chosenTeam, '0'],
        position: playerPos,
        gap: (playerPos - 1) * 0.7,
        tyre: playerTyre,
        tyreLaps: tyreLife(playerTyre),
        stintLaps: 0,
        pitStops: 0,
        pace: playerEffectiveCarPace() + driverOverall('TU') / 5,
        drsActive: false,
        lastLapTime: null,
        retired: false,
        dnf: false,
        dnfReason: null,
        retiredLap: null,
        compounds: [playerTyre],
        compoundPitDone: playerTyre === 'I' || playerTyre === 'W',
        pittedThisSC: false
      },
      ...gridDrivers.map((driver, index) => {
        const tyre = aiStartTyre();
        const pos = index + 1 >= playerPos ? index + 2 : index + 1;
        return {
          driver,
          position: pos,
          gap: (pos - 1) * 0.7 + Math.random() * 0.25,
          tyre,
          tyreLaps: tyreLife(tyre),
          stintLaps: 0,
          pitStops: 0,
          pace: teamPace(driver[1]) + driverOverall(driver[0]) / 5,
          drsActive: false,
          lastLapTime: null,
          retired: false,
          dnf: false,
          dnfReason: null,
          retiredLap: null,
          compounds: [tyre],
          compoundPitDone: tyre === 'I' || tyre === 'W',
          pittedThisSC: false
        };
      })
    ].sort((a, b) => a.position - b.position);

    const minGap = positions.length ? safeNum(positions[0].gap, 0) : 0;
    positions.forEach((entry, idx) => {
      entry.position = idx + 1;
      entry.gap = idx === 0 ? 0 : Math.max(0, safeNum(entry.gap, 0) - minGap);
    });
    state.racePositions = positions;
  }

  state.racePhase = 'race';
  render();
  startRaceTicker();
}

function restartAfterRedFlag(extraPenalty = 0) {
  stopRaceTicker();
  state.raceStarted = true;
  state.racePaused = false;
  state.lightsSequenceRunning = false;
  if (extraPenalty > 0) {
    state.pendingPenaltySeconds = safeNum(state.pendingPenaltySeconds, 0) + extraPenalty;
  }
  state.paceMode = 'neutral';
  const tyreCodeMap = { BLANDO: 'S', MEDIO: 'M', DURO: 'H', INTER: 'I', EXTREMA: 'W' };
  const newTyre = tyreCodeMap[state.selectedTyre] || 'M';
  const player = state.racePositions.find((entry) => entry.driver[0] === 'TU');

  if (player && !player.retired && !player.dnf) {
    player.tyre = newTyre;
    player.tyreLaps = tyreLife(newTyre);
    player.stintLaps = 0;
    if (!Array.isArray(player.compounds)) player.compounds = [];
    if (!player.compounds.includes(newTyre)) player.compounds.push(newTyre);
    if (newTyre === 'I' || newTyre === 'W') {
      state.hadRainInRace = true;
      player.compoundPitDone = true;
    } else if (player.compounds.length >= 2) {
      player.compoundPitDone = true;
    }
  }

  const active = state.racePositions.filter((e) => !e.retired).sort((a, b) => a.position - b.position);
  active.forEach((entry, index) => {
    entry.gap = index * 0.25;
    entry.position = index + 1;
    entry.drsActive = false;
    entry.pittedThisSC = false;
  });

  state.redFlag = false;
  state.needsPit = false;
  state.scActive = false;
  state.racePhase = 'race';
  render();
  startRaceTicker();
}

function advanceLiveLap() {
  const totalLaps = raceTotalLaps();
  const applyFinishPenalties = () => {
    const userCar = state.racePositions.find((entry) => entry.driver[0] === 'TU');
    const pending = safeNum(state.pendingPenaltySeconds, 0);
    if (pending > 0 && userCar && !userCar.retired && !userCar.dnf) {
      userCar.gap = (Number.isFinite(userCar.gap) ? userCar.gap : 0) + pending;
      state.pendingPenaltySeconds = 0;
      const act = state.racePositions.filter((e) => !e.retired).sort((a, b) => a.gap - b.gap);
      const lGap = act.length && Number.isFinite(act[0].gap) ? act[0].gap : 0;
      act.forEach((entry, idx) => {
        entry.gap = idx === 0 ? 0 : Math.max(0, entry.gap - lGap);
        entry.position = idx + 1;
      });
      const ret = state.racePositions.filter((e) => e.retired);
      ret.forEach((entry, idx) => {
        entry.position = act.length + idx + 1;
      });
      state.racePositions = [...act, ...ret];
      showToast(`Penalización de +${pending}s aplicada en meta`);
    }
  };

  if (state.raceLap >= totalLaps) {
    stopRaceTicker();
    applyFinishPenalties();
    recordRaceResult();
    state.racePhase = state.raceResult?.isUserPodium ? 'podium' : 'results';
    if (typeof playPitwallSfx === 'function') {
      playPitwallSfx(state.raceResult?.isUserPodium ? 'podium' : 'checkered');
    }
    showToast(`Bandera a cuadros · ${state.raceResult.driverRetired ? 'DNF' : 'P' + state.raceResult.position} · +${state.raceResult.points} puntos`);
    render();
    return;
  }

  const user = state.racePositions.find((entry) => entry.driver[0] === 'TU');
  if (user && !user.retired && !user.dnf) {
    if (safeNum(user.tyreLaps, 0) <= 0) {
      state.needsPit = true;
      showToast('Neumático agotado: debes entrar en boxes');
      render();
      return;
    }
    const lapsLeftNow = totalLaps - state.raceLap;
    const nearEndNow = lapsLeftNow <= Math.max(3, Math.round(totalLaps * 0.12));
    if (nearEndNow && hasTwoCompoundPenalty(user)) {
      state.needsPit = true;
      showToast('Reglamento: debes usar dos compuestos distintos en seco. Entra a boxes.');
      render();
      return;
    }
  }

  state.raceLap++;
  let newRetirements = 0;
  const lapsLeft = totalLaps - state.raceLap;
  const nearEnd = lapsLeft <= Math.max(3, Math.round(totalLaps * 0.12));
  const prevWeatherCond = resolveWeatherCondition();

  const fcRow = state.weatherForecast?.timeline?.[state.raceLap - 1];
  if (fcRow) {
    const cond = ['seco', 'nublado', 'lluvia_ligera', 'lluvia_intensa'].includes(fcRow.condition)
      ? fcRow.condition
      : (fcRow.rainIntensity > 70 ? 'lluvia_intensa' : fcRow.rainIntensity > 0 ? 'lluvia_ligera' : 'seco');
    state.weatherCondition = cond;
    if (fcRow.rainIntensity > 0 || cond === 'lluvia_ligera' || cond === 'lluvia_intensa') {
      state.raceWeather = 'lluvia';
      state.rainPercent = Math.max(15, safeNum(fcRow.rainIntensity, cond === 'lluvia_intensa' ? 80 : 40));
    } else {
      state.raceWeather = 'seco';
      state.rainPercent = 0;
    }
  } else if (state.raceWeather === 'lluvia') {
    const currentRain = Number.isFinite(state.rainPercent) ? state.rainPercent : 35;
    state.rainPercent = Math.max(0, Math.min(100, currentRain + (Math.random() - 0.48) * 7));
    state.weatherCondition = state.rainPercent > 70 ? 'lluvia_intensa' : state.rainPercent > 10 ? 'lluvia_ligera' : 'nublado';
  } else {
    state.rainPercent = 0;
    state.weatherCondition = resolveWeatherCondition() === 'nublado' ? 'nublado' : 'seco';
  }

  const newWeatherCond = resolveWeatherCondition();
  if (newWeatherCond !== prevWeatherCond) {
    const isEn = appSettings.lang === 'en';
    const metaByCond = {
      seco: {
        icon: '☀️',
        title: isEn ? 'TRACK DRYING — CLEAR SKIES' : 'PISTA SECÁNDOSE — CIELO DESPEJADO',
        detail: isEn ? 'Slick tyres (S / M / H) are now fastest.' : 'Los neumáticos de seco (S / M / H) son ahora los óptimos.'
      },
      nublado: {
        icon: '⛅',
        title: isEn ? 'CLOUDY SKIES OVER CIRCUIT' : 'CIELO NUBLADO SOBRE EL CIRCUITO',
        detail: isEn ? 'Clouds rolling in — monitor radar for rain.' : 'Entran nubes en pista — vigila el radar meteorológico.'
      },
      lluvia_ligera: {
        icon: '🌧️',
        title: isEn ? 'LIGHT RAIN ON TRACK!' : '¡LLUVIA LIGERA EN PISTA!',
        detail: isEn ? 'Intermediate tyres (I) recommended — slicks lose grip & wear faster.' : 'Intermedios (I) recomendados — los slicks pierden agarre y se desgastan más.'
      },
      lluvia_intensa: {
        icon: '⛈️',
        title: isEn ? 'HEAVY DOWNPOUR ON TRACK!' : '¡LLUVIA INTENSA EN PISTA!',
        detail: isEn ? 'Full Wet tyres (W) required — heavy standing water.' : 'Extrema lluvia (W) recomendada — agua abundante en el trazado.'
      }
    };
    const info = metaByCond[newWeatherCond] || metaByCond.seco;
    state.weatherAlert = {
      id: `${state.round}-${state.raceLap}-${newWeatherCond}`,
      lap: state.raceLap,
      from: prevWeatherCond,
      to: newWeatherCond,
      icon: info.icon,
      title: info.title,
      detail: info.detail
    };
    if (typeof playPitwallSfx === 'function') playPitwallSfx('weatherRadio');
    showToast(`${info.icon} ${info.title}`);
  } else if (state.weatherAlert && (state.raceLap - safeNum(state.weatherAlert.lap, state.raceLap)) >= 5) {
    state.weatherAlert = null;
  }

  const rainCat = rainCategory();
  if (rainCat !== 'dry' || state.raceWeather === 'lluvia' || safeNum(state.rainPercent, 0) > 10) {
    state.hadRainInRace = true;
  }
  const baseLapSec = circuitBaseTime();
  const weatherLapOffset = rainCat === 'wet' ? 8.0 : rainCat === 'inter' ? 3.5 : 0;

  const activeBefore = state.racePositions
    .filter((entry) => !entry.retired && !entry.dnf)
    .sort((a, b) => a.position - b.position);
  const posMapBefore = new Map();
  activeBefore.forEach((entry, idx) => {
    posMapBefore.set(entry, idx);
  });

  const diffCfg = getDifficultyConfig();
  const isLegend = diffCfg.id === 'legend';
  const paceMode = ['conserve', 'neutral', 'attack'].includes(state.paceMode) ? state.paceMode : 'neutral';
  const drsAllowed = state.raceLap >= 3 && rainCat === 'dry' && !state.scActive;

  state.racePositions.forEach((entry) => {
    entry.drsActive = false;
    entry._preGap = Number.isFinite(entry.gap) && entry.gap >= 0 ? entry.gap : 0;
    entry._pittedThisLap = false;
    if (entry.retired || entry.dnf) return;
    if (!Number.isFinite(entry.gap) || entry.gap < 0) entry.gap = 0;

    if (!state.scActive) {
      const retireChance = Math.max(0.0006, (100 - teamPace(entry.driver[1])) * 0.00028);
      if (Math.random() < retireChance) {
        retireCar(entry, Math.random() < 0.35);
        newRetirements++;
        return;
      }
    }

    entry.stintLaps = safeNum(entry.stintLaps, 0) + 1;
    const isUser = entry.driver[0] === 'TU';
    const maxTyreBefore = tyreMax(entry.tyre || 'M') || 31;
    const wearUsedBefore = 1 - Math.max(0, Math.min(1, safeNum(entry.tyreLaps, maxTyreBefore) / maxTyreBefore));

    const baseBurn = isUser
      ? (paceMode === 'attack' ? 1.4 : paceMode === 'conserve' ? 0.7 : 1.0)
      : 1.0;
    const activeCircuitId = getActiveCalendar()[state.round - 1]?.[6];
    const circuitTraits = getCircuitTraits(activeCircuitId);
    const weatherWearMult = wrongTyreWearMultiplier(entry.tyre || 'M', newWeatherCond);
    const tyreBurn = baseBurn * diffCfg.wearMult * circuitTraits.tyreWear * weatherWearMult;
    entry.tyreLaps = Math.max(0, Number((safeNum(entry.tyreLaps, 15) - tyreBurn).toFixed(2)));

    const preIdx = posMapBefore.get(entry);
    const aheadBefore = preIdx > 0 ? activeBefore[preIdx - 1] : null;
    const gapToAheadBefore = aheadBefore ? Math.max(0, entry._preGap - aheadBefore._preGap) : 99;

    // Attack + worn tyres collision penalty check (más severa en Leyenda)
    const attackWearLimit = isLegend ? 0.72 : 0.78;
    const attackTouchProb = isLegend ? 0.22 : 0.14;
    if (isUser && !state.scActive && paceMode === 'attack' && wearUsedBefore > attackWearLimit && aheadBefore && gapToAheadBefore < 1.0) {
      if (Math.random() < attackTouchProb) {
        state.pendingPenaltySeconds = safeNum(state.pendingPenaltySeconds, 0) + 5;
        entry.gap += 1.2;
        showToast('¡Toque en modo Ataque con goma gastada! Penalización +5s');
      }
    }

    let pittedThisLap = false;
    if (!isUser) {
      if (!Array.isArray(entry.compounds)) entry.compounds = [entry.tyre || 'M'];
      const currentTyre = entry.tyre || 'M';
      const usedFrac = 1 - Math.max(0, Math.min(1, safeNum(entry.tyreLaps, 0) / maxTyreBefore));
      const sprintSess = isSprintSession();

      const wrongWeatherTyre =
        (newWeatherCond === 'lluvia_intensa' && currentTyre !== 'W') ||
        (newWeatherCond === 'lluvia_ligera' && currentTyre !== 'I' && currentTyre !== 'W') ||
        (rainCat === 'dry' && (currentTyre === 'W' || currentTyre === 'I'));

      const needsCompoundPit = nearEnd && hasTwoCompoundPenalty(entry);

      // SC pit only if >35% of tyre worn (más agresiva la IA en Leyenda)
      const scOpportunity =
        state.scActive &&
        !entry.pittedThisSC &&
        (usedFrac > 0.35 || wrongWeatherTyre || (!sprintSess && rainCat === 'dry' && entry.compounds.length < 2)) &&
        Math.random() < Math.min(0.95, 0.65 * diffCfg.aiAggression);

      // Strategic undercut if trailing within 1.5s (1.8s en Leyenda) in dry conditions
      const undercutGapLimit = isLegend ? 1.8 : 1.5;
      const undercutWearMin = isLegend ? 0.38 : 0.45;
      const undercutOpportunity =
        !sprintSess &&
        !state.scActive &&
        rainCat === 'dry' &&
        aheadBefore &&
        gapToAheadBefore > 0 &&
        gapToAheadBefore < undercutGapLimit &&
        state.raceLap >= 8 &&
        lapsLeft >= 8 &&
        safeNum(entry.pitStops, 0) < 2 &&
        usedFrac >= undercutWearMin &&
        usedFrac < 0.85 &&
        Math.random() < Math.min(0.45, 0.22 * diffCfg.aiAggression);

      if (entry.tyreLaps <= 0 || wrongWeatherTyre || needsCompoundPit || scOpportunity || undercutOpportunity) {
        let nextTyre;
        if (rainCat === 'wet') {
          nextTyre = 'W';
        } else if (rainCat === 'inter') {
          nextTyre = 'I';
        } else {
          const options = ['S', 'M', 'H'].filter((c) => c !== currentTyre);
          if (needsCompoundPit || (!sprintSess && scOpportunity && entry.compounds.length < 2)) {
            nextTyre = options.find((c) => !entry.compounds.includes(c)) || options[Math.floor(Math.random() * options.length)];
          } else {
            nextTyre = getSmartAutoTyreRecommendation(lapsLeft, 'dry', currentTyre, entry.compounds);
            if (!options.includes(nextTyre)) {
              nextTyre = options[Math.floor(Math.random() * options.length)];
            }
          }
        }
        executeAIPitStop(entry, nextTyre);
        pittedThisLap = true;
        entry._pittedThisLap = true;
      }
    }

    if (state.scActive) {
      const targetScGap = (preIdx ?? 0) * 0.35;
      entry.gap = Number((targetScGap + Math.max(0, entry.gap - targetScGap) * 0.30).toFixed(3));
      entry.lastLapTime = null;
    } else {
      const basePace = isUser ? (playerEffectiveCarPace() + driverOverall('TU') / 5) : (Number.isFinite(entry.pace) ? entry.pace : 85);
      if (isUser) entry.pace = basePace;
      const compMod = compoundPaceModifier(entry);
      const safeCompMod = Number.isFinite(compMod) ? compMod : 0;
      const maxTyre = tyreMax(entry.tyre || 'M') || 31;
      const wearRatio = Math.max(0, Math.min(1, safeNum(entry.tyreLaps, 0) / maxTyre));
      let wearPenalty = (1 - wearRatio) * 1.6;
      if (isLegend && safeNum(entry.tyreLaps, 0) <= 0) {
        wearPenalty += 2.2; // Cliff brutal de neumático en Leyenda
      }
      const effectivePace = basePace + safeCompMod - wearPenalty;

      const userPaceDelta = isUser
        ? (paceMode === 'attack' ? -0.35 : paceMode === 'conserve' ? 0.30 : 0) + diffCfg.paceBonus
        : 0;

      let drsBonus = 0;
      if (drsAllowed && aheadBefore && gapToAheadBefore < 1.0 && !pittedThisLap) {
        entry.drsActive = true;
        drsBonus = -0.25;
      }

      // Aire sucio en LEYENDA (+0.28s si rueda a menos de 1.2s sin DRS abierto)
      const dirtyAirMod = (diffCfg.dirtyAirPenalty > 0 && aheadBefore && gapToAheadBefore < 1.2 && !entry.drsActive && !pittedThisLap)
        ? diffCfg.dirtyAirPenalty
        : 0;

      const spreadFactor = diffCfg.realisticGaps ? 1.65 : diffCfg.gapSpread;
      const randomVar = (Math.random() - 0.5) * (isLegend ? 0.36 : 0.42);
      const lapDelta = (102 - effectivePace) * 0.04 * spreadFactor + userPaceDelta + drsBonus + dirtyAirMod + randomVar;
      entry.gap = Math.max(0, entry.gap + (Number.isFinite(lapDelta) ? lapDelta : 0));

      if (!pittedThisLap && state.raceLap >= 2) {
        const fuelDrop = (state.raceLap / totalLaps) * 1.1;
        const simLapTime = Math.max(52, baseLapSec + weatherLapOffset + (100 - effectivePace) * 0.055 * (diffCfg.realisticGaps ? 1.35 : 1) + userPaceDelta + drsBonus * 0.8 + dirtyAirMod + randomVar - fuelDrop);
        entry.lastLapTime = Number(simLapTime.toFixed(3));
        if (!state.fastestLap || simLapTime < state.fastestLap.time) {
          state.fastestLap = {
            driver: entry.driver[0],
            isUser,
            team: entry.driver[1],
            time: entry.lastLapTime,
            lap: state.raceLap
          };
          if (isUser && typeof playPitwallSfx === 'function') {
            playPitwallSfx('fastestLap');
          }
        }
      }
    }
  });

  // Adelantamientos progresivos 1 a 1 (desde vuelta 2 en adelante sin Safety Car)
  if (!state.scActive && state.raceLap >= 2) {
    const nonPittingBefore = activeBefore.filter((e) => !e.retired && !e.dnf && !e._pittedThisLap);
    const currentOrder = [...nonPittingBefore];

    for (let k = 1; k < nonPittingBefore.length; k++) {
      const attacker = nonPittingBefore[k];
      const curIdx = currentOrder.indexOf(attacker);
      if (curIdx <= 0) continue;

      const defender = currentOrder[curIdx - 1];
      const gapToAheadBefore = Math.max(0, safeNum(attacker._preGap, attacker.gap) - safeNum(defender._preGap, defender.gap));
      const inAttackRange = gapToAheadBefore < (attacker.drsActive || (attacker.driver[0] === 'TU' && paceMode === 'attack') ? 1.8 : 1.25);

      if (inAttackRange && attacker.gap <= defender.gap + 0.35) {
        const atkPace = Number.isFinite(attacker.pace) ? attacker.pace : 85;
        const defPace = Number.isFinite(defender.pace) ? defender.pace : 85;
        const trackOvt = getCircuitTraits(getActiveCalendar()[state.round - 1]?.[6]).overtake;
        const atkStat = atkPace + driverOvertake(attacker.driver[0]) * 0.24 + (attacker.drsActive ? 2.6 : 0) + (attacker.driver[0] === 'TU' && paceMode === 'attack' ? 2.5 : 0) + trackOvt;
        const defStat = defPace + driverDefend(defender.driver[0]) * 0.25 + (defender.driver[0] === 'TU' && paceMode === 'attack' ? 1.5 : defender.driver[0] === 'TU' && paceMode === 'conserve' ? -1.5 : 0);

        if (atkStat + (Math.random() - 0.5) * 6 > defStat) {
          const prevCar = curIdx - 2 >= 0 ? currentOrder[curIdx - 2] : null;
          const floorGap = prevCar ? prevCar.gap + 0.12 : 0;
          const targetGap = Math.min(attacker.gap, defender.gap - (0.08 + Math.random() * 0.14));
          attacker.gap = Number(Math.max(floorGap, targetGap).toFixed(3));
          defender.gap = Number(Math.max(defender.gap, attacker.gap + 0.14).toFixed(3));
          currentOrder[curIdx - 1] = attacker;
          currentOrder[curIdx] = defender;
        } else {
          attacker.gap = Number(Math.max(attacker.gap, defender.gap + 0.12).toFixed(3));
        }
      } else {
        attacker.gap = Number(Math.max(attacker.gap, defender.gap + 0.12).toFixed(3));
      }
    }
  } else if (!state.scActive) {
    for (let i = 1; i < activeBefore.length; i++) {
      const attacker = activeBefore[i];
      const defender = activeBefore[i - 1];
      if (!attacker || !defender || attacker.retired || defender.retired || attacker._pittedThisLap || defender._pittedThisLap) continue;
      if (attacker.gap < defender.gap + 0.35 && (defender.gap - attacker.gap) < 1.8) {
        const atkPace = Number.isFinite(attacker.pace) ? attacker.pace : 85;
        const defPace = Number.isFinite(defender.pace) ? defender.pace : 85;
        const atkStat = atkPace + driverOvertake(attacker.driver[0]) * 0.24 + (attacker.driver[0] === 'TU' && paceMode === 'attack' ? 2.5 : 0);
        const defStat = defPace + driverDefend(defender.driver[0]) * 0.25 + (defender.driver[0] === 'TU' && paceMode === 'attack' ? 1.5 : defender.driver[0] === 'TU' && paceMode === 'conserve' ? -1.5 : 0);
        if (atkStat + (Math.random() - 0.5) * 6 <= defStat) {
          attacker.gap = Math.max(attacker.gap, defender.gap + 0.18);
        }
      }
    }
  }

  state.racePositions.forEach((entry) => {
    delete entry._preGap;
    delete entry._pittedThisLap;
  });

  if (state.scActive) {
    state.scLapsRemaining = safeNum(state.scLapsRemaining, 0) - 1;
    if (state.scLapsRemaining <= 0) {
      state.scActive = false;
      showToast('Safety Car retirado: carrera relanzada');
    }
  }

  const userPosBefore = user ? user.position : null;
  const active = state.racePositions
    .filter((entry) => !entry.retired)
    .map((entry) => {
      entry.gap = Number.isFinite(entry.gap) ? entry.gap : 0;
      return entry;
    })
    .sort((a, b) => a.gap - b.gap);

  const leaderGap = active.length && Number.isFinite(active[0].gap) ? active[0].gap : 0;
  active.forEach((entry, index) => {
    entry.gap = index === 0 ? 0 : Math.max(0, entry.gap - leaderGap);
    if (!Number.isFinite(entry.gap)) entry.gap = 0;
    entry.position = index + 1;
  });

  const retired = state.racePositions.filter((entry) => entry.retired);
  retired.forEach((entry, index) => {
    entry.position = active.length + index + 1;
    if (!Number.isFinite(entry.gap)) entry.gap = 0;
  });

  state.racePositions = [...active, ...retired];

  if (newRetirements > 0) {
    state.dnfSinceSafetyCar = safeNum(state.dnfSinceSafetyCar, 0) + newRetirements;
    state.dnfSinceRedFlag = safeNum(state.dnfSinceRedFlag, 0) + newRetirements;

    if (state.dnfSinceRedFlag >= (state.nextRedFlagThreshold || 5)) {
      state.dnfSinceRedFlag = 0;
      state.nextRedFlagThreshold = 5 + Math.floor(Math.random() * 2);
      state.dnfSinceSafetyCar = 0;
      state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
      const playerCarNow = state.racePositions.find((entry) => entry.driver[0] === 'TU');
      if (!playerCarNow || playerCarNow.retired || playerCarNow.dnf) {
        active.forEach((entry, idx) => {
          entry.gap = idx * 0.25;
          entry.position = idx + 1;
          entry.drsActive = false;
          entry.pittedThisSC = false;
        });
        state.scActive = false;
        state.redFlag = false;
        state.needsPit = false;
        showToast('🚩 Bandera roja (tu coche ya está retirado — relanzamiento automático)');
        render();
        return;
      }
      stopRaceTicker();
      state.startingGrid = active.map((entry) => ({
        driver: entry.driver,
        gapSeconds: Number.isFinite(entry.gap) ? entry.gap : 0,
        status: '',
        tyre: entry.tyre
      }));
      state.gridPosition = active.findIndex((entry) => entry.driver[0] === 'TU') + 1;
      state.redFlag = true;
      state.scActive = false;
      state.needsPit = false;
      state.selectedTyre = rainCategory() === 'wet' ? 'EXTREMA' : rainCategory() === 'inter' ? 'INTER' : null;
      state.lightTimer = false;
      state.startReady = false;
      state.racePhase = 'grid';
      if (typeof playPitwallSfx === 'function') playPitwallSfx('yellowFlag');
      showToast('Bandera roja: demasiados abandonos. Elige neumático para el relanzamiento');
      render();
      return;
    }

    if (!state.scActive && state.dnfSinceSafetyCar >= (state.nextSCThreshold || 2)) {
      state.dnfSinceSafetyCar = 0;
      state.nextSCThreshold = 2 + Math.floor(Math.random() * 2);
      state.scActive = true;
      state.scLapsRemaining = 3;
      state.racePositions.forEach((entry) => {
        entry.pittedThisSC = false;
      });
      if (typeof playPitwallSfx === 'function') playPitwallSfx('yellowFlag');
      showToast('Safety Car desplegado (3 vueltas) · paradas a 10s');
    }
  }

  const userAfter = active.find((entry) => entry.driver[0] === 'TU');
  if (userAfter && userPosBefore != null) {
    if (userAfter.position < userPosBefore) {
      if (typeof playPitwallSfx === 'function') playPitwallSfx('overtake');
      showToast(`¡Adelantamiento! Subes a P${userAfter.position}`);
    } else if (userAfter.position > userPosBefore) {
      showToast(`Te adelantan: bajas a P${userAfter.position}`);
    }
  }

  if (state.raceLap >= totalLaps) {
    stopRaceTicker();
    applyFinishPenalties();
    recordRaceResult();
    state.radioCall = null;
    state.racePhase = state.raceResult?.isUserPodium ? 'podium' : 'results';
    if (typeof playPitwallSfx === 'function') {
      playPitwallSfx(state.raceResult?.isUserPodium ? 'podium' : 'checkered');
    }
    showToast(`Bandera a cuadros · ${state.raceResult.driverRetired ? 'DNF' : 'P' + state.raceResult.position} · +${state.raceResult.points} puntos`);
  } else if (
    state.strategy?.mode === 'auto' &&
    userAfter &&
    !userAfter.retired &&
    !state.needsPit &&
    (!state.radioCall || !state.radioCall.active) &&
    state.strategy.dismissedTriggerLap !== state.raceLap
  ) {
    const strat = state.strategy;
    const uTyre = userAfter.tyre || 'M';
    const uStops = safeNum(userAfter.pitStops, 0);
    const curRainCat = rainCategory();

    let callReason = null;
    let recTyre = null;

    if (curRainCat !== 'dry' && ['S', 'M', 'H'].includes(uTyre)) {
      callReason = 'rain';
      recTyre = curRainCat === 'wet' ? 'W' : 'I';
    } else if (curRainCat === 'dry' && ['I', 'W'].includes(uTyre)) {
      callReason = 'dry';
      recTyre = getSmartAutoTyreRecommendation(lapsLeft, 'dry', uTyre, userAfter.compounds);
    } else if (state.scActive && !userAfter.pittedThisSC) {
      const scEval = evaluateSafetyCarAutoCall(userAfter, lapsLeft);
      if (scEval.shouldPit) {
        callReason = 'sc';
        recTyre = scEval.recommendedTyre;
      }
    } else if (uStops === 0 && safeNum(strat.stops, 1) >= 1 && state.raceLap === safeNum(strat.pit1Lap, 24)) {
      callReason = 'planned';
      recTyre = strat.pit1Tyre || getSmartAutoTyreRecommendation(lapsLeft, curRainCat, uTyre, userAfter.compounds);
    } else if (uStops === 1 && safeNum(strat.stops, 1) === 2 && state.raceLap === safeNum(strat.pit2Lap, 42)) {
      callReason = 'planned';
      recTyre = strat.pit2Tyre || getSmartAutoTyreRecommendation(lapsLeft, curRainCat, uTyre, userAfter.compounds);
    }

    if (callReason && recTyre) {
      const reasonTxt = appSettings.lang === 'en'
        ? (callReason === 'rain' ? 'Rain on track' : callReason === 'dry' ? 'Track drying' : callReason === 'sc' ? 'Safety Car window' : `Planned lap V${state.raceLap}`)
        : (callReason === 'rain' ? 'Lluvia en pista' : callReason === 'dry' ? 'Pista secándose' : callReason === 'sc' ? 'Ventana de Safety Car' : `Vuelta planificada V${state.raceLap}`);
      state.radioCall = {
        active: true,
        recommendedTyre: recTyre,
        reason: callReason,
        countdownSec: 4,
        lap: state.raceLap,
        message: appSettings.lang === 'en'
          ? `📻 ENGINEER: "BOX, BOX — Pit this lap (Compound ${recTyre} · ${reasonTxt})"`
          : `📻 INGENIERO: "BOX, BOX — Entra esta vuelta (Compuesto ${recTyre} · ${reasonTxt})"`
      };
    }
  }

  render();
}

function renderWeatherForecastPopup() {
  if (!state.weatherRadarOpen) return '';
  const totalLaps = raceTotalLaps();
  if (!state.weatherForecast || !Array.isArray(state.weatherForecast.timeline)) {
    const cal = getActiveCalendar();
    const rainProb = cal[state.round - 1]?.[4] ?? 0.15;
    state.weatherForecast = generateRaceWeatherTimeline(totalLaps, rainProb);
  }
  const { timeline, rainStartLap, rainEndLap } = state.weatherForecast;
  const currentLap = safeNum(state.raceLap, 1);
  const isEn = appSettings.lang === 'en';
  let message;

  if (rainStartLap && currentLap < rainStartLap) {
    message = isEn
      ? `🌧️ Weather Radar: Rain expected between laps <b>${rainStartLap} and ${rainEndLap}</b>.`
      : `🌧️ Radar meteorológico: Lluvia prevista entre las vueltas <b>${rainStartLap} y ${rainEndLap}</b>.`;
  } else if (rainStartLap && currentLap >= rainStartLap && currentLap <= rainEndLap) {
    message = isEn
      ? `⛈️ Wet track right now. Rain is expected to stop around <b>lap ${rainEndLap}</b>.`
      : `⛈️ Pista mojada ahora mismo. Se espera que deje de llover alrededor de la <b>vuelta ${rainEndLap}</b>.`;
  } else if (rainEndLap && currentLap > rainEndLap) {
    message = isEn
      ? `🌤️ Rain has cleared (stopped on lap ${rainEndLap}). Track is drying.`
      : `🌤️ La lluvia ya ha remitido (paró en la vuelta ${rainEndLap}). La pista se está secando.`;
  } else {
    message = isEn
      ? '☀️ Clear skies: no rain expected for the entire Grand Prix.'
      : '☀️ Cielo despejado: no se espera lluvia en toda la carrera.';
  }

  return `<div class="race-modal-backdrop" id="weatherRadarBackdrop">
    <div class="race-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>📡 ${t('weatherRadarTitle')}</h2>
        <button type="button" class="tutorial-close-btn" id="closeWeatherRadarBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>
      <p style="font-size:14px;line-height:1.55;margin:0 0 8px;color:#e5e9f0">${message}</p>
      <div class="weather-lap-strip" title="V1 → V${timeline.length}">
        ${timeline.map((row) => {
          const cond = row.condition || (row.rainIntensity > 70 ? 'lluvia_intensa' : row.rainIntensity > 0 ? 'lluvia_ligera' : 'seco');
          const pct = cond === 'nublado' ? 30 : Math.max(14, row.rainIntensity || 14);
          const cls = cond === 'lluvia_intensa' ? 'heavy' : cond === 'lluvia_ligera' ? 'wet' : cond === 'nublado' ? 'cloudy' : '';
          const cur = row.lap === currentLap ? 'current' : '';
          return `<div class="weather-lap-bar ${cls} ${cur}" style="height:${pct}%"></div>`;
        }).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11px;color:#9aa3b2;margin-bottom:14px">
        <span>V1</span>
        <span>V${currentLap} (${isEn ? 'Current' : 'Actual'})</span>
        <span>V${timeline.length}</span>
      </div>
      <button type="button" class="primary-btn" id="confirmWeatherRadarBtn" style="width:100%">${isEn ? 'Close Radar' : 'Cerrar Radar'}</button>
    </div>
  </div>`;
}

function renderPreRaceStrategyModal() {
  if (!state.strategyModalOpen) return '';
  const totalLaps = raceTotalLaps();
  const sprintSess = isSprintSession();
  if (!state.strategy) {
    state.strategy = { configured: false, mode: 'auto', startTyre: 'M', stops: sprintSess ? 0 : 1, pit1Lap: 24, pit1Tyre: 'H', pit2Lap: 42, pit2Tyre: 'S', dismissedTriggerLap: 0 };
  }
  const strat = state.strategy;
  const isEn = appSettings.lang === 'en';
  const compounds = ['S', 'M', 'H', 'I', 'W'];

  return `<div class="race-modal-backdrop" id="strategyModalBackdrop">
    <div class="race-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>${t('strategyModalTitle')}</h2>
        <button type="button" class="tutorial-close-btn" id="closeStrategyModalBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>

      <div class="strategy-mode-switch">
        <button type="button" class="strategy-mode-card ${strat.mode === 'auto' ? 'active' : ''}" data-strat-mode="auto">
          <strong>🤖 ${t('strategyAuto')}</strong>
          <small>${t('strategyAutoDesc')}</small>
        </button>
        <button type="button" class="strategy-mode-card ${strat.mode === 'manual' ? 'active' : ''}" data-strat-mode="manual">
          <strong>🎛 ${t('strategyManual')}</strong>
          <small>${t('strategyManualDesc')}</small>
        </button>
      </div>

      <div class="strategy-box">
        <label>${isEn ? 'Starting Compound' : 'Compuesto de salida'}</label>
        <div class="strategy-tyre-pills">
          ${compounds.map((c) => `<button type="button" class="strategy-tyre-pill ${strat.startTyre === c ? 'active' : ''}" data-strat-start="${c}">${tyreDot(c)} ${c}</button>`).join('')}
        </div>
      </div>

      <div class="strategy-box">
        <label>${isEn ? 'Planned Pit Stops' : 'Número de paradas'}</label>
        <div class="strategy-tyre-pills">
          ${sprintSess ? `<button type="button" class="strategy-tyre-pill ${strat.stops === 0 ? 'active' : ''}" data-strat-stops="0">0 ${isEn ? 'STOPS' : 'PARADAS'}</button>` : ''}
          <button type="button" class="strategy-tyre-pill ${strat.stops === 1 ? 'active' : ''}" data-strat-stops="1">1 ${isEn ? 'STOP' : 'PARADA'}</button>
          <button type="button" class="strategy-tyre-pill ${strat.stops === 2 ? 'active' : ''}" data-strat-stops="2">2 ${isEn ? 'STOPS' : 'PARADAS'}</button>
        </div>
      </div>

      ${strat.stops >= 1 ? `<div class="strategy-grid-2">
        <div class="strategy-box" style="margin:0">
          <label>${isEn ? 'Pit 1 Target Lap' : 'Vuelta Parada 1'}</label>
          <input type="number" class="strategy-lap-input" id="stratPit1Lap" min="2" max="${totalLaps - 2}" value="${safeNum(strat.pit1Lap, Math.round(totalLaps * 0.44))}">
        </div>
        <div class="strategy-box" style="margin:0">
          <label>${isEn ? 'Pit 1 Compound' : 'Compuesto Parada 1'}</label>
          <div class="strategy-tyre-pills">
            ${compounds.map((c) => `<button type="button" class="strategy-tyre-pill ${strat.pit1Tyre === c ? 'active' : ''}" data-strat-pit1="${c}">${c}</button>`).join('')}
          </div>
        </div>
      </div>` : ''}

      ${strat.stops === 2 ? `<div class="strategy-grid-2">
        <div class="strategy-box" style="margin:0">
          <label>${isEn ? 'Pit 2 Target Lap' : 'Vuelta Parada 2'}</label>
          <input type="number" class="strategy-lap-input" id="stratPit2Lap" min="4" max="${totalLaps - 1}" value="${safeNum(strat.pit2Lap, Math.round(totalLaps * 0.72))}">
        </div>
        <div class="strategy-box" style="margin:0">
          <label>${isEn ? 'Pit 2 Compound' : 'Compuesto Parada 2'}</label>
          <div class="strategy-tyre-pills">
            ${compounds.map((c) => `<button type="button" class="strategy-tyre-pill ${strat.pit2Tyre === c ? 'active' : ''}" data-strat-pit2="${c}">${c}</button>`).join('')}
          </div>
        </div>
      </div>` : ''}

      <button type="button" class="pedal" id="confirmStrategyBtn">${t('strategyConfirm')}</button>
    </div>
  </div>`;
}

function renderLiveRace() {
  const user = state.racePositions.find((entry) => entry.driver[0] === 'TU');
  const sorted = [...state.racePositions].sort((a, b) => a.position - b.position);
  const activeSorted = sorted.filter((entry) => !entry.retired);
  const leaderGap = activeSorted.length && Number.isFinite(activeSorted[0].gap) ? activeSorted[0].gap : 0;
  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[0];
  const totalLaps = raceTotalLaps();
  const userTyre = user?.tyre || 'M';
  const userTyreLaps = Math.max(0, safeNum(user?.tyreLaps, 0));
  const userTyreDisplay = Number.isInteger(userTyreLaps) ? String(userTyreLaps) : userTyreLaps.toFixed(1);
  const userMaxTyre = tyreMax(userTyre) || 31;
  const tyrePct = Math.max(0, Math.min(100, (userTyreLaps / userMaxTyre) * 100));
  const paceMode = ['conserve', 'neutral', 'attack'].includes(state.paceMode) ? state.paceMode : 'neutral';
  const fl = state.fastestLap;
  const pendingPen = safeNum(state.pendingPenaltySeconds, 0);
  const mBonus = moralPaceBonus();
  const strat = state.strategy || { mode: 'auto', stops: 1, pit1Lap: 24, pit1Tyre: 'H' };
  const sprintSess = isSprintSession();
  const leaderEntry = activeSorted[0] || null;
  const leaderCode = leaderEntry ? (leaderEntry.driver[0] === 'TU' ? playerDisplayCode() : driverCode(leaderEntry.driver[0])) : '-';
  const userActiveIdx = user && !user.retired ? activeSorted.indexOf(user) : -1;
  const userStintLaps = Math.max(0, safeNum(user?.stintLaps, 0));
  const aheadCar = userActiveIdx > 0 ? activeSorted[userActiveIdx - 1] : null;
  const intSec = aheadCar ? Math.max(0, safeNum(user?.gap, 0) - safeNum(aheadCar?.gap, 0)) : 0;
  const gapLeaderSec = user && !user.retired ? Math.max(0, safeNum(user.gap, 0) - leaderGap) : 0;
  const intervalStr = user?.retired ? 'DNF' : (userActiveIdx === 0 ? t('liveLeaderShort') : `+${intSec.toFixed(2)}s`);

  const hasWetComp = Boolean(state.hadRainInRace) || (user?.compounds || []).some((c) => c === 'I' || c === 'W') || rainCategory() !== 'dry';
  const compoundNote = (user && !user.retired && !user.dnf)
    ? (sprintSess
      ? 'Carrera Sprint: parada libre (sin regla de 2 compuestos)'
      : (!hasTwoCompoundPenalty(user)
        ? (hasWetComp
          ? 'Regla de 2 compuestos de seco anulada por lluvia (I/W)'
          : 'Reglamento de neumáticos cumplido (2 compuestos usados)')
        : `Compuestos usados: ${(user.compounds || [userTyre]).join(', ')} · debes usar 2 distintos en seco`))
    : 'Coche retirado de la carrera';

  return `<div class="race-screen grid-screen">
    <div class="race-broadcast-grid">
      <div class="timing-tower">
        <div class="timing-tower-head" data-action="toggleGapMode" title="Pulsa para cambiar GAP / INT">
          <span>${t('livePositions')}</span>
          <span>${state.raceGapMode === 'interval' ? t('liveInterval') : t('liveLeader')} ⇄</span>
        </div>
        ${sorted.map((entry, index) => {
          entry.position = index + 1;
          const isUser = entry.driver[0] === 'TU';
          const isFL = fl && fl.driver === entry.driver[0] && !entry.retired;
          const activeIndex = activeSorted.indexOf(entry);
          let metric;
          if (entry.retired) {
            metric = 'DNF';
          } else if (state.raceInfo === 'tyres') {
            metric = entry.tyre || 'M';
          } else if (state.raceInfo === 'laps') {
            metric = `${Math.max(0, Math.round(safeNum(entry.stintLaps, 0)))}L`;
          } else if (activeIndex === 0) {
            metric = t('liveLeaderShort');
          } else if (state.raceGapMode === 'interval') {
            const curG = Number.isFinite(entry.gap) ? entry.gap : 0;
            const prevG = Number.isFinite(activeSorted[activeIndex - 1]?.gap) ? activeSorted[activeIndex - 1].gap : 0;
            const diff = Math.max(0, curG - prevG);
            metric = '+' + (Number.isFinite(diff) ? diff : 0).toFixed(2) + 's';
          } else {
            const curG = Number.isFinite(entry.gap) ? entry.gap : 0;
            const diff = Math.max(0, curG - leaderGap);
            metric = '+' + (Number.isFinite(diff) ? diff : 0).toFixed(2) + 's';
          }
          const clickable = !entry.retired && activeIndex === 0;
          return `<div class="timing-row ${isUser ? 'is-player' : ''} ${entry.retired ? 'retired-row' : ''} ${clickable ? 'clickable' : ''}" ${clickable ? 'data-action="toggleGapMode"' : ''}>
            <b>P${entry.retired ? '-' : index + 1}</b>
            ${tyreDot(entry.tyre)}
            <span class="timing-code"><span class="flag-emoji">${driverFlag(entry.driver[0])}</span>${isUser ? escapeHtml(playerDisplayCode()) : driverCode(entry.driver[0])}${isFL ? ' <i class="vr-dot" title="VR (+1 pt)">VR</i>' : ''}</span>
            <small class="timing-gap">${metric}</small>
          </div>`;
        }).join('')}
      </div>
      <div class="circuit-center-stage">
        ${(user?.retired || user?.dnf) ? `<div class="dnf-alert-banner">${escapeHtml(state.lastDnfRadio || `🚨 ABANDONO (${user.dnfReason || 'Fallo mecánico'}) · Coche retirado`)}</div>` : ''}
        ${state.scActive ? `<div class="sc-banner">${t('scBannerAlert', { laps: state.scLapsRemaining || 0 })}</div>` : ''}
        ${state.weatherAlert ? `<div class="weather-alert-banner cond-${escapeHtml(state.weatherAlert.to || 'seco')}">
          <div class="weather-alert-body">
            <strong>${state.weatherAlert.icon || '🌦️'} ${escapeHtml(state.weatherAlert.title || '')}</strong>
            <small>${escapeHtml(state.weatherAlert.detail || '')}</small>
          </div>
          <div class="weather-alert-actions">
            ${!(user?.retired || user?.dnf) ? `<button type="button" class="weather-alert-pit-btn" data-action="pit">🔧 BOX</button>` : ''}
            <button type="button" class="weather-alert-close" data-action="dismissWeatherAlert" aria-label="Cerrar">✕</button>
          </div>
        </div>` : ''}
        ${state.radioCall?.active ? `<div class="radio-box-banner">
          <div class="radio-box-head">
            <span>${state.radioCall.message}</span>
            <span class="radio-countdown" id="radioCountdownBadge">${Math.ceil(safeNum(state.radioCall.countdownSec, 4))}s</span>
          </div>
          <div class="radio-box-actions">
            <button type="button" class="radio-confirm-btn" data-action="confirmRadioPit">${t('radioConfirmPit')} (${state.radioCall.recommendedTyre})</button>
            <button type="button" class="radio-cancel-btn" data-action="cancelRadioPit">${t('radioStayOut')}</button>
          </div>
        </div>` : ''}
        <div class="grid-header" style="margin-bottom:2px">
          <span>${sprintSess ? `<span class="sprint-pill-badge">${t('sprintBadge')}</span> ` : ''}${flagFor(race[1], race[6])} R ${String(state.round).padStart(2, '0')}/${getActiveCalendar().length} · ${race[1]}</span>
          <div class="race-header-actions">
            <button type="button" class="btn-skip-track" data-action="skipTrack" title="${t('skipTrackLabel')}" aria-label="${t('skipTrackLabel')}">⏭</button>
            <button class="info-toggle" data-action="cycle">◉ ${state.raceInfo.toUpperCase()}</button>
          </div>
        </div>
        <div class="live-telemetry-strip">
          ${user?.drsActive ? `<span class="telemetry-pill drs">⚡ DRS (+0.25s)</span>` : ''}
          ${fl ? `<span class="telemetry-pill vr">⏱ VR: ${fl.isUser ? escapeHtml(playerDisplayCode()) : driverCode(fl.driver)} · ${formatLapTime(fl.time)} (V${fl.lap})</span>` : `<span class="telemetry-pill">⏱ ${formatLapTime(circuitBaseTime())}</span>`}
          ${pendingPen > 0 ? `<span class="telemetry-pill penalty">⚠ +${pendingPen}s</span>` : ''}
          ${mBonus ? `<span class="telemetry-pill moral">◉ Moral ${mBonus > 0 ? '+' : ''}${mBonus}</span>` : ''}
        </div>
        <div class="grid-track circuit-svg-stage" style="margin-bottom:4px">
          <svg viewBox="0 0 300 200" class="track-svg" id="liveTrackSvg">
            <path id="liveTrackPath" d="${circuitTrackPath()}" fill="none" stroke="#8a93a0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <g id="trackRadarLayer"></g>
          </svg>
          <div class="radar-caption">
            <span>📡 Radar (${activeSorted.length})</span>
            <span>● ${t('youBadge')}</span>
          </div>
        </div>
        <div class="grid-badges" style="margin-bottom:4px">
          <button type="button" class="grid-badge weather clickable-weather" data-action="openWeatherRadar">
            ${weatherLabel().icon}<span>${weatherLabel().text} · ${race[5]}°C</span><span class="weather-tap-hint">${t('weatherTapHint')}</span>
          </button>
          <div class="grid-badge position">${user?.retired ? 'DNF' : `P${user?.position || '-'}`}<span>POS</span></div>
          <div class="grid-badge laps">${state.raceLap}/${totalLaps}<span>LAP</span></div>
        </div>
        <div class="grid-fuel" style="margin-bottom:4px">
          <div class="fuel-gauge"><i style="width:${tyrePct}%;background:${state.needsPit ? 'var(--red)' : 'var(--yellow)'}"></i></div>
          <span>${tyreDot(userTyre)} ${userTyre} · ${userTyreDisplay} ${t('lapsWord')}</span>
        </div>
        <div class="pace-mode-bar" role="group" aria-label="Pace mode">
          <button type="button" class="pace-mode-btn conserve ${paceMode === 'conserve' ? 'active' : ''}" data-pace-mode="conserve">
            <strong>${t('paceConserve')}</strong>
            <small>${t('paceConserveSub')}</small>
          </button>
          <button type="button" class="pace-mode-btn neutral ${paceMode === 'neutral' ? 'active' : ''}" data-pace-mode="neutral">
            <strong>${t('paceNeutral')}</strong>
            <small>${t('paceNeutralSub')}</small>
          </button>
          <button type="button" class="pace-mode-btn attack ${paceMode === 'attack' ? 'active' : ''}" data-pace-mode="attack">
            <strong>${t('paceAttack')}</strong>
            <small>${t('paceAttackSub')}</small>
          </button>
        </div>
        <div class="race-strategy-row">
          <button type="button" class="strategy-mode-btn ${strat.mode === 'auto' ? 'auto' : 'manual'}" data-action="toggleStrategyMode">
            ${strat.mode === 'auto' ? '🤖 AUTO' : '🎛 MANUAL'}
          </button>
          <button type="button" class="speed-pill-btn" data-action="openStrategyModal">⚙ ${t('strategyBtn')}</button>
          <button type="button" class="btn-pit-inline" data-action="pit" ${user?.retired || user?.dnf ? 'disabled' : ''}>🔧 ${t('pitNow')}</button>
        </div>
        <div class="strategy-mini-chip">
          ${strat.stops}P${strat.stops > 0 ? ` · V${strat.pit1Lap} ${strat.pit1Tyre}${strat.stops === 2 ? ` / V${strat.pit2Lap} ${strat.pit2Tyre}` : ''}` : ` · ${strat.startTyre || userTyre}`}
        </div>
        <div class="race-speed-controls">
          <button type="button" id="btnRacePause" class="${state.racePaused ? 'active' : ''}" data-action="toggleRacePause">
            ${state.racePaused ? '▶ REANUDAR' : '⏸ PAUSAR'}
          </button>
          <button type="button" id="btnSpeed1" class="${(safeNum(state.raceSpeed, 1) === 1) ? 'active' : ''}" data-speed="1">1×</button>
          <button type="button" id="btnSpeed2" class="${(safeNum(state.raceSpeed, 1) === 2) ? 'active' : ''}" data-speed="2">2×</button>
          <button type="button" id="btnSpeed4" class="${(safeNum(state.raceSpeed, 1) === 4) ? 'active' : ''}" data-speed="4">4×</button>
        </div>
        <p style="font-size:11px;color:#aeb3bb;margin:0">
          ${state.needsPit
            ? t('mandatoryPit')
            : state.scActive
              ? `Safety Car · ${state.scLapsRemaining || 0} laps`
              : `${compoundNote}`}
        </p>
        <div class="lap-hud-strip" id="liveLapHudStrip">
          <span class="lap-hud-chip">${tyreDot(userTyre)} <b>${userTyre}</b> · ${userStintLaps} vtas</span>
          <span class="lap-hud-chip">🏁 ${t('liveLeaderShort')}: <b>${escapeHtml(leaderCode)}</b></span>
          <span class="lap-hud-chip">${userActiveIdx === 0 ? `<b>${t('liveLeaderShort')}</b>` : `INT: <b>${intervalStr}</b>`}${userActiveIdx > 0 ? ` <small>(+${gapLeaderSec.toFixed(1)}s)</small>` : ''}</span>
        </div>
        <div class="action-row" style="margin-top:4px">
          <button class="primary-btn" data-action="${state.needsPit && !user?.retired ? 'pit' : 'lap'}">${state.needsPit && !user?.retired ? t('mandatoryPit') : t('advanceLap')}</button>
        </div>
      </div>
    </div>
  </div>`;
}

function buildPitCarFallbackSvg(team, accentHex) {
  const main = accentHex || '#e4232e';
  return `<svg class="pit-car-top-svg" viewBox="0 0 180 420" role="img" aria-label="${escapeHtml(team)}">
    <defs>
      <linearGradient id="pitChassisGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${escapeHtml(main)}" stop-opacity="0.88"/>
        <stop offset="50%" stop-color="${escapeHtml(main)}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${escapeHtml(main)}" stop-opacity="0.82"/>
      </linearGradient>
    </defs>
    <!-- Front Wing -->
    <path d="M 18 52 L 162 52 L 154 78 L 104 72 L 90 22 L 76 72 L 26 78 Z" fill="#1b222e" stroke="${escapeHtml(main)}" stroke-width="2.5"/>
    <!-- Nose & Monocoque -->
    <path d="M 78 24 L 102 24 L 112 128 L 138 158 L 138 286 L 116 332 L 106 376 L 74 376 L 64 332 L 42 286 L 42 158 L 68 128 Z" fill="url(#pitChassisGrad)" stroke="#0d1118" stroke-width="3"/>
    <!-- Cockpit & Halo -->
    <ellipse cx="90" cy="208" rx="18" ry="30" fill="#11151d"/>
    <path d="M 90 166 C 72 170 68 205 72 224 L 108 224 C 112 205 108 170 90 166 Z" fill="none" stroke="#e5e7eb" stroke-width="4"/>
    <line x1="90" y1="166" x2="90" y2="196" stroke="#e5e7eb" stroke-width="4"/>
    <!-- Rear Wing -->
    <rect x="30" y="368" width="120" height="32" rx="4" fill="#171d27" stroke="${escapeHtml(main)}" stroke-width="2.5"/>
    <!-- Suspension arms -->
    <line x1="22" y1="108" x2="72" y2="112" stroke="#3c4656" stroke-width="5"/>
    <line x1="158" y1="108" x2="108" y2="112" stroke="#3c4656" stroke-width="5"/>
    <line x1="22" y1="324" x2="68" y2="318" stroke="#3c4656" stroke-width="5"/>
    <line x1="158" y1="324" x2="112" y2="318" stroke="#3c4656" stroke-width="5"/>
  </svg>`;
}

function renderPit() {
  const cal = getActiveCalendar();
  const user = state.racePositions.find((entry) => entry.driver[0] === 'TU');
  const race = cal[state.round - 1] || cal[0];
  const team = state.selectedTeam || user?.driver[1] || getActiveTeams()[0][0];
  const teamHex = teamHexColor(team);
  const topImg = carTopImage(team);
  const pendingPen = safeNum(state.pendingPenaltySeconds, 0);
  const isEn = appSettings.lang === 'en';
  const choices = [
    ['S', isEn ? 'SOFT' : 'BLANDO', '20-22'],
    ['M', isEn ? 'MEDIUM' : 'MEDIO', '27-31'],
    ['H', isEn ? 'HARD' : 'DURO', '35-40'],
    ['I', 'INTER', '35-40'],
    ['W', isEn ? 'WET' : 'EXTREMO', '35-40']
  ];
  const pitDoneReady = Boolean(state.pitTyre);

  return `<div class="pit-fullscreen-overlay" id="pitFullscreenOverlay" style="--pit-team-accent:${escapeHtml(teamHex)}">
    <div class="pit-fs-topbar">
      <div class="pit-fs-title-row">
        <span class="pit-fs-meta">${flagFor(race[1], race[6])} R ${String(state.round).padStart(2, '0')} / ${cal.length} · ${teamFlag(team)} ${escapeHtml(team)} · ${isEn ? 'STOP' : 'PARADA'} ${(user?.pitStops || 0) + 1}</span>
        <span class="pit-fs-weather">${weatherLabel().icon} ${weatherLabel().text.toUpperCase()}</span>
      </div>
      <div class="pit-hud pit-fs-hud">
        <div class="pit-stopwatch"><span id="pitTimerDisplay">0.00</span><small>/ 10.00 s</small></div>
        <span class="pit-status-pill ${pitDoneReady ? 'warn' : ''}" id="pitStatusPill">
          ${pitDoneReady
            ? (isEn ? 'PREPARE · 3s' : 'PREPÁRATE · 3s')
            : (isEn ? 'SELECT TYRE' : 'ELIGE NEUMÁTICO')}
        </span>
      </div>
      <div class="pit-timer-track pit-fs-track"><i id="pitTimerBar"></i></div>
      ${pendingPen > 0 ? `<div class="pit-result-banner loss pit-fs-pen">⚠ ${isEn ? `Serving +${pendingPen}s penalty in this stop` : `Cumplirás +${pendingPen}s de penalización`}</div>` : ''}
      <div class="tyre-options pit-fs-tyres">
        ${choices.map((choice) => `<button type="button" class="tyre ${state.pitTyre === choice[0] ? 'selected' : ''}" data-pit-tyre="${choice[0]}" ${state.pitTyre ? 'disabled' : ''}>
          <b>${choice[0]}</b><span>${choice[1]}</span><small>${choice[2]} v.</small>
        </button>`).join('')}
      </div>
    </div>

    <div class="pit-stage-full">
      <div class="pit-bay-pad-full">
        <div class="pit-lane-stripe left"></div>
        <div class="pit-lane-stripe right"></div>
        <div class="pit-car-wrap">
          ${topImg
            ? `<img class="pit-car-top-img" src="${topImg}" alt="Vista superior ${escapeHtml(team)}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">`
            : ''}
          <div class="pit-car-fallback-holder" style="display:${topImg ? 'none' : 'flex'}">${buildPitCarFallbackSvg(team, teamHex)}</div>
        </div>
        <button type="button" class="pit-wheel-btn fl is-locked" data-wheel-idx="0" disabled aria-label="Rueda delantera izquierda">
          <span class="pit-led"></span><span>DI</span>
        </button>
        <button type="button" class="pit-wheel-btn fr is-locked" data-wheel-idx="1" disabled aria-label="Rueda delantera derecha">
          <span class="pit-led"></span><span>DD</span>
        </button>
        <button type="button" class="pit-wheel-btn rl is-locked" data-wheel-idx="2" disabled aria-label="Rueda trasera izquierda">
          <span class="pit-led"></span><span>TI</span>
        </button>
        <button type="button" class="pit-wheel-btn rr is-locked" data-wheel-idx="3" disabled aria-label="Rueda trasera derecha">
          <span class="pit-led"></span><span>TD</span>
        </button>

        <div class="pit-countdown-overlay ${pitDoneReady ? 'is-visible' : ''}" id="pitCountdownOverlay" aria-live="assertive">
          <span class="pit-countdown-label" id="pitCountdownSub">${pitDoneReady ? (isEn ? 'PIT BOX READY' : 'COCHE EN BOX') : ''}</span>
          <strong class="pit-countdown-num" id="pitCountdownNum">${pitDoneReady ? '3' : ''}</strong>
        </div>
      </div>
    </div>

    <div class="pit-fs-footer">
      <div id="pitResultBanner" class="pit-result-banner" style="display:none"></div>
      <div class="pit-rules-strip pit-fs-rules">
        <div class="pit-rule-chip"><b>&lt; 2.00s</b>-3.0s</div>
        <div class="pit-rule-chip"><b>2.0–3.0s</b>-1.0s</div>
        <div class="pit-rule-chip"><b>3.0–4.0s</b>0.0s</div>
        <div class="pit-rule-chip"><b>&gt; 4.0s</b>${isEn ? 'Loss' : 'Pierdes'}</div>
      </div>
    </div>
  </div>`;
}

function evaluatePitStop(seconds) {
  const sec = Math.min(10, Math.max(0.1, safeNum(seconds, 4)));
  const basePit = state.scActive ? 10.5 : 21.0;
  if (sec < 2.0) {
    return {
      sec,
      delta: -3.0,
      netPit: basePit - 3.0,
      kind: 'gain',
      text: `⚡ Parada de ${sec.toFixed(2)}s (<2s): ¡Ganas 3.00s en boxes!`
    };
  }
  if (sec <= 3.0) {
    return {
      sec,
      delta: -1.0,
      netPit: basePit - 1.0,
      kind: 'gain',
      text: `✓ Parada de ${sec.toFixed(2)}s (2-3s): Ganas poco tiempo (-1.00s)`
    };
  }
  if (sec <= 4.0) {
    return {
      sec,
      delta: 0,
      netPit: basePit,
      kind: 'neutral',
      text: `• Parada de ${sec.toFixed(2)}s (3-4s): No ganas ni pierdes tiempo`
    };
  }
  const extraLoss = Math.min(6.0, Math.max(0.5, Number((sec - 4.0).toFixed(2))));
  return {
    sec,
    delta: extraLoss,
    netPit: basePit + extraLoss,
    kind: 'loss',
    text: sec >= 10
      ? `⚠ Tope de 10.00s en boxes: Pierdes ${extraLoss.toFixed(2)}s`
      : `⚠ Parada de ${sec.toFixed(2)}s (4-10s): Pierdes ${extraLoss.toFixed(2)}s`
  };
}

function developRivalTeamsMidSeason() {
  const ratings = state.teamRatings ? { ...state.teamRatings } : cloneDefaultTeamRatings();
  const playerTeam = state.selectedTeam || null;
  getActiveTeams().forEach(([tName]) => {
    if (tName === playerTeam) return;
    const cfg = getTeamConfig2026(tName);
    const prev = ratings[tName] || { ...teamRatingEntry(tName) };
    const maxStep = cfg.tier <= 2 ? 2 : 1;
    const bump = (v) => Math.min(99, safeNum(v, 80) + (Math.random() < 0.7 ? Math.max(1, Math.round(Math.random() * maxStep)) : 0));
    const motor = bump(prev.motor);
    const aero = bump(prev.aero);
    const chassis = bump(prev.chassis);
    const electronics = bump(prev.electronics);
    const pace = Math.round((motor + aero + chassis + electronics) / 4);
    ratings[tName] = { pace, motor, aero, chassis, electronics };
  });
  state.teamRatings = ratings;
}

function recordRaceResult() {
  const sprintSess = isSprintSession();
  const stageTag = sprintSess ? 'sprint' : 'gp';
  if (state.raceResult?.round === state.round && state.raceResult.stage === stageTag && state.raceResult.pointsApplied) return;

  const finishers = [...state.racePositions].sort((a, b) => a.position - b.position);
  const playerCar = finishers.find((entry) => entry.driver[0] === 'TU');
  const finishPosition = playerCar?.position || 22;
  const playerRetired = Boolean(playerCar?.retired || playerCar?.dnf);
  let earned = playerRetired ? 0 : (sprintSess ? pointsForSprintPosition(finishPosition) : pointsForPosition(finishPosition));
  const team = state.selectedTeam || playerCar?.driver[1] || getActiveTeams()[0][0];
  const isUserPodium = Boolean(playerCar && !playerRetired && finishPosition >= 1 && finishPosition <= 3);

  const fl = (!sprintSess && state.fastestLap) ? { ...state.fastestLap, pointAwarded: false } : null;

  finishers.forEach((entry, index) => {
    const pos = index + 1;
    let pts = entry.retired ? 0 : (sprintSess ? pointsForSprintPosition(pos) : pointsForPosition(pos));
    const driverName = entry.driver[0] === 'TU' ? 'TU' : entry.driver[0];

    if (fl && !entry.retired && pos <= 10 && fl.driver === entry.driver[0]) {
      pts += 1;
      fl.pointAwarded = true;
      if (entry.driver[0] === 'TU') earned += 1;
    }

    let driverRow = state.currentStandings.find((row) => row[0] === driverName);
    if (!driverRow) {
      driverRow = [driverName, entry.driver[1], '0'];
      state.currentStandings.push(driverRow);
    }
    driverRow[1] = entry.driver[1];
    driverRow[2] = String(safeNum(driverRow[2], 0) + pts);

    let constructorRow = state.constructorStandings.find((row) => row[0] === entry.driver[1]);
    if (!constructorRow) {
      constructorRow = [entry.driver[1], '0'];
      state.constructorStandings.push(constructorRow);
    }
    constructorRow[1] = String(safeNum(constructorRow[1], 0) + pts);
  });

  state.seasonPoints.driver = safeNum(state.seasonPoints.driver, 0) + earned;
  state.seasonPoints.constructor = safeNum(state.seasonPoints.constructor, 0) + earned;

  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[0];
  const podium = finishers.slice(0, 3).map((entry, idx) => {
    const isUser = entry.driver[0] === 'TU';
    return {
      position: idx + 1,
      driver: isUser ? playerFullName() : entry.driver[0],
      isUser,
      flag: isUser ? playerFlag() : driverFlag(entry.driver[0]),
      team: entry.driver[1],
      retired: Boolean(entry.retired)
    };
  });

  if (sprintSess) {
    const diffCfg = getDifficultyConfig();
    const sprintXp = playerRetired ? 1 : (earned > 0 ? 3 : 1);
    const moralDelta = playerRetired ? -1 : (finishPosition <= 8 ? 2 : 0);
    state.moral = Math.max(20, Math.min(100, safeNum(state.moral, 80) + moralDelta));
    state.xp = safeNum(state.xp, 0) + sprintXp;
    const sprintIncome = Math.round((playerRetired ? 60000 : 140000) * diffCfg.budgetMult);
    state.money = safeNum(state.money, 0) + sprintIncome;

    state.raceResult = {
      stage: 'sprint',
      isSprint: true,
      position: finishPosition,
      driverRetired: playerRetired,
      dnfReason: playerCar?.dnfReason || '',
      points: earned,
      team,
      round: state.round,
      pointsApplied: true,
      isUserPodium,
      fastestLap: null,
      pole: false,
      moralDelta,
      xp: sprintXp,
      development: 0,
      mateRndPoints: 0,
      income: sprintIncome,
      podium
    };
    state.racePoints = state.seasonPoints.driver;
    recordSprintPointsCareerStats(finishers, state.currentYear || 2026, state.round);
    recordH2HRaceAndCircuitStats(finishers, { isSprint: true, year: state.currentYear || 2026, round: state.round });
    saveGame();
    return;
  }

  // Update Moral based on team objective & psychologist level
  const obj = teamObjective(team);
  const psychSupport = Math.floor(safeNum(state.staff?.psychologist, 1) / 5);
  let moralDelta = 0;
  if (playerRetired) {
    moralDelta = -4 + psychSupport;
  } else if (finishPosition <= 3) {
    moralDelta = 6 + psychSupport;
  } else if (finishPosition <= obj.raceGoalPos) {
    moralDelta = 3 + psychSupport;
  } else if (finishPosition > obj.raceGoalPos + 4) {
    moralDelta = -4 + Math.min(2, psychSupport);
  }
  state.moral = Math.max(20, Math.min(100, safeNum(state.moral, 80) + moralDelta));

  // Teammate R&D contribution based on active teammate's OVR & experience
  const activeMate = getActivePlayerTeammate(team);
  const mateName = activeMate?.name || '';
  const mateProf = activeMate?.prof || (mateName ? findCatalogDriver(mateName) : null);
  const mateOvr = activeMate ? activeMate.ovr : 75;
  const mateAge = mateProf ? driverAgeInYear(mateProf, state.currentYear || 2026) : 26;
  const mateExpBonus = Math.max(0, Math.min(10, mateAge - 21));
  const rndGain = Math.round(12 + Math.max(0, mateOvr - 70) * 0.65 + mateExpBonus * 0.8);
  state.teammateRndProgress = safeNum(state.teammateRndProgress, 0) + rndGain;
  let mateRndPoints = 0;
  while (state.teammateRndProgress >= 100) {
    state.teammateRndProgress -= 100;
    mateRndPoints++;
  }

  const raceXp = 5 + (finishPosition === 1 ? 5 : finishPosition === 2 ? 3 : finishPosition === 3 ? 2 : finishPosition <= 5 ? 1 : 0);
  const developmentPoint = (state.round % 2 === 0 ? 1 : 0) + (finishPosition <= 3 ? 1 : 0) + (finishPosition === 1 ? 2 : 0) + mateRndPoints;
  state.xp = safeNum(state.xp, 0) + raceXp;
  state.upgradePoints = safeNum(state.upgradePoints, 0) + developmentPoint;

  // Evolución técnica de las escuderías rivales cada 4 Grandes Premios
  if (state.round % 4 === 0 && state.round < getActiveCalendar().length) {
    developRivalTeamsMidSeason();
  }

  // Pagos de patrocinadores (1 Principal por podio + 2 Secundarios por GP)
  let sponsorBase = 0;
  let sponsorBonus = 0;
  if (hasConfirmedSeasonSponsors()) {
    const priSp = getPrimarySponsorById(state.sponsors.primaryId);
    const secSps = state.sponsors.secondaryIds.map((id) => getSecondarySponsorById(id)).filter(Boolean);
    const mateCar = finishers.find((e) => e.driver[1] === team && e.driver[0] !== 'TU');
    const matePos = mateCar ? safeNum(mateCar.position, 22) : 22;
    const baseRaceGoal = safeNum(obj.raceGoalPos, 10);

    secSps.forEach((sp) => {
      if (!playerRetired) {
        sponsorBase += safeNum(sp.fixedPerRace, 0);
        const goalPos = sp.fixedGoalPos
          ? sp.fixedGoalPos
          : Math.max(1, Math.min(20, baseRaceGoal + safeNum(sp.goalOffset, 0)));
        const beatMateOk = sp.beatTeammate ? (finishPosition < matePos) : true;
        if (finishPosition <= goalPos && beatMateOk) {
          sponsorBonus += safeNum(sp.bonusPerRace, 0);
        }
      }
    });

    if (priSp && !playerRetired && finishPosition <= 3) {
      sponsorBonus += safeNum(priSp.podiumBonus, 0);
    }
  } else {
    sponsorBase = playerRetired ? 120000 : 320000;
    if (!playerRetired && finishPosition <= 3) sponsorBonus += 300000;
    if (!playerRetired && finishPosition === 1) sponsorBonus += 450000;
  }

  const diffCfg = getDifficultyConfig();
  const agentLevel = safeNum(state.staff?.agent, 1);
  const agentIncome = agentLevel <= 5 ? 500000 : agentLevel <= 10 ? 1000000 : agentLevel <= 15 ? 1500000 : 2000000;
  const raceIncome = Math.round((sponsorBase + sponsorBonus + agentIncome) * diffCfg.budgetMult);
  state.money = safeNum(state.money, 0) + raceIncome;

  state.raceResult = {
    stage: 'gp',
    isSprint: false,
    position: finishPosition,
    driverRetired: playerRetired,
    dnfReason: playerCar?.dnfReason || '',
    points: earned,
    team,
    round: state.round,
    pointsApplied: true,
    isUserPodium,
    fastestLap: fl,
    pole: Boolean(state.poleThisRound),
    moralDelta,
    xp: raceXp,
    development: developmentPoint,
    mateRndPoints,
    income: raceIncome,
    podium
  };
  state.racePoints = state.seasonPoints.driver;

  state.completedResults.push({
    round: state.round,
    circuitId: race?.[6] || '',
    circuit: race[1],
    track: race[2],
    position: finishPosition,
    driverRetired: playerRetired,
    dnfReason: playerCar?.dnfReason || '',
    points: earned,
    team,
    fastestLap: fl,
    pole: Boolean(state.poleThisRound),
    xp: raceXp,
    development: developmentPoint,
    income: raceIncome,
    podium
  });

  recordRaceCareerStats(finishers, fl, state.currentYear || 2026, state.round);
  recordH2HRaceAndCircuitStats(finishers, { isSprint: false, year: state.currentYear || 2026, round: state.round });

  updateTeamInterestAfterRace(finishPosition, playerRetired, finishers);

  saveGame();
}

function updateTeamInterestAfterRace(finishPosition, playerRetired, finishers = []) {
  const activeTeamsList = getActiveTeams();
  const team = state.selectedTeam || activeTeamsList[0][0];
  if (!state.teamInterest || typeof state.teamInterest !== 'object' || !Object.keys(state.teamInterest).length) {
    state.teamInterest = createInitialTeamInterest(team);
  }
  const orderedByPace = [...activeTeamsList].sort((a, b) => teamPace(b[0]) - teamPace(a[0]));
  const paceRank = Math.max(0, orderedByPace.findIndex((t) => t[0] === team));
  const expectedPos = Math.min(20, Math.max(3, 2 + paceRank * 2));
  const myPace = teamPace(team);
  const myCfg = getTeamConfig2026(team);

  const teammateEntry = finishers.find((e) => e.driver[1] === team && e.driver[0] !== 'TU');
  const beatTeammate = Boolean(!playerRetired && teammateEntry && (teammateEntry.retired || finishPosition < teammateEntry.position));
  const beatTarget = Boolean(!playerRetired && finishPosition <= myCfg.minRacePos);
  const gridPos = safeNum(state.gridPosition, 22);
  const enteredQ3 = gridPos <= 10;
  const enteredQ2 = gridPos <= 16;

  let perfDelta = 0;
  if (playerRetired) {
    perfDelta = -3;
  } else {
    const beatExpected = expectedPos - finishPosition;
    if (beatExpected >= 5) perfDelta += 8;
    else if (beatExpected >= 2) perfDelta += 5;
    else if (beatExpected >= 0) perfDelta += 2;
    else if (beatExpected <= -5) perfDelta -= 4;
    else if (beatExpected <= -3) perfDelta -= 2;

    if (beatTeammate) perfDelta += 3;
    else perfDelta -= 1;

    if (finishPosition <= 10 && myPace < 87) perfDelta += 5;
    if (finishPosition <= 3 && myPace < 90) perfDelta += 5;
    if (finishPosition === 1) perfDelta += 4;
    if (enteredQ3 && myPace < 87) perfDelta += 3;
    else if (enteredQ2 && myPace < 84) perfDelta += 2;
  }

  const confDelta = Math.max(-6, Math.min(10, Math.round(perfDelta * 0.9)));
  state.teamConfidence = Math.max(15, Math.min(100, safeNum(state.teamConfidence, 62) + confDelta));
  state.teamInterest[team] = state.teamConfidence;

  if (state.difficulty === 'legend') {
    if (safeNum(state.round, 1) < 12) {
      state.lastInterestSummary = `🤝 Confianza equipo: ${state.teamConfidence}% · Mercado abre desde R12`;
      return;
    }

    let maxRiserTeam = null;
    let maxRise = 0;
    const roundNum = safeNum(state.round, 1);

    activeTeamsList.forEach(([tName]) => {
      if (tName === team) return;
      const tCfg = getTeamConfig2026(tName);
      const prev = safeNum(state.teamInterest[tName], 0);
      let delta = 0;

      if (!playerRetired && (beatTarget || beatTeammate)) {
        if (tCfg.tier === 1 && !(roundNum >= 16 && finishPosition <= 6)) {
          delta = 0;
        } else if (beatTarget && beatTeammate) {
          delta = (finishPosition <= 3 && myCfg.tier >= 3) ? 9 : 8;
        } else {
          delta = 4;
        }
      } else if (playerRetired || perfDelta < -2) {
        delta = prev > 0 ? -1 : 0;
      }

      const nextVal = Math.max(0, Math.min(100, prev + delta));
      state.teamInterest[tName] = nextVal;
      if (nextVal - prev > maxRise) {
        maxRise = nextVal - prev;
        maxRiserTeam = tName;
      }
    });

    state.lastInterestSummary = maxRiserTeam
      ? `📈 Interés en alza · Mayor subida: ${maxRiserTeam} (${state.teamInterest[maxRiserTeam]}%)`
      : perfDelta < 0
        ? `📉 Confianza equipo: ${state.teamConfidence}%`
        : `🤝 Confianza equipo: ${state.teamConfidence}%`;
    return;
  }

  let maxRiserTeam = null;
  let maxRise = 0;

  activeTeamsList.forEach(([tName]) => {
    if (tName === team) return;
    const tPace = teamPace(tName);
    const prev = safeNum(state.teamInterest[tName], 10);
    let delta = 0;
    if (perfDelta > 0) {
      if (tPace >= 90) {
        delta = perfDelta >= 6 ? Math.round(perfDelta * 0.72) : Math.max(1, Math.round(perfDelta * 0.45));
      } else if (tPace >= 84) {
        delta = Math.max(2, Math.round(perfDelta * 0.95));
      } else {
        delta = Math.max(1, Math.round(perfDelta * 0.75));
      }
    } else if (perfDelta < -1) {
      delta = Math.round(perfDelta * 0.5);
    }
    const nextVal = Math.max(0, Math.min(100, prev + delta));
    state.teamInterest[tName] = nextVal;
    if (nextVal - prev > maxRise) {
      maxRise = nextVal - prev;
      maxRiserTeam = tName;
    }
  });

  state.lastInterestSummary = perfDelta > 0 && maxRiserTeam
    ? `📈 Reputación +${perfDelta} · Mayor subida: ${maxRiserTeam} (${state.teamInterest[maxRiserTeam]}%)`
    : perfDelta < 0
      ? `📉 Confianza equipo: ${state.teamConfidence}%`
      : `🤝 Confianza equipo: ${state.teamConfidence}%`;
}

function renderPodiumScreen() {
  recordRaceResult();
  const cal = getActiveCalendar();
  const result = state.raceResult || { position: 1, points: 25, team: state.selectedTeam || getActiveTeams()[0][0], round: state.round, podium: [] };
  const isSprintRes = Boolean(result.isSprint);
  const race = cal[result.round - 1] || cal[0];
  const podium = Array.isArray(result.podium) && result.podium.length
    ? result.podium
    : [];
  const stageOrder = [1, 0, 2].map((idx) => podium[idx]).filter(Boolean);
  const headline = isSprintRes
    ? (result.position === 1
      ? '¡VICTORIA EN LA <span style="color:var(--yellow)">SPRINT!</span>'
      : `¡${result.position}º EN LA <span style="color:var(--yellow)">SPRINT!</span>`)
    : (result.position === 1
      ? '¡VICTORIA EN EL <span style="color:var(--yellow)">PODIO!</span>'
      : result.position === 2
        ? '¡2º PUESTO EN EL <span style="color:var(--green)">PODIO!</span>'
        : '¡3º PUESTO EN EL <span style="color:var(--green)">PODIO!</span>');

  return `<div class="race-screen">
    <div class="race-top">
      <span>${flagFor(race[1], race[6])} R ${String(result.round).padStart(2, '0')} / ${cal.length} · ${race[1].toUpperCase()}</span>
      <span>${isSprintRes ? `⚡ ${t('sprintSessionTitle')}` : 'CEREMONIA DE PODIO'}</span>
    </div>
    <h1 class="race-title">${headline}</h1>
    <div class="mini-game">
      <div class="race-kicker">
        <span>TOP 3 ${isSprintRes ? 'SPRINT' : 'OFICIAL'} · ${escapeHtml(race[2])}</span>
        <b>${playerFlag()} ${escapeHtml(playerFullName())} · P${result.position} (+${result.points} PTS)</b>
      </div>
      <div class="podium-stage-grid">
        ${stageOrder.map((entry) => {
          const pos = safeNum(entry.position, 1);
          const isUser = Boolean(entry.isUser) || entry.driver === 'TU';
          const dName = isUser ? playerFullName() : (entry.driver || 'Piloto');
          const dFlag = isUser ? playerFlag() : (entry.flag || driverFlag(entry.driver));
          const imgSrc = carImage(entry.team);
          const rankLabel = pos === 1 ? '1º · ORO' : pos === 2 ? '2º · PLATA' : '3º · BRONCE';
          const pts = isSprintRes ? pointsForSprintPosition(pos) : pointsForPosition(pos);
          const drvKey = getDriverProfileKey(entry.driver, isUser);
          return `<div class="podium-stage-card driver-clickable pos-${pos} ${isUser ? 'is-user' : ''}" data-driver-profile="${escapeHtml(drvKey)}">
            <span class="podium-stage-rank">${rankLabel}</span>
            <div class="podium-stage-car-wrap">
              ${imgSrc ? `<img class="podium-stage-car" src="${imgSrc}" alt="Coche ${escapeHtml(entry.team)}" onerror="this.classList.add('img-missing')">` : ''}
            </div>
            <div class="podium-stage-driver">
              <span class="flag-emoji">${dFlag}</span> ${escapeHtml(dName)}${isUser && dName !== 'TU' ? '<span class="user-badge-pill">TÚ</span>' : ''}
            </div>
            <div class="podium-stage-team">${teamFlag(entry.team)} ${escapeHtml(entry.team || '')}</div>
            <div class="podium-stage-pts">+${pts} PUNTOS</div>
          </div>`;
        }).join('')}
      </div>
      ${!isSprintRes && result.fastestLap ? `<p style="font-size:12px;color:#cbbcff;margin:4px 0">⚡ Vuelta rápida: <b class="driver-inline-link driver-clickable" data-driver-profile="${escapeHtml(getDriverProfileKey(result.fastestLap.driver, Boolean(result.fastestLap.isUser)))}">${result.fastestLap.isUser ? escapeHtml(playerFullName()) : escapeHtml(result.fastestLap.driver)}</b> (${formatLapTime(result.fastestLap.time)})${result.fastestLap.pointAwarded ? ' · +1 punto extra (Top 10)' : ' · fuera del Top 10'}</p>` : ''}
      ${!isSprintRes && state.difficulty === 'legend' && state.lastInterestSummary ? `<p style="font-size:12px;color:#ffd166;margin:4px 0">⭐ Modo LEYENDA · ${escapeHtml(state.lastInterestSummary)}</p>` : ''}
      <div class="result-hero">
        <strong>P${result.position}</strong>
        <span>${playerFlag()} ${escapeHtml(playerFullName())} · +${result.xp || 0} XP · +${result.development || 0} Des. · Moral ${safeNum(state.moral, 80)}%</span>
        <b>€${((result.income || 0) / 1000000).toFixed(2)}M</b>
      </div>
      <div class="podium-actions">
        <button class="ghost-btn" style="color:#fff;border-color:#59636e" id="viewRaceClassification">VER CLASIFICACIÓN COMPLETA →</button>
        ${isSprintRes
          ? `<button class="pedal" id="continueSprintToGp">${t('continueToGp')}</button>`
          : `<button class="pedal" id="continueFromPodium">${state.round >= cal.length ? 'FINALIZAR TEMPORADA →' : 'CONTINUAR A HOME →'}</button>`}
      </div>
    </div>
  </div>`;
}

function renderRaceResults() {
  recordRaceResult();
  const cal = getActiveCalendar();
  const result = state.raceResult || { position: 22, points: 0, team: state.selectedTeam || 'SIN EQUIPO', round: state.round };
  const isSprintRes = Boolean(result.isSprint);
  const race = cal[result.round - 1] || cal[0];
  const finishers = [...state.racePositions].sort((a, b) => a.position - b.position);
  const fl = isSprintRes ? null : result.fastestLap;

  return `<div class="race-screen">
    <div class="race-top">
      <span>${flagFor(race[1], race[6])} R ${String(result.round).padStart(2, '0')} / ${cal.length} · ${race[1].toUpperCase()}</span>
      <span>${isSprintRes ? `⚡ ${t('sprintFinishTitle')}` : 'BANDERA A CUADROS'}</span>
    </div>
    <h1 class="race-title">${isSprintRes ? 'CARRERA <span style="color:var(--yellow)">SPRINT TERMINADA.</span>' : 'CARRERA <span style="color:var(--green)">TERMINADA.</span>'}</h1>
    <div class="mini-game">
      <div class="race-kicker">
        <span>${teamFlag(result.team)} ${result.team}${isSprintRes ? ' · ⚡ SPRINT (TOP 8: 8-7-6-5-4-3-2-1)' : ''}</span>
        <b>${result.driverRetired ? 'DNF' : `P${result.position}`} · +${result.points} PUNTOS</b>
      </div>
      <div class="result-hero">
        <strong>${result.driverRetired ? 'DNF' : `P${result.position}`}</strong>
        <span>${playerFlag()} ${escapeHtml(playerFullName())} · +${result.xp || 0} XP · +${result.development || 0} Des. · Moral ${safeNum(state.moral, 80)}%</span>
        <b>${result.points} pts</b>
      </div>
      ${result.driverRetired && result.dnfReason ? `<p style="font-size:12px;color:#fca5a5;margin:4px 0">🚨 Motivo del abandono: <b>${escapeHtml(result.dnfReason)}</b></p>` : ''}
      ${fl ? `<p style="font-size:12px;color:#cbbcff;margin:4px 0">⚡ Vuelta rápida: <b class="driver-inline-link driver-clickable" data-driver-profile="${escapeHtml(getDriverProfileKey(fl.driver, Boolean(fl.isUser)))}">${fl.isUser ? escapeHtml(playerFullName()) : escapeHtml(fl.driver)}</b> (${formatLapTime(fl.time)})${fl.pointAwarded ? ' · +1 pt Top 10' : ''}</p>` : ''}
      ${!isSprintRes && state.difficulty === 'legend' && state.lastInterestSummary ? `<p style="font-size:12px;color:#ffd166;margin:4px 0">⭐ Modo LEYENDA · ${escapeHtml(state.lastInterestSummary)}</p>` : ''}
      ${result.income ? `<p style="font-size:12px;color:#aeb3bb">Ingresos de la sesión: <b style="color:var(--green)">€${(result.income / 1000000).toFixed(2)}M</b></p>` : ''}
      <div class="section-head">
        <h2>${isSprintRes ? 'CLASIFICACIÓN SPRINT' : 'CLASIFICACIÓN DE CARRERA'}</h2>
        <span class="muted">22 PILOTOS</span>
      </div>
      <div class="qualifying-list">
        ${finishers.map((entry, index) => {
          const isUser = entry.driver[0] === 'TU';
          const isFL = fl && !entry.retired && fl.driver === entry.driver[0];
          const basePts = entry.retired ? 0 : (isSprintRes ? pointsForSprintPosition(index + 1) : pointsForPosition(index + 1));
          const totalPts = basePts + (isFL && fl.pointAwarded ? 1 : 0);
          const dName = isUser ? escapeHtml(playerFullName()) : escapeHtml(entry.driver[0]);
          const dnfReasonTxt = entry.dnfReason || 'Abandono';
          const drvKey = getDriverProfileKey(entry.driver[0], isUser);
          return `<div class="table-row driver-clickable ${isUser ? 'user-row' : ''} ${entry.retired ? 'retired-row' : ''}" data-driver-profile="${escapeHtml(drvKey)}">
            <b class="pos">${entry.retired ? 'DNF' : 'P' + (index + 1)}</b>
            <span class="driver-name">
              <span class="inline-flag">${driverFlag(entry.driver[0])}</span>
              ${iconTeam(teamColor(entry.driver[1]))}
              ${dName}${isUser && playerFullName() !== 'TU' ? '<span class="user-badge-pill">TÚ</span>' : ''}${isFL ? ' <span class="vr-dot">VR</span>' : ''}
              <small>${teamFlag(entry.driver[1])} ${entry.driver[1]}${entry.retired ? ` · <span style="color:#fca5a5">DNF · ${escapeHtml(dnfReasonTxt)}</span>` : ''}</small>
            </span>
            <span>${carThumb(entry.driver[1])}</span>
            <b style="text-align:right">${totalPts} pts</b>
            <span class="muted" style="text-align:right">${entry.retired ? 'DNF' : entry.tyre}</span>
          </div>`;
        }).join('')}
      </div>
      ${isSprintRes
        ? `<button class="pedal" id="continueSprintToGp">${t('continueToGp')}</button>`
        : `<button class="pedal" id="continueResults">${state.round >= cal.length ? 'FINALIZAR TEMPORADA Y VER CLASIFICACIÓN' : 'CONTINUAR A HOME'}</button>`}
    </div>
  </div>`;
}

function renderRace() {
  if (state.racePhase === 'teamSelect') return renderTeamSelect();
  if (state.racePhase === 'quali') return renderQuali();
  if (state.racePhase === 'grid') return renderGrid();
  if (state.racePhase === 'pit') return renderPit();
  if (state.racePhase === 'race') return renderLiveRace();
  if (state.racePhase === 'podium') return renderPodiumScreen();
  if (state.racePhase === 'results') return renderRaceResults();
  return renderHome();
}

/* ---------- Bindings & Actions ---------- */

function setupQuali() {
  clearQualiTimers();
  if (state.gridPreview) {
    const confirmBtn = document.querySelector('#confirmGrid');
    if (confirmBtn) {
      confirmBtn.onclick = () => {
        const totalLaps = raceTotalLaps();
        const cat = rainCategory();
        const recStart = cat === 'wet' ? 'W' : cat === 'inter' ? 'I' : (state.strategy?.startTyre || 'M');
        if (!state.strategy || !state.strategy.configured) {
          state.strategy = {
            configured: false,
            mode: state.strategy?.mode || 'auto',
            startTyre: recStart,
            stops: 1,
            pit1Lap: Math.max(2, Math.min(totalLaps - 2, Math.round(totalLaps * 0.44))),
            pit1Tyre: recStart === 'H' ? 'M' : 'H',
            pit2Lap: Math.max(4, Math.min(totalLaps - 1, Math.round(totalLaps * 0.72))),
            pit2Tyre: 'S',
            dismissedTriggerLap: 0
          };
        }
        const codeToTyreName = { S: 'BLANDO', M: 'MEDIO', H: 'DURO', I: 'INTER', W: 'EXTREMA' };
        state.racePhase = 'grid';
        state.gridPreview = false;
        state.selectedTyre = cat === 'wet' ? 'EXTREMA' : cat === 'inter' ? 'INTER' : (codeToTyreName[state.strategy.startTyre] || null);
        state.strategyModalOpen = true;
        state.lightTimer = false;
        state.startReady = false;
        render();
      };
    }
    return;
  }

  const light = document.querySelector('#sectorLight');
  const button = document.querySelector('#qualButton');
  const stopwatch = document.querySelector('#stopwatch');
  const qualStatus = document.querySelector('#qualStatus');
  if (!light || !button) return;

  let goTime = null;
  let armed = false;

  button.onclick = () => {
    if (!armed) {
      armed = true;
      goTime = null;
      button.textContent = 'ESPERA...';
      light.className = 'sector-light';
      if (stopwatch) stopwatch.textContent = '0 MS';
      const delay = 500 + Math.random() * 1200;
      state.qualiDelayId = setTimeout(() => {
        if (!armed) return;
        light.className = 'sector-light green';
        goTime = Date.now();
        button.textContent = '¡PULSA!';
        state.qualiTickId = setInterval(() => {
          if (stopwatch && goTime) stopwatch.textContent = `${Date.now() - goTime} MS`;
        }, 30);
      }, delay);
      return;
    }

    armed = false;
    clearQualiTimers();
    let scoreEntry;
    if (goTime === null) {
      light.className = 'sector-light sector-yellow';
      if (qualStatus) qualStatus.textContent = 'SALIDA EN FALSO · 0 MS';
      scoreEntry = { tier: 'yellow', label: 'SALIDA EN FALSO', ms: 0, points: 0 };
    } else {
      const elapsed = Math.min(2000, Date.now() - goTime);
      const band = classifySectorMs(elapsed);
      light.className = 'sector-light sector-' + band.tier;
      if (qualStatus) qualStatus.textContent = `${band.label} · ${elapsed} MS`;
      scoreEntry = { tier: band.tier, label: band.label, ms: elapsed, points: band.points };
    }

    state.qualiScores.push(scoreEntry);
    goTime = null;

    if (state.qualiScores.length >= 3) {
      finalizeQuali();
      setTimeout(() => render(), 650);
    } else {
      state.qualiSector++;
      setTimeout(() => render(), 650);
    }
  };
}

function applyPlayerLaunchPositionDelta(delta) {
  if (!delta || !Array.isArray(state.racePositions) || !state.racePositions.length) return;
  const sorted = [...state.racePositions].sort((a, b) => a.position - b.position);
  const idx = sorted.findIndex((e) => e.driver && e.driver[0] === 'TU');
  if (idx === -1) return;
  const targetIdx = Math.max(0, Math.min(sorted.length - 1, idx - delta));
  if (targetIdx !== idx) {
    const [playerCar] = sorted.splice(idx, 1);
    sorted.splice(targetIdx, 0, playerCar);
  }
  sorted.forEach((entry, i) => {
    entry.position = i + 1;
    entry.gap = Number((i === 0 ? 0 : i * 0.42).toFixed(3));
  });
  state.racePositions = sorted;
}

function openStartLightsScreen() {
  if (state.lightsSequenceRunning || state.racePhase !== 'grid') return;

  if (!state.selectedTyre) {
    const cat = rainCategory();
    state.selectedTyre = cat === 'wet' ? 'EXTREMA' : cat === 'inter' ? 'INTER' : 'MEDIO';
    if (state.strategy) {
      state.strategy.startTyre = cat === 'wet' ? 'W' : cat === 'inter' ? 'I' : 'M';
    }
  }

  state.lightsSequenceRunning = true;
  state.raceStarted = false;

  const btn = document.querySelector('#btnStartRace');
  const statusEl = document.querySelector('#startStatus');
  if (btn) {
    btn.disabled = true;
    btn.textContent = appSettings.lang === 'en' ? 'PREPARING START...' : 'PREPARANDO SALIDA...';
  }
  if (statusEl) {
    statusEl.textContent = appSettings.lang === 'en' ? 'LIGHTS SEQUENCE...' : 'SECUENCIA DE LUCES...';
  }

  if (state.lightsIntervalId) clearInterval(state.lightsIntervalId);
  if (state.gridDelayId) clearTimeout(state.gridDelayId);
  if (state.lightsFadeId) clearTimeout(state.lightsFadeId);
  if (state.lightsAutoTimeoutId) clearTimeout(state.lightsAutoTimeoutId);
  document.querySelector('#startLightsScreen')?.remove();

  let lightsOutTime = null;
  let launchResolved = false;
  const isEn = appSettings.lang === 'en';
  const nowMs = () => (typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now());

  const overlay = document.createElement('div');
  overlay.id = 'startLightsScreen';
  overlay.className = 'start-lights-overlay';
  overlay.innerHTML = `
    <div style="text-align:center">
      <div style="font-size:12px;letter-spacing:0.15em;color:#9ca3af;font-weight:700">${isEn ? 'RACE START PROCEDURE' : 'PROCEDIMIENTO DE SALIDA'}</div>
      <h2 id="lightsStatusText" style="margin:6px 0 0;color:#fff;font-size:20px">${isEn ? 'WAIT FOR LIGHTS OUT...' : 'ESPERA A QUE SE APAGUEN...'}</h2>
    </div>
    <div class="start-gantry">
      <div id="gantryLight1" class="gantry-light"></div>
      <div id="gantryLight2" class="gantry-light"></div>
      <div id="gantryLight3" class="gantry-light"></div>
      <div id="gantryLight4" class="gantry-light"></div>
      <div id="gantryLight5" class="gantry-light"></div>
    </div>
    <button type="button" id="btnThrottleLaunch" class="throttle-pedal-btn">${isEn ? '🏎️ FULL THROTTLE' : '🏎️ ACELERAR A FONDO'}</button>
    <div id="launchFeedback" class="launch-feedback-text">
      ${isEn ? 'Tap right when the 5 lights go out' : 'Pulsa justo cuando se apaguen las 5 luces'}
    </div>
  `;
  document.body.appendChild(overlay);

  const throttleBtn = overlay.querySelector('#btnThrottleLaunch') || document.querySelector('#btnThrottleLaunch');
  const finishLaunch = (posDelta, label, color) => {
    if (launchResolved) return;
    launchResolved = true;
    if (state.lightsIntervalId) {
      clearInterval(state.lightsIntervalId);
      state.lightsIntervalId = null;
    }
    if (state.gridDelayId) {
      clearTimeout(state.gridDelayId);
      state.gridDelayId = null;
    }
    if (state.lightsAutoTimeoutId) {
      clearTimeout(state.lightsAutoTimeoutId);
      state.lightsAutoTimeoutId = null;
    }

    if (throttleBtn) throttleBtn.disabled = true;
    const fb = overlay.querySelector('#launchFeedback') || document.querySelector('#launchFeedback');
    if (fb) {
      fb.textContent = label;
      fb.style.color = color;
    }
    const statusTextEl = overlay.querySelector('#lightsStatusText') || document.querySelector('#lightsStatusText');
    if (statusTextEl && posDelta < 0 && !lightsOutTime) {
      statusTextEl.textContent = isEn ? 'JUMP START!' : '¡SALIDA EN FALSO!';
      statusTextEl.style.color = '#ef4444';
    }

    state.lightsFadeId = setTimeout(() => {
      state.lightsFadeId = null;
      overlay.remove();
      state.lightsSequenceRunning = false;
      if (state.racePhase !== 'grid') return;
      state.raceStarted = true;
      state.racePaused = false;
      if (state.redFlag) restartAfterRedFlag(0);
      else startLiveRace(0);
      applyPlayerLaunchPositionDelta(posDelta);
      render();
      showToast(label);
    }, 1100);
  };

  let step = 1;
  state.lightsIntervalId = setInterval(() => {
    if (state.racePhase !== 'grid') {
      clearInterval(state.lightsIntervalId);
      state.lightsIntervalId = null;
      state.lightsSequenceRunning = false;
      overlay.remove();
      return;
    }

    const lightEl = overlay.querySelector(`#gantryLight${step}`) || document.querySelector(`#gantryLight${step}`);
    if (lightEl) {
      lightEl.classList.add('lit');
      if (typeof playPitwallSfx === 'function') playPitwallSfx('lightRed');
    }

    if (step === 5) {
      clearInterval(state.lightsIntervalId);
      state.lightsIntervalId = null;
      const holdMs = 550 + Math.floor(Math.random() * 700);
      state.gridDelayId = setTimeout(() => {
        state.gridDelayId = null;
        if (launchResolved) return;
        for (let i = 1; i <= 5; i++) {
          const lEl = overlay.querySelector(`#gantryLight${i}`) || document.querySelector(`#gantryLight${i}`);
          lEl?.classList.remove('lit');
        }
        lightsOutTime = nowMs();
        if (typeof playPitwallSfx === 'function') playPitwallSfx('lightsOut');
        const statusTextEl = overlay.querySelector('#lightsStatusText') || document.querySelector('#lightsStatusText');
        if (statusTextEl) {
          statusTextEl.textContent = isEn ? 'LIGHTS OUT! GO!' : '¡LUCES APAGADAS! ¡YA!';
          statusTextEl.style.color = '#22c55e';
        }
        state.lightsAutoTimeoutId = setTimeout(() => {
          state.lightsAutoTimeoutId = null;
          finishLaunch(-3, isEn ? '🐢 > 1.000 ms — Very slow start (-3 POS)' : '🐢 > 1.000 ms — Salida muy lenta (-3 POS)', '#ef4444');
        }, 1000);
      }, holdMs);
    } else {
      step++;
    }
  }, 700);

  const handleThrottlePress = () => {
    if (launchResolved) return;
    if (!lightsOutTime) {
      if (typeof playPitwallSfx === 'function') playPitwallSfx('falseStart');
      finishLaunch(-3, isEn ? '🚨 JUMP START! (-3 POS)' : '🚨 ¡SALIDA EN FALSO! (-3 POS)', '#ef4444');
      return;
    }
    const reactionMs = Math.max(0, Math.round(nowMs() - lightsOutTime));
    const startIdx = (state.startingGrid || []).findIndex((e) => e.driver && e.driver[0].startsWith('TU'));
    if (reactionMs <= 250) {
      const gain = startIdx >= 5 ? 3 : 2;
      finishLaunch(
        gain,
        isEn ? `⚡ Reaction: ${reactionMs} ms — EXPLOSIVE START! (+${gain} POS)` : `⚡ Reacción: ${reactionMs} ms — ¡SALIDA EXPLOSIVA! (+${gain} POS)`,
        '#22c55e'
      );
    } else if (reactionMs <= 400) {
      finishLaunch(
        0,
        isEn ? `✅ Reaction: ${reactionMs} ms — CLEAN START (0 POS)` : `✅ Reacción: ${reactionMs} ms — SALIDA LIMPIA (0 POS)`,
        '#eab308'
      );
    } else {
      const loss = reactionMs > 700 ? -3 : -2;
      finishLaunch(
        loss,
        isEn ? `⚠️ Reaction: ${reactionMs} ms — SLOW START (${loss} POS)` : `⚠️ Reacción: ${reactionMs} ms — SALIDA LENTA (${loss} POS)`,
        '#f97316'
      );
    }
  };

  if (throttleBtn) {
    throttleBtn.addEventListener('pointerdown', handleThrottlePress);
    throttleBtn.addEventListener('click', handleThrottlePress);
  }
}

function triggerStartLightsSequence() {
  openStartLightsScreen();
}

function toggleRacePause() {
  state.racePaused = !state.racePaused;
  const pauseBtn = document.querySelector('#btnRacePause');
  if (pauseBtn) {
    pauseBtn.textContent = state.racePaused ? '▶ REANUDAR' : '⏸ PAUSAR';
    pauseBtn.classList.toggle('active', state.racePaused);
  }
}

function setRaceSpeed(mult) {
  const valid = [1, 2, 4].includes(Number(mult)) ? Number(mult) : 1;
  state.raceSpeed = valid;
  state.raceSimSpeed = valid;
  [1, 2, 4].forEach((s) => {
    document.querySelector(`#btnSpeed${s}`)?.classList.toggle('active', s === valid);
  });
}

function setupGrid() {
  document.querySelectorAll('[data-tyre]').forEach((button) => {
    button.onclick = () => {
      if (state.lightsSequenceRunning) return;
      state.selectedTyre = button.dataset.tyre;
      const tyreNameToCode = { BLANDO: 'S', MEDIO: 'M', DURO: 'H', INTER: 'I', EXTREMA: 'W' };
      if (state.strategy && tyreNameToCode[state.selectedTyre]) {
        state.strategy.startTyre = tyreNameToCode[state.selectedTyre];
      }
      state.startReady = false;
      render();
    };
  });

  const btnStart = document.querySelector('#btnStartRace');
  if (btnStart) {
    btnStart.onclick = triggerStartLightsSequence;
  }
}

function bindPit() {
  stopPitTimer();

  document.querySelectorAll('[data-pit-tyre]').forEach((button) => {
    button.onclick = () => {
      if (state.pitTyre) return;
      state.pitTyre = button.dataset.pitTyre;
      render();
    };
  });

  const wheels = [...document.querySelectorAll('.pit-wheel-btn')];
  if (!wheels.length) return;

  const timerDisplay = document.querySelector('#pitTimerDisplay');
  const timerBar = document.querySelector('#pitTimerBar');
  const statusPill = document.querySelector('#pitStatusPill');
  const resultBanner = document.querySelector('#pitResultBanner');
  const countdownOverlay = document.querySelector('#pitCountdownOverlay');
  const countdownNum = document.querySelector('#pitCountdownNum');
  const countdownSub = document.querySelector('#pitCountdownSub');
  const isEn = appSettings.lang === 'en';

  let finished = false;
  let countdownLocked = true;
  let startedAt = null;
  let step = 0;

  const lockWheels = (locked) => {
    countdownLocked = locked;
    wheels.forEach((w) => {
      w.disabled = locked;
      w.classList.toggle('is-locked', locked);
    });
  };

  lockWheels(true);
  if (timerDisplay) timerDisplay.textContent = '0.00';
  if (timerBar) timerBar.style.width = '0%';

  const finishPit = (rawSeconds) => {
    if (finished) return;
    finished = true;
    stopPitTimer();
    if (typeof playPitwallSfx === 'function') playPitwallSfx('jackDrop');

    wheels.forEach((w) => w.classList.remove('active-green'));
    const outcome = evaluatePitStop(rawSeconds);
    const servedPenalty = safeNum(state.pendingPenaltySeconds, 0);
    if (servedPenalty > 0) state.pendingPenaltySeconds = 0;

    if (timerDisplay) timerDisplay.textContent = outcome.sec.toFixed(2);
    if (timerBar) {
      timerBar.style.width = `${Math.min(100, outcome.sec * 10)}%`;
      timerBar.style.backgroundColor = outcome.sec < 3 ? 'var(--green)' : outcome.sec <= 4 ? 'var(--yellow)' : 'var(--red)';
    }
    if (statusPill) {
      statusPill.textContent = outcome.sec >= 10 ? 'TOPE 10.00s' : `${outcome.sec.toFixed(2)}s COMPLETADO`;
      statusPill.className = `pit-status-pill ${outcome.kind === 'loss' ? 'warn' : 'go'}`;
    }
    const finalMsg = servedPenalty > 0
      ? `${outcome.text} · +${servedPenalty}s penalización cumplida`
      : outcome.text;
    if (resultBanner) {
      resultBanner.style.display = 'block';
      resultBanner.textContent = finalMsg;
      resultBanner.className = `pit-result-banner ${outcome.kind === 'gain' ? 'gain' : outcome.kind === 'loss' ? 'loss' : ''}`;
    }

    const user = state.racePositions.find((entry) => entry.driver[0] === 'TU');
    if (user) {
      user.tyre = state.pitTyre || 'M';
      user.tyreLaps = tyreLife(user.tyre);
      user.stintLaps = 0;
      user.pitStops = safeNum(user.pitStops, 0) + 1;
      const baseGap = Number.isFinite(user.gap) ? user.gap : 0;
      user.gap = Math.max(0, baseGap + outcome.netPit + servedPenalty);
      if (state.scActive) user.pittedThisSC = true;
      if (!Array.isArray(user.compounds)) user.compounds = [];
      if (!user.compounds.includes(user.tyre)) user.compounds.push(user.tyre);
      if (user.tyre === 'I' || user.tyre === 'W') {
        state.hadRainInRace = true;
        user.compoundPitDone = true;
      } else if (user.compounds.length >= 2) {
        user.compoundPitDone = true;
      }
      state.weatherAlert = null;
    }

    const active = state.racePositions.filter((e) => !e.retired).sort((a, b) => a.gap - b.gap);
    const leaderGap = active.length && Number.isFinite(active[0].gap) ? active[0].gap : 0;
    active.forEach((entry, idx) => {
      entry.gap = idx === 0 ? 0 : Math.max(0, entry.gap - leaderGap);
      entry.position = idx + 1;
    });
    const retired = state.racePositions.filter((e) => e.retired);
    retired.forEach((entry, idx) => {
      entry.position = active.length + idx + 1;
    });
    state.racePositions = [...active, ...retired];

    state.needsPit = false;
    showToast(outcome.text);

    state.pitTimeoutId = setTimeout(() => {
      if (state.racePhase !== 'pit') return;
      state.pitTimeoutId = null;
      state.racePhase = 'race';
      state.raceStarted = true;
      state.racePaused = false;
      render();
      startRaceTicker();
    }, 1100);
  };

  if (!state.pitTyre) {
    if (countdownOverlay) countdownOverlay.classList.remove('is-visible');
    wheels.forEach((wheel) => {
      wheel.onclick = () => showToast(isEn ? 'Select a tyre compound above first' : 'Elige un compuesto arriba para iniciar la parada');
    });
    return;
  }

  // Shuffle the 4 wheel indices randomly
  const wheelOrder = [0, 1, 2, 3];
  for (let i = wheelOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wheelOrder[i], wheelOrder[j]] = [wheelOrder[j], wheelOrder[i]];
  }

  const activateWheel = (idx) => {
    wheels.forEach((w) => w.classList.remove('active-green'));
    const target = wheels[idx];
    if (target) target.classList.add('active-green');
  };

  const beginLivePitStop = () => {
    if (finished || state.racePhase !== 'pit') return;
    lockWheels(false);
    startedAt = Date.now();
    activateWheel(wheelOrder[0]);
    if (typeof playPitwallSfx === 'function') playPitwallSfx('pitGo');

    if (statusPill) {
      statusPill.textContent = isEn ? 'TAP THE GREEN WHEEL!' : '¡PULSA LA LUZ VERDE!';
      statusPill.className = 'pit-status-pill go';
    }
    if (countdownOverlay && countdownNum) {
      countdownOverlay.classList.add('is-visible', 'is-go');
      if (countdownSub) countdownSub.textContent = isEn ? 'PIT STOP LIVE' : 'EN MARCHA';
      countdownNum.textContent = '¡YA!';
      countdownNum.classList.remove('pop');
      void countdownNum.offsetWidth;
      countdownNum.classList.add('pop');
    }

    state.pitTimerId = setInterval(() => {
      if (finished || state.racePhase !== 'pit') {
        stopPitTimer();
        return;
      }
      const elapsed = (Date.now() - startedAt) / 1000;
      if (elapsed >= 10) {
        finishPit(10);
        return;
      }
      if (timerDisplay) timerDisplay.textContent = elapsed.toFixed(2);
      if (timerBar) {
        timerBar.style.width = `${Math.min(100, elapsed * 10)}%`;
        timerBar.style.backgroundColor = elapsed < 2 ? 'var(--green)' : elapsed <= 4 ? 'var(--yellow)' : 'var(--red)';
      }
    }, 40);

    const hideGoId = setTimeout(() => {
      if (countdownOverlay) countdownOverlay.classList.remove('is-visible', 'is-go');
    }, 520);
    state.pitCountdownTimeouts = [...(state.pitCountdownTimeouts || []), hideGoId];
  };

  wheels.forEach((wheel) => {
    wheel.onclick = () => {
      if (finished || countdownLocked) return;
      const idx = Number(wheel.dataset.wheelIdx);
      if (idx !== wheelOrder[step]) {
        wheel.classList.add('miss');
        setTimeout(() => wheel.classList.remove('miss'), 200);
        return;
      }
      wheel.classList.remove('active-green');
      wheel.classList.add('done');
      step++;
      if (step >= 4) {
        const elapsed = (Date.now() - startedAt) / 1000;
        finishPit(elapsed);
      } else {
        if (typeof playPitwallSfx === 'function') playPitwallSfx('wheelGun');
        activateWheel(wheelOrder[step]);
      }
    };
  });

  // 3-second countdown before unlocking wheels & starting stopwatch: 3 -> 2 -> 1 -> ¡YA!
  const showCountStep = (val, secLeft) => {
    if (typeof playPitwallSfx === 'function') playPitwallSfx('pitCount');
    if (countdownOverlay) {
      countdownOverlay.classList.remove('is-go');
      countdownOverlay.classList.add('is-visible');
    }
    if (countdownSub) countdownSub.textContent = isEn ? 'PIT BOX READY' : 'COCHE EN BOX';
    if (countdownNum) {
      countdownNum.textContent = String(val);
      countdownNum.classList.remove('pop');
      void countdownNum.offsetWidth;
      countdownNum.classList.add('pop');
    }
    if (statusPill) {
      statusPill.textContent = isEn ? `PREPARE · ${secLeft}s` : `PREPÁRATE · ${secLeft}s`;
      statusPill.className = 'pit-status-pill warn';
    }
  };

  showCountStep(3, 3);
  state.pitCountdownTimeouts = [
    setTimeout(() => { if (state.racePhase === 'pit' && !finished) showCountStep(2, 2); }, 1000),
    setTimeout(() => { if (state.racePhase === 'pit' && !finished) showCountStep(1, 1); }, 2000),
    setTimeout(() => { if (state.racePhase === 'pit' && !finished) beginLivePitStop(); }, 3000)
  ];
}

function archiveCurrentSeason() {
  const year = safeNum(state.currentYear, 2026);
  if (!Array.isArray(state.careerHistory)) state.careerHistory = [];
  if (state.careerHistory.some((h) => h.year === year)) return;

  const orderedDrivers = [...(state.currentStandings || [])].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));
  const userIdx = orderedDrivers.findIndex((r) => r[0] === 'TU');
  const pos = userIdx >= 0 ? userIdx + 1 : 22;
  const pts = userIdx >= 0 ? safeNum(orderedDrivers[userIdx][2], 0) : safeNum(state.seasonPoints?.driver, 0);

  const results = state.completedResults || [];
  const wins = results.filter((r) => !r.driverRetired && safeNum(r.position, 99) === 1).length;
  const podiums = results.filter((r) => !r.driverRetired && safeNum(r.position, 99) <= 3).length;
  const poles = results.filter((r) => Boolean(r.pole)).length || safeNum(state.seasonPoles, 0);
  const dnfs = results.filter((r) => Boolean(r.driverRetired)).length;
  const obj = evaluateTeamObjective();

  const priSp = hasConfirmedSeasonSponsors() ? getPrimarySponsorById(state.sponsors?.primaryId) : null;
  let primarySponsorName = null;
  let primarySponsorBonus = 0;
  if (priSp) {
    primarySponsorName = priSp.name;
    const baseTarget = teamObjective(state.selectedTeam).targetPos || 5;
    const spTarget = Math.max(1, Math.min(11, baseTarget + safeNum(priSp.targetOffset, 0)));
    if ((obj.consPos || 11) <= spTarget) {
      primarySponsorBonus = safeNum(priSp.seasonBonus, 0);
      state.money = safeNum(state.money, 0) + primarySponsorBonus;
    }
  }

  state.careerHistory.push({
    year,
    team: state.selectedTeam || 'Sin equipo',
    position: pos,
    points: pts,
    wins,
    podiums,
    poles,
    dnfs,
    constructorPos: obj.consPos || 11,
    objectiveMet: Boolean(obj.met),
    primarySponsorName,
    primarySponsorBonus,
    regulationYear: year === 2029 || year === 2033
  });

  const orderedConstructors = [...(state.constructorStandings || [])].sort((a, b) => safeNum(b[1], 0) - safeNum(a[1], 0));
  recordSeasonEndCareerStats(year, orderedDrivers, orderedConstructors);
}

function applyRegulationReset(newYear) {
  const activeTeamsList = getActiveTeams();
  const ratings = state.teamRatings ? { ...state.teamRatings } : cloneDefaultTeamRatings();
  const risers = [];
  activeTeamsList.forEach(([name]) => {
    const prev = ratings[name] || { pace: 84, motor: 84, aero: 84, chassis: 84, electronics: 84 };
    const shift = Math.round((Math.random() - 0.45) * 14);
    const baseTarget = Math.max(77, Math.min(97, safeNum(prev.pace, 84) + shift));
    const genStat = () => Math.max(74, Math.min(98, baseTarget + Math.round((Math.random() - 0.5) * 6)));
    const motor = genStat();
    const aero = genStat();
    const chassis = genStat();
    const electronics = genStat();
    const pace = Math.round((motor + aero + chassis + electronics) / 4);
    ratings[name] = { pace, motor, aero, chassis, electronics };
    if (pace - safeNum(prev.pace, 84) >= 4) {
      risers.push(`${name} (${pace})`);
    }
  });
  state.teamRatings = ratings;
  const topOrder = activeTeamsList
    .map(([name]) => [name, ratings[name].pace])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, pace]) => `${name} (${pace})`);
  state.regulationNotice = {
    year: newYear,
    summary: risers.length
      ? `Cambio técnico mayor: ${risers.join(', ')} han interpretado mejor las nuevas reglas.`
      : 'Entra en vigor una nueva normativa técnica aerodinámica y de unidades de potencia, reequilibrando la parrilla.',
    highlights: topOrder
  };
}

function runOffSeasonMarket(nextYear, switchTeam) {
  if (!Array.isArray(state.retiredDriverIds)) state.retiredDriverIds = [];
  if (!Array.isArray(state.marketLog)) state.marketLog = [];

  const activeTeamsList = getActiveTeams();
  const teamNameForId = (id) => {
    const custom = activeTeamsList.find((t) => t[3] === id);
    return custom?.[0] || TEAM_ID_TO_NAME[id] || activeTeamsList[0][0];
  };

  // 1. Progresión anual de reservas y promesas (GP2 / GP3 / GP4 / Monoplazas)
  const progressedFeeder = progressFeederDrivers(nextYear, state.feederPool || cloneInitialFeederPool());
  const retiredSet = new Set(state.retiredDriverIds);
  const currentGrid = (Array.isArray(state.activeGrid) && state.activeGrid.length === 22
    ? state.activeGrid
    : cloneInitialActiveGrid()
  ).map((d) => {
    const age = driverAgeInYear(d, nextYear);
    let newOvr = safeNum(d.ovr, 80);
    let newPace = safeNum(d.pace, newOvr);
    let newRacecraft = safeNum(d.racecraft, newOvr);
    let newCons = safeNum(d.consistency, newOvr);
    if (age <= 24 && newOvr < safeNum(d.pot, 90)) {
      newOvr = Math.min(d.pot, newOvr + 1);
      newPace = Math.min(d.pot, newPace + 1);
      newRacecraft = Math.min(d.pot, newRacecraft + 1);
      newCons = Math.min(d.pot, newCons + 1);
    } else if (age >= 36) {
      newOvr = Math.max(70, newOvr - 1);
      newPace = Math.max(68, newPace - 1);
    }
    return { ...d, ovr: newOvr, pace: newPace, racecraft: newRacecraft, consistency: newCons };
  });

  const customMap = loadDriverCustomizations();
  const poolById = new Map();
  [...F1_BASE_DRIVERS_2026, ...currentGrid, ...progressedFeeder].forEach((d) => {
    const withCustom = applyDriverCustomizationToObj(d, customMap);
    poolById.set(withCustom.id, withCustom);
  });

  const moves = [];
  let nextGrid = [];
  let nextFeeder = progressedFeeder.map((d) => applyDriverCustomizationToObj(d, customMap));

  if (nextYear === 2027) {
    // Aplicar Parrilla Bloqueada 2027 (>92% de fidelidad)
    const usedIds = new Set();
    Object.entries(LOCKED_2027_GRID.lineups).forEach(([teamId, pair]) => {
      const teamName = teamNameForId(teamId);
      pair.forEach((driverId, slotIdx) => {
        let chosenId = driverId;
        const opt = (LOCKED_2027_GRID.optionalSeats2027 || []).find(
          (o) => o.teamId === teamId && o.slotIndex === slotIdx
        );
        if (opt && Math.random() >= opt.keepProbability) {
          const isSat = ['racing_bulls', 'haas', 'williams', 'alpine', 'audi', 'cadillac'].includes(teamId);
          const marketScore27 = (c) => {
            const isDebut = isDriverF1Debutant(c.id);
            const isYoung = driverAgeInYear(c, 2027) <= 27;
            const debutBonus = isDebut ? (safeNum(c.debutPriority, 65) * 0.08 + (isSat ? 4.5 : 2.0) + (isYoung ? 2.5 : 0)) : 0;
            return (c.academy === teamId ? 5 : 0) + safeNum(c.ovr, 75) + debutBonus;
          };
          const candidates = getEligibleMarketPool(2027, nextFeeder, [...retiredSet])
            .filter((c) => !usedIds.has(c.id) && c.id !== opt.defaultDriver)
            .sort((a, b) => marketScore27(b) - marketScore27(a));
          if (candidates.length) {
            chosenId = candidates[0].id;
            moves.push({
              year: 2027,
              tag: 'SORPRESA 2027',
              text: `${candidates[0].name} ficha por ${teamName} ocupando el asiento opcional de ${poolById.get(opt.defaultDriver)?.name || opt.defaultDriver}.`
            });
          }
        }

        const base = poolById.get(chosenId);
        if (base) {
          usedIds.add(base.id);
          nextGrid.push({
            ...base,
            teamId,
            team: teamName,
            category: 'F1'
          });
        }
      });
    });

    // Sacar de feederPool a quienes subieron a titular 2027 y pasar desplazados a agente libre
    const promotedFromFeeder = nextFeeder.filter((d) => usedIds.has(d.id));
    promotedFromFeeder.forEach((d) => {
      const badge = formatDriverCategoryBadge(d.category, false).code;
      moves.push({
        year: 2027,
        tag: 'DEBUT GP 2027',
        text: `${d.name} (${badge}) asciende a titular en ${teamNameForId(nextGrid.find((g) => g.id === d.id)?.teamId) || 'la parrilla'}.`
      });
    });

    nextFeeder = nextFeeder.filter((d) => !usedIds.has(d.id));
    currentGrid.forEach((oldDriver) => {
      if (!usedIds.has(oldDriver.id) && !retiredSet.has(oldDriver.id)) {
        nextFeeder.push({
          ...oldDriver,
          category: 'F1_FREE_AGENT',
          academy: oldDriver.teamId || null,
          debutWindow: [2027, 2031]
        });
        moves.push({
          year: 2027,
          tag: 'MERCADO 2027',
          text: `${oldDriver.name} deja su asiento en ${oldDriver.team} y queda disponible en el mercado.`
        });
      }
    });
  } else {
    // Mercado dinámico 2028–2035+
    nextGrid = currentGrid.map((d) => ({ ...d }));
    const openIndices = [];

    // Evaluar retiradas por edad
    nextGrid.forEach((d, idx) => {
      if (d.name === state.selectedTeammate && !switchTeam && !state.pendingTeamTransfer) return;
      const age = driverAgeInYear(d, nextYear);
      const retireProb = age >= 43 ? 0.85 : age >= 40 ? 0.45 : age >= 38 ? 0.20 : 0;
      if (retireProb > 0 && Math.random() < retireProb) {
        retiredSet.add(d.id);
        openIndices.push(idx);
        moves.push({
          year: nextYear,
          tag: 'RETIRADA',
          text: `${d.name} (${age} años) se retira de la categoría reina tras su etapa en ${d.team}.`
        });
      }
    });

    // Rotación natural de 1 a 3 asientos entre escuderías
    const nonRetiredIndices = nextGrid
      .map((d, idx) => ({ d, idx }))
      .filter(({ d, idx }) => !openIndices.includes(idx) && !(d.name === state.selectedTeammate && !switchTeam && !state.pendingTeamTransfer));
    const turnoverCount = Math.min(3, Math.max(1, Math.floor(Math.random() * 3) + 1));
    const candidatesOut = nonRetiredIndices
      .sort((a, b) => (a.d.ovr + Math.random() * 8) - (b.d.ovr + Math.random() * 8))
      .slice(0, turnoverCount);

    candidatesOut.forEach(({ d, idx }) => {
      openIndices.push(idx);
      nextFeeder.push({
        ...d,
        category: 'F1_FREE_AGENT',
        academy: d.teamId || null,
        debutWindow: [nextYear, nextYear + 3]
      });
    });

    const activeIdSet = new Set(
      nextGrid.filter((_, idx) => !openIndices.includes(idx)).map((d) => d.id)
    );

    openIndices.forEach((idx) => {
      const seatTeam = nextGrid[idx].team;
      const seatTeamId = NAME_TO_TEAM_ID[resolveBaseTeamName(seatTeam)] || nextGrid[idx].teamId;
      const isSatOrMid = ['racing_bulls', 'haas', 'williams', 'alpine', 'audi', 'cadillac'].includes(seatTeamId);
      const marketScore = (cand) => {
        const isDebut = isDriverF1Debutant(cand.id);
        const isYoung = driverAgeInYear(cand, nextYear) <= 27;
        const debutBonus = isDebut
          ? (safeNum(cand.debutPriority, 65) * 0.08 + (isSatOrMid ? 4.5 : 2.0) + (isYoung ? 2.5 : 0))
          : 0;
        return safeNum(cand.ovr, 75) + (cand.academy === seatTeamId ? 6 : 0) + (safeNum(cand.pot, 82) - safeNum(cand.ovr, 75)) * 0.25 + debutBonus;
      };
      const eligible = getEligibleMarketPool(nextYear, nextFeeder, [...retiredSet])
        .filter((d) => !activeIdSet.has(d.id))
        .map((d) => ({ d, score: marketScore(d) + Math.random() * 4 }))
        .sort((a, b) => b.score - a.score)
        .map((x) => x.d);

      if (eligible.length) {
        const picked = eligible[0];
        activeIdSet.add(picked.id);
        nextFeeder = nextFeeder.filter((f) => f.id !== picked.id);
        nextGrid[idx] = {
          ...picked,
          teamId: seatTeamId,
          team: seatTeam,
          category: 'F1'
        };
        const badgeCode = formatDriverCategoryBadge(picked.category, false).code;
        moves.push({
          year: nextYear,
          tag: picked.category === 'F1_FREE_AGENT' ? 'FICHAJE GP' : `ASCENSO ${badgeCode}`,
          text: `${picked.name} (${picked.ovr} OVR) firma con ${seatTeam}.`
        });
      }
    });
  }

  // Aplicar precontrato del jugador o fichaje de compañero si existen
  const targetUserTeam = state.pendingLegendTeamTransfer || state.pendingTeamTransfer || (switchTeam ? null : (state.selectedTeam || activeTeamsList[0][0]));
  const hadExplicitTransfer = Boolean(state.pendingLegendTeamTransfer || state.pendingTeamTransfer);
  if (targetUserTeam) {
    state.selectedTeam = targetUserTeam;
    state.teamName = targetUserTeam;
  }

  if (state.pendingTeammateSigning && state.selectedTeam) {
    const signedId = state.pendingTeammateSigning.id;
    const targetTeamId = NAME_TO_TEAM_ID[resolveBaseTeamName(state.selectedTeam)] || 'red_bull';
    let signedObj = findCatalogDriver(signedId);
    if (signedObj) {
      const alreadyIdx = nextGrid.findIndex((d) => d.id === signedId);
      const teamIndices = nextGrid
        .map((d, i) => ({ d, i }))
        .filter(({ d }) => d.team === state.selectedTeam);

      if (teamIndices.length >= 2) {
        if (alreadyIdx === teamIndices[0].i) {
          state.selectedTeammate = nextGrid[teamIndices[1].i].name;
          nextFeeder = nextFeeder.filter((f) => f.id !== signedId);
        } else {
          const replaceSlot = teamIndices[1].i;
          const displaced = nextGrid[replaceSlot];
          if (alreadyIdx >= 0 && alreadyIdx !== replaceSlot) {
            // Intercambio limpio con otro equipo para conservar 22 pilotos únicos
            nextGrid[alreadyIdx] = {
              ...displaced,
              teamId: nextGrid[alreadyIdx].teamId,
              team: nextGrid[alreadyIdx].team
            };
          } else if (alreadyIdx < 0 && displaced && !retiredSet.has(displaced.id)) {
            nextFeeder.push({
              ...displaced,
              category: 'F1_FREE_AGENT',
              academy: targetTeamId,
              debutWindow: [nextYear, nextYear + 3]
            });
          }
          nextFeeder = nextFeeder.filter((f) => f.id !== signedId);
          nextGrid[replaceSlot] = {
            ...signedObj,
            teamId: targetTeamId,
            team: state.selectedTeam,
            category: 'F1'
          };
          // Asegurar que selectedTeammate apunta al asiento que ocupa el jugador
          state.selectedTeammate = nextGrid[teamIndices[0].i].name;
        }
        moves.push({
          year: nextYear,
          tag: 'TU FICHAJE',
          text: `Fichaste a ${signedObj.name} como tu compañero en ${state.selectedTeam} para ${nextYear}.`
        });
      }
    }
  } else if (targetUserTeam && !switchTeam) {
    const teamDrivers = nextGrid.filter((d) => d.team === targetUserTeam);
    if (teamDrivers.length >= 2 && (hadExplicitTransfer || state.difficulty === 'legend')) {
      const sortedPair = [...teamDrivers].sort((a, b) => safeNum(b.ovr, 80) - safeNum(a.ovr, 80));
      state.selectedTeammate = sortedPair[1].name;
    } else if (state._prevActiveMateId && teamDrivers.length >= 2 && teamDrivers.some((d) => d.id === state._prevActiveMateId)) {
      const otherSeat = teamDrivers.find((d) => d.id !== state._prevActiveMateId);
      state.selectedTeammate = otherSeat ? otherSeat.name : teamDrivers[0].name;
    } else if (teamDrivers.length && !teamDrivers.some((d) => d.name === state.selectedTeammate)) {
      state.selectedTeammate = teamDrivers[teamDrivers.length - 1].name;
    }
  }
  delete state._prevActiveMateId;

  state.retiredDriverIds = [...retiredSet];
  state.feederPool = nextFeeder;
  state.activeGrid = nextGrid;
  if (!switchTeam && state.selectedTeam && state.selectedTeammate) {
    moveReplacedDriverToFeederPool(state, state.selectedTeammate, state.selectedTeam);
  }
  syncFeederPoolWithGrid(state);
  state.pendingTeamTransfer = null;
  state.pendingLegendTeamTransfer = null;
  state.pendingTeammateSigning = null;
  if (moves.length) {
    state.marketLog = [...state.marketLog, ...moves].slice(-60);
  }
}

function buildStagedNextSeason(switchTeam = false) {
  const prevStateRef = state;
  const prevRacesRef = races;
  const staged = JSON.parse(JSON.stringify(prevStateRef));
  try {
    state = staged;
    archiveCurrentSeason();
    const nextYear = safeNum(staged.currentYear, 2026) + 1;

    const currentCal = (Array.isArray(staged.calendar) && staged.calendar.length >= 17)
      ? staged.calendar
      : ((Array.isArray(staged.seasonCalendar) && staged.seasonCalendar.length >= 17) ? staged.seasonCalendar : prevRacesRef);
    const prevIds = currentCal.map((r) => r[6]).filter(Boolean);
    staged.previousYearCircuitIds = prevIds;

    const nextCalendar = staged.calendarCustomized
      ? currentCal.map((r, idx) => normalizeCalendarRow(r, idx)).filter(Boolean)
      : buildSeasonCalendar(nextYear, prevIds);
    setActiveCalendar(nextCalendar);

    staged.currentYear = nextYear;
    staged.seasonYear = nextYear;
    staged.round = 1;
    staged.seasonCompleted = false;
    staged.completedResults = [];
    staged.seasonPoints = { driver: 0, constructor: 0 };
    staged.seasonPoles = 0;
    staged.racePoints = 0;
    staged.raceResult = null;
    staged.racePositions = [];
    staged.startingGrid = [];
    staged.poleThisRound = false;
    staged.poleDriverThisRound = null;
    staged.pendingPenaltySeconds = 0;
    staged.fastestLap = null;
    staged.teammateRndProgress = 0;
    staged.seasonDriverTallies = {};
    staged.seasonTeamTallies = {};
    staged.weekendStage = 'gp';
    staged.weatherAlert = null;
    ensureH2HStats(staged);
    staged.h2hStats.season = createZeroH2HBlock();
    staged.sponsors = { year: nextYear, confirmed: false, primaryId: null, secondaryIds: [] };

    const hadExplicitTransfer = Boolean(staged.pendingTeamTransfer || staged.pendingLegendTeamTransfer);
    if (nextYear === 2029 || nextYear === 2033) {
      applyRegulationReset(nextYear);
      if (hadExplicitTransfer || switchTeam) {
        staged.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
      }
    } else {
      staged.regulationNotice = null;
      const ratings = staged.teamRatings ? { ...staged.teamRatings } : cloneDefaultTeamRatings(staged.customTeams);
      const playerTeamKeeping = !switchTeam && !hadExplicitTransfer ? staged.selectedTeam : null;
      getActiveTeams().forEach(([tName]) => {
        if (tName === playerTeamKeeping) return;
        const cfg = getTeamConfig2026(tName);
        const step = cfg.tier <= 2 ? 3 : 2;
        const prev = ratings[tName] || { ...teamRatingEntry(tName) };
        const bump = (v) => Math.min(99, safeNum(v, 80) + Math.floor(Math.random() * step) + 1);
        const motor = bump(prev.motor);
        const aero = bump(prev.aero);
        const chassis = bump(prev.chassis);
        const electronics = bump(prev.electronics);
        const pace = Math.round((motor + aero + chassis + electronics) / 4);
        ratings[tName] = { pace, motor, aero, chassis, electronics };
      });
      staged.teamRatings = ratings;
    }

    const effectiveSwitch = Boolean(switchTeam) && !hadExplicitTransfer;
    const prevActiveMate = (!effectiveSwitch && !hadExplicitTransfer && staged.selectedTeam)
      ? getActivePlayerTeammate(staged.selectedTeam, staged)
      : null;
    staged._prevActiveMateId = prevActiveMate?.id || null;
    runOffSeasonMarket(nextYear, effectiveSwitch);

    staged.constructorStandings = getActiveTeams().map((t) => [t[0], '0']);
    const roster = activeGridDrivers();

    if (effectiveSwitch) {
      staged.seasonTeamChosen = false;
      staged.selectedTeam = null;
      staged.teamName = null;
      staged.selectedTeammate = null;
      staged.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
      staged.currentStandings = roster.map((d) => [d[0], d[1], '0']);
      staged.pendingNextSeasonEditor = true;
      staged.racePhase = 'teamSelect';
    } else {
      const team = staged.selectedTeam || getActiveTeams()[0][0];
      staged.seasonTeamChosen = true;
      staged.pendingNextSeasonEditor = false;
      staged.currentStandings = roster
        .filter((driver) => driver[0] !== staged.selectedTeammate)
        .map((driver) => [driver[0], driver[1], '0']);
      staged.currentStandings.push(['TU', team, '0']);
      if (hadExplicitTransfer) {
        staged.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
      }
      staged.carStats = applyCarUpgradesToProfile(teamCarStatProfile(team), staged.carUpgrades);
      staged.racePhase = null;
      staged.view = 'home';
    }
    return { staged, effectiveSwitch, nextYear };
  } finally {
    state = prevStateRef;
    races = prevRacesRef;
  }
}

function advanceToNextSeason(switchTeam = false) {
  const { staged, effectiveSwitch, nextYear } = buildStagedNextSeason(switchTeam);
  if (effectiveSwitch) {
    state = staged;
    setActiveCalendar(staged.calendar);
    preSeasonDraft = null;
    saveGame();
    showToast(`Temporada ${nextYear} · elige tu nueva escudería`);
    render();
    return;
  }
  openNextSeasonEditorFromStaged(staged, 'home');
}

function prepareWeekendSessionStage(stage = 'gp') {
  state.weekendStage = stage === 'sprint' ? 'sprint' : 'gp';
  const cal = getActiveCalendar();
  const rainChance = cal[state.round - 1]?.[4] ?? 0.1;
  const totalLaps = raceTotalLaps();
  const forecast = generateRaceWeatherTimeline(totalLaps, rainChance);
  const lap1 = forecast.timeline?.[0];
  const lap1Rain = lap1?.rainIntensity ?? 0;
  const lap1Cond = lap1?.condition || (lap1Rain > 70 ? 'lluvia_intensa' : lap1Rain > 0 ? 'lluvia_ligera' : 'seco');
  const startRec = lap1Cond === 'lluvia_intensa' ? 'W' : lap1Cond === 'lluvia_ligera' ? 'I' : 'M';
  state.weatherForecast = forecast;
  state.weatherCondition = lap1Cond;
  state.weatherAlert = null;
  state.rainPercent = lap1Rain;
  state.raceWeather = (lap1Cond === 'lluvia_intensa' || lap1Cond === 'lluvia_ligera' || lap1Rain > 0) ? 'lluvia' : 'seco';
  state.weatherRadarOpen = false;
  state.strategyModalOpen = false;
  state.radioCall = null;
  const savedSpeed = [1, 2, 4].includes(Number(state.raceSpeed)) ? Number(state.raceSpeed) : 1;
  state.raceSpeed = savedSpeed;
  state.raceSimSpeed = savedSpeed;
  state.racePaused = false;
  state.raceStarted = false;
  state.lightsSequenceRunning = false;
  state.strategy = {
    configured: false,
    mode: state.strategy?.mode === 'manual' ? 'manual' : 'auto',
    startTyre: startRec,
    stops: state.weekendStage === 'sprint' ? 0 : 1,
    pit1Lap: Math.max(2, Math.min(totalLaps - 2, Math.round(totalLaps * 0.44))),
    pit1Tyre: startRec === 'H' ? 'M' : 'H',
    pit2Lap: Math.max(4, Math.min(totalLaps - 1, Math.round(totalLaps * 0.72))),
    pit2Tyre: 'S',
    dismissedTriggerLap: 0
  };
  state.qualiTheoreticalPos = calculateTheoreticalGridPos();
  state.racePhase = 'quali';
  state.qualiSector = 0;
  state.qualiScores = [];
  state.qualiFinalPosition = null;
  state.poleThisRound = false;
  state.poleDriverThisRound = null;
  state.startingGrid = [];
  state.gridPreview = false;
  state.raceResult = null;
  render();
}

function action(type, button) {
  if (type === 'start') {
    if (state.seasonCompleted) {
      state.confirmReset = true;
      render();
      return;
    }
    if (state.seasonTeamChosen) {
      if (state.round === 1 && !hasConfirmedSeasonSponsors()) {
        openSponsorSelectionModal(true);
        render();
        return;
      }
      prepareWeekendSessionStage(isSprintRound(state.round) ? 'sprint' : 'gp');
      return;
    }
    state.racePhase = 'teamSelect';
    render();
    return;
  }

  if (type === 'dismissWeatherAlert') {
    state.weatherAlert = null;
    render();
    return;
  }

  if (type === 'openTrophyRoom') {
    trophyRoomOpen = true;
    mountTrophyRoomModal();
    return;
  }

  if (type === 'openSponsorModal') {
    openSponsorSelectionModal(false);
    render();
    return;
  }

  if (type === 'openSimGpConfirm') {
    if (!state.seasonTeamChosen || state.seasonCompleted) return;
    state.simGpModalOpen = true;
    render();
    return;
  }

  if (type === 'nextSeasonSame') {
    advanceToNextSeason(false);
    return;
  }

  if (type === 'nextSeasonSwitch') {
    advanceToNextSeason(true);
    return;
  }

  if (type === 'lap') {
    advanceLiveLap();
    return;
  }

  if (type === 'pit') {
    enterPitFromRace();
    return;
  }

  if (type === 'openWeatherRadar') {
    state.weatherRadarOpen = true;
    render();
    return;
  }

  if (type === 'openStrategyModal') {
    state.strategyModalOpen = true;
    render();
    return;
  }

  if (type === 'toggleStrategyMode') {
    const totalLaps = raceTotalLaps();
    if (!state.strategy) {
      state.strategy = {
        configured: false,
        mode: 'auto',
        startTyre: 'M',
        stops: 1,
        pit1Lap: Math.max(2, Math.min(totalLaps - 2, Math.round(totalLaps * 0.44))),
        pit1Tyre: 'H',
        pit2Lap: Math.max(4, Math.min(totalLaps - 1, Math.round(totalLaps * 0.72))),
        pit2Tyre: 'S',
        dismissedTriggerLap: 0
      };
    }
    state.strategy.mode = state.strategy.mode === 'auto' ? 'manual' : 'auto';
    if (state.strategy.mode === 'manual') state.radioCall = null;
    showToast(
      state.strategy.mode === 'auto'
        ? (appSettings.lang === 'en' ? 'Strategy set to AUTO (Engineer BOX calls)' : 'Estrategia en modo AUTO (avisos BOX, BOX)')
        : (appSettings.lang === 'en' ? 'Strategy set to MANUAL control' : 'Estrategia en modo MANUAL')
    );
    render();
    return;
  }

  if (type === 'toggleRacePause') {
    toggleRacePause();
    return;
  }

  if (type === 'toggleRaceSpeed') {
    const nextSpeed = safeNum(state.raceSpeed, 1) === 1 ? 2 : safeNum(state.raceSpeed, 1) === 2 ? 4 : 1;
    setRaceSpeed(nextSpeed);
    return;
  }

  if (type === 'confirmRadioPit') {
    enterPitFromRace(state.radioCall?.recommendedTyre || null);
    return;
  }

  if (type === 'cancelRadioPit') {
    if (state.strategy) state.strategy.dismissedTriggerLap = safeNum(state.raceLap, 0);
    state.radioCall = null;
    render();
    return;
  }

  if (type === 'toggleGapMode') {
    state.raceGapMode = state.raceGapMode === 'interval' ? 'leader' : 'interval';
    render();
    return;
  }

  if (type === 'cycle') {
    state.raceInfo = state.raceInfo === 'positions' ? 'tyres' : state.raceInfo === 'tyres' ? 'laps' : 'positions';
    render();
    return;
  }

  if (type === 'skipTrack') {
    playNextRaceTrack(true);
    return;
  }

  if (type === 'upgrade') {
    const key = button?.dataset.upgrade;
    if (!key || !state.upgradePoints) return showToast('No quedan puntos de desarrollo');
    if (state.carStats[key] >= 100) return showToast('Esta estadística ya está en 100');
    if (!state.carUpgrades || typeof state.carUpgrades !== 'object') {
      state.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
    }
    state.carUpgrades[key] = safeNum(state.carUpgrades[key], 0) + 1;
    state.carStats[key]++;
    state.upgradePoints--;
    saveGame();
    showToast(`${key.toUpperCase()} mejorado · media del coche actualizada`);
    render();
    return;
  }

  if (type === 'staff') {
    const key = button?.dataset.staff;
    const costs = { agent: 4000000, psychologist: 2000000, trainer: 2000000 };
    const cost = costs[key];
    if (!key || !cost) return;
    if (state.staff[key] >= 20) return showToast('Nivel máximo alcanzado (20)');
    if (state.money < cost) return showToast('Dinero insuficiente');
    state.money -= cost;
    state.staff[key]++;
    if (key === 'psychologist') state.moral = Math.min(100, safeNum(state.moral, 80) + 5);
    if (key === 'trainer') {
      Object.keys(state.driverStats).forEach((attr) => {
        state.driverStats[attr] = Math.min(100, safeNum(state.driverStats[attr], 75) + 1);
      });
    }
    saveGame();
    showToast(`${key.toUpperCase()} mejorado · NV ${state.staff[key]}/20`);
    render();
    return;
  }

  if (type === 'driver') {
    const key = button?.dataset.driver;
    if (!key) return;
    if (safeNum(state.xp, 0) < 5) return showToast('No tienes suficiente XP (necesitas 5)');
    if (state.driverStats[key] >= 100) return showToast('Este atributo ya está en 100');
    state.xp -= 5;
    state.driverStats[key]++;
    saveGame();
    showToast(`Atributo de piloto +1 · XP restante: ${state.xp}`);
    render();
    return;
  }

  if (type === 'signTeammate') {
    const driverId = button?.dataset.driverId;
    const fee = Math.max(0, safeNum(button?.dataset.fee, 0));
    const prof = findCatalogDriver(driverId);
    if (!prof || !state.seasonTeamChosen) return;
    if (safeNum(state.money, 0) < fee) {
      return showToast(`Presupuesto insuficiente (necesitas €${(fee / 1000000).toFixed(1)}M)`);
    }
    if (state.pendingTeammateSigning?.fee) {
      state.money = safeNum(state.money, 0) + safeNum(state.pendingTeammateSigning.fee, 0);
    }
    state.money = Math.max(0, safeNum(state.money, 0) - fee);
    state.pendingTeammateSigning = { id: prof.id, name: prof.name, fee };
    saveGame();
    showToast(`✓ ${prof.name} fichado como compañero para ${(state.currentYear || 2026) + 1}`);
    render();
    return;
  }

  if (type === 'cancelTeammateSign') {
    if (state.pendingTeammateSigning) {
      state.money = safeNum(state.money, 0) + safeNum(state.pendingTeammateSigning.fee, 0);
      state.pendingTeammateSigning = null;
      saveGame();
      showToast('Fichaje de compañero cancelado (importe reembolsado)');
      render();
    }
    return;
  }

  if (type === 'openLegendContracts') {
    openContractModal(state.seasonCompleted ? 'endseason' : state.round >= 12 ? 'midseason' : 'midseason');
    return;
  }

  if (type === 'signTeamOffer') {
    const offerTeam = button?.dataset.offerTeam;
    if (!offerTeam || offerTeam === state.selectedTeam) return;
    if (state.difficulty === 'legend') {
      const interest = safeNum(state.teamInterest?.[offerTeam], 0);
      if (interest < 75) {
        return showToast(`Necesitas ≥75% de interés con ${offerTeam} (actual: ${Math.round(interest)}%)`);
      }
      signWithNewTeamLegend(offerTeam);
      return;
    }
    state.pendingTeamTransfer = offerTeam;
    saveGame();
    showToast(`Precontrato firmado con ${offerTeam} para ${(state.currentYear || 2026) + 1}`);
    render();
    return;
  }

  if (type === 'cancelTeamTransfer') {
    state.pendingTeamTransfer = null;
    saveGame();
    showToast('Precontrato de escudería anulado');
    render();
    return;
  }

  if (type === 'askReset') {
    state.confirmReset = true;
    render();
    return;
  }

  if (type === 'cancelReset') {
    state.confirmReset = false;
    render();
    return;
  }

  if (type === 'confirmReset') {
    resetSeason();
    return;
  }
}

function updatePilotPreview() {
  const [iso, cName] = countryEntry(state.playerCountryCode);
  const flagEl = document.querySelector('#pilotPreviewFlag');
  const nameEl = document.querySelector('#pilotPreviewName');
  const countryEl = document.querySelector('#pilotPreviewCountry');
  const codeEl = document.querySelector('#pilotPreviewCode');
  const heroEl = document.querySelector('#teamHeroPilot');

  if (flagEl) flagEl.textContent = isoToFlag(iso);
  if (nameEl) nameEl.textContent = playerFullName();
  if (countryEl) countryEl.textContent = `${cName} (${iso})`;
  if (codeEl) codeEl.textContent = playerDisplayCode();
  if (heroEl) heroEl.textContent = `${isoToFlag(iso)} ${playerFullName()}`;
}

function bindCountryOptionClicks() {
  document.querySelectorAll('[data-country-iso]').forEach((button) => {
    button.onclick = () => {
      const iso = button.dataset.countryIso;
      if (!iso) return;
      state.playerCountryCode = countryEntry(iso)[0];
      document.querySelectorAll('[data-country-iso]').forEach((opt) => {
        opt.classList.toggle('selected', opt.dataset.countryIso === state.playerCountryCode);
      });
      updatePilotPreview();
      saveGame();
      showToast(`Bandera actualizada: ${playerFlag()} ${countryName(state.playerCountryCode)}`);
    };
  });
}

function bindPilotCustomizer() {
  const firstInput = document.querySelector('#pilotFirstName');
  const lastInput = document.querySelector('#pilotLastName');
  const searchInput = document.querySelector('#countrySearch');
  const listEl = document.querySelector('#countryList');
  const countEl = document.querySelector('#countryCount');

  if (firstInput) {
    firstInput.oninput = () => {
      state.playerFirstName = firstInput.value.slice(0, 24);
      updatePilotPreview();
      saveGame();
    };
  }

  if (lastInput) {
    lastInput.oninput = () => {
      state.playerLastName = lastInput.value.slice(0, 24);
      updatePilotPreview();
      saveGame();
    };
  }

  if (searchInput && listEl) {
    searchInput.oninput = () => {
      state.countrySearch = searchInput.value;
      const filtered = filterCountries(state.countrySearch);
      listEl.innerHTML = renderCountryOptionsHtml(state.countrySearch);
      if (countEl) countEl.textContent = `${filtered.length} mostrados`;
      bindCountryOptionClicks();
    };
  }

  bindCountryOptionClicks();
}

function bind() {
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.onclick = () => {
      stopRaceTicker();
      stopPitTimer();
      clearQualiTimers();
      state.racePhase = null;
      state.weatherRadarOpen = false;
      state.strategyModalOpen = false;
      state.radioCall = null;
      state.confirmReset = false;
      state.view = button.dataset.view;
      render();
    };
  });

  document.querySelectorAll('[data-team]').forEach((button) => {
    button.onclick = () => {
      state.teamTab = button.dataset.team;
      render();
    };
  });

  document.querySelectorAll('[data-season]').forEach((button) => {
    button.onclick = () => {
      state.seasonTab = button.dataset.season;
      render();
    };
  });

  document.querySelectorAll('[data-stats]').forEach((button) => {
    button.onclick = () => {
      state.statsTab = button.dataset.stats;
      render();
    };
  });

  document.querySelectorAll('[data-action]').forEach((button) => {
    button.onclick = () => action(button.dataset.action, button);
  });

  document.querySelectorAll('[data-speed]').forEach((button) => {
    button.onclick = () => setRaceSpeed(Number(button.dataset.speed));
  });

  document.querySelectorAll('[data-pace-mode]').forEach((button) => {
    button.onclick = () => {
      const mode = button.dataset.paceMode;
      if (!['conserve', 'neutral', 'attack'].includes(mode)) return;
      state.paceMode = mode;
      const label = mode === 'attack' ? 'ATAQUE (-0.35s / 1.4x goma)' : mode === 'conserve' ? 'CONSERVAR (+0.30s / 0.7x goma)' : 'NEUTRO (equilibrado)';
      showToast(`Modo de ritmo: ${label}`);
      render();
    };
  });

  document.querySelectorAll('[data-team-choice]').forEach((button) => {
    button.onclick = () => {
      state.selectedTeam = button.dataset.teamChoice;
      state.selectedTeammate = null;
      render();
    };
  });

  document.querySelectorAll('[data-teammate-choice]').forEach((button) => {
    button.onclick = () => {
      state.selectedTeammate = button.dataset.teammateChoice;
      render();
    };
  });

  document.querySelectorAll('[data-market-filter]').forEach((button) => {
    button.onclick = () => {
      state.marketFilter = button.dataset.marketFilter || 'eligible';
      render();
    };
  });

  const marketSearchInput = document.querySelector('#marketSearch');
  if (marketSearchInput) {
    marketSearchInput.oninput = () => {
      state.marketSearch = marketSearchInput.value;
      render();
      const restored = document.querySelector('#marketSearch');
      if (restored && typeof restored.focus === 'function') {
        restored.focus();
        const len = restored.value.length;
        if (typeof restored.setSelectionRange === 'function') restored.setSelectionRange(len, len);
      }
    };
  }

  bindCircuitFlagButtons(document);
  bindDriverProfileTriggers(document);
  bindTeamProfileTriggers(document);

  const confirmTeam = document.querySelector('#confirmTeam');
  if (confirmTeam) {
    confirmTeam.onclick = () => {
      if (!state.selectedTeam || !state.selectedTeammate) {
        showToast('Selecciona escudería y compañero antes de confirmar');
        return;
      }
      state.teamName = state.selectedTeam;
      state.seasonTeamChosen = true;
      state.currentStandings = activeGridDrivers()
        .filter((driver) => driver[0] !== state.selectedTeammate)
        .map((driver) => [driver[0], driver[1], '0']);
      state.currentStandings.push(['TU', state.selectedTeam, '0']);
      state.constructorStandings = getActiveTeams().map((t) => [t[0], '0']);
      moveReplacedDriverToFeederPool(state, state.selectedTeammate, state.selectedTeam);
      syncFeederPoolWithGrid(state);
      state.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
      state.carStats = { ...teamCarStatProfile(state.selectedTeam) };
      state.teammateRndProgress = 0;
      state.sponsors = { year: state.currentYear || 2026, confirmed: false, primaryId: null, secondaryIds: [] };
      if (state.pendingNextSeasonEditor) {
        state.pendingNextSeasonEditor = false;
        openNextSeasonEditorFromStaged(state, 'teamSelect');
        return;
      }
      state.racePhase = null;
      state.view = 'home';
      if (!hasConfirmedSeasonSponsors()) {
        openSponsorSelectionModal(false);
      }
      saveGame();
      showToast(`Bienvenido ${playerFullName()} a ${state.selectedTeam}`);
      render();
    };
  }

  const finishGPToHome = () => {
    stopRaceTicker();
    stopPitTimer();
    const cal = getActiveCalendar();
    const finishedRound = state.round;
    const year = state.currentYear || 2026;
    if (state.round >= cal.length) {
      state.seasonCompleted = true;
      state.round = cal.length;
      archiveCurrentSeason();
    } else {
      state.round++;
    }
    state.racePhase = null;
    state.raceResult = null;
    state.view = 'home';

    if (state.difficulty === 'legend') {
      if (finishedRound >= cal.length && state.endSeasonMarketShownYear !== year) {
        state.endSeasonMarketShownYear = year;
        openContractModal('endseason');
        saveGame();
        return;
      }
      const midRound = Math.min(12, Math.ceil(cal.length / 2));
      if (finishedRound === midRound && state.midSeasonMarketShownYear !== year) {
        state.midSeasonMarketShownYear = year;
        openContractModal('midseason');
        saveGame();
        return;
      }
    }

    saveGame();
    render();
  };

  const viewRaceClassification = document.querySelector('#viewRaceClassification');
  if (viewRaceClassification) {
    viewRaceClassification.onclick = () => {
      state.racePhase = 'results';
      render();
    };
  }

  const continueFromPodium = document.querySelector('#continueFromPodium');
  if (continueFromPodium) {
    continueFromPodium.onclick = finishGPToHome;
  }

  const continueResults = document.querySelector('#continueResults');
  if (continueResults) {
    continueResults.onclick = finishGPToHome;
  }

  const continueSprintToGp = document.querySelector('#continueSprintToGp');
  if (continueSprintToGp) {
    continueSprintToGp.onclick = () => {
      prepareWeekendSessionStage('gp');
    };
  }

  bindPilotCustomizer();
  if (state.racePhase === 'quali') setupQuali();
  if (state.racePhase === 'grid') setupGrid();
  if (state.racePhase === 'pit') bindPit();
  if (state.racePhase === 'race') updateTrackRadar();
}

/* ---------- Start Screen, 3 Save Slots, New Career, Settings & Tutorial ---------- */

function renderStartMenu() {
  const anySave = hasAnySave();
  return `<div class="content menu-shell">
    <div class="menu-hero panel next-race" data-round="26">
      <div class="eyebrow">${t('menuTagline')}</div>
      <h1 class="menu-title">${t('menuHeroTitle')}</h1>
      <p class="menu-subtitle">${t('menuSubtitle')}</p>
      <div class="menu-actions">
        <button type="button" class="menu-btn menu-btn-primary ${anySave ? '' : 'is-disabled'}" id="menuContinueBtn" ${anySave ? '' : 'disabled'}>
          <span>▶ ${t('continueGame')}</span>
          ${anySave ? '<small>3 SLOTS</small>' : `<small>${t('noSaves')}</small>`}
        </button>
        <button type="button" class="menu-btn menu-btn-secondary" id="menuNewGameBtn">
          <span>＋ ${t('newGame')}</span>
          <small>${appSettings.lang === 'en' ? 'CAREER MODE' : 'MODO CARRERA'}</small>
        </button>
        <button type="button" class="menu-btn menu-btn-ghost" id="menuSettingsBtn">
          <span>⚙ ${t('settings')}</span>
          <small>${appSettings.darkMode ? 'DARK' : 'LIGHT'} · ${appSettings.lang.toUpperCase()}</small>
        </button>
      </div>
    </div>
  </div>`;
}

function renderSaveSlotSelector() {
  const slots = getSaveSlots();
  return `<div class="content menu-shell">
    <div class="menu-subhead">
      <button type="button" class="ghost-btn" id="backFromContinue">← ${t('backToMenu')}</button>
      <h1 class="page-title" style="margin:0;font-size:34px">${t('selectSlot')}</h1>
    </div>
    <div class="save-slots-grid">
      ${slots.map((slot, idx) => {
        if (!slot || !slot.meta) {
          return `<article class="save-slot-card empty">
            <div class="save-slot-head">
              <strong>${t('slotLabel')} ${idx + 1}</strong>
              <span class="slot-empty-pill">${t('emptyTag')}</span>
            </div>
            <p class="muted" style="margin:6px 0 14px">${t('emptySlot')}</p>
            <button type="button" class="ghost-btn" data-new-in-slot="${idx}">＋ ${t('newGame')}</button>
          </article>`;
        }
        const m = slot.meta;
        const fullName = [m.firstName, m.lastName].filter(Boolean).join(' ') || 'Piloto GP';
        const cFlag = isoToFlag(m.country);
        const cName = countryName(m.country);
        const slotTeamName = migrateLegacyTeamName(m.teamName || '');
        const diffId = DIFFICULTY_CONFIG[m.difficulty] ? m.difficulty : 'hard';
        const isConfirming = confirmDeleteSlotIndex === idx;
        return `<article class="save-slot-card occupied">
          <div class="save-slot-head">
            <strong>${t('slotLabel')} ${idx + 1}</strong>
            <span class="diff-badge diff-${diffId}">${t(`diff_${diffId}`)}</span>
          </div>
          <div class="save-slot-driver">
            <span class="flag-emoji" style="font-size:24px">${cFlag}</span>
            <div>
              <strong>${escapeHtml(fullName)}</strong>
              <small>${escapeHtml(cName)} · ${teamFlag(slotTeamName)} ${escapeHtml(slotTeamName)}</small>
            </div>
          </div>
          <div class="save-slot-meta">
            <span>P${safeNum(m.position, 22)} ${t('champPos')} · ${safeNum(m.points, 0)} ${t('pts')}</span>
            <small>${t('season')} ${safeNum(m.seasonYear, 2026)}, ${t('round')} ${safeNum(m.round, 1)}/${safeNum(m.totalRaces, 23)}</small>
          </div>
          <div class="save-slot-actions">
            <button type="button" class="primary-btn" data-load-slot="${idx}">${t('loadSlot')}</button>
            ${isConfirming
              ? `<div class="slot-confirm-row">
                  <button type="button" class="danger-btn solid" data-confirm-delete-slot="${idx}">${t('confirmYes')}</button>
                  <button type="button" class="ghost-btn" data-cancel-delete-slot="${idx}">${t('cancel')}</button>
                </div>`
              : `<button type="button" class="danger-btn" data-ask-delete-slot="${idx}">${t('deleteSlot')}</button>`
            }
          </div>
        </article>`;
      }).join('')}
    </div>
  </div>`;
}

function renderNewCountryListHtml(query = '') {
  const filtered = filterCountries(query);
  const selectedIso = countryEntry(newGameDraft.countryCode)[0];
  if (!filtered.length) {
    return `<div class="country-empty">${appSettings.lang === 'en' ? 'No matching countries' : 'Sin países encontrados'}</div>`;
  }
  return filtered.map(([iso, name]) => `<button type="button" class="country-option ${iso === selectedIso ? 'selected' : ''}" data-new-country-iso="${iso}">
    <span class="flag-emoji">${isoToFlag(iso)}</span>
    <span>${escapeHtml(name)}</span>
  </button>`).join('');
}

function renderNewGameForm() {
  const slots = getSaveSlots();
  const slotIdx = Number.isInteger(newGameDraft.slotIndex) ? newGameDraft.slotIndex : 0;
  const selectedSlotOccupied = Boolean(slots[slotIdx]);
  const [selectedIso, selectedCountryName] = countryEntry(newGameDraft.countryCode);
  const filteredCountries = filterCountries(newGameDraft.countrySearch);
  const selTeam = newGameDraft.team || teams[0][0];
  const roster = F1_BASE_DRIVERS_2026
    .filter((d) => TEAM_ID_TO_NAME[d.teamId] === selTeam)
    .map((d) => [d.name, selTeam, String(d.ovr)]);
  if (roster.length && !roster.some((d) => d[0] === newGameDraft.teammate)) {
    newGameDraft.teammate = roster[1]?.[0] || roster[0][0];
  }
  const previewName = [newGameDraft.firstName, newGameDraft.lastName].map((s) => String(s || '').trim()).filter(Boolean).join(' ') || 'Piloto GP';

  return `<div class="content menu-shell">
    <div class="menu-subhead">
      <button type="button" class="ghost-btn" id="backFromNewGame">← ${t('backToMenu')}</button>
      <h1 class="page-title" style="margin:0;font-size:34px">${t('newGame')}</h1>
    </div>

    <div class="panel new-game-section">
      <div class="section-head" style="margin-top:0">
        <h2>1. ${t('saveSlotLabel')}</h2>
        ${selectedSlotOccupied ? `<span class="slot-overwrite-warn">⚠ ${t('overwriteWarning')}</span>` : `<span class="muted">${t('slotLabel')} ${slotIdx + 1}</span>`}
      </div>
      <div class="slot-picker-row">
        ${slots.map((s, idx) => `<button type="button" class="slot-pick-chip ${slotIdx === idx ? 'active' : ''}" data-pick-slot="${idx}">
          <strong>${t('slotLabel')} ${idx + 1}</strong>
          <small>${s?.meta ? `${escapeHtml([s.meta.firstName, s.meta.lastName].filter(Boolean).join(' ') || 'GP')} · ${t('occupiedTag')}` : t('emptyTag')}</small>
        </button>`).join('')}
      </div>
    </div>

    <div class="panel new-game-section">
      <div class="section-head" style="margin-top:0">
        <h2>2. ${t('pilotAndTeam')}</h2>
        <span class="muted">${isoToFlag(selectedIso)} ${escapeHtml(previewName)}</span>
      </div>
      <div class="pilot-inputs" style="margin-bottom:12px">
        <div class="pilot-field">
          <label for="newFirstName">${t('driverFirstName')}</label>
          <input class="pilot-input" id="newFirstName" type="text" maxlength="24" placeholder="Carlos" value="${escapeHtml(newGameDraft.firstName)}">
        </div>
        <div class="pilot-field">
          <label for="newLastName">${t('driverLastName')}</label>
          <input class="pilot-input" id="newLastName" type="text" maxlength="24" placeholder="Vega" value="${escapeHtml(newGameDraft.lastName)}">
        </div>
      </div>
      <div class="country-picker">
        <div class="country-picker-head">
          <span>${t('driverCountry')} · ${isoToFlag(selectedIso)} ${escapeHtml(selectedCountryName)}</span>
          <span id="newCountryCount">${filteredCountries.length}</span>
        </div>
        <input class="pilot-input" id="newCountrySearch" type="search" placeholder="ES, MX, JP, España, México..." value="${escapeHtml(newGameDraft.countrySearch)}">
        <div class="country-list" id="newCountryList">
          ${renderNewCountryListHtml(newGameDraft.countrySearch)}
        </div>
      </div>
    </div>

    <div class="panel new-game-section">
      <div class="section-head" style="margin-top:0">
        <h2>3. ${t('startingTeam')}</h2>
        <span class="muted">${teamFlag(selTeam)} ${escapeHtml(selTeam)}</span>
      </div>
      ${newGameDraft.difficulty === 'legend' ? `<div class="legend-info-banner">🏆 <b>MODO LEYENDA:</b> Solo puedes comenzar en los 4 equipos más modestos (Cadillax GP, Aston Marti GP, Willians Racing o Audis Motorsport). Rinde en pista para atraer ofertas de equipos medios y top.</div>` : ''}
      <div class="new-team-grid">
        ${teams.map((tm) => {
          const tName = tm[0];
          const imgSrc = carImage(tName);
          const locked = newGameDraft.difficulty === 'legend' && !isLegendStarterTeam(tName);
          return `<button type="button" class="new-team-card ${selTeam === tName ? 'selected' : ''} ${locked ? 'locked' : ''}" data-new-team="${escapeHtml(tName)}" ${locked ? 'disabled' : ''}>
            ${imgSrc ? `<img class="new-team-car" src="${imgSrc}" alt="${escapeHtml(tName)}" onerror="this.classList.add('img-missing')">` : ''}
            <div class="new-team-info">
              <span>${teamFlag(tName)} ${iconTeam(tm[2])} <strong>${escapeHtml(tName)}</strong></span>
              <small>PACE ${tm[1]}${locked ? ' · 🔒 LEYENDA' : ''}</small>
            </div>
          </button>`;
        }).join('')}
      </div>
      <div class="section-head" style="margin:14px 0 8px">
        <h2 style="font-size:17px">${t('teammateReplace')}</h2>
      </div>
      <div class="teammate-choice" style="margin:0">
        ${roster.map((drv) => `<button type="button" class="slot-pick-chip ${newGameDraft.teammate === drv[0] ? 'active' : ''}" data-new-teammate="${escapeHtml(drv[0])}">
          <strong>${driverFlag(drv[0])} ${escapeHtml(drv[0])}</strong>
          <small>OVR ${drv[2]}</small>
        </button>`).join('')}
      </div>
    </div>

    <div class="panel new-game-section">
      <div class="section-head" style="margin-top:0">
        <h2>4. ${t('difficulty')}</h2>
        <span class="diff-badge diff-${newGameDraft.difficulty}">${t(`diff_${newGameDraft.difficulty}`)}</span>
      </div>
      <div class="difficulty-grid">
        ${['easy', 'medium', 'hard', 'legend'].map((dId) => `<button type="button" class="difficulty-card diff-opt-${dId} ${newGameDraft.difficulty === dId ? 'selected' : ''}" data-new-diff="${dId}">
          <div class="difficulty-card-head">
            <span class="diff-badge diff-${dId}">${t(`diff_${dId}`)}</span>
          </div>
          <p>${t(`diff_${dId}_desc`)}</p>
        </button>`).join('')}
      </div>
    </div>

    <div class="action-row" style="margin-top:16px;flex-wrap:wrap">
      <button type="button" class="ghost-btn" id="openPreSeasonEditorBtn" style="flex:1 1 220px;min-height:52px;font-size:13px">⚙️ ${t('customizePreSeasonBtn')}</button>
      <button type="button" class="primary-btn" id="confirmNewCareer" style="flex:1 1 220px;min-height:52px;font-size:15px">${t('startCareer')} →</button>
    </div>
  </div>`;
}

function buildPreSeasonCalendarRows(seedCalendarRows = null) {
  const masterCatalog = getUnifiedCircuitCatalog();
  if (!Array.isArray(seedCalendarRows) || !seedCalendarRows.length) {
    // Por defecto: los 24 circuitos base ACTIVOS (R1..R24) en su orden oficial + todos los extra/clásicos/custom en OFF debajo
    const baseActive = masterCatalog
      .filter((c) => c.isBase2026)
      .map((c) => ({ ...c, hasSprint: Boolean(c.hasSprint ?? DEFAULT_2026_SPRINT_IDS.has(c.id)), enabled: true }));
    const extraOff = masterCatalog
      .filter((c) => !c.isBase2026)
      .map((c) => ({ ...c, hasSprint: Boolean(c.hasSprint), enabled: false }));
    return [...baseActive, ...extraOff];
  }

  const byId = new Map(masterCatalog.map((c) => [c.id, c]));
  const result = [];
  const seenIds = new Set();

  seedCalendarRows.forEach((raw, idx) => {
    const id = Array.isArray(raw) ? raw[6] : raw?.id;
    const known = (id && byId.get(id)) || normalizeMasterCircuitEntry(raw, idx, 'custom');
    if (!known || seenIds.has(known.id)) return;
    seenIds.add(known.id);
    const hasSprint = Array.isArray(raw)
      ? (typeof raw[10] === 'boolean' ? raw[10] : Boolean(known.hasSprint ?? DEFAULT_2026_SPRINT_IDS.has(known.id)))
      : (typeof raw?.hasSprint === 'boolean' ? raw.hasSprint : Boolean(known.hasSprint ?? DEFAULT_2026_SPRINT_IDS.has(known.id)));
    result.push({
      ...known,
      laps: safeNum(Array.isArray(raw) ? raw[3] : raw?.laps, known.laps),
      rain: Number.isFinite(Number(Array.isArray(raw) ? raw[4] : raw?.rain))
        ? Number(Array.isArray(raw) ? raw[4] : raw?.rain)
        : known.rain,
      temp: safeNum(Array.isArray(raw) ? raw[5] : raw?.temp, known.temp),
      baseLapTime: safeNum(Array.isArray(raw) ? raw[8] : raw?.baseLapTime, known.baseLapTime),
      hasSprint,
      enabled: true
    });
  });

  masterCatalog.forEach((base) => {
    if (!seenIds.has(base.id)) {
      seenIds.add(base.id);
      result.push({
        ...base,
        hasSprint: Boolean(base.hasSprint),
        enabled: false
      });
    }
  });

  return result;
}

function getDraftCalendar(draft = preSeasonDraft) {
  if (!draft) return [];
  if (Array.isArray(draft.draftCalendar)) return draft.draftCalendar;
  if (Array.isArray(draft.calendar)) {
    draft.draftCalendar = draft.calendar;
    return draft.draftCalendar;
  }
  return [];
}

function buildDraftFeederPoolFromCareer(draftTeams, sourcePool = null, customMap = null) {
  const map = customMap || loadDriverCustomizations();
  const basePool = Array.isArray(sourcePool) && sourcePool.length
    ? mergeSavedFeederPool(sourcePool)
    : cloneInitialFeederPool();

  const seatedAiIds = new Set();
  const seatedAiNames = new Set();
  const replacedSeatCandidates = [];

  (draftTeams || []).forEach((tm) => {
    (tm.drivers || []).forEach((drv) => {
      if (!drv) return;
      if (drv.isPlayerSeat) {
        if (drv.replacedSeatId || drv.replacedSeatName) {
          replacedSeatCandidates.push({
            id: drv.replacedSeatId,
            name: drv.replacedSeatName,
            teamId: tm.id
          });
        }
      } else {
        if (drv.id) seatedAiIds.add(drv.id);
        if (drv.name) seatedAiNames.add(drv.name);
      }
    });
  });

  const pool = [];
  const seen = new Set();

  basePool.forEach((item) => {
    if (!item || !item.id || seen.has(item.id)) return;
    if (seatedAiIds.has(item.id) || seatedAiNames.has(item.name)) return;
    seen.add(item.id);
    pool.push(applyDriverCustomizationToObj({ ...item }, map));
  });

  // Ensure any real F1 driver displaced from a seat (including the seat taken by TÚ) is available in Otros Pilotos
  replacedSeatCandidates.forEach((rep) => {
    const rawBase = F1_BASE_DRIVERS_2026.find((b) => b.id === rep.id || b.name === rep.name)
      || FEEDER_AND_RESERVE_DRIVERS.find((b) => b.id === rep.id || b.name === rep.name);
    if (!rawBase) return;
    if (seatedAiIds.has(rawBase.id) || seatedAiNames.has(rawBase.name) || seen.has(rawBase.id)) return;
    seen.add(rawBase.id);
    pool.push(applyDriverCustomizationToObj({
      ...rawBase,
      category: rawBase.category && !['F1', 'F1_FREE_AGENT'].includes(rawBase.category) && isDriverF1Debutant(rawBase.id)
        ? rawBase.category
        : 'F1_FREE_AGENT',
      academy: rawBase.academy || rep.teamId || null,
      debutWindow: Array.isArray(rawBase.debutWindow) ? [...rawBase.debutWindow] : [2027, 2031],
      debutPriority: safeNum(rawBase.debutPriority, 60)
    }, map));
  });

  return pool;
}

function buildPreSeasonTeamsFromCareer(careerState) {
  const customMap = loadDriverCustomizations();
  const activeTeamsList = (Array.isArray(careerState.customTeams) && careerState.customTeams.length === 11)
    ? careerState.customTeams
    : cloneDefaultCustomTeams();
  const grid = (Array.isArray(careerState.activeGrid) && careerState.activeGrid.length
    ? careerState.activeGrid
    : cloneInitialActiveGrid()).map((d) => applyDriverCustomizationToObj(d, customMap));
  const ratings = careerState.teamRatings || {};
  const playerTeamName = careerState.selectedTeam || activeTeamsList[0].name;
  const playerFull = [careerState.playerFirstName, careerState.playerLastName]
    .map((s) => String(s || '').trim())
    .filter(Boolean)
    .join(' ') || 'Alex Vega';
  const ds = careerState.driverStats || createDefaultPlayerStats();
  const playerOvr = Math.max(60, Math.min(99, Math.round(
    (safeNum(ds.pace, 75) + safeNum(ds.overtake, 75) + safeNum(ds.defend, 75) +
      safeNum(ds.consistency, 75) + safeNum(ds.tyreMgmt, 75) + safeNum(ds.wetSkill, 75)) / 6
  )));
  const activeMateObj = getActivePlayerTeammate(playerTeamName, careerState);

  return {
    playerOvr,
    teams: activeTeamsList.map((tm) => {
      const rEntry = ratings[tm.name] || ratings[tm.baseName] || null;
      const pace = Math.max(55, Math.min(99, Math.round(safeNum(rEntry?.pace, tm.pace))));
      const isUserTeam = tm.name === playerTeamName;
      const pair = grid.filter((d) => d.team === tm.name || d.teamId === tm.id);
      let seatIdxForPlayer = -1;
      if (isUserTeam && pair.length) {
        if (activeMateObj) {
          const idxByMate = pair.findIndex((d) => d.id !== activeMateObj.id && d.name !== activeMateObj.name);
          if (idxByMate >= 0) seatIdxForPlayer = idxByMate;
        }
        if (seatIdxForPlayer < 0 && careerState.selectedTeammate) {
          const idxByRep = pair.findIndex((d) => d.name === careerState.selectedTeammate);
          if (idxByRep >= 0) seatIdxForPlayer = idxByRep;
        }
        if (seatIdxForPlayer < 0) seatIdxForPlayer = Math.min(1, pair.length - 1);
      }

      return {
        id: tm.id,
        baseName: tm.baseName || resolveBaseTeamName(tm.name),
        originalName: tm.name,
        name: tm.name,
        pace,
        originalPace: pace,
        color: tm.color || 'red',
        isUserTeam,
        drivers: pair.slice(0, 2).map((d, idx) => {
          const isSeat = isUserTeam && idx === seatIdxForPlayer;
          return {
            id: isSeat ? 'TU' : d.id,
            baseName: isSeat ? 'TU' : d.name,
            replacedSeatId: isSeat ? d.id : '',
            replacedSeatName: isSeat ? d.name : '',
            name: isSeat ? playerFull : d.name,
            nat: d.nat,
            age2026: d.age2026,
            category: d.category || 'F1',
            originCategory: d.originCategory || d.category || 'F1',
            ovr: isSeat ? playerOvr : Math.max(60, Math.min(99, Math.round(safeNum(d.ovr, 80)))),
            originalOvr: isSeat ? playerOvr : Math.max(60, Math.min(99, Math.round(safeNum(d.ovr, 80)))),
            pot: d.pot,
            pace: isSeat ? playerOvr : d.pace,
            racecraft: isSeat ? playerOvr : d.racecraft,
            consistency: isSeat ? playerOvr : d.consistency,
            salary: d.salary,
            isPlayerSeat: isSeat
          };
        })
      };
    })
  };
}

function scrollPreSeasonEditorToTop() {
  const applyScroll = () => {
    try { window.scrollTo(0, 0); } catch (_) {}
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    const shell = document.querySelector('.app-shell');
    if (shell) shell.scrollTop = 0;
    const preEditor = document.querySelector('.pre-editor-shell');
    if (preEditor) preEditor.scrollTop = 0;
    const calWrap = document.querySelector('#preEditorCalWrap');
    if (calWrap) calWrap.scrollTop = 0;
  };
  applyScroll();
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(applyScroll);
  }
}

function openNextSeasonEditorFromStaged(stagedState, returnTarget = 'home') {
  const customMap = loadDriverCustomizations();
  const { teams: draftTeams, playerOvr } = buildPreSeasonTeamsFromCareer(stagedState);
  const draftCalendar = buildPreSeasonCalendarRows(stagedState.calendar);
  const draftFeederPool = buildDraftFeederPoolFromCareer(draftTeams, stagedState.feederPool, customMap);
  const nextYear = safeNum(stagedState.currentYear, 2027);
  const initialSnapshot = {
    playerOvr,
    teams: JSON.parse(JSON.stringify(draftTeams)),
    feederPool: JSON.parse(JSON.stringify(draftFeederPool)),
    draftCalendar: JSON.parse(JSON.stringify(draftCalendar))
  };

  preEditorSwapState = null;
  preEditorConfirmModalOpen = false;
  preSeasonDraft = {
    mode: 'nextSeason',
    returnTarget,
    nextYear,
    stagedState,
    initialSnapshot,
    activeTab: 'teams',
    customized: false,
    calendarEdited: false,
    playerOvr,
    playerCountryCode: stagedState.playerCountryCode || stagedState.country || 'ES',
    teams: draftTeams,
    feederPool: draftFeederPool,
    draftCalendar,
    calendar: draftCalendar
  };
  appScreen = 'preSeasonEditor';
  render();
  scrollPreSeasonEditorToTop();
}

function initPreSeasonDraft(forceReset = false) {
  if (preSeasonDraft && preSeasonDraft.mode === 'nextSeason' && !forceReset) {
    return preSeasonDraft;
  }

  if (!preSeasonDraft || forceReset) {
    if (preSeasonDraft && preSeasonDraft.mode === 'nextSeason' && forceReset && preSeasonDraft.initialSnapshot) {
      const snap = JSON.parse(JSON.stringify(preSeasonDraft.initialSnapshot));
      preSeasonDraft.playerOvr = snap.playerOvr;
      preSeasonDraft.teams = snap.teams;
      preSeasonDraft.feederPool = snap.feederPool || [];
      preSeasonDraft.draftCalendar = snap.draftCalendar;
      preSeasonDraft.calendar = snap.draftCalendar;
      preSeasonDraft.customized = false;
      preSeasonDraft.calendarEdited = false;
      preEditorSwapState = null;
      preEditorConfirmModalOpen = false;
      return preSeasonDraft;
    }

    if (forceReset) {
      clearDriverCustomizations();
    }

    const customMap = loadDriverCustomizations();
    const selTeamBase = resolveBaseTeamName(newGameDraft.team || teams[0][0]);
    const teamRosterBase = F1_BASE_DRIVERS_2026.filter((d) => TEAM_ID_TO_NAME[d.teamId] === selTeamBase);
    const chosenMateBase = (newGameDraft.teammate && teamRosterBase.some((d) => d.name === newGameDraft.teammate))
      ? newGameDraft.teammate
      : (teamRosterBase[1]?.name || teamRosterBase[0]?.name || '');
    const playerPreview = [newGameDraft.firstName, newGameDraft.lastName].map((s) => String(s || '').trim()).filter(Boolean).join(' ') || 'Alex Vega';
    const draftCal = buildPreSeasonCalendarRows();

    const builtTeams = teams.map(([name, pace, color]) => {
      const teamId = NAME_TO_TEAM_ID[name];
      const pair = F1_BASE_DRIVERS_2026.filter((d) => d.teamId === teamId);
      return {
        id: teamId,
        baseName: name,
        originalName: name,
        name,
        pace: Number(pace),
        originalPace: Number(pace),
        color,
        isUserTeam: name === selTeamBase,
        drivers: pair.map((rawDrv) => {
          const d = applyDriverCustomizationToObj(rawDrv, customMap);
          const isSeat = name === selTeamBase && rawDrv.name === chosenMateBase;
          return {
            id: isSeat ? 'TU' : d.id,
            baseName: isSeat ? 'TU' : d.name,
            replacedSeatId: isSeat ? d.id : '',
            replacedSeatName: isSeat ? rawDrv.name : '',
            name: isSeat ? playerPreview : d.name,
            nat: d.nat,
            age2026: d.age2026,
            category: d.category,
            originCategory: d.category || 'F1',
            ovr: isSeat ? 75 : d.ovr,
            originalOvr: isSeat ? 75 : d.ovr,
            pot: d.pot,
            pace: isSeat ? 75 : d.pace,
            racecraft: isSeat ? 75 : d.racecraft,
            consistency: isSeat ? 75 : d.consistency,
            salary: d.salary,
            isPlayerSeat: isSeat
          };
        })
      };
    });

    preEditorSwapState = null;
    preEditorConfirmModalOpen = false;
    preSeasonDraft = {
      mode: 'newCareer',
      returnTarget: 'newGame',
      nextYear: 2026,
      syncedNewGameKey: `${selTeamBase}::${chosenMateBase}`,
      activeTab: preSeasonDraft?.activeTab === 'calendar' && !forceReset ? 'calendar' : 'teams',
      customized: false,
      calendarEdited: false,
      playerOvr: 75,
      playerCountryCode: newGameDraft.countryCode || 'ES',
      teams: builtTeams,
      feederPool: buildDraftFeederPoolFromCareer(builtTeams, null, customMap),
      draftCalendar: draftCal,
      calendar: draftCal
    };
    return preSeasonDraft;
  }

  // Only sync newGameDraft form changes when the user actually changed team/teammate on the New Game form,
  // never clobbering swaps done inside the Pre-Season Editor.
  const selTeamBase = resolveBaseTeamName(newGameDraft.team || teams[0][0]);
  const teamRosterBase = F1_BASE_DRIVERS_2026.filter((d) => TEAM_ID_TO_NAME[d.teamId] === selTeamBase);
  const chosenMateBase = (newGameDraft.teammate && teamRosterBase.some((d) => d.name === newGameDraft.teammate))
    ? newGameDraft.teammate
    : (teamRosterBase[1]?.name || teamRosterBase[0]?.name || '');
  const currentKey = `${selTeamBase}::${chosenMateBase}`;
  const playerPreview = [newGameDraft.firstName, newGameDraft.lastName].map((s) => String(s || '').trim()).filter(Boolean).join(' ') || 'Alex Vega';
  preSeasonDraft.playerCountryCode = newGameDraft.countryCode || preSeasonDraft.playerCountryCode || 'ES';

  if (preSeasonDraft.syncedNewGameKey !== currentKey) {
    preSeasonDraft.syncedNewGameKey = currentKey;
    const customMap = loadDriverCustomizations();
    preSeasonDraft.teams.forEach((tm) => {
      tm.isUserTeam = tm.baseName === selTeamBase;
      tm.drivers.forEach((drv) => {
        const matchBaseName = drv.isPlayerSeat ? drv.replacedSeatName : drv.baseName;
        const shouldBePlayer = tm.baseName === selTeamBase && matchBaseName === chosenMateBase;
        if (shouldBePlayer && !drv.isPlayerSeat) {
          drv.isPlayerSeat = true;
          drv.replacedSeatId = drv.id;
          drv.replacedSeatName = drv.baseName;
          drv.id = 'TU';
          drv.baseName = 'TU';
          drv.name = playerPreview;
          drv.ovr = preSeasonDraft.playerOvr || 75;
        } else if (!shouldBePlayer && drv.isPlayerSeat) {
          const origRaw = F1_BASE_DRIVERS_2026.find((b) => b.id === drv.replacedSeatId || b.name === drv.replacedSeatName);
          const orig = origRaw ? applyDriverCustomizationToObj(origRaw, customMap) : null;
          drv.isPlayerSeat = false;
          drv.id = orig ? orig.id : (drv.replacedSeatId || slugifyDriverId(drv.replacedSeatName));
          drv.baseName = orig ? orig.name : drv.replacedSeatName;
          drv.name = orig ? orig.name : drv.replacedSeatName;
          drv.ovr = orig ? orig.ovr : 80;
          drv.replacedSeatId = '';
          drv.replacedSeatName = '';
        } else if (shouldBePlayer) {
          drv.name = playerPreview;
          drv.ovr = preSeasonDraft.playerOvr || drv.ovr || 75;
        }
      });
    });
    preSeasonDraft.feederPool = buildDraftFeederPoolFromCareer(preSeasonDraft.teams, preSeasonDraft.feederPool, customMap);
  }

  return preSeasonDraft;
}

function renderPreSeasonCalendarSection(draft) {
  const calRows = getDraftCalendar(draft);
  const selectedCount = calRows.filter((c) => c.enabled).length;
  const sprintCount = calRows.filter((c) => c.enabled && c.hasSprint).length;
  const totalCount = calRows.length;
  const isEn = appSettings.lang === 'en';
  const atMinLimit = selectedCount <= 17;
  const atMaxLimit = selectedCount >= 24;
  let activeRoundCounter = 0;

  return `<div class="pre-editor-cal-banner">
    <strong id="preEditorCalCount">${isEn ? `Selected races: ${selectedCount} / 24 (Min. 17) · ⚡ ${sprintCount} Sprint` : `Carreras seleccionadas: ${selectedCount} / 24 (Mín. 17) · ⚡ ${sprintCount} Sprint`}</strong>
    <span class="muted">${isEn ? `${totalCount} circuits in catalog · ↑ ↓ reorder · Toggle ⚡ SPRINT per GP` : `${totalCount} circuitos disponibles · ↑ ↓ ordenar · Activa ⚡ SPRINT libremente`}</span>
  </div>
  <div class="pre-editor-cal-list">
    ${calRows.map((item, idx) => {
      const roundNum = item.enabled ? ++activeRoundCounter : 0;
      const roundLabel = roundNum ? `R${String(roundNum).padStart(2, '0')}` : 'OFF';
      const limitClass = (item.enabled && atMinLimit) || (!item.enabled && atMaxLimit) ? 'is-limit' : '';
      const toggleLabel = item.enabled ? (isEn ? '✓ ACTIVE' : '✓ ACTIVO') : 'OFF';
      const sprintOn = Boolean(item.hasSprint);
      return `<div class="pre-editor-cal-item ${item.enabled ? '' : 'disabled'}" data-pe-cal-id="${escapeHtml(item.id)}">
        <div class="pre-editor-cal-left">
          <span class="pre-editor-round-badge">${roundLabel}</span>
          <button type="button" class="circuit-flag-btn flag-emoji" data-preview-circuit-id="${escapeHtml(item.id)}" data-preview-round="${roundNum || ''}" title="${escapeHtml(item.country)}" aria-label="${escapeHtml(item.country)} — ${escapeHtml(item.circuit)}">${item.flag || flagFor(item.country, item.id)}</button>
          <div class="pre-editor-cal-meta">
            <strong>${escapeHtml(item.country)}</strong>
            <small>${escapeHtml(item.circuit)} · ${item.laps} ${t('lapsWord')}</small>
          </div>
        </div>
        <div class="pre-editor-cal-controls">
          <button type="button" role="switch" aria-checked="${sprintOn ? 'true' : 'false'}" class="pre-editor-sprint-btn ${sprintOn ? 'active' : ''}" data-pe-cal-sprint="${idx}" aria-label="${escapeHtml(item.country)} Sprint">⚡ SPRINT ${sprintOn ? 'ON' : 'OFF'}</button>
          <button type="button" class="pre-editor-order-btn" data-pe-cal-move="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="${isEn ? 'Move up' : 'Subir'}">↑</button>
          <button type="button" class="pre-editor-order-btn" data-pe-cal-move="${idx}" data-dir="1" ${idx === calRows.length - 1 ? 'disabled' : ''} aria-label="${isEn ? 'Move down' : 'Bajar'}">↓</button>
          <button type="button" role="switch" aria-checked="${item.enabled ? 'true' : 'false'}" class="pre-editor-toggle-btn ${item.enabled ? 'active' : ''} ${limitClass}" data-pe-cal-toggle="${idx}" aria-label="${escapeHtml(item.country)}">${toggleLabel}</button>
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function validatePreSeasonDraft(draft = preSeasonDraft) {
  const isEn = appSettings.lang === 'en';
  if (!draft || !Array.isArray(draft.teams) || draft.teams.length !== 11) {
    return { valid: false, error: isEn ? 'All 11 teams must be configured.' : 'Debe haber exactamente 11 escuderías configuradas.' };
  }
  const calRows = getDraftCalendar(draft);
  const enabledCal = calRows.filter((c) => c.enabled);
  if (enabledCal.length < 17 || enabledCal.length > 24) {
    return { valid: false, error: isEn ? 'Select between 17 and 24 races.' : 'Debes seleccionar entre 17 y 24 Grandes Premios.' };
  }

  let playerSeatCount = 0;
  let playerTeam = null;
  let playerSeatTeamIdx = -1;
  const seenAiIds = new Set();

  for (let tIdx = 0; tIdx < draft.teams.length; tIdx += 1) {
    const tm = draft.teams[tIdx];
    if (!tm || !Array.isArray(tm.drivers) || tm.drivers.length !== 2) {
      return { valid: false, error: isEn ? 'Every team must have 2 assigned drivers.' : 'Cada una de las 11 escuderías debe tener 2 pilotos asignados.' };
    }
    if (!String(tm.name || '').trim()) {
      return { valid: false, error: isEn ? 'Team names cannot be empty.' : 'Ninguna escudería puede tener el nombre vacío.' };
    }
    for (let dIdx = 0; dIdx < tm.drivers.length; dIdx += 1) {
      const drv = tm.drivers[dIdx];
      if (!drv || !String(drv.name || '').trim()) {
        return { valid: false, error: isEn ? 'Driver names cannot be empty.' : 'Todos los pilotos deben tener un nombre válido.' };
      }
      if (drv.isPlayerSeat) {
        playerSeatCount += 1;
        playerTeam = tm;
        playerSeatTeamIdx = tIdx;
      } else {
        if (!drv.id || seenAiIds.has(drv.id)) {
          return { valid: false, error: isEn ? `Duplicate driver found: ${drv.name}` : `Piloto duplicado en parrilla: ${drv.name}` };
        }
        seenAiIds.add(drv.id);
      }
    }
  }

  if (playerSeatCount !== 1 || !playerTeam) {
    return { valid: false, error: isEn ? 'Your driver (YOU) must occupy 1 active seat.' : 'Tu piloto (TÚ) debe ocupar exactamente 1 asiento titular en la parrilla.' };
  }

  const teammate = draft.teams[playerSeatTeamIdx].drivers.find((d) => !d.isPlayerSeat) || null;
  return {
    valid: true,
    year: safeNum(draft.nextYear, 2026),
    raceCount: enabledCal.length,
    playerTeamName: String(playerTeam.name || '').trim() || playerTeam.baseName,
    teammateName: teammate ? String(teammate.name || '').trim() : ''
  };
}

function performPreEditorSwap(targetTeamIdx, targetSeatIdx, sourceType, sourcePayload) {
  const draft = initPreSeasonDraft(false);
  if (!draft) return false;
  const targetTeam = draft.teams?.[targetTeamIdx];
  const targetSeat = targetTeam?.drivers?.[targetSeatIdx];
  if (!targetTeam || !targetSeat) return false;
  const isEn = appSettings.lang === 'en';
  const customMap = loadDriverCustomizations();

  if (sourceType === 'feeder') {
    if (targetSeat.isPlayerSeat) {
      showToast(isEn
        ? 'Your driver (YOU) must stay in an active seat. Swap with another team below.'
        : 'Tu piloto (TÚ) debe mantener un asiento titular. Intercambia con otro equipo.');
      return false;
    }
    const sourceId = sourcePayload?.driverId;
    const poolIdx = (draft.feederPool || []).findIndex((d) => d && d.id === sourceId);
    if (poolIdx < 0) return false;
    const incomingRaw = applyDriverCustomizationToObj(draft.feederPool[poolIdx], customMap);

    // Outgoing AI driver moves cleanly into Otros Pilotos (never deleted)
    const outgoing = applyDriverCustomizationToObj({
      id: targetSeat.id,
      name: String(targetSeat.name || '').trim() || targetSeat.baseName,
      nat: targetSeat.nat,
      age2026: safeNum(targetSeat.age2026, 25),
      category: 'F1_FREE_AGENT',
      academy: targetTeam.id || null,
      ovr: Math.max(60, Math.min(99, Math.round(safeNum(targetSeat.ovr, 78)))),
      pot: Math.max(safeNum(targetSeat.pot, 82), safeNum(targetSeat.ovr, 78)),
      pace: safeNum(targetSeat.pace, targetSeat.ovr),
      racecraft: safeNum(targetSeat.racecraft, targetSeat.ovr),
      consistency: safeNum(targetSeat.consistency, targetSeat.ovr),
      salary: safeNum(targetSeat.salary, 2.0),
      debutWindow: [Math.max(2027, safeNum(draft.nextYear, 2026)), Math.max(2031, safeNum(draft.nextYear, 2026) + 4)],
      debutPriority: safeNum(targetSeat.debutPriority, 60)
    }, customMap);

    // Remove incoming from feederPool and push outgoing
    draft.feederPool.splice(poolIdx, 1);
    if (outgoing.id && outgoing.id !== 'TU' && !draft.feederPool.some((f) => f.id === outgoing.id)) {
      draft.feederPool.push(outgoing);
    }

    targetTeam.drivers[targetSeatIdx] = {
      id: incomingRaw.id,
      baseName: incomingRaw.name,
      replacedSeatId: '',
      replacedSeatName: '',
      name: incomingRaw.name,
      nat: incomingRaw.nat,
      age2026: safeNum(incomingRaw.age2026, 23),
      category: 'F1',
      originCategory: incomingRaw.category || 'F1_FREE_AGENT',
      ovr: Math.max(60, Math.min(99, Math.round(safeNum(incomingRaw.ovr, 75)))),
      originalOvr: Math.max(60, Math.min(99, Math.round(safeNum(incomingRaw.ovr, 75)))),
      pot: Math.max(safeNum(incomingRaw.pot, 84), safeNum(incomingRaw.ovr, 75)),
      pace: safeNum(incomingRaw.pace, incomingRaw.ovr),
      racecraft: safeNum(incomingRaw.racecraft, incomingRaw.ovr),
      consistency: safeNum(incomingRaw.consistency, incomingRaw.ovr),
      salary: safeNum(incomingRaw.salary, 1.5),
      debutPriority: safeNum(incomingRaw.debutPriority, 65),
      isPlayerSeat: false
    };

    draft.customized = true;
    preEditorSwapState = null;
    showToast(isEn
      ? `✓ ${incomingRaw.name} joins ${targetTeam.name}; ${outgoing.name} moved to Other Drivers`
      : `✓ ${incomingRaw.name} entra en ${targetTeam.name}; ${outgoing.name} pasa a Otros Pilotos`);
    render();
    return true;
  }

  if (sourceType === 'grid') {
    const srcTIdx = Number(sourcePayload?.teamIdx);
    const srcDIdx = Number(sourcePayload?.seatIdx);
    const srcTeam = draft.teams?.[srcTIdx];
    const srcSeat = srcTeam?.drivers?.[srcDIdx];
    if (!srcTeam || !srcSeat) return false;
    if (srcTIdx === targetTeamIdx && srcDIdx === targetSeatIdx) {
      preEditorSwapState = null;
      mountPreEditorModal();
      return false;
    }

    draft.teams[targetTeamIdx].drivers[targetSeatIdx] = srcSeat;
    draft.teams[srcTIdx].drivers[srcDIdx] = targetSeat;

    // Recompute team ownership for TÚ protection across all 11 teams
    draft.teams.forEach((tm) => {
      tm.isUserTeam = tm.drivers.some((d) => Boolean(d?.isPlayerSeat));
    });

    draft.customized = true;
    preEditorSwapState = null;
    showToast(isEn
      ? `🔄 Seat swap: ${srcSeat.name} ↔ ${targetSeat.name}`
      : `🔄 Intercambio realizado: ${srcSeat.name} ↔ ${targetSeat.name}`);
    render();
    return true;
  }
  return false;
}

function renderPreEditorSwapModal() {
  if (!preEditorSwapState || !preSeasonDraft) return '';
  const draft = preSeasonDraft;
  const tIdx = Number(preEditorSwapState.teamIdx);
  const dIdx = Number(preEditorSwapState.seatIdx);
  const targetTeam = draft.teams?.[tIdx];
  const targetSeat = targetTeam?.drivers?.[dIdx];
  if (!targetTeam || !targetSeat) return '';

  const isEn = appSettings.lang === 'en';
  const search = normalizeSearch(preEditorSwapState.search || '');
  const filterKey = preEditorSwapState.filter || 'all';
  const customMap = loadDriverCustomizations();

  const matchesSearch = (name, extra = '') => {
    if (!search) return true;
    return normalizeSearch(`${name} ${extra}`).includes(search);
  };

  // Block 1: Otros Pilotos / Nube de Pilotos (all unseated drivers)
  const cloudDrivers = (draft.feederPool || [])
    .map((d) => applyDriverCustomizationToObj(d, customMap))
    .filter((d) => {
      const cat = String(d.category || 'F1_FREE_AGENT').toUpperCase();
      if (filterKey === 'f1' && !['F1_FREE_AGENT', 'F1_RESERVE', 'F1'].includes(cat)) return false;
      if (filterKey === 'feeder' && !['F2', 'F3', 'F4'].includes(cat)) return false;
      if (filterKey === 'world' && !['INDYCAR', 'FE', 'SF', 'WEC'].includes(cat)) return false;
      if (filterKey === 'debut' && !isDriverF1Debutant(d.id)) return false;
      const catInfo = formatDriverCategoryBadge(d.category, isEn);
      return matchesSearch(d.name, `${d.nat || ''} ${catInfo.code} ${catInfo.label}`);
    })
    .sort((a, b) => safeNum(b.ovr, 75) - safeNum(a.ovr, 75) || safeNum(b.pot, 80) - safeNum(a.pot, 80));

  // Block 2: Active drivers on the 11-team F1 grid (excluding the exact current seat)
  const gridDrivers = [];
  draft.teams.forEach((tm, sTIdx) => {
    tm.drivers.forEach((drv, sDIdx) => {
      if (sTIdx === tIdx && sDIdx === dIdx) return;
      if (filterKey === 'debut' && (drv.isPlayerSeat || !isDriverF1Debutant(drv.id))) return;
      if (filterKey === 'feeder' || filterKey === 'world') return;
      if (!matchesSearch(drv.name, `${tm.name} ${drv.nat || ''}`)) return;
      gridDrivers.push({ teamIdx: sTIdx, seatIdx: sDIdx, team: tm, drv });
    });
  });

  const filterChips = [
    ['all', isEn ? 'All' : 'Todos'],
    ['f1', isEn ? 'GP / Reserves' : 'GP / Reservas'],
    ['feeder', 'GP2 / GP3 / GP4'],
    ['world', 'Indy / Elec / Nipp / Endu'],
    ['debut', isEn ? 'Debuts (0 GP)' : 'Debutantes (0 GP)']
  ];

  const playerIso = countryEntry(draft.playerCountryCode || newGameDraft.countryCode)[0];
  const curFlag = targetSeat.isPlayerSeat
    ? isoToFlag(playerIso)
    : (targetSeat.nat ? isoToFlag(IOC_TO_ISO[targetSeat.nat] || targetSeat.nat) : driverFlag(targetSeat.name));

  return `<div class="pre-swap-backdrop" id="preSwapBackdrop" role="dialog" aria-modal="true" aria-label="${isEn ? 'Swap or Move Driver' : 'Cambiar / Mover Piloto'}">
    <div class="pre-swap-card">
      <div class="pre-swap-head">
        <div>
          <span class="pre-swap-kicker">🔄 ${isEn ? 'SWAP / MOVE DRIVER' : 'CAMBIAR / MOVER PILOTO'}</span>
          <h3 class="pre-swap-title">${teamFlag(targetTeam.baseName || targetTeam.name)} ${escapeHtml(targetTeam.name)} · ${isEn ? `Seat ${dIdx + 1}` : `Asiento ${dIdx + 1}`}</h3>
          <div class="pre-swap-sub">${isEn ? 'Current:' : 'Actual:'} ${curFlag} <strong>${escapeHtml(targetSeat.name)}</strong> ${targetSeat.isPlayerSeat ? `<span class="user-badge-pill">${t('youBadge')}</span>` : ''} · OVR ${safeNum(targetSeat.ovr, 75)}</div>
        </div>
        <button type="button" class="dp-close-btn" id="closePreSwapModalX" aria-label="${isEn ? 'Close' : 'Cerrar'}">✕</button>
      </div>

      <div class="pre-swap-controls">
        <input type="search" id="peSwapSearch" class="pre-editor-input" value="${escapeHtml(preEditorSwapState.search || '')}" placeholder="${isEn ? 'Search driver, team or category...' : 'Buscar piloto, escudería o categoría...'}" />
        <div class="pre-swap-chips">
          ${filterChips.map(([key, label]) => `<button type="button" class="market-chip ${filterKey === key ? 'active' : ''}" data-pe-swap-filter="${key}">${escapeHtml(label)}</button>`).join('')}
        </div>
      </div>

      <div class="pre-swap-body">
        <section>
          <div class="pre-swap-section-title">
            <strong>☁️ ${isEn ? 'OTHER DRIVERS / CLOUD POOL' : 'NUBE DE PILOTOS / OTROS PILOTOS'}</strong>
            <span>${cloudDrivers.length}</span>
          </div>
          ${targetSeat.isPlayerSeat ? `<div class="pre-swap-notice">🛡️ ${isEn
            ? 'Your driver (YOU) must always hold an active grid seat. Choose an active driver below to swap teams cleanly.'
            : 'Tu asiento (TÚ) siempre debe permanecer en uno de los 11 equipos de la parrilla. Elige un piloto activo abajo para cambiar de escudería.'}</div>` : ''}
          <div class="pre-swap-list">
            ${cloudDrivers.length ? cloudDrivers.map((d) => {
              const catInfo = formatDriverCategoryBadge(d.category, isEn);
              const isDebut = isDriverF1Debutant(d.id);
              const dFlag = d.nat ? isoToFlag(IOC_TO_ISO[d.nat] || d.nat) : driverFlag(d.name);
              return `<button type="button" class="pre-swap-item" data-pe-pick-feeder="${escapeHtml(d.id)}" ${targetSeat.isPlayerSeat ? 'disabled' : ''}>
                <div class="pre-swap-item-left">
                  <span class="flag-emoji" style="font-size:20px">${dFlag}</span>
                  <div class="pre-swap-item-meta">
                    <div class="pre-swap-item-name">
                      <span>${escapeHtml(d.name)}</span>
                      <span class="driver-cat-pill cat-${catInfo.code.toLowerCase()}">${catInfo.code}</span>
                      ${isDebut ? `<span class="driver-debut-pill">DEBUT</span>` : ''}
                    </div>
                    <div class="pre-swap-item-sub">${escapeHtml(catInfo.label)} · ${driverAgeInYear(d, draft.nextYear || 2026)} ${isEn ? 'yrs' : 'años'}</div>
                  </div>
                </div>
                <div class="pre-swap-ovr"><small>OVR</small>${safeNum(d.ovr, 75)}</div>
              </button>`;
            }).join('') : `<div class="dp-history-empty">${isEn ? 'No cloud drivers match this filter.' : 'No hay pilotos en la nube con este filtro.'}</div>`}
          </div>
        </section>

        <section>
          <div class="pre-swap-section-title">
            <strong>🏎️ ${isEn ? 'ACTIVE GP GRID (TEAM SWAP)' : 'PILOTOS ACTIVOS EN LA PARRILLA (MOVER EQUIPO)'}</strong>
            <span>${gridDrivers.length}</span>
          </div>
          <div class="pre-swap-list">
            ${gridDrivers.length ? gridDrivers.map(({ teamIdx: sTIdx, seatIdx: sDIdx, team, drv }) => {
              const dFlag = drv.isPlayerSeat
                ? isoToFlag(playerIso)
                : (drv.nat ? isoToFlag(IOC_TO_ISO[drv.nat] || drv.nat) : driverFlag(drv.name));
              return `<button type="button" class="pre-swap-item ${drv.isPlayerSeat ? 'is-player-row' : ''}" data-pe-pick-grid="${sTIdx}:${sDIdx}">
                <div class="pre-swap-item-left">
                  <span class="flag-emoji" style="font-size:20px">${dFlag}</span>
                  <div class="pre-swap-item-meta">
                    <div class="pre-swap-item-name">
                      <span>${escapeHtml(drv.name)}</span>
                      ${drv.isPlayerSeat ? `<span class="user-badge-pill">${t('youBadge')}</span>` : ''}
                    </div>
                    <div class="pre-swap-item-sub">${teamFlag(team.baseName || team.name)} ${escapeHtml(team.name)}</div>
                  </div>
                </div>
                <div class="pre-swap-ovr"><small>OVR</small>${safeNum(drv.ovr, 75)}</div>
              </button>`;
            }).join('') : `<div class="dp-history-empty">${isEn ? 'No active grid drivers match this filter.' : 'No hay pilotos activos en parrilla con este filtro.'}</div>`}
          </div>
        </section>
      </div>
    </div>
  </div>`;
}

function renderPreEditorConfirmModal() {
  if (!preEditorConfirmModalOpen || !preSeasonDraft) return '';
  const check = validatePreSeasonDraft(preSeasonDraft);
  if (!check.valid) return '';
  const isEn = appSettings.lang === 'en';
  const msg = isEn
    ? `Save changes and start the ${check.year} Season? This 22-driver grid and ${check.raceCount}-race calendar will be applied.`
    : `¿Guardar cambios y comenzar la Temporada ${check.year}? Se aplicará esta parrilla de 22 pilotos y el calendario de ${check.raceCount} carreras.`;

  return `<div class="pre-confirm-backdrop" id="preConfirmBackdrop" role="dialog" aria-modal="true" aria-label="${isEn ? 'Confirm Season' : 'Confirmar Temporada'}">
    <div class="pre-confirm-card">
      <span class="pre-swap-kicker">🏁 ${isEn ? `SEASON ${check.year} CONFIRMATION` : `CONFIRMACIÓN TEMPORADA ${check.year}`}</span>
      <h3>${isEn ? `READY FOR ${check.year}?` : `¿COMENZAR TEMPORADA ${check.year}?`}</h3>
      <p>${escapeHtml(msg)}</p>
      <div class="pre-confirm-summary">
        <span class="pre-confirm-pill">${teamFlag(check.playerTeamName)} ${escapeHtml(check.playerTeamName)}</span>
        <span class="pre-confirm-pill">🤝 ${escapeHtml(check.teammateName || '-')}</span>
        <span class="pre-confirm-pill">🏎️ 22 ${isEn ? 'drivers' : 'pilotos'}</span>
        <span class="pre-confirm-pill">📅 ${check.raceCount} GPs</span>
      </div>
      <div class="pre-confirm-actions">
        <button type="button" class="ghost-btn" id="cancelPreEditorConfirmBtn">${isEn ? 'Cancel / Keep editing' : 'Cancelar / Seguir editando'}</button>
        <button type="button" class="primary-btn" id="acceptPreEditorConfirmBtn">✅ ${isEn ? 'Save and Start Season' : 'Guardar y Empezar Temporada'}</button>
      </div>
    </div>
  </div>`;
}

function mountPreEditorModal() {
  const root = document.querySelector('#preEditorModalRoot');
  if (!root) return;
  if (appScreen !== 'preSeasonEditor') {
    root.innerHTML = '';
    if (typeof syncNativeBackState === 'function') syncNativeBackState();
    return;
  }
  root.innerHTML = renderPreEditorSwapModal() + renderPreEditorConfirmModal();
  if (typeof syncNativeBackState === 'function') syncNativeBackState();

  const swapBackdrop = document.querySelector('#preSwapBackdrop');
  if (swapBackdrop) {
    swapBackdrop.onclick = (e) => {
      if (e.target === swapBackdrop) {
        preEditorSwapState = null;
        mountPreEditorModal();
      }
    };
  }
  const closeSwapX = document.querySelector('#closePreSwapModalX');
  if (closeSwapX) {
    closeSwapX.onclick = () => {
      preEditorSwapState = null;
      mountPreEditorModal();
    };
  }
  const swapSearchInput = document.querySelector('#peSwapSearch');
  if (swapSearchInput) {
    swapSearchInput.oninput = () => {
      if (!preEditorSwapState) return;
      preEditorSwapState.search = swapSearchInput.value;
      mountPreEditorModal();
      const restored = document.querySelector('#peSwapSearch');
      if (restored && typeof restored.focus === 'function') {
        restored.focus();
        const len = restored.value.length;
        if (typeof restored.setSelectionRange === 'function') restored.setSelectionRange(len, len);
      }
    };
  }
  document.querySelectorAll('[data-pe-swap-filter]').forEach((btn) => {
    btn.onclick = () => {
      if (!preEditorSwapState) return;
      preEditorSwapState.filter = btn.dataset.peSwapFilter || 'all';
      mountPreEditorModal();
    };
  });
  document.querySelectorAll('[data-pe-pick-feeder]').forEach((btn) => {
    btn.onclick = () => {
      if (!preEditorSwapState) return;
      performPreEditorSwap(preEditorSwapState.teamIdx, preEditorSwapState.seatIdx, 'feeder', { driverId: btn.dataset.pePickFeeder });
    };
  });
  document.querySelectorAll('[data-pe-pick-grid]').forEach((btn) => {
    btn.onclick = () => {
      if (!preEditorSwapState) return;
      const [sTIdx, sDIdx] = String(btn.dataset.pePickGrid || '').split(':').map(Number);
      performPreEditorSwap(preEditorSwapState.teamIdx, preEditorSwapState.seatIdx, 'grid', { teamIdx: sTIdx, seatIdx: sDIdx });
    };
  });

  const confirmBackdrop = document.querySelector('#preConfirmBackdrop');
  if (confirmBackdrop) {
    confirmBackdrop.onclick = (e) => {
      if (e.target === confirmBackdrop) {
        preEditorConfirmModalOpen = false;
        mountPreEditorModal();
      }
    };
  }
  const cancelConfirmBtn = document.querySelector('#cancelPreEditorConfirmBtn');
  if (cancelConfirmBtn) {
    cancelConfirmBtn.onclick = () => {
      preEditorConfirmModalOpen = false;
      mountPreEditorModal();
    };
  }
  const acceptConfirmBtn = document.querySelector('#acceptPreEditorConfirmBtn');
  if (acceptConfirmBtn) {
    acceptConfirmBtn.onclick = () => {
      preEditorConfirmModalOpen = false;
      if (preSeasonDraft?.mode === 'nextSeason') {
        commitNextSeasonFromDraft();
      } else {
        startNewCareerFromDraft(true);
      }
    };
  }
}

function renderPreSeasonEditor() {
  const draft = initPreSeasonDraft(false);
  const isNextSeason = draft.mode === 'nextSeason';
  const isEn = appSettings.lang === 'en';
  const playerIso = countryEntry(draft.playerCountryCode || newGameDraft.countryCode)[0];
  const editorTitle = isNextSeason
    ? (isEn ? `SEASON ${draft.nextYear} PREPARATION` : `PREPARACIÓN TEMPORADA ${draft.nextYear}`)
    : (isEn ? 'PRE-SEASON EDITOR 2026' : 'EDITOR PRE-TEMPORADA');
  const confirmBtnLabel = isEn
    ? 'Confirm & Save Changes for this Season'
    : 'Confirmar y Guardar Cambios para esta Temporada';

  const teamsBody = `<div class="pre-editor-teams-list">
    ${draft.teams.map((tm, tIdx) => {
      const isUserTeam = Boolean(tm.isUserTeam);
      const imgSrc = carImage(tm.baseName || tm.name);
      return `<article class="pre-editor-team-card ${isUserTeam ? 'is-player-team' : ''}">
        <div class="pre-editor-team-head">
          ${imgSrc ? `<img class="pre-editor-team-car" src="${imgSrc}" alt="${escapeHtml(tm.name)}" onerror="this.classList.add('img-missing')">` : ''}
          <div class="pre-editor-team-name-wrap">
            <span class="flag-emoji">${teamFlag(tm.baseName || tm.name)}</span>
            ${iconTeam(tm.color)}
            <input type="text" class="pre-editor-input" maxlength="32" data-pe-team-name="${tIdx}" value="${escapeHtml(tm.name)}" aria-label="${escapeHtml(tm.baseName || tm.name)}" />
          </div>
        </div>
        <div class="pre-editor-pace-row">
          <span class="pre-editor-pace-label">${isEn ? 'CAR PACE' : 'RITMO COCHE'}</span>
          <input type="range" class="pre-editor-range" min="55" max="99" step="1" data-pe-team-pace-range="${tIdx}" value="${tm.pace}" />
          <div class="pre-editor-stepper">
            <button type="button" class="pre-editor-step-btn" data-pe-team-pace-step="${tIdx}" data-delta="-1" aria-label="-">−</button>
            <span class="pre-editor-num-pill" id="peTeamPaceVal_${tIdx}">${tm.pace}</span>
            <button type="button" class="pre-editor-step-btn" data-pe-team-pace-step="${tIdx}" data-delta="1" aria-label="+">+</button>
          </div>
        </div>
        <div class="pre-editor-drivers-grid">
          ${tm.drivers.map((drv, dIdx) => {
            const flag = drv.isPlayerSeat
              ? isoToFlag(playerIso)
              : (drv.nat ? isoToFlag(IOC_TO_ISO[drv.nat] || drv.nat) : driverFlag(drv.name || drv.baseName));
            const isDebut = !drv.isPlayerSeat && isDriverF1Debutant(drv.id);
            const originCat = drv.originCategory && drv.originCategory !== 'F1'
              ? formatDriverCategoryBadge(drv.originCategory, isEn)
              : null;
            return `<div class="pre-editor-driver-row ${drv.isPlayerSeat ? 'is-user' : ''}">
              <div class="pre-editor-driver-top">
                <span class="flag-emoji">${flag}</span>
                <input type="text" class="pre-editor-input" maxlength="28" data-pe-drv-name="${tIdx}:${dIdx}" value="${escapeHtml(drv.name)}" aria-label="${escapeHtml(drv.baseName)}" />
                ${drv.isPlayerSeat ? `<span class="user-badge-pill">${t('youBadge')}</span>` : ''}
                ${isDebut ? `<span class="driver-debut-pill">DEBUT</span>` : ''}
                ${!drv.isPlayerSeat && originCat ? `<span class="driver-cat-pill cat-${originCat.code.toLowerCase()}">${originCat.code}</span>` : ''}
              </div>
              <div class="pre-editor-driver-ovr-row">
                <span class="pre-editor-pace-label" style="min-width:44px">OVR</span>
                <input type="range" class="pre-editor-range" min="60" max="99" step="1" data-pe-drv-ovr-range="${tIdx}:${dIdx}" value="${drv.ovr}" />
                <div class="pre-editor-stepper">
                  <button type="button" class="pre-editor-step-btn" data-pe-drv-ovr-step="${tIdx}:${dIdx}" data-delta="-1" aria-label="-">−</button>
                  <span class="pre-editor-num-pill" id="peDrvOvrVal_${tIdx}_${dIdx}">${drv.ovr}</span>
                  <button type="button" class="pre-editor-step-btn" data-pe-drv-ovr-step="${tIdx}:${dIdx}" data-delta="1" aria-label="+">+</button>
                </div>
              </div>
              <button type="button" class="pre-editor-swap-btn" data-pe-swap-seat="${tIdx}:${dIdx}">🔄 ${isEn ? 'Swap / Move Driver' : 'Cambiar / Mover Piloto'}</button>
            </div>`;
          }).join('')}
        </div>
      </article>`;
    }).join('')}
  </div>`;

  const calendarBody = `<div id="preEditorCalWrap">${renderPreSeasonCalendarSection(draft)}</div>`;
  const restoreLabel = isNextSeason
    ? (isEn ? `Restore ${draft.nextYear} Defaults` : `Restaurar valores ${draft.nextYear}`)
    : t('restore2026Defaults');

  return `<div class="content menu-shell pre-editor-shell">
    <div class="pre-editor-sticky-head">
      <div class="menu-subhead">
        <button type="button" class="ghost-btn" id="backFromPreSeasonEditor">← ${isEn ? 'Back' : 'Volver'}</button>
        <h1 class="page-title" style="margin:0;font-size:25px">${editorTitle}</h1>
      </div>

      <div class="pre-editor-tabs">
        <button type="button" class="pre-editor-tab ${draft.activeTab === 'teams' ? 'active' : ''}" data-pe-tab="teams">🏎️ ${isEn ? 'GRID & DRIVERS' : 'PARRILLA Y PILOTOS'}</button>
        <button type="button" class="pre-editor-tab ${draft.activeTab === 'calendar' ? 'active' : ''}" data-pe-tab="calendar">📅 ${isEn ? 'CALENDAR (17-24 RACES)' : 'CALENDARIO (17-24 CARRERAS)'}</button>
      </div>

      <button type="button" class="primary-btn pre-editor-head-confirm" data-pe-open-confirm>✅ ${confirmBtnLabel}</button>
    </div>

    ${draft.activeTab === 'calendar' ? calendarBody : teamsBody}

    <div class="pre-editor-footer">
      <button type="button" class="ghost-btn" id="resetPreSeasonDefaultsBtn">↺ ${restoreLabel}</button>
      <button type="button" class="primary-btn" id="confirmPreSeasonStartBtn" data-pe-open-confirm>✅ ${confirmBtnLabel}</button>
    </div>
  </div>`;
}

function buildActiveGridAndTeammateFromDraft(draft, nextCustomTeams, fallbackGrid = []) {
  const customMap = loadDriverCustomizations();
  const feederSnapshot = Array.isArray(draft.feederPool) ? draft.feederPool : [];
  const lookupCatalog = [
    ...fallbackGrid,
    ...feederSnapshot,
    ...F1_BASE_DRIVERS_2026,
    ...FEEDER_AND_RESERVE_DRIVERS
  ];
  const findBase = (id, name) => lookupCatalog.find((b) => b && b.id === id)
    || lookupCatalog.find((b) => b && b.name === name)
    || {};

  const aiIds = new Set();
  const aiGridEntries = [];
  let playerInfo = null;

  draft.teams.forEach((dt, tIdx) => {
    const teamFinalName = nextCustomTeams[tIdx].name;
    dt.drivers.forEach((drv) => {
      const cleanDrvName = String(drv.name || '').trim() || drv.baseName;
      const cleanOvr = Math.max(60, Math.min(99, Math.round(safeNum(drv.ovr, 80))));
      if (drv.isPlayerSeat) {
        playerInfo = {
          teamId: dt.id,
          teamName: teamFinalName,
          drv,
          cleanName: cleanDrvName,
          cleanOvr
        };
      } else {
        aiIds.add(drv.id);
        setDriverCustomization(drv.id, { name: cleanDrvName, ovr: cleanOvr });
        const updatedCustomMap = loadDriverCustomizations();
        const baseDrv = findBase(drv.id, drv.baseName);
        const ovrDelta = cleanOvr - safeNum(baseDrv.ovr, cleanOvr);
        const adj = (v) => Math.max(55, Math.min(99, Math.round(safeNum(v, cleanOvr) + ovrDelta)));
        aiGridEntries.push(applyDriverCustomizationToObj({
          ...baseDrv,
          id: drv.id,
          nat: drv.nat || baseDrv.nat || 'GBR',
          age2026: safeNum(drv.age2026, baseDrv.age2026 || 24),
          category: 'F1',
          teamId: dt.id,
          team: teamFinalName,
          name: cleanDrvName,
          ovr: cleanOvr,
          pot: Math.max(cleanOvr, safeNum(drv.pot, safeNum(baseDrv.pot, cleanOvr))),
          pace: adj(drv.pace ?? baseDrv.pace ?? cleanOvr),
          racecraft: adj(drv.racecraft ?? baseDrv.racecraft ?? cleanOvr),
          consistency: adj(drv.consistency ?? baseDrv.consistency ?? cleanOvr),
          salary: safeNum(drv.salary, safeNum(baseDrv.salary, 3.0)),
          debutPriority: safeNum(drv.debutPriority, safeNum(baseDrv.debutPriority, 65))
        }, updatedCustomMap));
      }
    });
  });

  // Also persist any name/ovr edits made on feederPool drivers
  const nextFeederPool = feederSnapshot
    .filter((d) => d && d.id && !aiIds.has(d.id))
    .map((d) => applyDriverCustomizationToObj({ ...d }, loadDriverCustomizations()));

  // Pick 1 real unseated driver as the 22nd placeholder slot in activeGrid (never colliding with the 21 AI seats)
  let placeholder = null;
  if (playerInfo?.drv?.replacedSeatId && !aiIds.has(playerInfo.drv.replacedSeatId)) {
    const rawRep = nextFeederPool.find((d) => d.id === playerInfo.drv.replacedSeatId)
      || findBase(playerInfo.drv.replacedSeatId, playerInfo.drv.replacedSeatName);
    if (rawRep && rawRep.id) placeholder = applyDriverCustomizationToObj(rawRep, loadDriverCustomizations());
  }
  if (!placeholder) {
    const poolPick = nextFeederPool.find((d) => !aiIds.has(d.id));
    if (poolPick) placeholder = applyDriverCustomizationToObj(poolPick, loadDriverCustomizations());
  }
  if (!placeholder) {
    const basePick = [...F1_BASE_DRIVERS_2026, ...FEEDER_AND_RESERVE_DRIVERS].find((d) => !aiIds.has(d.id));
    if (basePick) placeholder = applyDriverCustomizationToObj(basePick, loadDriverCustomizations());
  }

  const finalGrid = [...aiGridEntries];
  if (placeholder && playerInfo) {
    finalGrid.push({
      ...placeholder,
      teamId: playerInfo.teamId,
      team: playerInfo.teamName,
      category: 'F1'
    });
  }

  return {
    activeGrid: finalGrid,
    feederPool: nextFeederPool,
    playerInfo,
    selectedTeammateName: placeholder ? placeholder.name : ''
  };
}

function commitNextSeasonFromDraft() {
  if (!preSeasonDraft || preSeasonDraft.mode !== 'nextSeason' || !preSeasonDraft.stagedState) return false;
  const check = validatePreSeasonDraft(preSeasonDraft);
  if (!check.valid) {
    showToast(check.error);
    return false;
  }

  const draft = preSeasonDraft;
  const calRows = getDraftCalendar(draft);
  const enabledCal = calRows.filter((c) => c.enabled);
  const nextState = draft.stagedState;
  const nextYear = safeNum(nextState.currentYear, draft.nextYear || 2027);
  const nextCalendar = enabledCal.map((c, idx) => [
    `GP ${idx + 1}`,
    c.country,
    c.circuit,
    safeNum(c.laps, 57),
    Number.isFinite(Number(c.rain)) ? Number(c.rain) : 0.15,
    safeNum(c.temp, 24),
    c.id,
    Boolean(c.fixed),
    safeNum(c.baseLapTime, 85.0),
    c.svgPath || circuitTracksById[c.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
    Boolean(c.hasSprint)
  ]);

  const usedTeamNames = new Set();
  const prevRatings = nextState.teamRatings && typeof nextState.teamRatings === 'object'
    ? nextState.teamRatings
    : cloneDefaultTeamRatings(nextState.customTeams);
  const prevInterest = nextState.teamInterest && typeof nextState.teamInterest === 'object' ? nextState.teamInterest : {};
  const nextCustomTeams = [];
  const nextRatings = {};
  const nextInterest = {};
  let userTeamName = nextState.selectedTeam;

  draft.teams.forEach((dt, idx) => {
    let cleanName = String(dt.name || '').trim() || dt.originalName || dt.baseName;
    if (usedTeamNames.has(cleanName)) cleanName = `${cleanName} ${idx + 1}`;
    usedTeamNames.add(cleanName);
    const prevName = dt.originalName || dt.baseName || cleanName;
    if (dt.isUserTeam) userTeamName = cleanName;

    const cleanPace = Math.max(55, Math.min(99, Math.round(safeNum(dt.pace, dt.originalPace || 80))));
    nextCustomTeams.push({
      id: dt.id,
      baseName: dt.baseName || resolveBaseTeamName(prevName),
      name: cleanName,
      pace: cleanPace,
      color: dt.color || 'red'
    });

    const baseEntry = prevRatings[prevName] || prevRatings[dt.baseName] || {
      pace: dt.originalPace || cleanPace,
      motor: cleanPace,
      aero: cleanPace,
      chassis: cleanPace,
      electronics: cleanPace
    };
    const delta = cleanPace - safeNum(dt.originalPace, safeNum(baseEntry.pace, cleanPace));
    const shiftStat = (v) => Math.max(50, Math.min(99, Math.round(safeNum(v, cleanPace) + delta)));
    nextRatings[cleanName] = {
      pace: cleanPace,
      motor: shiftStat(baseEntry.motor),
      aero: shiftStat(baseEntry.aero),
      chassis: shiftStat(baseEntry.chassis),
      electronics: shiftStat(baseEntry.electronics)
    };
    if (prevInterest[prevName] !== undefined) {
      nextInterest[cleanName] = prevInterest[prevName];
    } else if (prevInterest[dt.baseName] !== undefined) {
      nextInterest[cleanName] = prevInterest[dt.baseName];
    }
  });

  nextState.customTeams = nextCustomTeams;
  nextState.teamRatings = nextRatings;
  if (Object.keys(nextInterest).length) {
    nextState.teamInterest = nextInterest;
  }

  const prevGrid = Array.isArray(nextState.activeGrid) && nextState.activeGrid.length
    ? nextState.activeGrid
    : cloneInitialActiveGrid();
  const built = buildActiveGridAndTeammateFromDraft(draft, nextCustomTeams, prevGrid);

  if (built.playerInfo) {
    const pDrv = built.playerInfo.drv;
    const cleanDrvName = built.playerInfo.cleanName;
    const cleanOvr = built.playerInfo.cleanOvr;
    const parts = cleanDrvName.split(/\s+/);
    if (parts[0]) {
      nextState.playerFirstName = parts[0];
      nextState.firstName = parts[0];
    }
    nextState.playerLastName = parts.slice(1).join(' ');
    nextState.lastName = nextState.playerLastName;

    const origOvr = safeNum(pDrv.originalOvr, cleanOvr);
    const ovrDelta = cleanOvr - origOvr;
    if (ovrDelta !== 0) {
      const ds = nextState.driverStats || createDefaultPlayerStats();
      const bumpPlayerStat = (v) => Math.max(60, Math.min(99, Math.round(safeNum(v, origOvr) + ovrDelta)));
      nextState.driverStats = {
        pace: bumpPlayerStat(ds.pace),
        overtake: bumpPlayerStat(ds.overtake),
        defend: bumpPlayerStat(ds.defend),
        consistency: bumpPlayerStat(ds.consistency),
        tyreMgmt: bumpPlayerStat(ds.tyreMgmt),
        wetSkill: bumpPlayerStat(ds.wetSkill)
      };
    }
    userTeamName = built.playerInfo.teamName;
  }

  nextState.activeGrid = built.activeGrid;
  nextState.feederPool = built.feederPool;
  nextState.driverCustomizations = loadDriverCustomizations();
  if (userTeamName) {
    nextState.selectedTeam = userTeamName;
    nextState.teamName = userTeamName;
  }
  const finalTeam = nextState.selectedTeam || nextCustomTeams[0].name;
  nextState.selectedTeammate = built.selectedTeammateName;
  nextState.seasonTeamChosen = true;
  nextState.pendingNextSeasonEditor = false;
  nextState.seasonCompleted = false;
  nextState.round = 1;
  nextState.racePhase = null;
  nextState.view = 'home';

  state = nextState;
  setActiveCalendar(nextCalendar);
  state.customCircuits = calRows
    .filter((c) => c.isCustom || !circuitMetaById[c.id])
    .map((c) => ({ ...c }));
  state.calendarCustomized = Boolean(state.calendarCustomized || draft.calendarEdited);
  state.previousYearCircuitIds = nextCalendar.map((r) => r[6]).filter(Boolean);
  state.carStats = applyCarUpgradesToProfile(teamCarStatProfile(finalTeam), state.carUpgrades);
  state.currentStandings = activeGridDrivers()
    .filter((d) => d[0] !== state.selectedTeammate)
    .map((d) => [d[0], d[1], '0']);
  state.currentStandings.push(['TU', finalTeam, '0']);
  state.constructorStandings = getActiveTeams().map((tm) => [tm[0], '0']);
  moveReplacedDriverToFeederPool(state, state.selectedTeammate, finalTeam);
  syncFeederPoolWithGrid(state);

  preEditorSwapState = null;
  preEditorConfirmModalOpen = false;
  preSeasonDraft = null;
  appScreen = 'game';
  saveGame();
  showToast(
    nextYear === 2029 || nextYear === 2033
      ? `⚡ Temporada ${nextYear} · ¡Reglamento técnico y parrilla confirmados!`
      : `Temporada ${nextYear} iniciada con ${finalTeam}`
  );
  render();
  scrollPreSeasonEditorToTop();
  return true;
}

function startNewCareerFromDraft(usePreSeason = false) {
  stopRaceTicker();
  stopPitTimer();
  clearQualiTimers();
  const slotIdx = Number.isInteger(newGameDraft.slotIndex) ? newGameDraft.slotIndex : 0;
  const diffId = DIFFICULTY_CONFIG[newGameDraft.difficulty] ? newGameDraft.difficulty : 'medium';
  const cCode = countryEntry(newGameDraft.countryCode)[0];

  const baseChosenTeam = resolveBaseTeamName(newGameDraft.team || teams[0][0]);
  const effectiveBaseTeam = (diffId === 'legend' && !isLegendStarterTeam(baseChosenTeam))
    ? LEGEND_STARTER_TEAM_NAMES[0]
    : baseChosenTeam;

  const baseRoster = F1_BASE_DRIVERS_2026.filter((d) => TEAM_ID_TO_NAME[d.teamId] === effectiveBaseTeam);
  const chosenMateBase = (newGameDraft.teammate && baseRoster.some((d) => d.name === newGameDraft.teammate))
    ? newGameDraft.teammate
    : (baseRoster[1]?.name || baseRoster[0]?.name || '');

  let first = String(newGameDraft.firstName || '').trim() || 'Alex';
  let last = String(newGameDraft.lastName || '').trim() || 'Vega';
  let builtCalendar = buildSeasonCalendar(2026);
  let calendarCustomized = false;

  if (usePreSeason && preSeasonDraft) {
    const check = validatePreSeasonDraft(preSeasonDraft);
    if (!check.valid) {
      showToast(check.error);
      return;
    }
    const enabledCal = getDraftCalendar(preSeasonDraft).filter((c) => c.enabled);
    calendarCustomized = Boolean(preSeasonDraft.calendarEdited);
    builtCalendar = enabledCal.map((c, idx) => [
      `GP ${idx + 1}`,
      c.country,
      c.circuit,
      safeNum(c.laps, 57),
      Number.isFinite(Number(c.rain)) ? Number(c.rain) : 0.15,
      safeNum(c.temp, 24),
      c.id,
      Boolean(c.fixed),
      safeNum(c.baseLapTime, 85.0),
      c.svgPath || circuitTracksById[c.id] || DEFAULT_CUSTOM_CIRCUIT_SVG,
      Boolean(c.hasSprint)
    ]);
  }

  races = builtCalendar;
  state = createDefaultState(diffId, slotIdx);
  setActiveCalendar(builtCalendar);
  state.customCircuits = (usePreSeason && preSeasonDraft)
    ? getDraftCalendar(preSeasonDraft)
        .filter((c) => c.isCustom || !circuitMetaById[c.id])
        .map((c) => ({ ...c }))
    : [];
  state.calendarCustomized = calendarCustomized;
  state.previousYearCircuitIds = builtCalendar.map((r) => r[6]);

  let chosenTeamName = effectiveBaseTeam;
  let chosenMateActiveName = chosenMateBase;

  if (usePreSeason && preSeasonDraft) {
    const usedNames = new Set();
    const customTeams = preSeasonDraft.teams.map((t, idx) => {
      let cleanName = String(t.name || '').trim() || t.baseName;
      if (usedNames.has(cleanName)) cleanName = `${cleanName} ${idx + 1}`;
      usedNames.add(cleanName);
      return {
        id: t.id,
        baseName: t.baseName,
        name: cleanName,
        pace: Math.max(55, Math.min(99, Math.round(safeNum(t.pace, 80)))),
        color: t.color
      };
    });
    state.customTeams = customTeams;

    const customRatings = {};
    customTeams.forEach((ct) => {
      const baseRow = teams.find((item) => item[0] === ct.baseName);
      const basePace = baseRow ? Number(baseRow[1]) : 80;
      const baseStats = teamCarStats[ct.baseName] || { motor: 80, aero: 80, chassis: 80, electronics: 80 };
      const delta = ct.pace - basePace;
      const shiftStat = (v) => Math.max(50, Math.min(99, Math.round(safeNum(v, 80) + delta)));
      customRatings[ct.name] = {
        pace: ct.pace,
        motor: shiftStat(baseStats.motor),
        aero: shiftStat(baseStats.aero),
        chassis: shiftStat(baseStats.chassis),
        electronics: shiftStat(baseStats.electronics)
      };
    });
    state.teamRatings = customRatings;

    const built = buildActiveGridAndTeammateFromDraft(preSeasonDraft, customTeams, cloneInitialActiveGrid());
    if (built.playerInfo) {
      const cleanDrvName = built.playerInfo.cleanName;
      const parts = cleanDrvName.split(/\s+/);
      first = parts[0] || first;
      last = parts.slice(1).join(' ');
      const pOvr = Math.max(60, Math.min(99, Math.round(safeNum(preSeasonDraft.playerOvr || built.playerInfo.cleanOvr, 75))));
      state.driverStats = {
        pace: pOvr,
        overtake: pOvr,
        defend: pOvr,
        consistency: pOvr,
        tyreMgmt: pOvr,
        wetSkill: pOvr
      };
      chosenTeamName = built.playerInfo.teamName;
    }
    if (built.activeGrid.length === 22) {
      state.activeGrid = built.activeGrid;
    }
    state.feederPool = built.feederPool;
    chosenMateActiveName = built.selectedTeammateName || chosenMateBase;
    state.driverCustomizations = loadDriverCustomizations();
  }

  state.playerFirstName = first;
  state.firstName = first;
  state.playerLastName = last;
  state.lastName = last;
  state.playerCountryCode = cCode;
  state.country = cCode;
  state.selectedTeam = chosenTeamName;
  state.teamName = chosenTeamName;
  state.selectedTeammate = chosenMateActiveName;
  state.seasonTeamChosen = true;
  state.teamInterest = createInitialTeamInterest(chosenTeamName, state.customTeams);
  state.teamConfidence = 62;
  state.carStats = { ...teamCarStatProfile(chosenTeamName) };
  state.currentStandings = activeGridDrivers()
    .filter((d) => d[0] !== chosenMateActiveName)
    .map((d) => [d[0], d[1], '0']);
  state.currentStandings.push(['TU', chosenTeamName, '0']);
  state.constructorStandings = getActiveTeams().map((tm) => [tm[0], '0']);
  moveReplacedDriverToFeederPool(state, chosenMateActiveName, chosenTeamName);
  syncFeederPoolWithGrid(state);

  saveCurrentCareerToSlot(slotIdx);
  preEditorSwapState = null;
  preEditorConfirmModalOpen = false;
  preSeasonDraft = null;
  appScreen = 'game';
  if (getDifficultyConfig(diffId).showTutorial) {
    tutorialOpen = true;
    tutorialStep = 0;
  } else {
    tutorialOpen = false;
  }
  render();
  scrollPreSeasonEditorToTop();
}

function renderSettingsScreen() {
  return `<div class="content menu-shell">
    <div class="menu-subhead">
      <button type="button" class="ghost-btn" id="backFromSettings">← ${t('backToMenu')}</button>
      <h1 class="page-title" style="margin:0;font-size:34px">${t('settings')}</h1>
    </div>

    <div class="panel settings-list">
      <div class="settings-row">
        <div>
          <strong>🌓 ${t('darkMode')}</strong>
          <small>${t('darkModeDesc')}</small>
        </div>
        <button type="button" class="theme-switch ${appSettings.darkMode ? 'on' : ''}" id="toggleDarkMode" role="switch" aria-checked="${appSettings.darkMode ? 'true' : 'false'}">
          <span class="theme-switch-thumb"></span>
          <span>${appSettings.darkMode ? 'DARK' : 'LIGHT'}</span>
        </button>
      </div>

      <div class="settings-row">
        <div>
          <strong>🌐 ${t('language')}</strong>
          <small>${t('languageDesc')}</small>
        </div>
        <div class="lang-pills">
          <button type="button" class="lang-pill ${appSettings.lang === 'es' ? 'active' : ''}" data-set-lang="es">🇪🇸 Español</button>
          <button type="button" class="lang-pill ${appSettings.lang === 'en' ? 'active' : ''}" data-set-lang="en">🇬🇧 English</button>
        </div>
      </div>

      <div class="settings-row settings-volume-row">
        <div class="volume-slider-head">
          <div>
            <strong>🔊 ${t('musicVolume')}</strong>
            <small>${t('musicVolumeDesc')}</small>
          </div>
          <span class="volume-pct-pill" id="musicVolumeValue">${clampMusicVolume(appSettings.musicVolume)}%</span>
        </div>
        <div class="volume-range-wrap">
          <input
            type="range"
            id="musicVolumeSlider"
            class="volume-range-input"
            min="0"
            max="100"
            step="1"
            value="${clampMusicVolume(appSettings.musicVolume)}"
            style="--vol-pct:${clampMusicVolume(appSettings.musicVolume)}%"
            aria-label="${t('musicVolume')}"
          />
        </div>
      </div>

      <div class="settings-row">
        <div>
          <strong>🎧 ${t('sfxTitle')}</strong>
          <small>${t('sfxDesc')}</small>
        </div>
        <button type="button" class="theme-switch ${appSettings.sfxEnabled !== false ? 'on' : ''}" id="toggleSfx" role="switch" aria-checked="${appSettings.sfxEnabled !== false ? 'true' : 'false'}">
          <span class="theme-switch-thumb"></span>
          <span>${appSettings.sfxEnabled !== false ? t('sfxOn') : t('sfxOff')}</span>
        </button>
      </div>

      <div class="settings-row settings-backup-row">
        <div>
          <strong>💾 ${t('backupTitle')}</strong>
          <small>${t('backupDesc')}</small>
        </div>
        <div class="backup-actions-row">
          <button type="button" class="backup-btn primary" id="exportBackupBtn">⬇ ${t('exportBackup')}</button>
          <button type="button" class="backup-btn" id="importBackupBtn">⬆ ${t('importBackup')}</button>
        </div>
        <input type="file" id="backupFileInput" accept=".json,application/json,text/plain,*/*" style="display:none" />
        ${backupImportOpen ? `<div class="backup-import-drawer" id="backupImportDrawer">
          <button type="button" class="backup-btn primary" id="pickBackupFileBtn">📁 ${t('backupPickFile')}</button>
          <textarea id="backupPasteInput" class="backup-paste-input" rows="3" placeholder="${escapeHtml(t('backupPastePlaceholder'))}"></textarea>
          <div class="backup-drawer-actions">
            <button type="button" class="backup-btn primary" id="restoreBackupTextBtn">✓ ${t('backupRestoreBtn')}</button>
            <button type="button" class="backup-btn" id="cancelBackupImportBtn">${t('cancel')}</button>
          </div>
        </div>` : ''}
        ${backupStatus ? `<div class="backup-status-msg ${backupStatus.type}" id="backupStatusMsg">${escapeHtml(backupStatus.text)}</div>` : ''}
      </div>

      <div class="settings-row">
        <div>
          <strong>${t('quickGuideBtn')}</strong>
          <small>${appSettings.lang === 'en' ? '3 quick cards covering Sprint, dynamic weather, pitstops & trophies.' : '3 tarjetas rápidas sobre Sprint, clima dinámico, boxes y trofeos.'}</small>
        </div>
        <button type="button" class="ghost-btn" id="openQuickGuideBtn">${t('quickGuideBtn')}</button>
      </div>

      <div class="settings-row">
        <div>
          <strong>📘 ${t('openTutorial')}</strong>
          <small>${t('openTutorialDesc')}</small>
        </div>
        <button type="button" class="primary-btn" id="openTutorialFromSettings">${t('openTutorial')}</button>
      </div>
    </div>

    <div class="panel about-card" id="settingsAboutCard">
      <div class="about-card-head">
        <div>
          <strong>ℹ️ ${t('aboutTitle')}</strong>
          <small>${t('aboutStudio')} · ${t('aboutVersion')}</small>
        </div>
        <button type="button" class="about-support-btn" id="openAboutSupportBtn">${t('aboutSupportBtn')}</button>
      </div>
    </div>
  </div>`;
}

function renderTutorialModal() {
  if (!tutorialOpen) return '';
  const steps = TUTORIAL_STEPS[appSettings.lang] || TUTORIAL_STEPS.es;
  const idx = Math.max(0, Math.min(steps.length - 1, tutorialStep));
  const step = steps[idx];
  const isLast = idx >= steps.length - 1;

  return `<div class="tutorial-backdrop" id="tutorialBackdrop" role="dialog" aria-modal="true">
    <div class="tutorial-modal">
      <div class="tutorial-head">
        <span class="tutorial-step-badge">${escapeHtml(step.badge)}</span>
        <button type="button" class="tutorial-close-btn" id="tutCloseBtn" aria-label="Close">✕</button>
      </div>
      <div class="tutorial-body">
        <div class="tutorial-icon">${step.icon}</div>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.body)}</p>
      </div>
      <div class="tutorial-dots">
        ${steps.map((_, i) => `<i class="${i === idx ? 'active' : ''}"></i>`).join('')}
      </div>
      <div class="tutorial-actions">
        <button type="button" class="ghost-btn" id="tutPrevBtn" ${idx === 0 ? 'disabled' : ''}>← ${t('tutPrev')}</button>
        ${isLast
          ? `<button type="button" class="primary-btn" id="tutFinishBtn">${t('tutFinish')}</button>`
          : `<button type="button" class="primary-btn" id="tutNextBtn">${t('tutNext')} →</button>`
        }
      </div>
    </div>
  </div>`;
}

function bindMenuAndSettings() {
  const openSettingsBtn = document.querySelector('#openSettingsBtn');
  if (openSettingsBtn) {
    openSettingsBtn.onclick = () => {
      if (appScreen !== 'settings') settingsReturnScreen = appScreen;
      backupImportOpen = false;
      backupStatus = null;
      appScreen = 'settings';
      render();
    };
  }

  const backToMenuBtn = document.querySelector('#backToMenuBtn');
  if (backToMenuBtn) {
    backToMenuBtn.onclick = () => {
      saveCurrentCareerToSlot(state?.activeSaveSlot ?? 0);
      stopRaceTicker();
      stopPitTimer();
      clearQualiTimers();
      state.weatherRadarOpen = false;
      state.strategyModalOpen = false;
      state.radioCall = null;
      appScreen = 'menu';
      render();
      showToast(t('backToMenu'));
    };
  }

  const menuContinueBtn = document.querySelector('#menuContinueBtn');
  if (menuContinueBtn) {
    menuContinueBtn.onclick = () => {
      if (!hasAnySave()) return;
      confirmDeleteSlotIndex = null;
      appScreen = 'continue';
      render();
    };
  }

  const menuNewGameBtn = document.querySelector('#menuNewGameBtn');
  if (menuNewGameBtn) {
    menuNewGameBtn.onclick = () => {
      const slots = getSaveSlots();
      const firstEmpty = slots.findIndex((s) => s === null);
      newGameDraft.slotIndex = firstEmpty >= 0 ? firstEmpty : 0;
      preSeasonDraft = null;
      appScreen = 'newGame';
      render();
    };
  }

  const menuSettingsBtn = document.querySelector('#menuSettingsBtn');
  if (menuSettingsBtn) {
    menuSettingsBtn.onclick = () => {
      settingsReturnScreen = 'menu';
      backupImportOpen = false;
      backupStatus = null;
      appScreen = 'settings';
      render();
    };
  }

  const backFromContinue = document.querySelector('#backFromContinue');
  if (backFromContinue) {
    backFromContinue.onclick = () => {
      confirmDeleteSlotIndex = null;
      appScreen = 'menu';
      render();
    };
  }

  document.querySelectorAll('[data-load-slot]').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.loadSlot);
      if (loadCareerFromSlot(idx)) {
        render();
      }
    };
  });

  document.querySelectorAll('[data-new-in-slot]').forEach((btn) => {
    btn.onclick = () => {
      newGameDraft.slotIndex = Number(btn.dataset.newInSlot) || 0;
      preSeasonDraft = null;
      appScreen = 'newGame';
      render();
    };
  });

  document.querySelectorAll('[data-ask-delete-slot]').forEach((btn) => {
    btn.onclick = () => {
      confirmDeleteSlotIndex = Number(btn.dataset.askDeleteSlot);
      render();
    };
  });

  document.querySelectorAll('[data-cancel-delete-slot]').forEach((btn) => {
    btn.onclick = () => {
      confirmDeleteSlotIndex = null;
      render();
    };
  });

  document.querySelectorAll('[data-confirm-delete-slot]').forEach((btn) => {
    btn.onclick = () => {
      deleteSaveSlot(Number(btn.dataset.confirmDeleteSlot));
      confirmDeleteSlotIndex = null;
      render();
    };
  });

  const backFromNewGame = document.querySelector('#backFromNewGame');
  if (backFromNewGame) {
    backFromNewGame.onclick = () => {
      appScreen = 'menu';
      render();
    };
  }

  document.querySelectorAll('[data-pick-slot]').forEach((btn) => {
    btn.onclick = () => {
      newGameDraft.slotIndex = Number(btn.dataset.pickSlot) || 0;
      render();
    };
  });

  const newFirst = document.querySelector('#newFirstName');
  if (newFirst) {
    newFirst.oninput = () => {
      newGameDraft.firstName = newFirst.value.slice(0, 24);
    };
  }

  const newLast = document.querySelector('#newLastName');
  if (newLast) {
    newLast.oninput = () => {
      newGameDraft.lastName = newLast.value.slice(0, 24);
    };
  }

  const bindNewCountryClicks = () => {
    document.querySelectorAll('[data-new-country-iso]').forEach((btn) => {
      btn.onclick = () => {
        newGameDraft.countryCode = countryEntry(btn.dataset.newCountryIso)[0];
        render();
      };
    });
  };
  bindNewCountryClicks();

  const newCountrySearch = document.querySelector('#newCountrySearch');
  const newCountryList = document.querySelector('#newCountryList');
  const newCountryCount = document.querySelector('#newCountryCount');
  if (newCountrySearch && newCountryList) {
    newCountrySearch.oninput = () => {
      newGameDraft.countrySearch = newCountrySearch.value;
      const filtered = filterCountries(newGameDraft.countrySearch);
      newCountryList.innerHTML = renderNewCountryListHtml(newGameDraft.countrySearch);
      if (newCountryCount) newCountryCount.textContent = String(filtered.length);
      bindNewCountryClicks();
    };
  }

  document.querySelectorAll('[data-new-team]').forEach((btn) => {
    btn.onclick = () => {
      if (newGameDraft.difficulty === 'legend' && !isLegendStarterTeam(btn.dataset.newTeam)) {
        return showToast('En modo LEYENDA solo puedes empezar en equipos del fondo');
      }
      newGameDraft.team = btn.dataset.newTeam;
      newGameDraft.teammate = null;
      render();
    };
  });

  document.querySelectorAll('[data-new-teammate]').forEach((btn) => {
    btn.onclick = () => {
      newGameDraft.teammate = btn.dataset.newTeammate;
      render();
    };
  });

  document.querySelectorAll('[data-new-diff]').forEach((btn) => {
    btn.onclick = () => {
      const d = btn.dataset.newDiff;
      if (DIFFICULTY_CONFIG[d]) {
        newGameDraft.difficulty = d;
        if (d === 'legend' && !isLegendStarterTeam(newGameDraft.team)) {
          newGameDraft.team = LEGEND_STARTER_TEAM_NAMES[0];
          newGameDraft.teammate = null;
        }
        render();
      }
    };
  });

  const openPreSeasonEditorBtn = document.querySelector('#openPreSeasonEditorBtn');
  if (openPreSeasonEditorBtn) {
    openPreSeasonEditorBtn.onclick = () => {
      initPreSeasonDraft(false);
      appScreen = 'preSeasonEditor';
      render();
      scrollPreSeasonEditorToTop();
    };
  }

  const confirmNewCareer = document.querySelector('#confirmNewCareer');
  if (confirmNewCareer) {
    confirmNewCareer.onclick = () => {
      const useCustom = Boolean(preSeasonDraft?.customized);
      if (useCustom) initPreSeasonDraft(false);
      startNewCareerFromDraft(useCustom);
    };
  }

  // Pre-Season Editor Bindings
  const backFromPreSeasonEditor = document.querySelector('#backFromPreSeasonEditor');
  if (backFromPreSeasonEditor) {
    backFromPreSeasonEditor.onclick = () => {
      preEditorSwapState = null;
      preEditorConfirmModalOpen = false;
      if (preSeasonDraft?.mode === 'nextSeason') {
        if (preSeasonDraft.returnTarget === 'teamSelect') {
          state.seasonTeamChosen = false;
          state.pendingNextSeasonEditor = true;
          state.racePhase = 'teamSelect';
        }
        preSeasonDraft = null;
        appScreen = 'game';
      } else {
        appScreen = 'newGame';
      }
      render();
    };
  }

  document.querySelectorAll('[data-pe-tab]').forEach((btn) => {
    btn.onclick = () => {
      const draft = initPreSeasonDraft(false);
      draft.activeTab = btn.dataset.peTab === 'calendar' ? 'calendar' : 'teams';
      render();
      scrollPreSeasonEditorToTop();
    };
  });

  document.querySelectorAll('[data-pe-team-name]').forEach((input) => {
    input.oninput = () => {
      const draft = initPreSeasonDraft(false);
      const tIdx = Number(input.dataset.peTeamName);
      if (draft.teams[tIdx]) {
        draft.teams[tIdx].name = input.value.slice(0, 32);
        draft.customized = true;
      }
    };
  });

  document.querySelectorAll('[data-pe-team-pace-range]').forEach((range) => {
    range.oninput = () => {
      const draft = initPreSeasonDraft(false);
      const tIdx = Number(range.dataset.peTeamPaceRange);
      const val = Math.max(55, Math.min(99, Math.round(safeNum(range.value, 80))));
      if (draft.teams[tIdx]) {
        draft.teams[tIdx].pace = val;
        draft.customized = true;
        const pill = document.querySelector(`#peTeamPaceVal_${tIdx}`);
        if (pill) pill.textContent = String(val);
      }
    };
  });

  document.querySelectorAll('[data-pe-team-pace-step]').forEach((btn) => {
    btn.onclick = () => {
      const draft = initPreSeasonDraft(false);
      const tIdx = Number(btn.dataset.peTeamPaceStep);
      const delta = safeNum(btn.dataset.delta, 0);
      if (draft.teams[tIdx]) {
        const val = Math.max(55, Math.min(99, safeNum(draft.teams[tIdx].pace, 80) + delta));
        draft.teams[tIdx].pace = val;
        draft.customized = true;
        const pill = document.querySelector(`#peTeamPaceVal_${tIdx}`);
        const rng = document.querySelector(`[data-pe-team-pace-range="${tIdx}"]`);
        if (pill) pill.textContent = String(val);
        if (rng) rng.value = String(val);
      }
    };
  });

  document.querySelectorAll('[data-pe-drv-name]').forEach((input) => {
    input.oninput = () => {
      const draft = initPreSeasonDraft(false);
      const [tIdx, dIdx] = String(input.dataset.peDrvName || '').split(':').map(Number);
      const drv = draft.teams[tIdx]?.drivers?.[dIdx];
      if (drv) {
        drv.name = input.value.slice(0, 28);
        draft.customized = true;
        if (drv.isPlayerSeat && draft.mode !== 'nextSeason') {
          const parts = drv.name.trim().split(/\s+/);
          newGameDraft.firstName = parts[0] || '';
          newGameDraft.lastName = parts.slice(1).join(' ');
        } else if (!drv.isPlayerSeat && drv.id && drv.name.trim()) {
          setDriverCustomization(drv.id, { name: drv.name.trim() });
        }
      }
    };
  });

  document.querySelectorAll('[data-pe-drv-ovr-range]').forEach((range) => {
    range.oninput = () => {
      const draft = initPreSeasonDraft(false);
      const [tIdx, dIdx] = String(range.dataset.peDrvOvrRange || '').split(':').map(Number);
      const drv = draft.teams[tIdx]?.drivers?.[dIdx];
      const val = Math.max(60, Math.min(99, Math.round(safeNum(range.value, 80))));
      if (drv) {
        drv.ovr = val;
        if (drv.isPlayerSeat) draft.playerOvr = val;
        else if (drv.id) setDriverCustomization(drv.id, { ovr: val });
        draft.customized = true;
        const pill = document.querySelector(`#peDrvOvrVal_${tIdx}_${dIdx}`);
        if (pill) pill.textContent = String(val);
      }
    };
  });

  document.querySelectorAll('[data-pe-drv-ovr-step]').forEach((btn) => {
    btn.onclick = () => {
      const draft = initPreSeasonDraft(false);
      const [tIdx, dIdx] = String(btn.dataset.peDrvOvrStep || '').split(':').map(Number);
      const delta = safeNum(btn.dataset.delta, 0);
      const drv = draft.teams[tIdx]?.drivers?.[dIdx];
      if (drv) {
        const val = Math.max(60, Math.min(99, safeNum(drv.ovr, 80) + delta));
        drv.ovr = val;
        if (drv.isPlayerSeat) draft.playerOvr = val;
        else if (drv.id) setDriverCustomization(drv.id, { ovr: val });
        draft.customized = true;
        const pill = document.querySelector(`#peDrvOvrVal_${tIdx}_${dIdx}`);
        const rng = document.querySelector(`[data-pe-drv-ovr-range="${tIdx}:${dIdx}"]`);
        if (pill) pill.textContent = String(val);
        if (rng) rng.value = String(val);
      }
    };
  });

  document.querySelectorAll('[data-pe-swap-seat]').forEach((btn) => {
    btn.onclick = () => {
      const [tIdx, dIdx] = String(btn.dataset.peSwapSeat || '').split(':').map(Number);
      preEditorSwapState = { teamIdx: tIdx, seatIdx: dIdx, search: '', filter: 'all' };
      mountPreEditorModal();
    };
  });

  const bindPreSeasonCalendarControls = () => {
    const wrap = document.querySelector('#preEditorCalWrap');
    if (!wrap) return;
    const refreshCalendarDom = () => {
      const draft = initPreSeasonDraft(false);
      wrap.innerHTML = renderPreSeasonCalendarSection(draft);
      bindPreSeasonCalendarControls();
    };

    wrap.querySelectorAll('[data-pe-cal-move]').forEach((btn) => {
      btn.onclick = () => {
        const draft = initPreSeasonDraft(false);
        const calRows = getDraftCalendar(draft);
        const idx = Number(btn.dataset.peCalMove);
        const dir = safeNum(btn.dataset.dir, 0);
        const target = idx + dir;
        if (idx >= 0 && target >= 0 && target < calRows.length) {
          [calRows[idx], calRows[target]] = [calRows[target], calRows[idx]];
          draft.customized = true;
          draft.calendarEdited = true;
          refreshCalendarDom();
        }
      };
    });

    wrap.querySelectorAll('[data-pe-cal-sprint]').forEach((btn) => {
      btn.onclick = () => {
        const draft = initPreSeasonDraft(false);
        const calRows = getDraftCalendar(draft);
        const idx = Number(btn.dataset.peCalSprint);
        const item = calRows[idx];
        if (!item) return;
        item.hasSprint = !item.hasSprint;
        draft.customized = true;
        draft.calendarEdited = true;
        refreshCalendarDom();
      };
    });

    wrap.querySelectorAll('[data-pe-cal-toggle]').forEach((btn) => {
      btn.onclick = () => {
        const draft = initPreSeasonDraft(false);
        const calRows = getDraftCalendar(draft);
        const idx = Number(btn.dataset.peCalToggle);
        const item = calRows[idx];
        if (!item) return;
        const enabledCount = calRows.filter((c) => c.enabled).length;
        if (item.enabled && enabledCount <= 17) {
          showToast(appSettings.lang === 'en' ? 'Minimum 17 races required' : 'Mínimo 17 carreras obligatorias en el calendario');
          return;
        }
        if (!item.enabled && enabledCount >= 24) {
          showToast(appSettings.lang === 'en' ? 'Maximum 24 races allowed' : 'Máximo 24 carreras permitidas');
          return;
        }
        item.enabled = !item.enabled;
        draft.customized = true;
        draft.calendarEdited = true;
        refreshCalendarDom();
      };
    });
    bindCircuitFlagButtons(wrap);
  };
  bindPreSeasonCalendarControls();

  const resetPreSeasonDefaultsBtn = document.querySelector('#resetPreSeasonDefaultsBtn');
  if (resetPreSeasonDefaultsBtn) {
    resetPreSeasonDefaultsBtn.onclick = () => {
      const prevTab = preSeasonDraft?.activeTab || 'teams';
      const prevMode = preSeasonDraft?.mode || 'newCareer';
      initPreSeasonDraft(true);
      preSeasonDraft.activeTab = prevTab;
      showToast(
        prevMode === 'nextSeason'
          ? (appSettings.lang === 'en' ? 'Season defaults restored' : `Valores de ${preSeasonDraft.nextYear} restaurados`)
          : (appSettings.lang === 'en' ? '2026 defaults restored' : 'Valores oficiales 2026 restaurados')
      );
      render();
    };
  }

  document.querySelectorAll('[data-pe-open-confirm]').forEach((btn) => {
    btn.onclick = () => {
      const draft = initPreSeasonDraft(false);
      const check = validatePreSeasonDraft(draft);
      if (!check.valid) {
        showToast(check.error);
        return;
      }
      preEditorConfirmModalOpen = true;
      mountPreEditorModal();
    };
  });

  const backFromSettings = document.querySelector('#backFromSettings');
  if (backFromSettings) {
    backFromSettings.onclick = () => {
      backupImportOpen = false;
      backupStatus = null;
      appScreen = settingsReturnScreen === 'game' ? 'game' : 'menu';
      render();
    };
  }

  const toggleDarkMode = document.querySelector('#toggleDarkMode');
  if (toggleDarkMode) {
    toggleDarkMode.onclick = () => {
      appSettings.darkMode = !appSettings.darkMode;
      saveAppSettings();
      applyTheme();
      render();
    };
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.onclick = () => {
      appSettings.lang = btn.dataset.setLang === 'en' ? 'en' : 'es';
      saveAppSettings();
      applyTheme();
      render();
    };
  });

  const musicVolumeSlider = document.querySelector('#musicVolumeSlider');
  const musicVolumeValue = document.querySelector('#musicVolumeValue');
  if (musicVolumeSlider) {
    musicVolumeSlider.oninput = () => {
      const vol = setMusicVolume(musicVolumeSlider.value);
      if (musicVolumeValue) musicVolumeValue.textContent = `${vol}%`;
      musicVolumeSlider.style.setProperty('--vol-pct', `${vol}%`);
    };
  }

  const toggleSfx = document.querySelector('#toggleSfx');
  if (toggleSfx) {
    toggleSfx.onclick = () => {
      appSettings.sfxEnabled = !(appSettings.sfxEnabled !== false);
      saveAppSettings();
      if (appSettings.sfxEnabled && typeof playPitwallSfx === 'function') {
        playPitwallSfx('click');
      }
      render();
    };
  }

  const exportBackupBtn = document.querySelector('#exportBackupBtn');
  if (exportBackupBtn) {
    exportBackupBtn.onclick = () => {
      exportPitwallBackup();
    };
  }

  const importBackupBtn = document.querySelector('#importBackupBtn');
  if (importBackupBtn) {
    importBackupBtn.onclick = () => {
      backupImportOpen = !backupImportOpen;
      backupStatus = null;
      render();
    };
  }

  const backupFileInput = document.querySelector('#backupFileInput');
  if (backupFileInput) {
    backupFileInput.onchange = () => {
      const file = backupFileInput.files && backupFileInput.files[0];
      if (!file) return;
      if (typeof FileReader !== 'undefined') {
        const reader = new FileReader();
        reader.onload = () => {
          importPitwallBackup(String(reader.result || ''));
        };
        reader.onerror = () => {
          backupStatus = { type: 'err', text: t('backupImportInvalid') };
          showToast(t('backupImportInvalid'));
          render();
        };
        reader.readAsText(file, 'UTF-8');
      } else if (typeof file.text === 'function') {
        file.text().then((txt) => importPitwallBackup(txt)).catch(() => {
          backupStatus = { type: 'err', text: t('backupImportInvalid') };
          showToast(t('backupImportInvalid'));
          render();
        });
      }
      backupFileInput.value = '';
    };
  }

  const pickBackupFileBtn = document.querySelector('#pickBackupFileBtn');
  if (pickBackupFileBtn && backupFileInput) {
    pickBackupFileBtn.onclick = () => {
      backupFileInput.click();
    };
  }

  const restoreBackupTextBtn = document.querySelector('#restoreBackupTextBtn');
  const backupPasteInput = document.querySelector('#backupPasteInput');
  if (restoreBackupTextBtn && backupPasteInput) {
    restoreBackupTextBtn.onclick = () => {
      importPitwallBackup(backupPasteInput.value);
    };
  }

  const cancelBackupImportBtn = document.querySelector('#cancelBackupImportBtn');
  if (cancelBackupImportBtn) {
    cancelBackupImportBtn.onclick = () => {
      backupImportOpen = false;
      backupStatus = null;
      render();
    };
  }

  const openQuickGuideBtn = document.querySelector('#openQuickGuideBtn');
  if (openQuickGuideBtn) {
    openQuickGuideBtn.onclick = () => {
      quickGuideOpen = true;
      quickGuideStep = 0;
      aboutSupportOpen = false;
      mountQuickGuideModal();
    };
  }

  const openAboutSupportBtn = document.querySelector('#openAboutSupportBtn');
  if (openAboutSupportBtn) {
    openAboutSupportBtn.onclick = () => {
      aboutSupportOpen = true;
      mountQuickGuideModal();
    };
  }

  const openTutorialBtn = document.querySelector('#openTutorialFromSettings');
  if (openTutorialBtn) {
    openTutorialBtn.onclick = () => {
      tutorialOpen = true;
      tutorialStep = 0;
      render();
    };
  }

  const tutPrevBtn = document.querySelector('#tutPrevBtn');
  if (tutPrevBtn) {
    tutPrevBtn.onclick = () => {
      tutorialStep = Math.max(0, tutorialStep - 1);
      render();
    };
  }

  const tutNextBtn = document.querySelector('#tutNextBtn');
  if (tutNextBtn) {
    tutNextBtn.onclick = () => {
      const steps = TUTORIAL_STEPS[appSettings.lang] || TUTORIAL_STEPS.es;
      tutorialStep = Math.min(steps.length - 1, tutorialStep + 1);
      render();
    };
  }

  const closeTutorial = () => {
    tutorialOpen = false;
    render();
  };
  const tutFinishBtn = document.querySelector('#tutFinishBtn');
  if (tutFinishBtn) tutFinishBtn.onclick = closeTutorial;
  const tutCloseBtn = document.querySelector('#tutCloseBtn');
  if (tutCloseBtn) tutCloseBtn.onclick = closeTutorial;
}

function bindRaceModals() {
  const closeRadar = () => {
    state.weatherRadarOpen = false;
    render();
  };
  const closeRadarBtn = document.querySelector('#closeWeatherRadarBtn');
  if (closeRadarBtn) closeRadarBtn.onclick = closeRadar;
  const confirmRadarBtn = document.querySelector('#confirmWeatherRadarBtn');
  if (confirmRadarBtn) confirmRadarBtn.onclick = closeRadar;
  const radarBackdrop = document.querySelector('#weatherRadarBackdrop');
  if (radarBackdrop) {
    radarBackdrop.onclick = (e) => {
      if (e.target === radarBackdrop) closeRadar();
    };
  }

  const totalLaps = raceTotalLaps();
  const codeToTyreName = { S: 'BLANDO', M: 'MEDIO', H: 'DURO', I: 'INTER', W: 'EXTREMA' };

  const closeStrategy = () => {
    state.strategyModalOpen = false;
    render();
  };
  const closeStratBtn = document.querySelector('#closeStrategyModalBtn');
  if (closeStratBtn) closeStratBtn.onclick = closeStrategy;
  const stratBackdrop = document.querySelector('#strategyModalBackdrop');
  if (stratBackdrop) {
    stratBackdrop.onclick = (e) => {
      if (e.target === stratBackdrop) closeStrategy();
    };
  }

  document.querySelectorAll('[data-strat-mode]').forEach((btn) => {
    btn.onclick = () => {
      if (!state.strategy) return;
      state.strategy.mode = btn.dataset.stratMode === 'manual' ? 'manual' : 'auto';
      if (state.strategy.mode === 'manual') state.radioCall = null;
      render();
    };
  });

  document.querySelectorAll('[data-strat-start]').forEach((btn) => {
    btn.onclick = () => {
      if (!state.strategy) return;
      state.strategy.startTyre = btn.dataset.stratStart;
      if (state.racePhase === 'grid' && codeToTyreName[state.strategy.startTyre]) {
        state.selectedTyre = codeToTyreName[state.strategy.startTyre];
      }
      render();
    };
  });

  document.querySelectorAll('[data-strat-stops]').forEach((btn) => {
    btn.onclick = () => {
      if (!state.strategy) return;
      const stops = Number(btn.dataset.stratStops);
      state.strategy.stops = (stops === 0 && isSprintSession()) ? 0 : (stops === 2 ? 2 : 1);
      render();
    };
  });

  const pit1Input = document.querySelector('#stratPit1Lap');
  if (pit1Input) {
    pit1Input.oninput = () => {
      if (!state.strategy) return;
      const val = Math.max(2, Math.min(totalLaps - 2, Math.round(safeNum(pit1Input.value, 24))));
      state.strategy.pit1Lap = val;
    };
  }

  document.querySelectorAll('[data-strat-pit1]').forEach((btn) => {
    btn.onclick = () => {
      if (!state.strategy) return;
      state.strategy.pit1Tyre = btn.dataset.stratPit1;
      render();
    };
  });

  const pit2Input = document.querySelector('#stratPit2Lap');
  if (pit2Input) {
    pit2Input.oninput = () => {
      if (!state.strategy) return;
      const val = Math.max(4, Math.min(totalLaps - 1, Math.round(safeNum(pit2Input.value, 42))));
      state.strategy.pit2Lap = val;
    };
  }

  document.querySelectorAll('[data-strat-pit2]').forEach((btn) => {
    btn.onclick = () => {
      if (!state.strategy) return;
      state.strategy.pit2Tyre = btn.dataset.stratPit2;
      render();
    };
  });

  const confirmStratBtn = document.querySelector('#confirmStrategyBtn');
  if (confirmStratBtn) {
    confirmStratBtn.onclick = () => {
      if (state.strategy) {
        if (state.strategy.stops >= 1 && pit1Input) {
          state.strategy.pit1Lap = Math.max(2, Math.min(totalLaps - 2, Math.round(safeNum(pit1Input.value, state.strategy.pit1Lap))));
        }
        if (state.strategy.stops === 2 && pit2Input) {
          state.strategy.pit2Lap = Math.max(4, Math.min(totalLaps - 1, Math.round(safeNum(pit2Input.value, state.strategy.pit2Lap))));
        }
        state.strategy.configured = true;
        if (state.racePhase === 'grid' && codeToTyreName[state.strategy.startTyre]) {
          state.selectedTyre = codeToTyreName[state.strategy.startTyre];
        }
      }
      state.strategyModalOpen = false;
      saveGame();
      showToast(appSettings.lang === 'en' ? 'Race strategy saved' : 'Estrategia de carrera guardada');
      render();
    };
  }

  const closeContracts = () => {
    state.contractModalOpen = false;
    render();
  };
  document.querySelector('#closeContractModalBtn')?.addEventListener('click', closeContracts);
  document.querySelector('#dismissContractModalBtn')?.addEventListener('click', closeContracts);
  const contractBackdrop = document.querySelector('#contractModalBackdrop');
  if (contractBackdrop) {
    contractBackdrop.onclick = (e) => {
      if (e.target === contractBackdrop) closeContracts();
    };
  }

  document.querySelector('#renewContractBtn')?.addEventListener('click', () => {
    renewCurrentTeamLegend();
  });

  document.querySelectorAll('[data-sign-legend-team]').forEach((btn) => {
    btn.onclick = () => {
      signWithNewTeamLegend(btn.dataset.signLegendTeam);
    };
  });

  const closeContractConfirm = () => {
    state.contractConfirmModal = null;
    render();
  };
  document.querySelector('#closeContractConfirmBtn')?.addEventListener('click', closeContractConfirm);
  document.querySelector('#okContractConfirmBtn')?.addEventListener('click', closeContractConfirm);

  const closeSponsors = () => {
    state.sponsorModalOpen = false;
    state.pendingStartAfterSponsors = false;
    render();
  };
  document.querySelector('#closeSponsorModalBtn')?.addEventListener('click', closeSponsors);
  const sponsorBackdrop = document.querySelector('#sponsorModalBackdrop');
  if (sponsorBackdrop) {
    sponsorBackdrop.onclick = (e) => {
      if (e.target === sponsorBackdrop) closeSponsors();
    };
  }

  document.querySelectorAll('[data-pick-primary-sp]').forEach((btn) => {
    btn.onclick = () => {
      state.sponsorDraftPrimary = btn.dataset.pickPrimarySp;
      render();
    };
  });

  document.querySelectorAll('[data-pick-secondary-sp]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.pickSecondarySp;
      const list = Array.isArray(state.sponsorDraftSecondary) ? [...state.sponsorDraftSecondary] : [];
      const existingIdx = list.indexOf(id);
      if (existingIdx >= 0) {
        list.splice(existingIdx, 1);
      } else if (list.length < 2) {
        list.push(id);
      } else {
        list.shift();
        list.push(id);
      }
      state.sponsorDraftSecondary = list;
      render();
    };
  });

  const confirmSponsorsBtn = document.querySelector('#confirmSponsorsBtn');
  if (confirmSponsorsBtn) {
    confirmSponsorsBtn.onclick = () => {
      const priId = state.sponsorDraftPrimary;
      const secIds = Array.isArray(state.sponsorDraftSecondary) ? state.sponsorDraftSecondary : [];
      if (!getPrimarySponsorById(priId) || secIds.length !== 2) {
        showToast('Elige 1 patrocinador principal y 2 secundarios');
        return;
      }
      state.sponsors = {
        year: state.currentYear || 2026,
        confirmed: true,
        primaryId: priId,
        secondaryIds: [...secIds]
      };
      const shouldStart = Boolean(state.pendingStartAfterSponsors);
      state.sponsorModalOpen = false;
      state.pendingStartAfterSponsors = false;
      saveGame();
      showToast('Patrocinadores de temporada confirmados');
      if (shouldStart) {
        action('start');
      } else {
        render();
      }
    };
  }
  const closeSimGp = () => {
    state.simGpModalOpen = false;
    render();
  };
  document.querySelector('#closeSimGpBtn')?.addEventListener('click', closeSimGp);
  document.querySelector('#cancelSimGpBtn')?.addEventListener('click', closeSimGp);
  const simGpBackdrop = document.querySelector('#simGpBackdrop');
  if (simGpBackdrop) {
    simGpBackdrop.onclick = (e) => {
      if (e.target === simGpBackdrop) closeSimGp();
    };
  }
  const confirmSimGpBtn = document.querySelector('#confirmSimGpBtn');
  if (confirmSimGpBtn) {
    confirmSimGpBtn.onclick = () => {
      simulateFullGpWeekend();
    };
  }
}

function renderSimGpConfirmModal() {
  if (!state.simGpModalOpen || state.seasonCompleted) return '';
  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[cal.length - 1];
  const circuitLabel = race?.[1] || 'Gran Premio';
  const trackLabel = race?.[2] || '';
  const totalLaps = safeNum(race?.[3], 57);
  const rainPct = Math.round(safeNum(race?.[4], 0.15) * 100);
  const hasSprint = isSprintRound(state.round);
  const isEn = appSettings.lang === 'en';
  return `<div class="race-modal-backdrop" id="simGpBackdrop">
    <div class="sim-gp-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>⏩ ${t('simGpModalTitle')}</h2>
        <button type="button" class="tutorial-close-btn" id="closeSimGpBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>
      <p style="font-size:13.5px;line-height:1.5;color:#e4e9f2;margin:4px 0 0">
        ${escapeHtml(t('simGpConfirmQuestion', { circuit: circuitLabel }))}
        ${hasSprint ? `<br><span style="color:#ffd400;font-weight:700">${isEn ? '⚡ Includes Sprint Shootout & Sprint Race (Top 8 score).' : '⚡ Incluye Sprint previa (Top 8 puntúan).'}</span>` : ''}
      </p>
      <div class="sim-gp-modal-info">
        <span>${flagFor(circuitLabel, race?.[6])} <b>R${String(state.round).padStart(2, '0')}/${cal.length}</b> · ${escapeHtml(trackLabel)} ${hasSprint ? `<span class="sprint-pill-badge">${t('sprintBadge')}</span>` : ''}</span>
        <span>◎ ${totalLaps} ${t('lapsWord')} · 🌧️ ${rainPct}%</span>
      </div>
      <div class="action-row" style="margin-top:0">
        <button type="button" class="ghost-btn" id="cancelSimGpBtn" style="flex:1;color:#fff;border-color:#48515e">${t('cancel')}</button>
        <button type="button" class="primary-btn" id="confirmSimGpBtn" style="flex:1">⏩ ${t('simGpConfirmBtn')}</button>
      </div>
    </div>
  </div>`;
}

function simulateFullGpWeekend() {
  if (!state.seasonTeamChosen || state.seasonCompleted) return;
  stopRaceTicker();
  stopPitTimer();
  clearQualiTimers();
  state.weatherRadarOpen = false;
  state.strategyModalOpen = false;
  state.simGpModalOpen = false;
  state.radioCall = null;
  state.needsPit = false;
  state.scActive = false;
  state.redFlag = false;
  state.pendingPenaltySeconds = 0;

  const cal = getActiveCalendar();
  const race = cal[state.round - 1] || cal[0];
  const fullLaps = Math.max(10, safeNum(race?.[3], 57));
  const rainChance = safeNum(race?.[4], 0.15);
  const diffCfg = getDifficultyConfig();
  const isLegend = diffCfg.id === 'legend';
  const activeTeamsList = getActiveTeams();
  const chosenTeam = state.selectedTeam || activeTeamsList[0][0];
  const currentRoster = activeGridDrivers();
  const replacedDriver = state.selectedTeammate || (currentRoster.find((d) => d[1] === chosenTeam)?.[0] || '');
  const trackTraits = getCircuitTraits(race?.[6]);
  const hasSprint = isSprintRound(state.round);

  const runSimulatedSession = (sessionKind) => {
    const isSprintSess = sessionKind === 'sprint';
    state.weekendStage = sessionKind;
    const sessionLaps = isSprintSess ? Math.max(8, Math.round(fullLaps / 3)) : fullLaps;
    const forecast = generateRaceWeatherTimeline(sessionLaps, rainChance);
    state.weatherForecast = forecast;

    const timeline = Array.isArray(forecast?.timeline) ? forecast.timeline : [];
    const maxRain = timeline.reduce((mx, row) => Math.max(mx, safeNum(row?.rainIntensity, 0)), 0);
    const avgRain = timeline.length
      ? timeline.reduce((sum, row) => sum + safeNum(row?.rainIntensity, 0), 0) / timeline.length
      : 0;
    const hasCloudy = timeline.some((row) => row?.condition === 'nublado');
    state.hadRainInRace = maxRain > 10;
    if (maxRain > 70) {
      state.weatherCondition = 'lluvia_intensa';
      state.raceWeather = 'lluvia';
      state.rainPercent = Math.round(Math.max(72, avgRain || maxRain));
    } else if (maxRain > 10) {
      state.weatherCondition = 'lluvia_ligera';
      state.raceWeather = 'lluvia';
      state.rainPercent = Math.round(Math.max(20, avgRain || maxRain * 0.7));
    } else if (hasCloudy) {
      state.weatherCondition = 'nublado';
      state.raceWeather = 'seco';
      state.rainPercent = 0;
    } else {
      state.weatherCondition = 'seco';
      state.raceWeather = 'seco';
      state.rainPercent = 0;
    }

    const rainCat = rainCategory();
    const weatherOffset = rainCat === 'wet' ? 7.5 : rainCat === 'inter' ? 3.5 : 0;
    const baseTime = circuitBaseTime() + weatherOffset + (Math.random() - 0.5) * 0.35;
    const qualiVariance = diffCfg.realisticGaps ? 3.4 : 5.2;

    const playerQualiPace =
      playerEffectiveCarPace() +
      driverOverall('TU') / 5 +
      (-diffCfg.paceBonus) * 6 +
      (Math.random() - 0.5) * qualiVariance;

    const qualiEntries = [
      {
        driver: ['TU · ' + chosenTeam, chosenTeam, '0'],
        isUser: true,
        pace: playerQualiPace
      },
      ...currentRoster
        .filter((d) => d[0] !== replacedDriver)
        .map((d) => ({
          driver: d,
          isUser: false,
          pace: teamPace(d[1]) + driverOverall(d[0]) / 5 + (Math.random() - 0.5) * qualiVariance
        }))
    ].sort((a, b) => b.pace - a.pace);

    const maxQPace = qualiEntries.length ? qualiEntries[0].pace : 100;
    const qSpread = diffCfg.realisticGaps ? 0.085 * diffCfg.gapSpread : 0.048 * diffCfg.gapSpread;
    const qualiTimed = qualiEntries.map((entry, idx) => {
      const sec = baseTime + (maxQPace - entry.pace) * qSpread + (idx ? Math.random() * 0.06 : 0);
      return { ...entry, timeSeconds: Number(sec.toFixed(3)) };
    }).sort((a, b) => a.timeSeconds - b.timeSeconds);

    for (let i = 1; i < qualiTimed.length; i++) {
      if (qualiTimed[i].timeSeconds <= qualiTimed[i - 1].timeSeconds + 0.004) {
        qualiTimed[i].timeSeconds = Number((qualiTimed[i - 1].timeSeconds + 0.008).toFixed(3));
      }
    }

    const poleSec = qualiTimed.length ? qualiTimed[0].timeSeconds : baseTime;
    state.startingGrid = qualiTimed.map((entry, index) => ({
      driver: entry.driver,
      time: formatLapTime(entry.timeSeconds),
      timeSeconds: entry.timeSeconds,
      gapSeconds: index === 0 ? 0 : Math.max(0, Number((entry.timeSeconds - poleSec).toFixed(3))),
      status: index < 10 ? 'Q3' : index < 16 ? 'Q2' : 'Q1'
    }));
    state.gridPosition = Math.max(1, state.startingGrid.findIndex((e) => e.driver[0].startsWith('TU')) + 1);
    state.qualiFinalPosition = state.gridPosition;

    if (!isSprintSess) {
      state.poleThisRound = state.gridPosition === 1;
      state.poleDriverThisRound = state.startingGrid[0]?.driver?.[0] || null;
      if (state.poleThisRound) {
        state.seasonPoles = safeNum(state.seasonPoles, 0) + 1;
      }
      recordQualiPoleStat(state.poleDriverThisRound, state.currentYear || 2026, state.round);
      recordH2HQuali(state.startingGrid, state.currentYear || 2026, state.round);
    } else {
      state.poleThisRound = false;
      state.poleDriverThisRound = null;
    }

    const wetSkillMod = state.hadRainInRace ? (safeNum(state.driverStats?.wetSkill, 75) - 75) * 0.08 : 0;
    const consMod = (safeNum(state.driverStats?.consistency, 75) - 75) * 0.05;
    const finishTyreFor = () => (rainCat === 'wet' ? 'W' : rainCat === 'inter' ? 'I' : ['S', 'M', 'H'][Math.floor(Math.random() * 3)]);

    const cars = state.startingGrid.map((entry, gridIdx) => {
      const isUser = entry.driver[0].startsWith('TU');
      const teamName = entry.driver[1];
      const baseDriver = isUser ? ['TU', chosenTeam, '0'] : entry.driver;
      const truePace = isUser
        ? playerEffectiveCarPace() + driverOverall('TU') / 5 + wetSkillMod + consMod + (-diffCfg.paceBonus) * 5
        : teamPace(teamName) + driverOverall(baseDriver[0]) / 5;
      const startTyre = finishTyreFor();
      const secondTyre = isSprintSess ? startTyre : (rainCat === 'dry' ? (startTyre === 'H' ? 'M' : 'H') : startTyre);
      const raceNoise = (Math.random() - 0.5) * ((isLegend ? 7.5 : 9.5) + trackTraits.overtake * 0.45);
      const gridFactor = gridIdx * Math.max(0.22, (isLegend ? 0.38 : 0.45) - trackTraits.overtake * 0.03);
      const strategyDelta = (Math.random() - 0.5) * 3.2;
      const totalScore = truePace * 1.35 - gridFactor + raceNoise + strategyDelta;
      return {
        driver: baseDriver,
        isUser,
        teamName,
        truePace,
        totalScore,
        tyre: secondTyre,
        tyreLaps: Math.max(2, Math.round((tyreMax(secondTyre) * 0.45) / trackTraits.tyreWear)),
        pitStops: isSprintSess ? 0 : (rainCat === 'dry' ? (Math.random() < 0.3 ? 2 : 1) : (Math.random() < 0.5 ? 2 : 1)),
        compounds: startTyre === secondTyre ? [startTyre] : [startTyre, secondTyre],
        retired: false,
        dnf: false,
        dnfReason: null,
        retiredLap: null
      };
    });

    const dnfRoll = Math.random();
    const targetDnfs = isSprintSess
      ? (dnfRoll < 0.55 ? 0 : dnfRoll < 0.9 ? 1 : 2)
      : (dnfRoll < 0.20 ? 0 : dnfRoll < 0.55 ? 1 : dnfRoll < 0.85 ? 2 : 3);
    const dnfPool = [...cars].sort((a, b) => {
      const aRisk = (105 - teamPace(a.teamName)) + Math.random() * 24;
      const bRisk = (105 - teamPace(b.teamName)) + Math.random() * 24;
      return bRisk - aRisk;
    });
    for (let d = 0; d < Math.min(targetDnfs, dnfPool.length); d++) {
      const victim = dnfPool[d];
      const isIncident = Math.random() < 0.35;
      const reasons = isIncident ? DNF_REASONS_INCIDENT : DNF_REASONS_MECHANICAL;
      victim.retired = true;
      victim.dnf = true;
      victim.retiredLap = Math.max(2, Math.min(sessionLaps - 1, Math.floor(2 + Math.random() * Math.max(1, sessionLaps - 3))));
      victim.dnfReason = reasons[Math.floor(Math.random() * reasons.length)];
    }

    const activeCars = cars.filter((c) => !c.retired).sort((a, b) => b.totalScore - a.totalScore);
    const retiredCars = cars.filter((c) => c.retired).sort((a, b) => safeNum(b.retiredLap, 1) - safeNum(a.retiredLap, 1));
    const topScore = activeCars.length ? activeCars[0].totalScore : 100;
    const raceGapFactor = diffCfg.realisticGaps ? 1.45 : 1.05;

    let flCandidate = null;
    const formattedActive = activeCars.map((c, idx) => {
      const gap = idx === 0 ? 0 : Math.max(0.15, Number(((topScore - c.totalScore) * raceGapFactor + idx * 0.25).toFixed(3)));
      const simLap = Math.max(52, baseTime + (100 - c.truePace) * 0.055 + (Math.random() - 0.5) * 0.9 - 0.9);
      const lapFixed = Number(simLap.toFixed(3));
      if (!isSprintSess && (!flCandidate || lapFixed < flCandidate.time)) {
        flCandidate = {
          driver: c.driver[0],
          isUser: c.isUser,
          team: c.teamName,
          time: lapFixed,
          lap: Math.max(3, Math.min(sessionLaps, Math.floor(sessionLaps * (0.55 + Math.random() * 0.4))))
        };
      }
      return {
        driver: c.driver,
        position: idx + 1,
        gap,
        tyre: c.tyre,
        tyreLaps: c.tyreLaps,
        stintLaps: sessionLaps,
        pitStops: c.pitStops,
        pace: Number(c.truePace.toFixed(2)),
        drsActive: false,
        lastLapTime: lapFixed,
        retired: false,
        dnf: false,
        dnfReason: null,
        retiredLap: null,
        compounds: c.compounds,
        compoundPitDone: true,
        pittedThisSC: false
      };
    });

    const formattedRetired = retiredCars.map((c, idx) => ({
      driver: c.driver,
      position: formattedActive.length + idx + 1,
      gap: 0,
      tyre: c.tyre,
      tyreLaps: 0,
      stintLaps: safeNum(c.retiredLap, 1),
      pitStops: c.pitStops,
      pace: Number(c.truePace.toFixed(2)),
      drsActive: false,
      lastLapTime: null,
      retired: true,
      dnf: true,
      dnfReason: c.dnfReason,
      retiredLap: c.retiredLap,
      compounds: c.compounds,
      compoundPitDone: false,
      pittedThisSC: false
    }));

    state.raceLap = sessionLaps;
    state.racePositions = [...formattedActive, ...formattedRetired];
    state.fastestLap = isSprintSess ? null : flCandidate;
    state.raceResult = null;
    recordRaceResult();
    return state.raceResult;
  };

  let sprintRes = null;
  if (hasSprint) {
    sprintRes = runSimulatedSession('sprint');
  }
  const gpRes = runSimulatedSession('gp');
  state.racePhase = gpRes?.isUserPodium ? 'podium' : 'results';
  saveGame();
  const sprintSummary = sprintRes
    ? ` · ⚡ Sprint: ${sprintRes.driverRetired ? 'DNF' : 'P' + sprintRes.position} (+${sprintRes.points || 0})`
    : '';
  showToast(`⏩ GP de ${race[1]} simulado${sprintSummary} · GP: ${gpRes?.driverRetired ? 'DNF' : 'P' + gpRes?.position} (+${gpRes?.points || 0} pts)`);
  render();
}

/* ---------- Legend Mode Contracts & Driver Signing ---------- */

function sortedTeamDriversForContract(teamName) {
  const baseTarget = resolveBaseTeamName(teamName);
  const grid = Array.isArray(state.activeGrid) && state.activeGrid.length ? state.activeGrid : cloneInitialActiveGrid();
  const teamDrivers = grid.filter((d) => d.team === teamName || TEAM_ID_TO_NAME[d.teamId] === baseTarget);
  const ptsOf = (name) => {
    const row = (state.currentStandings || []).find((r) => r[0] === name);
    return safeNum(row?.[2], 0);
  };
  return [...teamDrivers].sort((a, b) => {
    const aScore = safeNum(a.ovr, 80) + ptsOf(a.name) * 0.25;
    const bScore = safeNum(b.ovr, 80) + ptsOf(b.name) * 0.25;
    return bScore - aScore;
  });
}

function buildContractOffers(reason = 'midseason') {
  const currentTeam = state.selectedTeam || LEGEND_STARTER_TEAM_NAMES[0];
  const confidence = Math.max(0, Math.min(100, Math.round(safeNum(state.teamConfidence, 62))));
  const obj = evaluateTeamObjective();
  const interestMap = state.teamInterest && Object.keys(state.teamInterest).length
    ? state.teamInterest
    : createInitialTeamInterest(currentTeam);

  const canRenew = confidence >= 45 || obj.met;
  const renewalOffer = canRenew
    ? {
        team: currentTeam,
        pace: teamPace(currentTeam),
        confidence,
        salaryMillion: Number((2.0 + teamPace(currentTeam) * 0.04).toFixed(1)),
        objectiveLabel: teamObjective(currentTeam).label
      }
    : null;

  const transferOffers = getActiveTeams()
    .filter(([tName]) => tName !== currentTeam && safeNum(interestMap[tName], 0) >= 75)
    .map(([tName]) => {
      const sortedPair = sortedTeamDriversForContract(tName);
      return {
        team: tName,
        pace: teamPace(tName),
        interest: Math.round(safeNum(interestMap[tName], 0)),
        salaryMillion: Number((2.5 + Math.max(0, teamPace(tName) - 78) * 0.45).toFixed(1)),
        objectiveLabel: teamObjective(tName).label,
        bestDriverStays: sortedPair[0] || null,
        worstDriverReplaced: sortedPair[1] || null
      };
    })
    .sort((a, b) => b.pace - a.pace || b.interest - a.interest);

  return {
    reason,
    year: state.currentYear || 2026,
    round: state.round,
    renewalOffer,
    transferOffers
  };
}

function openContractModal(reason = 'midseason') {
  state.contractOffers = buildContractOffers(reason);
  state.contractModalOpen = true;
  render();
}

function renewCurrentTeamLegend() {
  const currentTeam = state.selectedTeam || LEGEND_STARTER_TEAM_NAMES[0];
  const bonus = Math.round((2.0 + teamPace(currentTeam) * 0.04) * 1000000);
  state.money = safeNum(state.money, 0) + bonus;
  state.moral = Math.min(100, safeNum(state.moral, 80) + 6);
  state.upgradePoints = safeNum(state.upgradePoints, 0) + 1;
  state.teamConfidence = Math.min(100, safeNum(state.teamConfidence, 65) + 12);
  state.pendingLegendTeamTransfer = null;
  state.contractModalOpen = false;
  state.contractConfirmModal = {
    title: 'RENOVACIÓN CONFIRMADA',
    message: `Has renovado tu contrato con <b>${escapeHtml(currentTeam)}</b> (+€${(bonus / 1000000).toFixed(1)}M de prima y +1 Punto de Desarrollo).`
  };
  saveGame();
  render();
}

function signWithNewTeamLegend(targetTeamName) {
  const teamRow = getActiveTeams().find((t) => t[0] === targetTeamName);
  if (!teamRow) return;

  const grid = Array.isArray(state.activeGrid) && state.activeGrid.length ? state.activeGrid : cloneInitialActiveGrid();
  const sortedDrivers = sortedTeamDriversForContract(targetTeamName);
  if (sortedDrivers.length < 2) return;

  const bestDriverStays = sortedDrivers[0];
  const worstDriverReplaced = sortedDrivers[1];
  const prevTeam = state.selectedTeam;
  const prevReplacedName = state.selectedTeammate;

  state.selectedTeam = targetTeamName;
  state.teamName = targetTeamName;
  state.selectedTeammate = worstDriverReplaced.name;
  state.carUpgrades = { motor: 0, aero: 0, chassis: 0, electronics: 0 };
  state.carStats = { ...teamCarStatProfile(targetTeamName) };
  state.teamConfidence = 72;
  if (!state.teamInterest || typeof state.teamInterest !== 'object') {
    state.teamInterest = createInitialTeamInterest(targetTeamName);
  }
  state.teamInterest[targetTeamName] = 100;

  if (state.seasonCompleted) {
    state.pendingLegendTeamTransfer = targetTeamName;
  }

  // Actualizar clasificación actual para que tu asiento pase al nuevo equipo,
  // el mejor piloto del equipo destino se quede como compañero y tu antiguo equipo recupere 2 pilotos
  if (Array.isArray(state.currentStandings)) {
    const tuRow = state.currentStandings.find((r) => r[0] === 'TU');
    if (tuRow) tuRow[1] = targetTeamName;

    state.currentStandings = state.currentStandings.filter((r) => r[0] !== worstDriverReplaced.name);

    const bestRow = state.currentStandings.find((r) => r[0] === bestDriverStays.name);
    if (bestRow) {
      bestRow[1] = targetTeamName;
    } else {
      state.currentStandings.push([bestDriverStays.name, targetTeamName, '0']);
    }

    if (prevTeam && prevTeam !== targetTeamName && prevReplacedName && !state.currentStandings.some((r) => r[0] === prevReplacedName)) {
      state.currentStandings.push([prevReplacedName, prevTeam, '0']);
      removeDriverFromFeederPool(state, prevReplacedName);
    }
  }
  moveReplacedDriverToFeederPool(state, worstDriverReplaced.name, targetTeamName);
  syncFeederPoolWithGrid(state);

  const signingBonus = Math.round((2.5 + Math.max(0, teamPace(targetTeamName) - 78) * 0.45) * 1000000);
  state.money = safeNum(state.money, 0) + signingBonus;
  state.moral = Math.min(100, safeNum(state.moral, 80) + 10);

  if (!Array.isArray(state.marketLog)) state.marketLog = [];
  state.marketLog = [
    ...state.marketLog,
    {
      year: state.currentYear || 2026,
      tag: 'CONTRATO LEYENDA',
      text: `Fichas por ${targetTeamName}: sustituyes a ${worstDriverReplaced.name} y formas pareja con ${bestDriverStays.name}.`
    }
  ].slice(-60);

  state.contractModalOpen = false;
  state.contractConfirmModal = {
    title: 'CONTRATO FIRMADO',
    message: `Has fichado por <b>${escapeHtml(targetTeamName)}</b> (+€${(signingBonus / 1000000).toFixed(1)}M). Sustituyes a <b>${escapeHtml(worstDriverReplaced.name)}</b> (OVR ${safeNum(worstDriverReplaced.ovr, 80)}) y compartirás box con <b>${escapeHtml(bestDriverStays.name)}</b> (OVR ${safeNum(bestDriverStays.ovr, 85)}).`
  };

  saveGame();
  render();
}

function renderContractModal() {
  if (!state.contractModalOpen || !state.contractOffers) return '';
  const data = state.contractOffers;
  const isEnd = data.reason === 'endseason';
  const interestMap = state.teamInterest || {};

  return `<div class="race-modal-backdrop" id="contractModalBackdrop">
    <div class="contract-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>📝 ${isEnd ? `MERCADO FIN DE TEMPORADA ${data.year}` : `MERCADO MITAD DE TEMPORADA (R${data.round || 12})`}</h2>
        <button type="button" class="tutorial-close-btn" id="closeContractModalBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>
      <p style="font-size:12.5px;color:#c2c8d4;line-height:1.45;margin:0 0 10px">
        ${isEnd
          ? 'Has completado el campeonato en modo LEYENDA. Decide si renuevas con tu escudería o aceptas una oferta firme (≥75% de interés).'
          : `Llegamos al ecuador del mundial (R${data.round || 12}). Los equipos interesados (≥75%) te presentan contrato inmediato.`}
      </p>

      <div class="contract-offers-list">
        ${data.renewalOffer ? `<div class="contract-offer-card renewal">
          <div class="contract-offer-head">
            <strong style="font-size:15px">${teamFlag(data.renewalOffer.team)} ${escapeHtml(data.renewalOffer.team)} · RENOVACIÓN</strong>
            <span class="team-pace-pill">RITMO ${data.renewalOffer.pace}</span>
          </div>
          <div class="contract-offer-meta">
            <span>🤝 Confianza: ${data.renewalOffer.confidence}%</span>
            <span>💶 Prima: €${data.renewalOffer.salaryMillion}M</span>
            <span>🎯 ${escapeHtml(data.renewalOffer.objectiveLabel)}</span>
          </div>
          <button type="button" class="primary-btn" id="renewContractBtn" style="width:100%">RENOVAR CON ${escapeHtml(data.renewalOffer.team.toUpperCase())}</button>
        </div>` : `<div class="contract-offer-card">
          <strong style="font-size:13px;color:#f59e0b">⚠ Tu equipo actual (${escapeHtml(state.selectedTeam || '')}) exige mejores resultados</strong>
          <small style="color:#9aa3b2">Confianza actual: ${safeNum(state.teamConfidence, 50)}% (mínimo 45% para oferta de renovación).</small>
        </div>`}

        ${data.transferOffers.length
          ? data.transferOffers.map((offer) => {
              const imgSrc = carImage(offer.team);
              return `<div class="contract-offer-card">
                <div class="contract-offer-head">
                  <div>
                    <strong style="font-size:15px">${teamFlag(offer.team)} ${escapeHtml(offer.team)}</strong>
                    <div style="font-size:11px;color:#38c88b;font-weight:700">Interés ${offer.interest}% · OFERTA OFICIAL</div>
                  </div>
                  ${imgSrc ? `<img class="championship-car" src="${imgSrc}" alt="${escapeHtml(offer.team)}" onerror="this.classList.add('img-missing')">` : ''}
                </div>
                <div class="contract-offer-meta">
                  <span>🏎 RITMO ${offer.pace}</span>
                  <span>💶 Prima €${offer.salaryMillion}M</span>
                  <span>🎯 ${escapeHtml(offer.objectiveLabel)}</span>
                </div>
                ${offer.bestDriverStays && offer.worstDriverReplaced ? `<div style="font-size:11.5px;color:#d6dbe3;background:#121720;padding:7px 9px;border-radius:6px">
                  ✔ Se queda como compañero: <b>${escapeHtml(offer.bestDriverStays.name)}</b> (OVR ${offer.bestDriverStays.ovr})<br>
                  ✖ Sustituyes a: <b>${escapeHtml(offer.worstDriverReplaced.name)}</b> (OVR ${offer.worstDriverReplaced.ovr})
                </div>` : ''}
                <button type="button" class="primary-btn" data-sign-legend-team="${escapeHtml(offer.team)}" style="width:100%">FICHAR POR ${escapeHtml(offer.team.toUpperCase())}</button>
              </div>`;
            }).join('')
          : `<div class="contract-offer-card">
              <strong style="font-size:13px">Sin ofertas externas todavía (&lt;75% de interés)</strong>
              <small style="color:#9aa3b2">Sigue superando a tu compañero y entrando en Q2/Q3/puntos. Equipo más cercano: ${(() => {
                const top = getActiveTeams().filter(([n]) => n !== state.selectedTeam).sort((a, b) => safeNum(interestMap[b[0]], 0) - safeNum(interestMap[a[0]], 0))[0];
                return top ? `${top[0]} (${Math.round(safeNum(interestMap[top[0]], 0))}%)` : '-';
              })()}</small>
            </div>`}
      </div>

      <button type="button" class="ghost-btn" id="dismissContractModalBtn" style="width:100%;color:#fff;border-color:#48515e">
        ${isEnd ? 'CONTINUAR AL RESUMEN DE TEMPORADA' : 'SEGUIR COMPITIENDO EN LA TEMPORADA'}
      </button>
    </div>
  </div>`;
}

function renderContractConfirmModal() {
  if (!state.contractConfirmModal) return '';
  return `<div class="race-modal-backdrop" id="contractConfirmBackdrop">
    <div class="contract-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>🏆 ${escapeHtml(state.contractConfirmModal.title)}</h2>
        <button type="button" class="tutorial-close-btn" id="closeContractConfirmBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>
      <p style="font-size:14px;line-height:1.55;color:#e5e9f0;margin:0 0 16px">${state.contractConfirmModal.message}</p>
      <button type="button" class="primary-btn" id="okContractConfirmBtn" style="width:100%">ACEPTAR Y CONTINUAR</button>
    </div>
  </div>`;
}

function renderSponsorModal() {
  if (!state.sponsorModalOpen) return '';
  const year = state.currentYear || 2026;
  const team = state.selectedTeam || getActiveTeams()[0][0];
  const obj = teamObjective(team);
  const targetPos = obj.targetPos || 5;
  const minRacePos = obj.raceGoalPos || 10;
  const draftPri = state.sponsorDraftPrimary || SPONSOR_CATALOG.primary[1].id;
  const draftSec = Array.isArray(state.sponsorDraftSecondary) ? state.sponsorDraftSecondary : [];
  const ready = Boolean(getPrimarySponsorById(draftPri) && draftSec.length === 2);

  return `<div class="race-modal-backdrop" id="sponsorModalBackdrop">
    <div class="sponsor-modal-card" role="dialog" aria-modal="true">
      <div class="race-modal-head">
        <h2>🏷️ PATROCINADORES · TEMPORADA ${year}</h2>
        <button type="button" class="tutorial-close-btn" id="closeSponsorModalBtn" style="color:#fff;border-color:#48515e">✕</button>
      </div>
      <p style="font-size:12.5px;color:#c2c8d4;line-height:1.45;margin:0 0 10px">
        Firma tus contratos antes del primer GP: elige <b>1 patrocinador principal</b> (objetivo anual + prima por podio) y <b>2 patrocinadores secundarios</b> (fijo + bonus por carrera).
      </p>

      <div class="race-kicker" style="margin-top:6px">
        <span>1. PATROCINADOR PRINCIPAL</span>
        <b>${getPrimarySponsorById(draftPri)?.name || '1 / 1'}</b>
      </div>
      <div class="sponsor-pick-grid">
        ${SPONSOR_CATALOG.primary.map((sp) => {
          const isSel = draftPri === sp.id;
          return `<button type="button" class="sponsor-pick-card ${isSel ? 'selected' : ''}" data-pick-primary-sp="${sp.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong>${escapeHtml(sp.name)}</strong>
              <span class="sponsor-tier-badge">${escapeHtml(sp.tierLabel)}</span>
            </div>
            <small>${escapeHtml(sp.desc(targetPos))}</small>
            <small style="color:#5ef29d">Fin temporada: +€${(sp.seasonBonus / 1000000).toFixed(1)}M · Podio: +€${Math.round(sp.podiumBonus / 1000)}K</small>
          </button>`;
        }).join('')}
      </div>

      <div class="race-kicker" style="margin-top:6px">
        <span>2. PATROCINADORES SECUNDARIOS (${draftSec.length}/2)</span>
        <b>ELIGE 2 MARCAS</b>
      </div>
      <div class="sponsor-pick-grid">
        ${SPONSOR_CATALOG.secondary.map((sp) => {
          const isSel = draftSec.includes(sp.id);
          return `<button type="button" class="sponsor-pick-card ${isSel ? 'selected' : ''}" data-pick-secondary-sp="${sp.id}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong>${escapeHtml(sp.name)}</strong>
              <span class="sponsor-tier-badge">${escapeHtml(sp.tierLabel)}</span>
            </div>
            <small>${escapeHtml(sp.desc(minRacePos))}</small>
          </button>`;
        }).join('')}
      </div>

      <button type="button" class="primary-btn" id="confirmSponsorsBtn" style="width:100%" ${ready ? '' : 'disabled'}>
        ${ready ? `CONFIRMAR PATROCINADORES (${year})` : `SELECCIONA 1 PRINCIPAL Y 2 SECUNDARIOS (${draftSec.length}/2)`}
      </button>
    </div>
  </div>`;
}

let circuitPreviewState = null;

function parseSvgStartPoint(svgPath) {
  const m = String(svgPath || '').match(/M\s*([+-]?\d+(?:\.\d+)?)[,\s]+([+-]?\d+(?:\.\d+)?)/i);
  if (m) {
    return { x: Number(m[1]), y: Number(m[2]) };
  }
  return { x: 150, y: 100 };
}

function resolveCircuitPreviewData(circuitId, roundNum = null) {
  const cleanId = String(circuitId || '').trim();
  const rIdx = Number(roundNum) > 0 ? Number(roundNum) - 1 : -1;
  const cal = getActiveCalendar();
  const activeRow = (rIdx >= 0 && cal[rIdx]) ? cal[rIdx] : cal.find((r) => r && r[6] === cleanId);
  const draftRows = getDraftCalendar();
  const draftMatch = cleanId ? draftRows.find((c) => c && c.id === cleanId) : null;
  const catalogMatch = cleanId ? getUnifiedCircuitCatalog().find((c) => c && c.id === cleanId) : null;
  const metaMatch = (cleanId && (getCircuitEntryById(cleanId) || circuitMetaById[cleanId] || customCircuitRegistry[cleanId]))
    || (activeRow ? resolveCircuitMeta(activeRow[1], activeRow[2]) : null);

  const merged = {
    ...(metaMatch || {}),
    ...(catalogMatch || {}),
    ...(draftMatch || {})
  };
  const id = merged.id || cleanId || activeRow?.[6] || '';
  const country = merged.country || activeRow?.[1] || '';
  const circuit = merged.circuit || activeRow?.[2] || country || '';
  if (!country && !circuit) return null;

  const laps = Number.isFinite(Number(merged.laps)) ? Number(merged.laps) : (Number.isFinite(Number(activeRow?.[3])) ? Number(activeRow[3]) : null);
  const rain = Number.isFinite(Number(merged.rain)) ? Number(merged.rain) : (Number.isFinite(Number(activeRow?.[4])) ? Number(activeRow[4]) : null);
  const temp = Number.isFinite(Number(merged.temp)) ? Number(merged.temp) : (Number.isFinite(Number(activeRow?.[5])) ? Number(activeRow[5]) : null);
  const baseLapTime = Number.isFinite(Number(merged.baseLapTime)) && Number(merged.baseLapTime) > 30
    ? Number(merged.baseLapTime)
    : (Number.isFinite(Number(activeRow?.[8])) && Number(activeRow[8]) > 30 ? Number(activeRow[8]) : (id && circuitLapTimesById[id] ? circuitLapTimesById[id] : null));
  const rawLengthKm = merged.lengthKm ?? merged.length ?? merged.distanceKm;
  const lengthKm = Number.isFinite(Number(rawLengthKm)) && Number(rawLengthKm) > 0 ? Number(rawLengthKm) : null;
  const traits = id ? getCircuitTraits(id) : null;
  const tyreWear = Number.isFinite(Number(merged.tyreWear)) ? Number(merged.tyreWear) : (traits && Number.isFinite(Number(traits.tyreWear)) ? Number(traits.tyreWear) : null);
  const overtake = Number.isFinite(Number(merged.overtake)) ? Number(merged.overtake) : (traits && Number.isFinite(Number(traits.overtake)) ? Number(traits.overtake) : null);
  const downforceRaw = merged.downforce || merged.aero || merged.aeroLoad || '';
  const downforce = typeof downforceRaw === 'string' ? downforceRaw.trim() : '';

  const svgPath = (id && circuitTracksById[id])
    || merged.svgPath
    || (typeof activeRow?.[9] === 'string' && activeRow[9].trim() ? activeRow[9].trim() : '')
    || DEFAULT_CUSTOM_CIRCUIT_SVG;

  const flag = merged.flag || flagFor(country, id);

  return {
    id,
    country,
    circuit,
    flag,
    svgPath,
    laps,
    lengthKm,
    baseLapTime,
    tyreWear,
    overtake,
    downforce,
    rain,
    temp
  };
}

function renderCircuitPreviewModal() {
  if (!circuitPreviewState) return '';
  const data = resolveCircuitPreviewData(circuitPreviewState.circuitId, circuitPreviewState.roundNum);
  if (!data) return '';

  const isEn = appSettings.lang === 'en';
  const startPt = parseSvgStartPoint(data.svgPath);
  const specs = [];

  if (Number.isFinite(data.laps) && data.laps > 0) {
    specs.push({
      label: isEn ? 'Laps' : 'Vueltas',
      value: `${Math.round(data.laps)}`
    });
  }
  if (Number.isFinite(data.lengthKm) && data.lengthKm > 0) {
    specs.push({
      label: isEn ? 'Track Length' : 'Longitud',
      value: `${Number(data.lengthKm).toFixed(3).replace(/\.?0+$/, '')} km`
    });
  }
  if (Number.isFinite(data.baseLapTime) && data.baseLapTime > 30) {
    specs.push({
      label: isEn ? 'Ref. Lap Time' : 'Tiempo de referencia',
      value: formatLapTime(data.baseLapTime)
    });
  }
  if (Number.isFinite(data.tyreWear)) {
    const wearLabel = data.tyreWear >= 1.12
      ? (isEn ? 'High' : 'Alto')
      : data.tyreWear >= 0.97
        ? (isEn ? 'Medium' : 'Medio')
        : (isEn ? 'Low' : 'Bajo');
    specs.push({
      label: isEn ? 'Tyre Wear' : 'Desgaste neumáticos',
      value: `${wearLabel} (${data.tyreWear.toFixed(2)}×)`
    });
  }
  if (data.downforce) {
    specs.push({
      label: isEn ? 'Downforce' : 'Carga aerodinámica',
      value: data.downforce
    });
  }
  if (Number.isFinite(data.overtake)) {
    const ovtLabel = data.overtake >= 1.2
      ? (isEn ? 'Easy' : 'Fácil')
      : data.overtake >= -0.5
        ? (isEn ? 'Medium' : 'Media')
        : (isEn ? 'Hard' : 'Difícil');
    specs.push({
      label: isEn ? 'Overtaking' : 'Adelantamiento',
      value: ovtLabel
    });
  }
  if (Number.isFinite(data.rain)) {
    specs.push({
      label: isEn ? 'Rain Chance' : 'Prob. lluvia',
      value: `${Math.round(data.rain * 100)}%`
    });
  }
  if (Number.isFinite(data.temp)) {
    specs.push({
      label: isEn ? 'Ambient Temp' : 'Temperatura',
      value: `${Math.round(data.temp)}°C`
    });
  }

  return `<div class="circuit-preview-backdrop" id="circuitPreviewBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(data.circuit)}">
    <div class="circuit-preview-card">
      <div class="circuit-preview-head">
        <div class="circuit-preview-title-wrap">
          <span class="circuit-preview-flag flag-emoji">${data.flag}</span>
          <div class="circuit-preview-title-text">
            <h2>${escapeHtml(data.country)}</h2>
            <p>${escapeHtml(data.circuit)}</p>
          </div>
        </div>
        <button type="button" class="circuit-preview-close" id="closeCircuitPreviewX" aria-label="${isEn ? 'Close' : 'Cerrar'}">✕</button>
      </div>

      <div class="circuit-preview-stage">
        <svg viewBox="0 0 300 200" class="circuit-preview-svg" id="circuitPreviewSvg">
          <path d="${escapeHtml(data.svgPath)}" fill="none" stroke="rgba(228, 35, 46, 0.22)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"></path>
          <path id="circuitPreviewTrackPath" d="${escapeHtml(data.svgPath)}" fill="none" stroke="#dbe2ec" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"></path>
          <g id="circuitPreviewStartMarker">
            <circle cx="${startPt.x.toFixed(1)}" cy="${startPt.y.toFixed(1)}" r="7.5" fill="none" stroke="#e10600" stroke-width="1.6" opacity="0.85"></circle>
            <circle cx="${startPt.x.toFixed(1)}" cy="${startPt.y.toFixed(1)}" r="3.8" fill="#e10600" stroke="#ffffff" stroke-width="1.4"></circle>
          </g>
        </svg>
        <div class="circuit-preview-caption">
          <span>${isEn ? 'CIRCUIT TELEMETRY MAP' : 'MAPA TELEMÉTRICO DEL TRAZADO'}</span>
          <span class="circuit-preview-meta-dot"><i></i> ${isEn ? 'START / FINISH' : 'META / SALIDA'}</span>
        </div>
      </div>

      ${specs.length ? `<div class="circuit-preview-specs">
        ${specs.map((sp) => `<div class="circuit-preview-spec">
          <span>${escapeHtml(sp.label)}</span>
          <strong>${escapeHtml(sp.value)}</strong>
        </div>`).join('')}
      </div>` : ''}

      <div class="circuit-preview-footer">
        <button type="button" class="ghost-btn" id="closeCircuitPreviewBtn">${isEn ? 'Close' : 'Cerrar'}</button>
      </div>
    </div>
  </div>`;
}

function mountCircuitPreviewModal() {
  const root = document.querySelector('#circuitPreviewRoot');
  if (!root) return;
  root.innerHTML = renderCircuitPreviewModal();

  if (!circuitPreviewState) return;

  const pathEl = document.querySelector('#circuitPreviewTrackPath');
  const markerEl = document.querySelector('#circuitPreviewStartMarker');
  if (pathEl && markerEl && typeof pathEl.getPointAtLength === 'function') {
    try {
      const pt = pathEl.getPointAtLength(0);
      if (pt && Number.isFinite(pt.x) && Number.isFinite(pt.y)) {
        markerEl.innerHTML = `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="7.5" fill="none" stroke="#e10600" stroke-width="1.6" opacity="0.85"></circle>
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.8" fill="#e10600" stroke="#ffffff" stroke-width="1.4"></circle>`;
      }
    } catch (_) {
      // Fallback already positioned from leading M coordinate
    }
  }

  const backdrop = document.querySelector('#circuitPreviewBackdrop');
  if (backdrop) {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeCircuitPreviewModal();
    };
  }
  const closeX = document.querySelector('#closeCircuitPreviewX');
  if (closeX) closeX.onclick = () => closeCircuitPreviewModal();
  const closeBtn = document.querySelector('#closeCircuitPreviewBtn');
  if (closeBtn) closeBtn.onclick = () => closeCircuitPreviewModal();
}

function openCircuitPreviewModal(circuitId, roundNum = null) {
  const data = resolveCircuitPreviewData(circuitId, roundNum);
  if (!data) return;
  circuitPreviewState = { circuitId: data.id || circuitId, roundNum };
  mountCircuitPreviewModal();
}

function closeCircuitPreviewModal() {
  if (!circuitPreviewState) return;
  circuitPreviewState = null;
  mountCircuitPreviewModal();
  if (typeof syncNativeBackState === 'function') syncNativeBackState();
}

function bindCircuitFlagButtons(scope = document) {
  if (!scope || typeof scope.querySelectorAll !== 'function') return;
  scope.querySelectorAll('[data-preview-circuit-id]').forEach((btn) => {
    btn.onclick = (event) => {
      if (event) event.stopPropagation();
      openCircuitPreviewModal(btn.dataset.previewCircuitId, btn.dataset.previewRound);
    };
  });
}

let driverProfileState = null;

function formatCareerStatValue(val) {
  const num = safeNum(val, 0);
  if (Math.abs(num - Math.round(num)) < 0.001) {
    return Math.round(num).toLocaleString(appSettings.lang === 'en' ? 'en-US' : 'es-ES');
  }
  return Number(num.toFixed(1)).toLocaleString(appSettings.lang === 'en' ? 'en-US' : 'es-ES');
}

function openDriverProfileModal(driverIdOrName) {
  const ident = resolveDriverIdentity(driverIdOrName);
  if (!ident) return;
  driverProfileState = {
    driverId: ident.id,
    fallbackName: ident.name,
    fallbackTeam: ident.team
  };
  mountDriverProfileModal();
}

function closeDriverProfileModal() {
  if (!driverProfileState) return;
  driverProfileState = null;
  mountDriverProfileModal();
}

function renderDriverProfileModal() {
  if (!driverProfileState) return '';
  const ident = resolveDriverIdentity(driverProfileState.driverId, driverProfileState.fallbackTeam)
    || resolveDriverIdentity(driverProfileState.fallbackName, driverProfileState.fallbackTeam);
  if (!ident) return '';

  const isEn = appSettings.lang === 'en';
  const combined = getCombinedDriverStats(ident.id);
  const onF1Grid = Boolean(ident.isPlayer || ident.onF1Grid);
  const team = onF1Grid ? (ident.team || (ident.isPlayer ? (state.selectedTeam || 'GP') : 'GP')) : '';
  const teamAccent = onF1Grid ? teamHexColor(team) : '#e10600';
  const carImg = onF1Grid && team ? carImage(team) : '';
  const catInfo = formatDriverCategoryBadge(ident.category, isEn);
  const isDebut = !ident.isPlayer && combined.total.gps === 0;
  const curYear = safeNum(state?.currentYear, 2026);

  const kpis = [
    {
      key: 'championships',
      label: t('dpChampionships'),
      total: combined.total.championships,
      featured: true
    },
    {
      key: 'wins',
      label: t('dpWins'),
      total: combined.total.wins
    },
    {
      key: 'podiums',
      label: t('dpPodiums'),
      total: combined.total.podiums
    },
    {
      key: 'poles',
      label: t('dpPoles'),
      total: combined.total.poles
    },
    {
      key: 'gps',
      label: t('dpGps'),
      total: combined.total.gps
    },
    {
      key: 'fastestLaps',
      label: t('dpFastestLaps'),
      total: combined.total.fastestLaps
    },
    {
      key: 'careerPoints',
      label: t('dpPoints'),
      total: combined.total.careerPoints
    }
  ];

  // Build full F1 season-by-season history (real seasons up to 2025 + PITWALL 26 2026+ + live current season)
  const gameSeasons = [...(combined.game.seasons || [])];
  const currentYearArchived = gameSeasons.some((s) => s.year === curYear);
  const orderedStandings = [...(state?.currentStandings || [])].sort((a, b) => safeNum(b[2], 0) - safeNum(a[2], 0));
  const curIdx = orderedStandings.findIndex((r) => (ident.isPlayer ? r[0] === 'TU' : r[0] === ident.name));
  const curPts = curIdx >= 0 ? safeNum(orderedStandings[curIdx][2], 0) : 0;
  const curTally = state?.seasonDriverTallies?.[ident.id] || { gps: 0, wins: 0, podiums: 0, poles: 0 };
  const hasLiveActivity = !currentYearArchived && (curIdx >= 0 || safeNum(curTally.gps, 0) > 0) && ((state?.completedResults?.length || 0) > 0 || safeNum(curTally.poles, 0) > 0);

  const historyRows = [];
  if (hasLiveActivity) {
    historyRows.push({
      year: curYear,
      team: team || catInfo.label,
      position: curIdx >= 0 ? curIdx + 1 : '-',
      wins: safeNum(curTally.wins, 0),
      podiums: safeNum(curTally.podiums, 0),
      points: curPts,
      isLive: true,
      champion: false
    });
  }
  gameSeasons
    .filter((s) => !(hasLiveActivity && s.year === curYear))
    .sort((a, b) => b.year - a.year)
    .forEach((s) => {
      historyRows.push({
        year: s.year,
        team: s.team || team,
        position: s.position,
        wins: safeNum(s.wins, 0),
        podiums: safeNum(s.podiums, 0),
        points: safeNum(s.points, 0),
        isLive: false,
        champion: Boolean(s.champion || Number(s.position) === 1)
      });
    });

  if (!ident.isPlayer) {
    getRealDriverSeasons(ident.id).forEach((rs) => {
      if (historyRows.some((h) => h.year === rs.year)) return;
      historyRows.push({
        year: rs.year,
        team: rs.team || '',
        position: rs.position,
        wins: safeNum(rs.wins, 0),
        podiums: safeNum(rs.podiums, 0),
        points: safeNum(rs.points, 0),
        isLive: false,
        champion: Boolean(rs.champion || Number(rs.position) === 1),
        isReal: true
      });
    });
  }
  historyRows.sort((a, b) => b.year - a.year);

  const teamProfileKey = onF1Grid && team ? (resolveCanonicalTeamId(team) || team) : '';

  return `<div class="driver-profile-backdrop" id="driverProfileBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(ident.name)}">
    <div class="driver-profile-card" style="--dp-team-accent:${escapeHtml(teamAccent)}">
      <div class="dp-header">
        <div class="dp-identity">
          <span class="dp-flag flag-emoji">${ident.flag}</span>
          <div class="dp-name-block">
            <span class="dp-kicker">${t('dpTitle')}</span>
            <h2 class="dp-name">
              ${escapeHtml(ident.name)}
              ${ident.isPlayer && ident.name !== 'TU' ? `<span class="user-badge-pill">${t('youBadge')}</span>` : ''}
            </h2>
            ${onF1Grid ? `<div class="dp-team-row ${teamProfileKey ? 'team-clickable' : ''}" ${teamProfileKey ? `data-team-profile="${escapeHtml(teamProfileKey)}"` : ''}>
              ${iconTeam(teamColor(team))}
              <span class="dp-team-name">${teamFlag(team)} ${escapeHtml(team)}</span>
              ${carImg ? `<img class="dp-team-car" src="${carImg}" alt="${escapeHtml(team)}" onerror="this.classList.add('img-missing')">` : ''}
            </div>` : `<div class="dp-team-row dp-cat-row">
              <span class="driver-cat-pill cat-${catInfo.code.toLowerCase()}">${catInfo.code}</span>
              <span class="dp-team-name">${escapeHtml(catInfo.label)}</span>
              ${isDebut ? `<span class="driver-debut-pill">DEBUT</span>` : ''}
            </div>`}
          </div>
        </div>
        <div class="dp-header-right">
          <div class="dp-ovr-badge">
            <small>OVR</small>
            <strong>${ident.ovr}</strong>
          </div>
          <button type="button" class="dp-close-btn" id="closeDriverProfileX" aria-label="${t('dpClose')}">✕</button>
        </div>
      </div>

      <div class="dp-stats-grid">
        ${kpis.map((item) => `<div class="dp-stat-card ${item.featured ? 'featured' : ''} ${item.featured && item.total > 0 ? 'has-titles' : ''}">
          <div class="dp-stat-top">
            <span class="dp-stat-label">${item.featured ? '🏆 ' : ''}${escapeHtml(item.label)}</span>
            <strong class="dp-stat-total">${formatCareerStatValue(item.total)}</strong>
          </div>
        </div>`).join('')}
      </div>

      <div class="dp-history-box">
        <div class="dp-history-head">
          <strong>${t('dpHistoryTitle')}</strong>
          <span>${historyRows.length} ${historyRows.length === 1 ? t('season') : (isEn ? 'Seasons' : 'Temp.')}</span>
        </div>
        ${historyRows.length ? `<div class="f1-history-table-wrap">
          <table class="f1-history-table">
            <thead>
              <tr>
                <th>${t('dpColYear')}</th>
                <th>${t('dpColTeam')}</th>
                <th class="num">${t('dpColPos')}</th>
                <th class="num">${t('dpColWins')}</th>
                <th class="num">${t('dpColPodiums')}</th>
                <th class="num">${t('dpColPts')}</th>
              </tr>
            </thead>
            <tbody>
              ${historyRows.map((s) => `<tr class="${s.champion ? 'is-champ' : ''} ${s.isLive ? 'is-live' : ''}">
                <td>
                  <span class="dp-year-pill ${s.champion ? 'champ' : s.isLive ? 'live' : ''}">${s.year}</span>
                </td>
                <td class="team-cell">
                  <span class="hist-team-txt">${teamFlag(s.team)} ${escapeHtml(s.team || '-')}</span>
                  ${s.champion ? `<span class="dp-champ-tag">🏆</span>` : ''}
                  ${s.isLive ? `<span class="hist-live-tag">${t('dpCurrentSeason')}</span>` : ''}
                </td>
                <td class="num"><b>P${s.position || '-'}</b></td>
                <td class="num">${safeNum(s.wins, 0)}</td>
                <td class="num">${safeNum(s.podiums, 0)}</td>
                <td class="num"><b>${formatCareerStatValue(s.points)}</b></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>` : `<div class="dp-history-empty">${t('dpNoHistory')}</div>`}
      </div>

      <div class="dp-footer">
        <button type="button" class="ghost-btn" id="closeDriverProfileBtn">${t('dpClose')}</button>
      </div>
    </div>
  </div>`;
}

function mountDriverProfileModal() {
  const root = document.querySelector('#driverProfileRoot');
  if (!root) return;
  root.innerHTML = renderDriverProfileModal();
  if (!driverProfileState) return;

  const backdrop = document.querySelector('#driverProfileBackdrop');
  if (backdrop) {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeDriverProfileModal();
    };
  }
  const closeX = document.querySelector('#closeDriverProfileX');
  if (closeX) closeX.onclick = () => closeDriverProfileModal();
  const closeBtn = document.querySelector('#closeDriverProfileBtn');
  if (closeBtn) closeBtn.onclick = () => closeDriverProfileModal();
  bindTeamProfileTriggers(root);
  if (typeof syncNativeBackState === 'function') syncNativeBackState();
}

function bindDriverProfileTriggers(scope = document) {
  if (!scope || typeof scope.querySelectorAll !== 'function') return;
  scope.querySelectorAll('[data-driver-profile]').forEach((el) => {
    el.onclick = (event) => {
      if (event?.target?.closest) {
        const innerInteractive = event.target.closest('button, a, input, select, [data-action], [data-team-profile]');
        if (innerInteractive && innerInteractive !== el) {
          return;
        }
      }
      if (event) event.stopPropagation();
      const targetKey = el.dataset.driverProfile;
      if (targetKey) {
        if (teamProfileState) {
          teamProfileState = null;
          mountTeamProfileModal();
        }
        openDriverProfileModal(targetKey);
      }
    };
  });
}

let teamProfileState = null;

function openTeamProfileModal(teamNameOrId) {
  const teamId = resolveCanonicalTeamId(teamNameOrId);
  if (!teamId && !teamNameOrId) return;
  teamProfileState = {
    teamId: teamId || null,
    teamName: teamNameOrId
  };
  mountTeamProfileModal();
}

function closeTeamProfileModal() {
  if (!teamProfileState) return;
  teamProfileState = null;
  mountTeamProfileModal();
}

function renderTeamProfileModal() {
  if (!teamProfileState) return '';
  const data = getCombinedTeamStats(teamProfileState.teamId || teamProfileState.teamName);
  if (!data) return '';
  const isEn = appSettings.lang === 'en';
  const kpis = [
    { key: 'constructorsTitles', label: t('tpConstructorsTitles'), total: data.total.constructorsTitles, featured: true },
    { key: 'driversTitles', label: t('tpDriversTitles'), total: data.total.driversTitles },
    { key: 'wins', label: t('tpWins'), total: data.total.wins },
    { key: 'podiums', label: t('tpPodiums'), total: data.total.podiums },
    { key: 'poles', label: t('tpPoles'), total: data.total.poles },
    { key: 'gps', label: t('tpGps'), total: data.total.gps }
  ];

  return `<div class="driver-profile-backdrop" id="teamProfileBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(data.teamName)}">
    <div class="driver-profile-card team-profile-card" style="--dp-team-accent:${escapeHtml(data.accent)}">
      <div class="dp-header">
        <div class="dp-identity">
          <span class="dp-flag flag-emoji">${data.flag}</span>
          <div class="dp-name-block">
            <span class="dp-kicker">${t('tpTitle')}</span>
            <h2 class="dp-name">${escapeHtml(data.teamName)}</h2>
            <div class="dp-team-row">
              ${iconTeam(data.color)}
              ${data.carImg ? `<img class="tp-team-car" src="${data.carImg}" alt="${escapeHtml(data.teamName)}" onerror="this.classList.add('img-missing')">` : ''}
              ${data.teamId === 'cadillac' && data.historySeasons.length === 0 ? `<span class="driver-debut-pill">${t('tpCadillacNote')}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="dp-header-right">
          <div class="dp-ovr-badge">
            <small>PACE</small>
            <strong>${Math.round(teamPace(data.teamName))}</strong>
          </div>
          <button type="button" class="dp-close-btn" id="closeTeamProfileX" aria-label="${t('dpClose')}">✕</button>
        </div>
      </div>

      ${data.drivers.length ? `<div class="tp-drivers-box">
        <span class="tp-drivers-label">${t('tpCurrentDrivers')}</span>
        <div class="tp-drivers-row">
          ${data.drivers.map((drv) => `<button type="button" class="tp-driver-chip driver-clickable" data-driver-profile="${escapeHtml(drv.isPlayer ? 'TU' : drv.id)}">
            <span class="flag-emoji">${drv.flag}</span>
            <span class="tp-driver-name">${escapeHtml(drv.name)}${drv.isPlayer && drv.name !== 'TU' ? ` <span class="user-badge-pill">${t('youBadge')}</span>` : ''}</span>
            <b class="tp-driver-ovr">OVR ${drv.ovr}</b>
          </button>`).join('')}
        </div>
      </div>` : ''}

      <div class="dp-stats-grid">
        ${kpis.map((item) => `<div class="dp-stat-card ${item.featured ? 'featured' : ''} ${item.featured && item.total > 0 ? 'has-titles' : ''}">
          <div class="dp-stat-top">
            <span class="dp-stat-label">${item.featured ? '🏆 ' : ''}${escapeHtml(item.label)}</span>
            <strong class="dp-stat-total">${formatCareerStatValue(item.total)}</strong>
          </div>
        </div>`).join('')}
      </div>

      <div class="dp-history-box">
        <div class="dp-history-head">
          <strong>${t('tpHistoryTitle')}</strong>
          <span>${data.historySeasons.length} ${data.historySeasons.length === 1 ? t('season') : (isEn ? 'Seasons' : 'Temp.')}</span>
        </div>
        ${data.historySeasons.length ? `<div class="f1-history-table-wrap">
          <table class="f1-history-table">
            <thead>
              <tr>
                <th>${t('dpColYear')}</th>
                <th class="num">${t('dpColPos')}</th>
                <th class="num">${t('dpColWins')}</th>
                <th class="num">${t('dpColPodiums')}</th>
                <th class="num">${t('dpColPts')}</th>
              </tr>
            </thead>
            <tbody>
              ${data.historySeasons.map((s) => `<tr class="${s.champion ? 'is-champ' : ''} ${s.isLive ? 'is-live' : ''}">
                <td>
                  <span class="dp-year-pill ${s.champion ? 'champ' : s.isLive ? 'live' : ''}">${s.year}</span>
                  ${s.champion ? ` <span class="dp-champ-tag">🏆</span>` : ''}
                  ${s.isLive ? ` <span class="hist-live-tag">${t('dpCurrentSeason')}</span>` : ''}
                </td>
                <td class="num"><b>P${s.position || '-'}</b></td>
                <td class="num">${safeNum(s.wins, 0)}</td>
                <td class="num">${safeNum(s.podiums, 0)}</td>
                <td class="num"><b>${formatCareerStatValue(s.points)}</b></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>` : `<div class="dp-history-empty">${t('tpNoHistory')}</div>`}
      </div>

      <div class="dp-footer">
        <button type="button" class="ghost-btn" id="closeTeamProfileBtn">${t('dpClose')}</button>
      </div>
    </div>
  </div>`;
}

function mountTeamProfileModal() {
  const root = document.querySelector('#teamProfileRoot');
  if (!root) return;
  root.innerHTML = renderTeamProfileModal();
  if (!teamProfileState) return;

  const backdrop = document.querySelector('#teamProfileBackdrop');
  if (backdrop) {
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeTeamProfileModal();
    };
  }
  const closeX = document.querySelector('#closeTeamProfileX');
  if (closeX) closeX.onclick = () => closeTeamProfileModal();
  const closeBtn = document.querySelector('#closeTeamProfileBtn');
  if (closeBtn) closeBtn.onclick = () => closeTeamProfileModal();
  bindDriverProfileTriggers(root);
  if (typeof syncNativeBackState === 'function') syncNativeBackState();
}

function bindTeamProfileTriggers(scope = document) {
  if (!scope || typeof scope.querySelectorAll !== 'function') return;
  scope.querySelectorAll('[data-team-profile]').forEach((el) => {
    el.onclick = (event) => {
      if (event?.target?.closest) {
        const innerInteractive = event.target.closest('button, a, input, select, [data-action], [data-driver-profile]');
        if (innerInteractive && innerInteractive !== el) {
          return;
        }
      }
      if (event) event.stopPropagation();
      const targetKey = el.dataset.teamProfile;
      if (targetKey) {
        if (driverProfileState) {
          driverProfileState = null;
          mountDriverProfileModal();
        }
        openTeamProfileModal(targetKey);
      }
    };
  });
}

/* ---------- Trophy Room & H2H Modal ---------- */

let trophyRoomOpen = false;

function closeTrophyRoomModal() {
  if (!trophyRoomOpen) return;
  trophyRoomOpen = false;
  mountTrophyRoomModal();
}

function renderTrophyRoomModal() {
  if (!trophyRoomOpen) return '';
  const isEn = appSettings.lang === 'en';
  const team = state.selectedTeam || getActiveTeams()[0]?.[0] || 'McLarei Racing';
  const mate = getActivePlayerTeammate(team, state);
  const mateName = mate ? mate.name : (state.selectedTeammate || (isEn ? 'Teammate' : 'Compañero'));
  const gameDrv = getCombinedDriverStats('TU').game || createEmptyGameStatsEntry();
  const wdcTitles = Math.max(
    safeNum(gameDrv.championships, 0),
    (state.careerHistory || []).filter((h) => Number(h?.position) === 1).length
  );
  const wccTitles = (state.careerHistory || []).filter((h) => Number(h?.constructorPos) === 1).length;

  const h2h = ensureH2HStats(state);
  const hs = h2h.season || createZeroH2HBlock();
  const hc = h2h.career || createZeroH2HBlock();

  const circuitRows = Object.values(ensureCircuitTrophyStats(state))
    .filter((r) => r && safeNum(r.races, 0) > 0)
    .sort((a, b) =>
      safeNum(b.wins, 0) - safeNum(a.wins, 0) ||
      safeNum(b.podiums, 0) - safeNum(a.podiums, 0) ||
      safeNum(a.bestPos, 99) - safeNum(b.bestPos, 99) ||
      safeNum(b.poles, 0) - safeNum(a.poles, 0)
    );

  const trophyKpis = [
    { icon: '🏆', label: isEn ? 'WDC Titles' : 'Mundiales Pilotos', val: wdcTitles, gold: wdcTitles > 0 },
    { icon: '🛡️', label: isEn ? 'WCC Titles' : 'Mundiales Const.', val: wccTitles, gold: wccTitles > 0 },
    { icon: '🥇', label: isEn ? 'GP Wins' : 'Victorias GP', val: safeNum(gameDrv.wins, 0) },
    { icon: '🍾', label: isEn ? 'GP Podiums' : 'Podios GP', val: safeNum(gameDrv.podiums, 0) },
    { icon: '⚡', label: isEn ? 'Poles' : 'Pole Positions', val: safeNum(gameDrv.poles, 0) },
    { icon: '⏱️', label: isEn ? 'Fastest Laps' : 'Vueltas Rápidas', val: safeNum(gameDrv.fastestLaps, 0) },
    { icon: '🏁', label: isEn ? 'GPs Raced' : 'GPs Disputados', val: safeNum(gameDrv.gps, 0) },
    { icon: '📊', label: isEn ? 'Career Points' : 'Puntos Totales', val: formatCareerStatValue(gameDrv.careerPoints) }
  ];

  const renderH2HRows = (blk) => {
    const metrics = [
      { label: isEn ? 'Qualifying' : 'Clasificación', a: safeNum(blk.qualiTu, 0), b: safeNum(blk.qualiMate, 0) },
      { label: isEn ? 'Race / Sprint' : 'Carrera / Sprint', a: safeNum(blk.raceTu, 0), b: safeNum(blk.raceMate, 0) },
      { label: isEn ? 'Points' : 'Puntos', a: Number(safeNum(blk.ptsTu, 0).toFixed(1)), b: Number(safeNum(blk.ptsMate, 0).toFixed(1)) },
      { label: isEn ? 'GP Podiums' : 'Podios GP', a: safeNum(blk.podiumsTu, 0), b: safeNum(blk.podiumsMate, 0) }
    ];
    return metrics.map((m) => {
      const tot = m.a + m.b;
      const pctA = tot > 0 ? Math.round((m.a / tot) * 100) : 50;
      const pctB = 100 - pctA;
      return `<div class="h2h-metric-row">
        <div class="h2h-metric-vals">
          <strong class="${m.a >= m.b ? 'lead' : ''}">${m.a}</strong>
          <span>${escapeHtml(m.label)}</span>
          <strong class="${m.b > m.a ? 'lead' : ''}">${m.b}</strong>
        </div>
        <div class="h2h-bar"><i class="h2h-tu" style="width:${pctA}%"></i><i class="h2h-mate" style="width:${pctB}%"></i></div>
      </div>`;
    }).join('');
  };

  return `<div class="driver-profile-backdrop" id="trophyRoomBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(t('trophyRoomTitle'))}">
    <div class="driver-profile-card trophy-room-card">
      <div class="dp-header">
        <div class="dp-identity">
          <span class="dp-flag">🏆</span>
          <div class="dp-name-block">
            <span class="dp-kicker">${escapeHtml(team)}</span>
            <h2 class="dp-name">${escapeHtml(t('trophyRoomTitle'))}</h2>
          </div>
        </div>
        <button type="button" class="dp-close-btn" id="closeTrophyRoomX" aria-label="${t('dpClose')}">✕</button>
      </div>

      <div class="trophy-section-block">
        <div class="trophy-sec-head">
          <strong>${isEn ? 'CAREER TROPHY CABINET' : 'VITRINA DE TROFEOS EN PARTIDA'}</strong>
          <span>${playerFlag()} ${escapeHtml(playerFullName())}</span>
        </div>
        <div class="trophy-kpi-grid">
          ${trophyKpis.map((k) => `<div class="trophy-kpi-cell ${k.gold ? 'gold' : ''}">
            <span>${k.icon} ${escapeHtml(k.label)}</span>
            <strong>${k.val}</strong>
          </div>`).join('')}
        </div>
      </div>

      <div class="trophy-section-block">
        <div class="trophy-sec-head">
          <strong>${isEn ? 'HEAD-TO-HEAD VS TEAMMATE' : 'CARA A CARA VS COMPAÑERO'}</strong>
          <span>${escapeHtml(playerFullName())} vs ${escapeHtml(mateName)}</span>
        </div>
        <div class="h2h-columns">
          <div class="h2h-card">
            <div class="h2h-card-title">${isEn ? `Season ${state.currentYear || 2026}` : `Temporada ${state.currentYear || 2026}`}</div>
            ${renderH2HRows(hs)}
          </div>
          <div class="h2h-card">
            <div class="h2h-card-title">${isEn ? 'Career Total' : 'Histórico en Partida'}</div>
            ${renderH2HRows(hc)}
          </div>
        </div>
      </div>

      <div class="trophy-section-block">
        <div class="trophy-sec-head">
          <strong>${isEn ? 'FAVORITE CIRCUITS' : 'CIRCUITOS FETICHE'}</strong>
          <span>${circuitRows.length} ${isEn ? 'tracks' : 'trazados'}</span>
        </div>
        ${circuitRows.length ? `<div class="fetish-list">
          ${circuitRows.slice(0, 8).map((c) => {
            const bestTxt = safeNum(c.bestPos, 99) < 99 ? `P${c.bestPos}` : 'DNF';
            return `<div class="fetish-row">
              <div class="fetish-left">
                <span class="flag-emoji">${flagFor(c.country, c.id)}</span>
                <div>
                  <strong>${escapeHtml(c.country || c.id)}</strong>
                  <small>${escapeHtml(c.circuit || '')}</small>
                </div>
              </div>
              <div class="fetish-stats">
                <span class="fetish-best">${isEn ? 'Best' : 'Mejor'} <b>${bestTxt}</b></span>
                <span>🥇 ${safeNum(c.wins, 0)}</span>
                <span>🍾 ${safeNum(c.podiums, 0)}</span>
                <span>⚡ ${safeNum(c.poles, 0)}</span>
              </div>
            </div>`;
          }).join('')}
        </div>` : `<div class="dp-history-empty">${isEn ? 'Complete your first Grand Prix to unlock circuit statistics.' : 'Completa tu primer Gran Premio para desbloquear tus circuitos fetiche.'}</div>`}
      </div>

      <div class="dp-footer">
        <button type="button" class="ghost-btn" id="closeTrophyRoomBtn">${t('dpClose')}</button>
      </div>
    </div>
  </div>`;
}

function mountTrophyRoomModal() {
  const root = document.querySelector('#trophyRoomRoot');
  if (!root) return;
  root.innerHTML = renderTrophyRoomModal();
  if (trophyRoomOpen) {
    const backdrop = document.querySelector('#trophyRoomBackdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeTrophyRoomModal();
      };
    }
    const closeX = document.querySelector('#closeTrophyRoomX');
    if (closeX) closeX.onclick = () => closeTrophyRoomModal();
    const closeBtn = document.querySelector('#closeTrophyRoomBtn');
    if (closeBtn) closeBtn.onclick = () => closeTrophyRoomModal();
  }
  if (typeof syncNativeBackState === 'function') syncNativeBackState();
}

/* ---------- 3-Card Quick Guide & About Support Modals ---------- */

let quickGuideOpen = false;
let quickGuideStep = 0;
let aboutSupportOpen = false;

function safeGetLocalStorage(key) {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch (_) {
    return null;
  }
}

function safeSetLocalStorage(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch (_) {
    // Ignore
  }
}

function closeQuickGuideModal(markSeen = true) {
  if (markSeen) safeSetLocalStorage(STORAGE_QUICK_GUIDE_KEY, '1');
  quickGuideOpen = false;
  mountQuickGuideModal();
}

function renderQuickGuideModal() {
  if (!quickGuideOpen) return '';
  const isEn = appSettings.lang === 'en';
  const cards = isEn ? [
    {
      icon: '🏁',
      badge: 'CARD 1 / 3',
      title: 'Weekend, Qualifying & Sprint',
      body: 'Configure your grid and calendar before each season, push through Q1/Q2/Q3, and toggle custom ⚡ Sprint weekends (Top 8 score 8-1 pts) before the main Grand Prix.'
    },
    {
      icon: '⛈️',
      badge: 'CARD 2 / 3',
      title: 'Dynamic Weather, Tyres & Pitlane',
      body: 'Monitor the 4 weather states (Dry, Cloudy, Light Rain [I], Heavy Rain [W]). Match your pace mode and tyres to track grip and nail the pit-stop minigame.'
    },
    {
      icon: '🏆',
      badge: 'CARD 3 / 3',
      title: 'R&D, Market & Trophy Room',
      body: 'Invest R&D points in engine, aero, chassis, and electronics, manage contracts in the Market, and track your career honours and H2H vs your teammate inside TEAM.'
    }
  ] : [
    {
      icon: '🏁',
      badge: 'TARJETA 1 / 3',
      title: 'Fin de semana, Quali y Sprint',
      body: 'Personaliza parrilla y calendario al empezar cada temporada, supera Q1/Q2/Q3 y activa ⚡ Sprint en cualquier GP (los 8 primeros suman 8-1 pts) antes de la carrera principal.'
    },
    {
      icon: '⛈️',
      badge: 'TARJETA 2 / 3',
      title: 'Clima dinámico, Gomas y Boxes',
      body: 'Atento a los 4 estados de pista (Seco, Nublado, Lluvia ligera [I] e Intensa [W]). Adapta tu ritmo y compuesto al agarre real y clava las paradas en el minijuego de boxes.'
    },
    {
      icon: '🏆',
      badge: 'TARJETA 3 / 3',
      title: 'I+D, Mercado y Sala de Trofeos',
      body: 'Mejora motor, aero, chasis y electrónica, ficha en el mercado entre temporadas y revisa tus títulos, circuitos fetiche y H2H vs tu compañero dentro de TEAM.'
    }
  ];

  const idx = Math.max(0, Math.min(cards.length - 1, quickGuideStep));
  const card = cards[idx];
  const isLast = idx >= cards.length - 1;

  return `<div class="tutorial-backdrop quick-guide-backdrop" id="quickGuideBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(t('quickGuideBtn'))}">
    <div class="tutorial-modal quick-guide-card">
      <div class="tutorial-head">
        <span class="tutorial-step-badge">${card.badge}</span>
        <button type="button" class="tutorial-close-btn" id="quickGuideCloseX" aria-label="${t('dpClose')}">✕</button>
      </div>
      <div class="tutorial-body">
        <div class="tutorial-icon">${card.icon}</div>
        <h2>${escapeHtml(card.title)}</h2>
        <p>${escapeHtml(card.body)}</p>
      </div>
      <div class="tutorial-dots">
        ${cards.map((_, i) => `<i class="${i === idx ? 'active' : ''}"></i>`).join('')}
      </div>
      <div class="tutorial-actions">
        <button type="button" class="ghost-btn" id="quickGuidePrevBtn" ${idx === 0 ? 'disabled' : ''}>← ${t('tutPrev')}</button>
        ${isLast
          ? `<button type="button" class="primary-btn" id="quickGuideDoneBtn">${t('quickGuideGotIt')}</button>`
          : `<button type="button" class="primary-btn" id="quickGuideNextBtn">${t('tutNext')} →</button>`
        }
      </div>
    </div>
  </div>`;
}

function renderAboutSupportModal() {
  if (!aboutSupportOpen) return '';
  const isEn = appSettings.lang === 'en';
  return `<div class="tutorial-backdrop quick-guide-backdrop" id="aboutSupportBackdrop" role="dialog" aria-modal="true" aria-label="${escapeHtml(t('aboutTitle'))}">
    <div class="tutorial-modal quick-guide-card">
      <div class="tutorial-head">
        <span class="tutorial-step-badge">${escapeHtml(t('aboutVersion'))}</span>
        <button type="button" class="tutorial-close-btn" id="aboutSupportCloseX" aria-label="${t('dpClose')}">✕</button>
      </div>
      <div class="tutorial-body">
        <div class="tutorial-icon">🏎️</div>
        <h2>${escapeHtml(t('aboutTitle'))}</h2>
        <p>${isEn
          ? 'PITWALL 26 is an independent motorsport management game crafted by Torres. No ads, no paywalls, and full offline save backup support. If you enjoy it, sharing it with fellow motorsport fans helps the project grow!'
          : 'PITWALL 26 es un juego independiente de gestión creado por Torres. Sin anuncios, sin muros de pago y con respaldo JSON completo. ¡Si te gusta, compartirlo con otros fans del automovilismo ayuda muchísimo a seguir mejorándolo!'}</p>
      </div>
      <div class="tutorial-actions">
        <button type="button" class="primary-btn" id="aboutSupportDoneBtn" style="flex:1">${t('dpClose')}</button>
      </div>
    </div>
  </div>`;
}

function mountQuickGuideModal() {
  const root = document.querySelector('#quickGuideRoot');
  if (!root) return;
  root.innerHTML = renderAboutSupportModal() || renderQuickGuideModal();

  if (aboutSupportOpen) {
    const backdrop = document.querySelector('#aboutSupportBackdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) {
          aboutSupportOpen = false;
          mountQuickGuideModal();
        }
      };
    }
    const closeX = document.querySelector('#aboutSupportCloseX');
    if (closeX) closeX.onclick = () => { aboutSupportOpen = false; mountQuickGuideModal(); };
    const doneBtn = document.querySelector('#aboutSupportDoneBtn');
    if (doneBtn) doneBtn.onclick = () => { aboutSupportOpen = false; mountQuickGuideModal(); };
  } else if (quickGuideOpen) {
    const backdrop = document.querySelector('#quickGuideBackdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeQuickGuideModal(true);
      };
    }
    const closeX = document.querySelector('#quickGuideCloseX');
    if (closeX) closeX.onclick = () => closeQuickGuideModal(true);
    const prevBtn = document.querySelector('#quickGuidePrevBtn');
    if (prevBtn) {
      prevBtn.onclick = () => {
        quickGuideStep = Math.max(0, quickGuideStep - 1);
        mountQuickGuideModal();
      };
    }
    const nextBtn = document.querySelector('#quickGuideNextBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        quickGuideStep = Math.min(2, quickGuideStep + 1);
        mountQuickGuideModal();
      };
    }
    const doneBtn = document.querySelector('#quickGuideDoneBtn');
    if (doneBtn) doneBtn.onclick = () => closeQuickGuideModal(true);
  }
  if (typeof syncNativeBackState === 'function') syncNativeBackState();
}

/* ---------- Android Hardware/Gesture Back Navigation ---------- */

function hasAnyOpenOverlay() {
  return Boolean(
    aboutSupportOpen ||
    quickGuideOpen ||
    trophyRoomOpen ||
    tutorialOpen ||
    driverProfileState ||
    teamProfileState ||
    circuitPreviewState ||
    preEditorSwapState ||
    preEditorConfirmModalOpen ||
    backupImportOpen ||
    state?.simGpModalOpen ||
    state?.strategyModalOpen ||
    state?.weatherRadarOpen ||
    state?.contractConfirmModal ||
    state?.contractModalOpen ||
    state?.sponsorModalOpen
  );
}

function canNavigateBack() {
  if (splashScreenActive) return false;
  if (hasAnyOpenOverlay()) return true;
  return appScreen !== 'menu';
}

function syncNativeBackState() {
  const canBack = canNavigateBack();
  if (typeof window !== 'undefined' && window.PitwallNative && typeof window.PitwallNative.setCanGoBack === 'function') {
    try {
      window.PitwallNative.setCanGoBack(Boolean(canBack));
    } catch (_) {
      // Ignore bridge error
    }
  }
}

function handleBackAction() {
  if (splashScreenActive) return false;
  if (aboutSupportOpen) {
    aboutSupportOpen = false;
    mountQuickGuideModal();
    return true;
  }
  if (quickGuideOpen) {
    closeQuickGuideModal(true);
    return true;
  }
  if (trophyRoomOpen) {
    closeTrophyRoomModal();
    return true;
  }
  if (tutorialOpen) {
    tutorialOpen = false;
    render();
    return true;
  }
  if (driverProfileState) {
    closeDriverProfileModal();
    return true;
  }
  if (teamProfileState) {
    closeTeamProfileModal();
    return true;
  }
  if (circuitPreviewState) {
    closeCircuitPreviewModal();
    return true;
  }
  if (preEditorSwapState) {
    preEditorSwapState = null;
    mountPreEditorModal();
    return true;
  }
  if (preEditorConfirmModalOpen) {
    preEditorConfirmModalOpen = false;
    mountPreEditorModal();
    return true;
  }
  if (backupImportOpen) {
    backupImportOpen = false;
    backupStatus = null;
    render();
    return true;
  }
  if (state?.simGpModalOpen) {
    state.simGpModalOpen = false;
    render();
    return true;
  }
  if (state?.strategyModalOpen) {
    state.strategyModalOpen = false;
    render();
    return true;
  }
  if (state?.weatherRadarOpen) {
    state.weatherRadarOpen = false;
    render();
    return true;
  }
  if (state?.contractConfirmModal) {
    state.contractConfirmModal = null;
    render();
    return true;
  }
  if (state?.contractModalOpen) {
    state.contractModalOpen = false;
    render();
    return true;
  }
  if (state?.sponsorModalOpen) {
    state.sponsorModalOpen = false;
    state.pendingStartAfterSponsors = false;
    render();
    return true;
  }

  if (appScreen === 'settings') {
    backupImportOpen = false;
    backupStatus = null;
    appScreen = settingsReturnScreen === 'game' ? 'game' : 'menu';
    render();
    return true;
  }
  if (appScreen === 'preSeasonEditor') {
    if (preSeasonDraft?.mode === 'nextSeason') {
      if (preSeasonDraft.returnTarget === 'teamSelect') {
        state.seasonTeamChosen = false;
        state.pendingNextSeasonEditor = true;
        state.racePhase = 'teamSelect';
      }
      preSeasonDraft = null;
      appScreen = 'game';
    } else {
      appScreen = 'newGame';
    }
    render();
    return true;
  }
  if (appScreen === 'continue' || appScreen === 'newGame') {
    confirmDeleteSlotIndex = null;
    appScreen = 'menu';
    render();
    return true;
  }
  if (appScreen === 'game') {
    if (state?.racePhase === 'race' && !state.racePaused) {
      state.racePaused = true;
      render();
      showToast(appSettings.lang === 'en' ? 'Race paused' : 'Carrera en pausa');
      return true;
    }
    if (state?.racePhase) {
      stopRaceTicker();
      stopPitTimer();
      clearQualiTimers();
      state.radioCall = null;
      state.racePhase = null;
      saveCurrentCareerToSlot(state?.activeSaveSlot ?? 0);
      render();
      return true;
    }
    if (state?.view && state.view !== 'home') {
      state.view = 'home';
      render();
      return true;
    }
    saveCurrentCareerToSlot(state?.activeSaveSlot ?? 0);
    appScreen = 'menu';
    render();
    return true;
  }
  return false;
}

if (typeof window !== 'undefined') {
  window.__pitwallHandleBack = () => Boolean(handleBackAction());
}

let sfxGlobalBound = false;
function bindGlobalUiSfx() {
  if (sfxGlobalBound || typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
  sfxGlobalBound = true;
  document.addEventListener('pointerdown', (event) => {
    if (typeof playPitwallSfx !== 'function') return;
    const target = event?.target?.closest ? event.target.closest('button, .nav-item, .tab, .market-chip, .pre-editor-tab, .driver-clickable, .team-clickable') : null;
    if (!target || target.disabled) return;
    if (target.id === 'btnThrottleLaunch' || target.id === 'toggleSfx' || target.classList?.contains('pit-wheel-btn')) return;
    if (target.classList?.contains('nav-item') || target.classList?.contains('tab') || target.classList?.contains('market-chip') || target.classList?.contains('pre-editor-tab')) {
      playPitwallSfx('tab');
    } else {
      playPitwallSfx('click');
    }
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hasAnyOpenOverlay()) {
      event.preventDefault();
      handleBackAction();
    }
  });
}

function render() {
  bindGlobalUiSfx();
  applyTheme();
  const appShellEl = document.querySelector('.app-shell');
  if (appShellEl) {
    appShellEl.classList.toggle('is-pre-editor', appScreen === 'preSeasonEditor');
  }
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.classList.toggle('active', appScreen === 'game' && button.dataset.view === state.view && !state.racePhase);
  });
  updateHeader();

  if (appScreen === 'menu') {
    app.innerHTML = renderStartMenu();
  } else if (appScreen === 'continue') {
    app.innerHTML = renderSaveSlotSelector();
  } else if (appScreen === 'newGame') {
    app.innerHTML = renderNewGameForm();
  } else if (appScreen === 'preSeasonEditor') {
    app.innerHTML = renderPreSeasonEditor();
  } else if (appScreen === 'settings') {
    app.innerHTML = renderSettingsScreen();
  } else if (state.racePhase) {
    app.innerHTML = renderRace();
  } else if (state.view === 'season') {
    app.innerHTML = renderSeason();
  } else if (state.view === 'stats') {
    app.innerHTML = renderStats();
  } else if (state.view === 'team') {
    app.innerHTML = renderTeam();
  } else {
    app.innerHTML = renderHome();
  }

  const raceModalRoot = document.querySelector('#raceModalRoot');
  if (raceModalRoot) {
    raceModalRoot.innerHTML = appScreen === 'game'
      ? (state.racePhase ? renderWeatherForecastPopup() + renderPreRaceStrategyModal() : '') +
        renderSimGpConfirmModal() +
        renderSponsorModal() +
        renderContractModal() +
        renderContractConfirmModal()
      : '';
  }

  const tutorialRoot = document.querySelector('#tutorialRoot');
  if (tutorialRoot) {
    tutorialRoot.innerHTML = renderTutorialModal();
  }

  bind();
  bindMenuAndSettings();
  bindRaceModals();
  mountCircuitPreviewModal();
  mountDriverProfileModal();
  mountTeamProfileModal();
  mountPreEditorModal();
  mountTrophyRoomModal();
  mountQuickGuideModal();
  syncNativeBackState();
  syncAudioWithState();
}

/* ---------- Boot & Splash Screen ---------- */

let splashScreenActive = typeof document !== 'undefined' && Boolean(document.querySelector('#splashScreen'));
let splashDismissed = !splashScreenActive;

function dismissSplashScreen() {
  if (splashDismissed) return;
  splashDismissed = true;
  const finishSplash = () => {
    splashScreenActive = false;
    const el = typeof document !== 'undefined' ? document.querySelector('#splashScreen') : null;
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
    if (!safeGetLocalStorage(STORAGE_QUICK_GUIDE_KEY)) {
      quickGuideOpen = true;
      quickGuideStep = 0;
      mountQuickGuideModal();
    } else if (typeof syncNativeBackState === 'function') {
      syncNativeBackState();
    }
  };
  const splashEl = typeof document !== 'undefined' ? document.querySelector('#splashScreen') : null;
  if (splashEl) {
    splashEl.classList.add('is-hiding');
    setTimeout(finishSplash, 420);
  } else {
    finishSplash();
  }
}

applyTheme();
loadGame();
appScreen = 'menu';
if (!splashScreenActive && !safeGetLocalStorage(STORAGE_QUICK_GUIDE_KEY)) {
  quickGuideOpen = true;
  quickGuideStep = 0;
}
render();
if (splashScreenActive) {
  setTimeout(dismissSplashScreen, 1750);
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
