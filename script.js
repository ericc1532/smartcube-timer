const STORAGE_KEY = "cube-tempo-solves-v2";
const SETTINGS_KEY = "cube-tempo-settings-v2";
const SESSIONS_KEY = "cube-tempo-sessions-v1";
const DEFAULT_SETTINGS = {
  event: "333",
  activeSessionId: "",
  theme: "light",
  cubeColor: "#C4D8E2", // no longer used, kept so saved settings and backups keep their shape
  gradientA: "#00b4d8",
  gradientB: "#34c759",
  timerSize: "standard",
  timerFont: "standard",
  scrambleSize: "standard",
  precision: "2",
  readyHold: 420,
  inspectionTime: 0,
  inspectionVoiceAlerts: false,
  generateAfterSolve: true,
  showScramblePreview: true,
  scrambleOnlyMode: false,
  multiPhaseMode: false,
  multiPhaseCount: 3,
  metronomeMode: false,
  metronomeBpm: 60,
  hideTime: false,
  typeTimes: false,
  celebrate: false
};

const timerZone = document.querySelector("#timer-zone");
const timerDisplay = document.querySelector("#timer");
const statusDisplay = document.querySelector("#status");
const scrambleButton = document.querySelector("#scramble");
const scramblePreview = document.querySelector("#scramble-preview");
const eventSelect = document.querySelector("#event-select");
const sessionSelect = document.querySelector("#session-select");
const sessionNameInput = document.querySelector("#session-name");
const newSessionButton = document.querySelector("#new-session");
const deleteSessionButton = document.querySelector("#delete-session");
const inspectionToggle = document.querySelector("#inspection-toggle");
const historyList = document.querySelector("#history");
const emptyState = document.querySelector("#empty-state");
const solveCount = null; // element removed from UI
const bestTime = document.querySelector("#best-time");
const sessionMean = document.querySelector("#session-mean");
const ao5Display = document.querySelector("#ao5");
const ao12Display = document.querySelector("#ao12");
const clearSolvesButton = document.querySelector("#clear-solves");
const exportCsvButton = document.querySelector("#export-csv");
const lastSolveActions = document.querySelector("#last-solve");
const timerHint = document.querySelector("#timer-hint");
const solveTemplate = document.querySelector("#solve-template");
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const detailEvent = document.querySelector("#detail-event");
const worstTime = document.querySelector("#worst-time");
const latestTime = document.querySelector("#latest-time");
const totalSolves = document.querySelector("#total-solves");
const detailSession = document.querySelector("#detail-session");
const sessionStarted = document.querySelector("#session-started");
const sessionSolves = document.querySelector("#session-solves");
const historyNote = document.querySelector("#history-note");
const themeSelect = document.querySelector("#theme-select");
const timerSizeSelect = document.querySelector("#timer-size");
const timerFontSelect = document.querySelector("#timer-font");
const scrambleSizeSelect = document.querySelector("#scramble-size");
const celebrateBestInput = document.querySelector("#celebrate-best");
const precisionSelect = document.querySelector("#precision-select");
const readyHoldInput = document.querySelector("#ready-hold");
const inspectionTimeInput = document.querySelector("#inspection-time");
const inspectionVoiceAlertsInput = document.querySelector("#inspection-voice-alerts");
const generateAfterSolveInput = document.querySelector("#generate-after-solve");
const showScramblePreviewInput = document.querySelector("#show-scramble-preview");
const scrambleOnlyModeInput = document.querySelector("#scramble-only-mode");
const multiPhaseModeInput  = document.querySelector("#multi-phase-mode");
const multiPhaseCountInput = document.querySelector("#multi-phase-count");
const metronomeModeInput  = document.querySelector("#metronome-mode");
const hideTimeInput = document.querySelector("#hide-time");
const typeTimesInput = document.querySelector("#type-times");
const timeEntry = document.querySelector("#time-entry");
const timeEntryInput = document.querySelector("#time-entry-input");
const timeEntryNote = document.querySelector("#time-entry-note");
const metronomeBpmInput   = document.querySelector("#metronome-bpm");
const solveModal = document.querySelector("#solve-modal");
const modalCloseButton = document.querySelector("#modal-close");
const modalTime = document.querySelector("#modal-time");
const modalEvent = document.querySelector("#modal-event");
const modalDate = document.querySelector("#modal-date");
const modalSession = document.querySelector("#modal-session");
const modalRaw = document.querySelector("#modal-raw");
const modalPenalty = document.querySelector("#modal-penalty");
const modalAo5 = document.querySelector("#modal-ao5");
const modalAo12 = document.querySelector("#modal-ao12");
const modalScramble = document.querySelector("#modal-scramble");
const modalPlus2Button = document.querySelector("#modal-plus2");
const modalDnfButton = document.querySelector("#modal-dnf");
const modalDeleteButton = document.querySelector("#modal-delete");

const EVENT_CONFIG = {
  "222": { label: "2x2x2", type: "nxn", size: 2, length: 11 },
  "333": { label: "3x3x3", type: "nxn", size: 3, length: 20 },
  "444": { label: "4x4x4", type: "nxn", size: 4, length: 40 },
  "555": { label: "5x5x5", type: "nxn", size: 5, length: 60 },
  "666": { label: "6x6x6", type: "nxn", size: 6, length: 80 },
  "777": { label: "7x7x7", type: "nxn", size: 7, length: 100 },
  "333bld": { label: "3x3x3 BLD", type: "nxn", size: 3, length: 20 },
  "333oh": { label: "3x3x3 OH", type: "nxn", size: 3, length: 20 },
  "clock": { label: "Clock", type: "clock" },
  "minx": { label: "Megaminx", type: "megaminx" },
  "pyram": { label: "Pyraminx", type: "pyraminx" },
  "skewb": { label: "Skewb", type: "skewb" },
  "sq1": { label: "Square-1", type: "square1" },
  "444bld": { label: "4x4x4 BLD", type: "nxn", size: 4, length: 40 },
  "555bld": { label: "5x5x5 BLD", type: "nxn", size: 5, length: 60 }
};

// On phones and tablets, the prompts talk about touching instead of keys.
const colorPickers = []; // functions that show a saved color in its picker
const COLOR_THEMES = [
  ["Original", "#00b4d8", "#34c759"],
  ["Ocean", "#0071e3", "#00c7be"],
  ["Lavender", "#8b7cf6", "#5ac8fa"],
  ["Dusk", "#5e5ce6", "#ff6b9d"],
  ["Sunrise", "#ff8a3d", "#ff5c7a"],
  ["Graphite", "#7d8794", "#a3abb5"]
];
const isTouchDevice = matchMedia("(pointer: coarse)").matches;
const deviceIsDark = matchMedia("(prefers-color-scheme: dark)");
const HOLD_PROMPT = isTouchDevice ? "Touch and hold" : "Hold any key";

const faceMoves = ["U", "D", "L", "R", "F", "B"];
const modifiers = ["", "'", "2"];
// Sticker colors for every cube picture: softened to suit the rest of the app.
const faceColors = {
  U: "#ffffff",
  R: "#e63950",
  F: "#1fad6b",
  D: "#ffcf33",
  L: "#ff8a2b",
  B: "#2f78ea"
};
const CUBE_TILE = "#505f77"; // the slate base behind the stickers, in every theme
const UNORIENTED = "#8895a9"; // OLL pictures: stickers that don't belong on top
// Algorithm pictures hold the cube with yellow on top and green in front.
const YELLOW_TOP = { U: "D", D: "U", L: "R", R: "L", F: "F", B: "B" };

function fillRounded(ctx, x, y, w, h, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, radius);
  else ctx.rect(x, y, w, h);
  ctx.fill();
}

const SAVE_ERROR = "Couldn't save: browser storage is full";
const unsavedKeys = new Set(); // keys whose latest save failed
const lockedKeys = new Set();  // unreadable data that couldn't be backed up; never overwrite it
const lastSeen = new Map();     // the text this tab last read or wrote for each key
let unsavedSolves = [];        // new solves that exist only in this tab
let settings = loadSettings();
settings.readyHold = clampNumber(settings.readyHold, 150, 1500, DEFAULT_SETTINGS.readyHold);
settings.inspectionTime = settings.inspectionTime === 0 ? 0 : clampNumber(settings.inspectionTime, 5, 60, 15);
let currentEvent = EVENT_CONFIG[settings.event] ? settings.event : "333";
let activeSessionId = settings.activeSessionId;
let solves = loadSolves();
let sessions = loadSessions();
ensureSessionState();
let scramble = "";
let state = "idle";
let trainerState = "idle";
let readyTimeout = null;
let inspectionInterval = null;
let animationFrame = null;
let startTime = 0;
let inspectionStarted = 0;
let inspectionPenalty = null;
let inspectionAlertsSpoken = new Set();
let readyTarget = "inspection";
let activeKeyCode = null;
let activeModalSolveIndex = -1;
let splitTimes = [];
let splitStartTime = 0;

// Scramble history — navigate back and forward through generated scrambles
let scrambleHistory = [];
let scrambleHistoryIndex = -1;

const scramblePrevBtn = document.querySelector("#scramble-prev");
const scrambleNextBtn = document.querySelector("#scramble-next");

function updateScrambleNav() {
  scramblePrevBtn.disabled = scrambleHistoryIndex <= 0;
  scrambleNextBtn.disabled = false;
}

function applyScramble(s) {
  scramble = s;
  showScrambleText();
  drawScramblePreview();
  updateScrambleNav();
}

// Wraps each move so it can't split across lines. The text itself stays exactly the same.
function showScrambleText() {
  document.body.dataset.event = currentEvent; // the CSS sets the text size for each puzzle
  const wrap = (className, ...content) => {
    const span = document.createElement("span");
    span.className = className;
    span.append(...content);
    return span;
  };
  // A Square-1 slash stays with the turn before it.
  const moves = (text) => text.split(/ (?!\/)/).flatMap((move, i) => i ? [" ", wrap("move", move)] : [wrap("move", move)]);
  if (currentEvent !== "minx") {
    scrambleButton.replaceChildren(...moves(scramble));
    fitScrambleWidth();
    return;
  }
  // Megaminx: one row for each U or U', with the slashes between rows hidden.
  scrambleButton.replaceChildren(...scramble.split(" / ").flatMap((row, i) => {
    const line = wrap("scramble-row", ...moves(row));
    return i ? [wrap("scramble-slash", " / "), line] : [line];
  }));
  fitScrambleWidth();
}

// Makes the text box as narrow as its widest line, so the arrows sit right beside the moves.
function fitScrambleWidth() {
  scrambleButton.style.width = "";
  const moves = [...scrambleButton.querySelectorAll(".move")].map((move) => move.getBoundingClientRect());
  const width = Math.max(...moves.map((box) => box.right)) - Math.min(...moves.map((box) => box.left));
  if (width > 0) scrambleButton.style.width = `${Math.ceil(width) + 1}px`; // 0 while the page is hidden
}
new ResizeObserver(() => requestAnimationFrame(fitScrambleWidth)).observe(document.querySelector(".scramble-wrap"));

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function generateScramble(eventId = currentEvent) {
  const config = EVENT_CONFIG[eventId] ?? EVENT_CONFIG["333"];
  if (config.type === "clock") return generateClockScramble();
  if (config.type === "megaminx") return generateMegaminxScramble();
  if (config.type === "pyraminx") return generateSimplePuzzleScramble(["U", "L", "R", "B"], ["", "'"], 11, true);
  if (config.type === "skewb") return generateSimplePuzzleScramble(["U", "L", "R", "B"], ["", "'"], 11, false);
  if (config.type === "square1") return generateSquareOneScramble();
  return generateNxNScramble(config.size, config.length);
}

function generateNxNScramble(size, length) {
  const result = [];
  let previousAxis = "";
  const axes = { U: "UD", D: "UD", L: "LR", R: "LR", F: "FB", B: "FB" };
  const moves = buildNxNMoves(size);

  while (result.length < length) {
    const move = randomItem(moves);
    const face = move.replace(/^[23]/, "").replace("w", "");
    const axis = axes[face];
    if (axis === previousAxis) continue;
    previousAxis = axis;
    result.push(move + randomItem(modifiers));
  }

  return result.join(" ");
}

function buildNxNMoves(size) {
  if (size <= 3) return faceMoves;
  const moves = [...faceMoves, ...faceMoves.map((move) => `${move}w`)];
  if (size >= 6) moves.push(...faceMoves.map((move) => `3${move}w`));
  return moves;
}

function generateSimplePuzzleScramble(moves, mods, length, includeTips) {
  const result = [];
  let previousMove = "";
  while (result.length < length) {
    const move = randomItem(moves);
    if (move === previousMove) continue;
    previousMove = move;
    result.push(move + randomItem(mods));
  }

  if (includeTips) {
    ["u", "l", "r", "b"].forEach((tip) => {
      if (Math.random() > 0.45) result.push(tip + randomItem(["", "'"]));
    });
  }

  return result.join(" ");
}

function generateMegaminxScramble() {
  const rows = [];
  for (let row = 0; row < 7; row += 1) {
    const parts = [];
    for (let turn = 0; turn < 5; turn += 1) {
      parts.push(`R${Math.random() > 0.5 ? "++" : "--"}`);
      parts.push(`D${Math.random() > 0.5 ? "++" : "--"}`);
    }
    parts.push(`U${Math.random() > 0.5 ? "'" : ""}`);
    rows.push(parts.join(" "));
  }
  return rows.join(" / ");
}

function generateClockScramble() {
  const dialTurns = ["UR", "DR", "DL", "UL", "U", "R", "D", "L", "ALL"];
  const front = dialTurns.map((dial) => `${dial}${randomClockTurn()}`);
  const back = dialTurns.slice(4).map((dial) => `${dial}${randomClockTurn()}`);
  return `${front.join(" ")} y2 ${back.join(" ")}`;
}

// The official form puts the number first: 3- is three turns counter-clockwise.
function randomClockTurn() {
  const turn = Math.floor(Math.random() * 12) - 5;
  return `${Math.abs(turn)}${turn < 0 ? "-" : "+"}`;
}

// Each layer is 12 slots of 30 degrees; a corner fills two slots, an edge one.
// The slice can only turn if no corner sits across it, at slot 0 or slot 6.
function generateSquareOneScramble() {
  let top = [..."AABCCDEEFGGH"];
  let bottom = [..."IJJKLLMNNOPP"];
  const turnLayer = (layer, turn) => layer.map((_, i) => layer[(i - turn + 12) % 12]);
  const canSlice = (layer) => layer[11] !== layer[0] && layer[5] !== layer[6];
  const allowedTurns = (layer) => Array.from({ length: 12 }, (_, i) => i - 5)
    .filter((turn) => canSlice(turnLayer(layer, turn)));

  const turns = [];
  for (let i = 0; i < 12; i += 1) {
    let topTurn, bottomTurn;
    do {
      topTurn = randomItem(allowedTurns(top));
      bottomTurn = randomItem(allowedTurns(bottom));
    } while (topTurn === 0 && bottomTurn === 0); // would undo the last slice
    turns.push(`(${topTurn},${bottomTurn})`);
    if (i === 11) break;
    turns.push("/");
    top = turnLayer(top, topTurn);
    bottom = turnLayer(bottom, bottomTurn);
    [top, bottom] = [
      [...bottom.slice(0, 6), ...top.slice(6)],
      [...top.slice(0, 6), ...bottom.slice(6)]
    ];
  }
  return turns.join(" ");
}

// Reads saved data of the same type as `empty` (a list or an object).
// Unreadable data is moved to a backup key so the next save can't erase it.
function loadSaved(key, empty) {
  const text = localStorage.getItem(key);
  if (text === null) return empty;
  lastSeen.set(key, text);
  try {
    const value = JSON.parse(text);
    if (value === null) return empty;
    if (typeof value === "object" && Array.isArray(value) === Array.isArray(empty)) return value;
  } catch {}
  localStorage.removeItem(key); // first, so there is room for the backup
  if (!saveItem(`${key}-unreadable-${Date.now()}`, text)) {
    localStorage.setItem(key, text);
    lockedKeys.add(key);
  }
  return empty;
}

function loadSolves() {
  return loadSaved(STORAGE_KEY, []).filter((solve) => solve && typeof solve === "object");
}

function loadSessions() {
  return loadSaved(SESSIONS_KEY, []).filter((session) => session && typeof session === "object");
}

function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...undoTrialLook(loadSaved(SETTINGS_KEY, {})) };
}

// A look that was tried and dropped saved its own default colors, marked with "look".
// Put the usual ones back, and keep any color the user picked.
function undoTrialLook({ look, ...saved }) {
  if (!look) return saved;
  const trial = { cubeColor: "#ffcf33", gradientA: "#ffcf33", gradientB: "#2467d1" };
  Object.keys(trial).forEach((key) => {
    if (String(saved[key]).toLowerCase() === trial[key]) saved[key] = DEFAULT_SETTINGS[key];
  });
  return saved;
}

// Returns false, and says so on the timer, if the browser refuses to save.
function saveItem(key, text) {
  try {
    if (lockedKeys.has(key)) throw new Error("locked");
    localStorage.setItem(key, text);
    lastSeen.set(key, text);
    unsavedKeys.delete(key);
    return true;
  } catch {
    unsavedKeys.add(key);
    statusDisplay.textContent = SAVE_ERROR;
    return false;
  }
}

function readyMessage(name) {
  return unsavedKeys.size ? SAVE_ERROR : `Ready for ${name}`;
}

function saveSolves() {
  const saved = saveItem(STORAGE_KEY, JSON.stringify(solves));
  if (saved) unsavedSolves = [];
  return saved;
}

function saveSessions() {
  return saveItem(SESSIONS_KEY, JSON.stringify(sessions));
}

function saveSettings() {
  settings.event = currentEvent;
  settings.activeSessionId = activeSessionId;
  saveItem(SETTINGS_KEY, JSON.stringify(settings));
}

function nextDefaultSessionName() {
  const usedNumbers = sessions
    .map((session) => session.name.match(/^Session (\d+)$/i)?.[1])
    .filter(Boolean)
    .map(Number);
  const nextNumber = usedNumbers.length ? Math.max(...usedNumbers) + 1 : 1;
  return `Session ${nextNumber}`;
}

function createDefaultSession(name = nextDefaultSessionName()) {
  return {
    id: "default-session",
    name,
    event: settings.event,
    createdAt: new Date().toISOString()
  };
}

// Solves whose session is missing would be invisible, so give them a session again.
function restoreMissingSessions() {
  const known = new Set(sessions.map((session) => session.id));
  let restored = false;
  solves.forEach((solve) => {
    if (!solve.sessionId || known.has(solve.sessionId)) return;
    known.add(solve.sessionId);
    sessions.push({
      id: solve.sessionId,
      name: nextDefaultSessionName(),
      event: solve.event ?? "333",
      createdAt: solve.createdAt ?? new Date().toISOString()
    });
    restored = true;
  });
  return restored;
}

function ensureSessionState() {
  if (restoreMissingSessions()) saveSessions();

  if (!sessions.length) {
    sessions = [createDefaultSession("Session 1")];
    saveSessions();
  }

  if (!settings.activeSessionId || !sessions.some((session) => session.id === settings.activeSessionId)) {
    settings.activeSessionId = sessions[0].id;
  }
  activeSessionId = settings.activeSessionId; // saveSettings() copies this back

  solves = solves.map((solve) => ({
    ...solve,
    sessionId: solve.sessionId || settings.activeSessionId
  }));
  saveSolves();
  saveSettings();
}

function setScramble() {
  const s = generateScramble(currentEvent);
  // Truncate any forward history when generating a new scramble
  scrambleHistory = scrambleHistory.slice(0, scrambleHistoryIndex + 1);
  scrambleHistory.push(s);
  // Cap history at 20 scrambles
  if (scrambleHistory.length > 1000) scrambleHistory.shift();
  scrambleHistoryIndex = scrambleHistory.length - 1;
  applyScramble(s);
}

function setCurrentEvent(eventId) {
  currentEvent = EVENT_CONFIG[eventId] ? eventId : "333";
  eventSelect.value = currentEvent;
  // Sync custom dropdown
  const eventValueEl = document.querySelector("#event-select-value");
  if (eventValueEl && eventSelect.selectedIndex >= 0) eventValueEl.textContent = eventSelect.options[eventSelect.selectedIndex].text;
  const ul = document.querySelector("#event-select-dropdown");
  if (ul) {
    ul.querySelectorAll("[aria-selected]").forEach(el => el.removeAttribute("aria-selected"));
    const li = ul.querySelector(`[data-value="${currentEvent}"]`);
    if (li) li.setAttribute("aria-selected","true");
  }
  saveSettings();
  scrambleHistory = [];
  scrambleHistoryIndex = -1;
  historyLimit = HISTORY_START;
  resetTimerView(readyMessage(EVENT_CONFIG[currentEvent].label));
  setScramble();
  renderHistory();
}

function setActiveSession(sessionId) {
  activeSessionId = sessions.some((session) => session.id === sessionId) ? sessionId : sessions[0].id;
  sessionSelect.value = activeSessionId;
  historyLimit = HISTORY_START;
  saveSettings();
  renderHistory();
}

function createSession() {
  const defaultName = nextDefaultSessionName();
  const trimmedName = sessionNameInput.value.trim() || defaultName;
  const session = {
    id: createId(),
    name: trimmedName,
    event: currentEvent,
    createdAt: new Date().toISOString()
  };
  sessions.unshift(session);
  activeSessionId = session.id;
  saveSessions();
  saveSettings();
  renderSessions();
  renderHistory();
  sessionNameInput.value = "";
  resetTimerView(readyMessage(session.name));
}

function deleteActiveSession() {
  const session = currentSession();
  if (!session) return;
  const sessionSolveCount = solvesForSession(session.id).length;
  const confirmMessage = `Delete "${session.name}" and ${sessionSolveCount} ${sessionSolveCount === 1 ? "solve" : "solves"}?`;
  if (!window.confirm(confirmMessage)) return;

  sessions = sessions.filter((candidate) => candidate.id !== session.id);
  solves = solves.filter((solve) => solve.sessionId !== session.id);

  if (!sessions.length) {
    sessions.push(createDefaultSession("Session 1"));
  }

  activeSessionId = sessions[0].id;
  saveSessions();
  saveSolves();
  saveSettings();
  renderSessions();
  renderHistory();
  closeSolveDetails();
  resetTimerView(readyMessage(currentSession().name));
}

function renderSessions() {
  sessionSelect.textContent = "";
  const ul = document.querySelector("#session-select-dropdown");
  if (ul) ul.textContent = "";
  sessions.forEach((session) => {
    const option = document.createElement("option");
    option.value = session.id;
    option.textContent = session.name;
    sessionSelect.append(option);
    if (ul) {
      const li = document.createElement("li");
      li.role = "option";
      li.setAttribute("role","option");
      li.setAttribute("tabindex","0");
      li.dataset.value = session.id;
      li.textContent = session.name;
      if (session.id === activeSessionId) li.setAttribute("aria-selected","true");
      li.addEventListener("click", () => {
        ul.querySelectorAll("[aria-selected]").forEach(el => el.removeAttribute("aria-selected"));
        li.setAttribute("aria-selected","true");
        const valueEl = document.querySelector("#session-select-value");
        if (valueEl) valueEl.textContent = session.name;
        sessionSelect.value = session.id;
        sessionSelect.dispatchEvent(new Event("change"));
        ul.hidden = true;
        document.querySelector("#session-select-btn").setAttribute("aria-expanded","false");
      });
      li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); } });
      ul.append(li);
    }
  });
  sessionSelect.value = activeSessionId;
  const valueEl = document.querySelector("#session-select-value");
  if (valueEl) {
    const active = sessions.find(s => s.id === activeSessionId);
    if (active) valueEl.textContent = active.name;
  }
  // Sync event dropdown display
  const eventValueEl = document.querySelector("#event-select-value");
  if (eventValueEl && eventSelect.selectedIndex >= 0) {
    eventValueEl.textContent = eventSelect.options[eventSelect.selectedIndex].text;
  }
}

function hexToRgbString(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0,2), 16);
  const g = parseInt(h.substring(2,4), 16);
  const b = parseInt(h.substring(4,6), 16);
  return `${r},${g},${b}`;
}

// The theme to show. "auto" follows the device.
function shownTheme() {
  if (settings.theme !== "auto") return settings.theme;
  return deviceIsDark.matches ? "dark" : "light";
}
deviceIsDark.addEventListener("change", () => {
  if (settings.theme !== "auto") return;
  document.body.dataset.theme = shownTheme();
  renderProgressionGraph(); // drawn in the theme's colors
});

function applySettings() {
  document.body.dataset.theme = shownTheme();
  document.body.dataset.timerSize = settings.timerSize;
  document.body.dataset.timerFont = settings.timerFont;
  document.body.dataset.scrambleSize = settings.scrambleSize;
  fitScrambleWidth();
  document.body.dataset.showPreview = settings.showScramblePreview.toString();
  document.body.dataset.scrambleOnly = settings.scrambleOnlyMode.toString();
  document.documentElement.style.setProperty("--grad-a", settings.gradientA || DEFAULT_SETTINGS.gradientA);
  document.documentElement.style.setProperty("--grad-a-rgb", hexToRgbString(settings.gradientA || DEFAULT_SETTINGS.gradientA));
  document.documentElement.style.setProperty("--grad-b", settings.gradientB || DEFAULT_SETTINGS.gradientB);
  document.documentElement.style.setProperty("--grad-b-rgb", hexToRgbString(settings.gradientB || DEFAULT_SETTINGS.gradientB));
  document.body.dataset.hideTime = settings.hideTime.toString();
  document.body.dataset.typing = typingTimes().toString();
  hideTimeInput.checked = settings.hideTime;
  typeTimesInput.checked = settings.typeTimes;
  themeSelect.value = settings.theme;
  timerSizeSelect.value = settings.timerSize;
  timerFontSelect.value = settings.timerFont;
  scrambleSizeSelect.value = settings.scrambleSize;
  celebrateBestInput.checked = settings.celebrate;
  precisionSelect.value = settings.precision;
  readyHoldInput.value = settings.readyHold;
  inspectionTimeInput.value = settings.inspectionTime;
  inspectionVoiceAlertsInput.checked = settings.inspectionVoiceAlerts;
  generateAfterSolveInput.checked = settings.generateAfterSolve;
  showScramblePreviewInput.checked = settings.showScramblePreview;
  scrambleOnlyModeInput.checked = settings.scrambleOnlyMode;
  multiPhaseModeInput.checked  = settings.multiPhaseMode;
  multiPhaseCountInput.value   = settings.multiPhaseCount;
  document.querySelector("#multi-phase-count-row").style.display = settings.multiPhaseMode ? "" : "none";
  metronomeModeInput.checked  = settings.metronomeMode;
  metronomeBpmInput.value     = settings.metronomeBpm;
  document.querySelector("#metronome-bpm-row").style.display = settings.metronomeMode ? "" : "none";
  inspectionToggle.checked = settings.inspectionTime > 0;
  document.querySelector("#inspection-time-row").hidden = document.querySelector("#inspection-voice-row").hidden = !settings.inspectionTime;
  // Sync custom dropdown display values
  const syncCs = (valueId, selectEl) => {
    const el = document.querySelector(`#${valueId}`);
    if (el && selectEl.selectedIndex >= 0) el.textContent = selectEl.options[selectEl.selectedIndex].text;
  };
  syncCs("theme-select-value",     themeSelect);
  syncCs("timer-size-value",       timerSizeSelect);
  syncCs("timer-font-value",       timerFontSelect);
  syncCs("scramble-size-value",    scrambleSizeSelect);
  syncCs("precision-select-value", precisionSelect);
  // Sync selected state on list items
  const syncCsSelected = (dropdownId, selectEl) => {
    const ul = document.querySelector(`#${dropdownId}`);
    if (!ul) return;
    ul.querySelectorAll("[aria-selected]").forEach(el => el.removeAttribute("aria-selected"));
    const li = ul.querySelector(`[data-value="${selectEl.value}"]`);
    if (li) li.setAttribute("aria-selected","true");
  };
  syncCsSelected("theme-select-dropdown",     themeSelect);
  syncCsSelected("timer-size-dropdown",       timerSizeSelect);
  syncCsSelected("timer-font-dropdown",       timerFontSelect);
  syncCsSelected("scramble-size-dropdown",    scrambleSizeSelect);
  syncCsSelected("precision-select-dropdown", precisionSelect);
  drawScramblePreview();
  colorPickers.forEach((showSaved) => showSaved());
  document.querySelector("#look-time").textContent = formatTime(12345);
  const theme = COLOR_THEMES.find(([, a, b]) => a === settings.gradientA.toLowerCase() && b === settings.gradientB.toLowerCase());
  document.querySelector("#color-theme-name").textContent = theme ? theme[0] : "Your own colors";
  document.querySelectorAll("#color-themes button").forEach((button) => button.setAttribute("aria-pressed", button.title === theme?.[0]));
}

function updateSetting(key, value, resetTimer = false) {
  settings[key] = value;
  saveSettings();
  applySettings();
  renderHistory();
  if (resetTimer) resetTimerView();
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function formatTime(ms, showPenalty = true) {
  if (ms === null || Number.isNaN(ms)) return "-";
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const precision = Number(settings.precision);
  const fraction = precision === 3
    ? Math.floor(ms % 1000).toString().padStart(3, "0")
    : Math.floor((ms % 1000) / 10).toString().padStart(2, "0");
  const base = minutes > 0
    ? `${minutes}:${seconds.toString().padStart(2, "0")}.${fraction}`
    : `${seconds}.${fraction}`;
  return showPenalty ? base : base.replace("+", "");
}

function displaySolveTime(solve) {
  if (solve.penalty === "dnf") return "DNF";
  const adjusted = solve.time + (solve.penalty === "plus2" ? 2000 : 0);
  return `${formatTime(adjusted)}${solve.penalty === "plus2" ? "+" : ""}`;
}

function solveValue(solve) {
  if (solve.penalty === "dnf") return Infinity;
  return solve.time + (solve.penalty === "plus2" ? 2000 : 0);
}

// An average leaves out the best and worst 5% of its solves, rounded up:
// one from each end for Ao5 and Ao12, three for Ao50, five for Ao100.
const trimFor = (count) => Math.ceil(count * 0.05);
const byValue = (a, b) => (a < b ? -1 : a > b ? 1 : 0); // a - b fails for two DNFs

function trimmedMean(sorted, trim) {
  if (sorted[sorted.length - 1 - trim] === Infinity) return Infinity; // too many DNFs to leave out
  let total = 0;
  for (let i = trim; i < sorted.length - trim; i += 1) total += sorted[i];
  return total / (sorted.length - trim * 2);
}

function averageOf(count, sourceSolves = solves) {
  if (sourceSolves.length < count) return null;
  return trimmedMean(sourceSolves.slice(0, count).map(solveValue).sort(byValue), trimFor(count));
}

// The average starting at every solve of a newest-first list; null where too few solves are left.
function rollingAverages(count, sourceSolves, trim = trimFor(count)) {
  const values = sourceSolves.map(solveValue);
  const averages = Array(values.length).fill(null);
  if (values.length < count) return averages;
  const sorted = values.slice(0, count).sort(byValue);
  averages[0] = trimmedMean(sorted, trim);
  for (let i = 1; i + count <= values.length; i += 1) {
    sorted.splice(sorted.indexOf(values[i - 1]), 1);
    const added = values[i + count - 1];
    let low = 0, high = sorted.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (sorted[middle] < added) low = middle + 1; else high = middle;
    }
    sorted.splice(low, 0, added);
    averages[i] = trimmedMean(sorted, trim);
  }
  return averages;
}

// Where the lowest finished average or time is; -1 if there is none.
function bestIndex(values) {
  let best = -1;
  values.forEach((value, i) => {
    if (value !== null && value !== Infinity && (best === -1 || value < values[best])) best = i;
  });
  return best;
}

function meanOfSession(sourceSolves = solves) {
  const valid = sourceSolves.map(solveValue).filter(Number.isFinite);
  if (!valid.length) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function meanOf(count, sourceSolves = solves) {
  const recent = sourceSolves.slice(0, count);
  if (recent.length < count) return null;
  const values = recent.map(solveValue);
  if (values.some(v => v === Infinity)) return Infinity;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function showAverage(value) {
  if (value === null) return "-";
  if (value === Infinity) return "DNF";
  // Averages are rounded; single times are cut off.
  const step = Number(settings.precision) === 3 ? 1 : 10;
  return formatTime(Math.round(value / step) * step);
}

// ── NxN Cube Simulator ────────────────────────────────────────────────────────
// Face indices: U=0 R=1 F=2 D=3 L=4 B=5
// Each face stored as flat array, n*n entries, row-major, viewed from OUTSIDE.
const FACE_U = 0, FACE_R = 1, FACE_F = 2, FACE_D = 3, FACE_L = 4, FACE_B = 5;
const FACE_NAMES = ["U","R","F","D","L","B"];

function createSolvedNxN(n) {
  return Array.from({length: 6}, (_, f) => Array(n * n).fill(f));
}

function rotateFaceCW(face, n) {
  const old = [...face];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      face[r * n + c] = old[(n - 1 - c) * n + r];
}

function rotateFaceCCW(face, n) {
  const old = [...face];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      face[r * n + c] = old[c * n + (n - 1 - r)];
}

// Cycle groups: group[0]->group[1]->group[2]->group[3]->group[0]
function cycleGroups(cube, groups) {
  const last = groups[groups.length - 1];
  const saved = last.map(([f, i]) => cube[f][i]);
  for (let g = groups.length - 1; g > 0; g--)
    for (let i = 0; i < groups[g].length; i++)
      cube[groups[g][i][0]][groups[g][i][1]] = cube[groups[g-1][i][0]][groups[g-1][i][1]];
  for (let i = 0; i < groups[0].length; i++)
    cube[groups[0][i][0]][groups[0][i][1]] = saved[i];
}

function rowI(f, n, r, rev) {
  const a = Array.from({length: n}, (_, c) => [f, r * n + c]);
  return rev ? a.reverse() : a;
}
function colI(f, n, c, rev) {
  const a = Array.from({length: n}, (_, r) => [f, r * n + c]);
  return rev ? a.reverse() : a;
}

function applySlice(cube, n, fi, d) {
  const U=FACE_U, R=FACE_R, F=FACE_F, D=FACE_D, L=FACE_L, B=FACE_B;
  if (fi===U) cycleGroups(cube, [rowI(F,n,d), rowI(L,n,d), rowI(B,n,d), rowI(R,n,d)]);
  if (fi===D) cycleGroups(cube, [rowI(F,n,n-1-d), rowI(R,n,n-1-d), rowI(B,n,n-1-d), rowI(L,n,n-1-d)]);
  if (fi===R) cycleGroups(cube, [colI(F,n,n-1-d), colI(U,n,n-1-d), colI(B,n,d,true), colI(D,n,n-1-d)]);
  if (fi===L) cycleGroups(cube, [colI(U,n,d), colI(F,n,d), colI(D,n,d), colI(B,n,n-1-d,true)]);
  if (fi===F) cycleGroups(cube, [rowI(U,n,n-1-d), colI(R,n,d), rowI(D,n,d,true), colI(L,n,n-1-d,true)]);
  if (fi===B) cycleGroups(cube, [rowI(U,n,d,true), colI(L,n,d), rowI(D,n,n-1-d), colI(R,n,n-1-d,true)]);
}

const ROTATION_FACES = { x: "R", y: "U", z: "F" };
const SLICE_FACES = { M: "L", E: "D", S: "F" }; // slices turn the same way as these faces

function applyNxNMove(cube, n, token) {
  const special = token.match(/^([xyzMES])([2']?)$/);
  if (special) {
    const [, name, turn] = special;
    if (ROTATION_FACES[name]) {
      applyNxNMove(cube, n, `${n}${ROTATION_FACES[name]}w${turn}`); // turn every layer
      return;
    }
    const face = FACE_NAMES.indexOf(SLICE_FACES[name]);
    const quarterTurns = turn === "2" ? 2 : turn === "'" ? 3 : 1;
    for (let t = 0; t < quarterTurns; t++)
      for (let d = 1; d < n - 1; d++) applySlice(cube, n, face, d);
    return;
  }
  const m = token.match(/^(\d*)([URFDLBurfdlb])(w?)([2']?)$/);
  if (!m) return;
  let [, numStr, faceChar, wide, mod] = m;
  const isLower = faceChar === faceChar.toLowerCase();
  faceChar = faceChar.toUpperCase();
  const isWide = wide === 'w' || isLower;
  const depth = numStr ? parseInt(numStr) : (isWide ? 2 : 1);
  const turns = mod === '2' ? 2 : mod === "'" ? 3 : 1;
  const fi = FACE_NAMES.indexOf(faceChar);
  if (fi === -1) return;
  const OPP = [3, 4, 5, 0, 1, 2];
  for (let t = 0; t < turns; t++) {
    rotateFaceCW(cube[fi], n);
    if (isWide && depth >= n) rotateFaceCCW(cube[OPP[fi]], n);
    for (let d = 0; d < depth; d++) applySlice(cube, n, fi, d);
  }
}

function nxnFromScramble(n, scrambleText) {
  const cube = createSolvedNxN(n);
  scrambleText.split(/\s+/).filter(Boolean).forEach(tok => applyNxNMove(cube, n, tok));
  return cube;
}


// ── NxN net drawing ───────────────────────────────────────────────────────────
function drawNxNPreview(ctx, n, W, H, scrambleText) {
  const cube = nxnFromScramble(n, scrambleText);
  const gap = n > 5 ? 2 : 4;
  const pad = 5; // how far each face's tile reaches past its stickers
  const faceGap = pad * 2 + 6;
  const margin = pad + 1;
  const sticker = Math.floor(Math.min(
    (W - margin * 2 - gap * (n - 1) * 4 - faceGap * 3) / (n * 4 + 1),
    (H - margin * 2 - gap * (n - 1) * 3 - faceGap * 2) / (n * 3 + 0.5)
  ));
  if (sticker < 1) return;
  const faceSize = sticker * n + gap * (n - 1);
  const netW = faceSize * 4 + faceGap * 3;
  const netH = faceSize * 3 + faceGap * 2;
  const ox = Math.round((W - netW) / 2) + faceSize + faceGap;
  const oy = Math.round((H - netH) / 2);

  const pos = {
    [FACE_U]: [ox,                          oy],
    [FACE_L]: [ox - faceSize - faceGap,     oy + faceSize + faceGap],
    [FACE_F]: [ox,                          oy + faceSize + faceGap],
    [FACE_R]: [ox + faceSize + faceGap,     oy + faceSize + faceGap],
    [FACE_B]: [ox + (faceSize + faceGap)*2, oy + faceSize + faceGap],
    [FACE_D]: [ox,                          oy + (faceSize + faceGap)*2],
  };

  const faceOrder = [FACE_U, FACE_L, FACE_F, FACE_R, FACE_B, FACE_D];
  faceOrder.forEach(fi => {
    const [fx, fy] = pos[fi];
    const faceData = cube[fi];
    fillRounded(ctx, fx - pad, fy - pad, faceSize + pad * 2, faceSize + pad * 2, sticker * 0.22 + pad, CUBE_TILE);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const stickerFace = faceData[r * n + c];
        fillRounded(ctx, fx + c * (sticker + gap), fy + r * (sticker + gap), sticker, sticker, sticker * 0.22, faceColors[FACE_NAMES[stickerFace]]);
      }
    }
  });
}
function drawScramblePreview() {
  if (!scramblePreview) return;
  const config = EVENT_CONFIG[currentEvent];

  // Only show a preview for NxN cubes; hide for all special puzzles
  if (config?.type !== "nxn") {
    scramblePreview.hidden = true;
    return;
  }

  scramblePreview.hidden = false;
  const ctx = scramblePreview.getContext("2d");
  const W = scramblePreview.width;
  const H = scramblePreview.height;

  ctx.clearRect(0, 0, W, H);
  drawNxNPreview(ctx, config.size, W, H, scramble);
}


function renderStats() {
  const sessionEventSolves = filteredSolves();
  const activeSessionSolves = solvesForSession(activeSessionId);
  const valid = sessionEventSolves.map(solveValue).filter(Number.isFinite);

  // Timer page stats
  bestTime.textContent = valid.length ? formatTime(Math.min(...valid)) : "-";
  sessionMean.textContent = showAverage(meanOfSession(sessionEventSolves));
  ao5Display.textContent = showAverage(averageOf(5, sessionEventSolves));
  ao12Display.textContent = showAverage(averageOf(12, sessionEventSolves));
  const mo3Display = document.querySelector("#mo3");
  if (mo3Display) mo3Display.textContent = showAverage(meanOf(3, sessionEventSolves));

  // Statistics page stats
  if (solveCount) solveCount.textContent = `${sessionEventSolves.length} ${sessionEventSolves.length === 1 ? "solve" : "solves"} in ${currentSession().name}`;
  detailSession.textContent = currentSession().name;
  sessionStarted.textContent = formatSessionDate(currentSession().createdAt);
  detailEvent.textContent = EVENT_CONFIG[currentEvent].label;
  worstTime.textContent = valid.length ? formatTime(Math.max(...valid)) : "-";
  latestTime.textContent = sessionEventSolves.length ? displaySolveTime(sessionEventSolves[0]) : "-";
  sessionSolves.textContent = activeSessionSolves.length.toString();
  totalSolves.textContent = solves.length.toString();
  historyNote.textContent = countSolves(sessionEventSolves.length);

  const detailBest = document.querySelector("#detail-best");
  const detailMean = document.querySelector("#detail-mean");
  const detailMo3 = document.querySelector("#detail-mo3");
  const detailAo5 = document.querySelector("#detail-ao5");
  const detailAo12 = document.querySelector("#detail-ao12");
  if (detailBest)  detailBest.textContent  = valid.length ? formatTime(Math.min(...valid)) : "-";
  if (detailMean)  detailMean.textContent  = showAverage(meanOfSession(sessionEventSolves));
  if (detailMo3)   detailMo3.textContent   = showAverage(meanOf(3, sessionEventSolves));
  if (detailAo5)   detailAo5.textContent   = showAverage(averageOf(5, sessionEventSolves));
  if (detailAo12)  detailAo12.textContent  = showAverage(averageOf(12, sessionEventSolves));

  // Averages the list is still too short for are left out, to keep the table small.
  [3, 5, 12, 50, 100].forEach((count) => {
    const averages = rollingAverages(count, sessionEventSolves, count === 3 ? 0 : undefined);
    const best = bestIndex(averages);
    const name = `${count === 3 ? "mo" : "ao"}${count}`;
    document.querySelector(`#best-${name}`).textContent = showAverage(best === -1 ? averages[0] ?? null : averages[best]);
    if (count >= 50) {
      document.querySelector(`#detail-${name}`).textContent = showAverage(averages[0] ?? null);
      document.querySelector(`#row-${name}`).hidden = sessionEventSolves.length < count;
    }
  });

  renderProgressionGraph();
  showBackupState();
}

// Shared because creating one per row makes long lists slow.
const solveDateFormat = new Intl.DateTimeFormat([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

// A long list is slow to draw and hard to read, so it starts with the newest solves.
const HISTORY_START = 50;
let historyLimit = HISTORY_START;
const showAllSolves = document.querySelector("#show-all-solves");
showAllSolves.addEventListener("click", () => {
  historyLimit = Infinity;
  renderHistory();
});

function renderHistory() {
  if (state === "idle") showLastSolve();
  historyList.textContent = "";
  const shownSolves = filteredSolves();
  // The hint is for newcomers; after the first solve its place goes to the solve's buttons.
  lastSolveActions.hidden = !shownSolves.length;
  timerHint.hidden = shownSolves.length > 0;
  document.querySelector("#last-plus2").setAttribute("aria-pressed", shownSolves[0]?.penalty === "plus2");
  document.querySelector("#last-dnf").setAttribute("aria-pressed", shownSolves[0]?.penalty === "dnf");
  emptyState.classList.toggle("hidden", shownSolves.length > 0);

  const averages = [[3, 0], [5], [12]].map(([count, trim]) => rollingAverages(count, shownSolves, trim));
  const labels = new Map(); // place in the list -> what that solve is the best of
  [shownSolves.map(solveValue), ...averages].forEach((values, i) => {
    const at = bestIndex(values);
    if (at !== -1) labels.set(at, [...(labels.get(at) ?? []), ["Best", "Best Mo3", "Best Ao5", "Best Ao12"][i]]);
  });

  const indexOf = new Map(solves.map((solve, i) => [solve, i]));
  shownSolves.slice(0, historyLimit).forEach((solve, listIndex) => {
    const item = solveTemplate.content.firstElementChild.cloneNode(true);
    const timeButton = item.querySelector(".solve-time");
    const best = labels.get(listIndex) ?? [];
    item.querySelector(".solve-number").textContent = shownSolves.length - listIndex;
    timeButton.textContent = displaySolveTime(solve);
    timeButton.classList.toggle("dnf", solve.penalty === "dnf");
    timeButton.classList.toggle("is-best", best.includes("Best"));
    timeButton.title = "Open solve details";
    timeButton.addEventListener("click", () => openSolveDetails(indexOf.get(solve)));
    item.querySelector(".solve-tags").textContent = best.join(", ");
    item.querySelector(".solve-avg-ao5").textContent  = showAverage(averages[1][listIndex]);
    item.querySelector(".solve-avg-ao12").textContent = showAverage(averages[2][listIndex]);
    const created = new Date(solve.createdAt);
    item.querySelector(".solve-date").textContent = Number.isNaN(created.getTime()) ? "Invalid Date" : solveDateFormat.format(created);
    historyList.append(item);
  });
  showAllSolves.hidden = shownSolves.length <= historyLimit;
  showAllSolves.textContent = `Show all ${shownSolves.length} solves`;
  document.querySelector("#history-head").hidden = !shownSolves.length;

  renderStats();
}

function filteredSolves() {
  return solves.filter((solve) => (solve.event ?? "333") === currentEvent && solve.sessionId === activeSessionId);
}

function solvesForSession(sessionId) {
  return solves.filter((solve) => solve.sessionId === sessionId);
}

function currentSession() {
  return sessions.find((session) => session.id === activeSessionId) ?? sessions[0];
}

function sessionName(sessionId) {
  return sessions.find((session) => session.id === sessionId)?.name ?? "Session 1";
}

function countSolves(count) {
  return `${count} ${count === 1 ? "solve" : "solves"}`;
}

function eventName(eventId) {
  return EVENT_CONFIG[eventId ?? "333"]?.label ?? "3x3x3";
}

function formatSessionDate(dateValue) {
  return new Date(dateValue).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function penaltyLabel(penalty) {
  if (penalty === "plus2") return "+2 penalty";
  if (penalty === "dnf") return "DNF";
  return "OK";
}

function cyclePenalty(index) {
  const current = solves[index].penalty;
  solves[index].penalty = current === "none" ? "plus2" : current === "plus2" ? "dnf" : "none";
  saveSolves();
  renderHistory();
}

function handleSolveAction(index, action) {
  if (action === "plus2") {
    solves[index].penalty = solves[index].penalty === "plus2" ? "none" : "plus2";
  } else if (action === "dnf") {
    solves[index].penalty = solves[index].penalty === "dnf" ? "none" : "dnf";
  }
  saveSolves();
  renderHistory();
  if (activeModalSolveIndex !== -1) openSolveDetails(index);
}

function rollingStatsForSolve(solve) {
  const eventSolves = solves.filter((candidate) => (candidate.event ?? "333") === (solve.event ?? "333") && candidate.sessionId === solve.sessionId);
  const eventIndex = eventSolves.indexOf(solve);
  return eventSolves.slice(eventIndex);
}

function openSolveDetails(index) {
  const solve = solves[index];
  if (!solve) return;
  activeModalSolveIndex = index;
  const rollingSource = rollingStatsForSolve(solve);
  modalTime.textContent = displaySolveTime(solve);
  modalEvent.textContent = eventName(solve.event);
  modalDate.textContent = new Date(solve.createdAt).toLocaleString();
  modalSession.textContent = sessionName(solve.sessionId);
  modalRaw.textContent = formatTime(solve.time);
  modalPenalty.textContent = penaltyLabel(solve.penalty);
  modalAo5.textContent = showAverage(averageOf(5, rollingSource));
  modalAo12.textContent = showAverage(averageOf(12, rollingSource));
  modalScramble.textContent = solve.scramble;

  // Splits
  const splitsSection = document.querySelector("#modal-splits-section");
  const splitsList = document.querySelector("#modal-splits-list");
  if (splitsSection && splitsList && solve.splits && solve.splits.length) {
    splitsList.textContent = "";
    let cumulative = 0;
    solve.splits.forEach((split, i) => {
      cumulative += split;
      const li = document.createElement("li");
      li.innerHTML = `<span class="split-label">Phase ${i + 1}</span><span class="split-time">${formatTime(split)}</span><span class="split-cum">${formatTime(cumulative)}</span>`;
      splitsList.append(li);
    });
    // Final segment
    const lastCum = solve.splits.reduce((a, b) => a + b, 0);
    const finalSeg = solve.time - lastCum;
    if (finalSeg > 0) {
      const li = document.createElement("li");
      li.innerHTML = `<span class="split-label">Phase ${solve.splits.length + 1}</span><span class="split-time">${formatTime(finalSeg)}</span><span class="split-cum">${formatTime(solve.time)}</span>`;
      splitsList.append(li);
    }
    splitsSection.hidden = false;
  } else if (splitsSection) {
    splitsSection.hidden = true;
  }

  // Notes
  const modalNotesEl = document.querySelector("#modal-notes");
  if (modalNotesEl) {
    modalNotesEl.value = solve.notes || "";
    modalNotesEl.oninput = () => {
      solves[activeModalSolveIndex].notes = modalNotesEl.value;
      saveSolves();
    };
  }

  solveModal.hidden = false;
}

function closeSolveDetails() {
  activeModalSolveIndex = -1;
  solveModal.hidden = true;
}

function latestCurrentSolveIndex() {
  return solves.findIndex((solve) => (solve.event ?? "333") === currentEvent && solve.sessionId === activeSessionId);
}

function resetTimerView(message = `${HOLD_PROMPT} to ready`, resetDisplay = true) {
  state = "idle";
  inspectionPenalty = null;
  readyTarget = "inspection";
  activeKeyCode = null;
  clearTimeout(readyTimeout);
  clearInterval(inspectionInterval);
  cancelAnimationFrame(animationFrame);
  timerZone.className = "timer-zone";
  statusDisplay.textContent = message;
  if (resetDisplay) showLastSolve();
  updateWakeLock();
}

function showLastSolve() {
  const last = filteredSolves()[0];
  timerDisplay.textContent = last ? displaySolveTime(last) : "0.00";
  if (!timeEntryInput.value) timeEntryNote.textContent = last ? `Last solve: ${displaySolveTime(last)}` : ENTRY_HELP;
}

// Lets the CSS shrink long times so they fit the screen.
function fitTimer() {
  timerDisplay.style.setProperty("--chars", Math.max(4, timerDisplay.textContent.length));
}
new MutationObserver(fitTimer).observe(timerDisplay, { childList: true });
fitTimer();

function beginReady(target = "inspection") {
  if (state !== "idle" && state !== "inspecting") return;
  readyTarget = target;
  state = "holding";
  if (target === "inspection") {
    timerZone.className = "timer-zone";
    // Keep last solve time showing — don't reset to 0.00
  } else {
    applyInspectionClass();
  }
  timerZone.style.setProperty("--hold", `${settings.readyHold}ms`); // the bar fills while holding
  timerZone.classList.add("holding");
  statusDisplay.textContent = target === "solve" ? "Hold to start solve..." : "Keep holding...";
  readyTimeout = setTimeout(() => {
    state = "ready";
    timerZone.classList.replace("holding", "ready");
    statusDisplay.textContent = "Ready";
  }, settings.readyHold);
}

function cancelReady() {
  clearTimeout(readyTimeout);
  if (state !== "holding") return;
  if (readyTarget === "solve") {
    state = "inspecting";
    applyInspectionClass();
    statusDisplay.textContent = "Hold longer to start";
    return;
  }
  resetTimerView("Hold longer to ready");
}

function releaseReady() {
  if (state !== "ready") {
    cancelReady();
    return;
  }

  if (readyTarget === "solve" || !usesInspection()) {
    startRunning();
  } else {
    startInspection();
  }
}

// Blindfolded events have no inspection: memorizing is part of the solve.
function usesInspection() {
  return inspectionToggle.checked && !currentEvent.endsWith("bld");
}

// Inspection is still open while a key is held to start the solve.
function inspectionOpen() {
  return state === "inspecting" || (readyTarget === "solve" && (state === "holding" || state === "ready"));
}

// Back to the start with the same scramble; nothing is saved.
function cancelInspection() {
  if (!inspectionOpen()) return;
  document.querySelector("#inspection-alert").hidden = true;
  window.speechSynthesis?.cancel();
  resetTimerView("Inspection cancelled");
}
document.querySelector("#cancel-inspection").addEventListener("click", cancelInspection);

// Keeps a phone's screen on while a timer is going. Never allowed to disturb the timer.
let wakeLock = null;
function updateWakeLock() {
  const needed = () => state !== "idle" || trainerState === "running";
  if (needed() === !!wakeLock) return;
  if (wakeLock) {
    wakeLock.then((lock) => lock?.release()).catch(() => {});
    wakeLock = null;
    return;
  }
  try { wakeLock = navigator.wakeLock?.request("screen") ?? null; } catch { wakeLock = null; }
  wakeLock?.catch(() => { wakeLock = null; });
}
// The browser drops the lock when the page is hidden, so ask again on return.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  wakeLock = null;
  updateWakeLock();
});

function startInspection() {
  state = "inspecting";
  updateWakeLock();
  inspectionStarted = performance.now();
  inspectionPenalty = null;
  inspectionAlertsSpoken = new Set();
  const alertEl = document.querySelector("#inspection-alert");
  if (alertEl) { alertEl.hidden = true; alertEl.classList.remove("alert-fade"); }
  timerZone.className = "timer-zone inspecting";
  statusDisplay.textContent = "Inspection";
  updateInspection();
  inspectionInterval = setInterval(updateInspection, 80);
}

function say(text) {
  if (!window.speechSynthesis) return;
  const words = new SpeechSynthesisUtterance(text);
  words.rate = 0.95;
  words.pitch = 1.1;
  const voices = speechSynthesis.getVoices();
  const english = voices.filter((v) => v.lang.startsWith("en"));
  const voice = english.find((v) => v.localService) || english[0] || voices[0];
  if (voice) words.voice = voice;
  speechSynthesis.cancel();
  speechSynthesis.speak(words);
}

function updateInspection() {
  const elapsed = (performance.now() - inspectionStarted) / 1000;
  const remaining = settings.inspectionTime - elapsed;
  const alertEl = document.querySelector("#inspection-alert");

  // Voice alerts at 8s and 12s elapsed
  if (settings.inspectionVoiceAlerts && window.speechSynthesis) {
    if (elapsed >= 8 && !inspectionAlertsSpoken.has(8)) {
      inspectionAlertsSpoken.add(8);
      say("8 seconds");
      if (alertEl) {
        alertEl.textContent = "8 seconds";
        alertEl.hidden = false;
        alertEl.classList.remove("alert-fade");
        void alertEl.offsetWidth; // force reflow to restart animation
        alertEl.classList.add("alert-fade");
      }
    }
    if (elapsed >= 12 && !inspectionAlertsSpoken.has(12)) {
      inspectionAlertsSpoken.add(12);
      say("12 seconds");
      if (alertEl) {
        alertEl.textContent = "12 seconds";
        alertEl.hidden = false;
        alertEl.classList.remove("alert-fade");
        void alertEl.offsetWidth;
        alertEl.classList.add("alert-fade");
      }
    }
  }

  applyInspectionClass();
  timerZone.style.setProperty("--left", Math.max(0, remaining / settings.inspectionTime));

  if (remaining > 0) {
    timerDisplay.textContent = Math.ceil(remaining).toString();
    return;
  }

  // Hide alert when inspection ends
  if (alertEl) alertEl.hidden = true;

  if (elapsed <= settings.inspectionTime + 2) {
    inspectionPenalty = "plus2";
    timerDisplay.textContent = "+2";
    if (state === "inspecting") statusDisplay.textContent = "Hold to start";
  } else {
    inspectionPenalty = "dnf";
    timerDisplay.textContent = "DNF";
    if (state === "inspecting") statusDisplay.textContent = "Over inspection";
  }
}

function applyInspectionClass() {
  timerZone.className = "timer-zone inspecting";
  const elapsed = (performance.now() - inspectionStarted) / 1000;
  if (elapsed > settings.inspectionTime + 2) {
    timerZone.classList.add("dnf-risk");
  } else if (elapsed > settings.inspectionTime) {
    timerZone.classList.add("penalty-risk");
  }
  if (state === "ready" || state === "holding") timerZone.classList.add(state);
}

function startRunning() {
  clearInterval(inspectionInterval);
  state = "running";
  stopKeys.clear(); // a running timer can always be stopped
  startTime = performance.now();
  splitStartTime = startTime;
  splitTimes = [];
  timerZone.className = "timer-zone running";
  showPhase();
  const overlay = document.querySelector("#timer-fullscreen-overlay");
  const fsDisplay = document.querySelector("#timer-fs-display");
  if (overlay) { overlay.hidden = false; fsDisplay.textContent = settings.hideTime ? "Solving" : "0.00"; }
  tick();
  startMetronome();
  updateWakeLock();
}

function recordSplit() {
  if (state !== "running") return;
  // In the last phase, the key press ends the solve
  if (splitTimes.length >= settings.multiPhaseCount - 1) {
    stopRunning();
    return;
  }
  const now = performance.now();
  splitTimes.push(Math.round(now - splitStartTime));
  splitStartTime = now;
  showPhase();
}

function showPhase() {
  const phase = settings.multiPhaseMode ? `Phase ${splitTimes.length + 1} of ${settings.multiPhaseCount}` : "";
  statusDisplay.textContent = phase || "Solving";
  document.querySelector("#timer-fs-phase").textContent = phase; // the overlay covers the status
}

function tick() {
  const t = settings.hideTime ? "Solving" : formatTime(performance.now() - startTime, false);
  timerDisplay.textContent = t;
  const fsDisplay = document.querySelector("#timer-fs-display");
  if (fsDisplay) fsDisplay.textContent = t;
  animationFrame = requestAnimationFrame(tick);
}

function stopRunning() {
  if (state !== "running") return;
  const elapsed = performance.now() - startTime;
  cancelAnimationFrame(animationFrame);
  stopMetronome();
  document.body.classList.remove("timer-fullscreen");
  const overlay = document.querySelector("#timer-fullscreen-overlay");
  if (overlay) overlay.hidden = true;

  // Reset UI immediately — before any rendering that could throw
  const displayTime = formatTime(elapsed, false);
  state = "idle";
  timerZone.className = "timer-zone";
  timerDisplay.textContent = displayTime;
  activeKeyCode = null;
  updateWakeLock();

  const splits = splitTimes.length ? [...splitTimes] : undefined;
  const penalty = inspectionPenalty ?? "none";
  splitTimes = [];
  inspectionPenalty = null;
  recordSolve(elapsed, penalty, splits);
}

// Adds a solve that was timed or typed in, saves it and moves to the next scramble.
function recordSolve(time, penalty = "none", splits = undefined) {
  const solve = {
    id: createId(),
    event: currentEvent,
    sessionId: activeSessionId,
    time: Math.round(time),
    penalty,
    scramble,
    createdAt: new Date().toISOString(),
    splits
  };
  const oldBest = bestToBeat();
  solves.unshift(solve);
  const newBest = settings.celebrate && solveValue(solve) < oldBest;

  const saved = saveSolves();
  if (saved) statusDisplay.textContent = newBest ? `New best! It was ${formatTime(oldBest)}` : "Saved";
  else unsavedSolves.unshift(solve);
  renderHistory();
  if (settings.generateAfterSolve) setScramble();
  timerDisplay.textContent = displaySolveTime(solve);
  if (saved && newBest) throwConfetti();
  return saved;
}

// The best time shown for this puzzle and session. -Infinity, so nothing beats it, until
// there are 5 finished solves: at first almost every solve would be a new best.
function bestToBeat() {
  const times = filteredSolves().map(solveValue).filter(Number.isFinite);
  return times.length < 5 ? -Infinity : times.reduce((a, b) => Math.min(a, b));
}

// Only decoration: it can't be clicked and removes itself.
function throwConfetti(place = document.querySelector("#timer-panel")) {
  document.querySelector(".confetti")?.remove();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const distance = 0.4 + Math.random() * 0.6;
    piece.style.setProperty("--x", `${Math.round(Math.cos(angle) * distance * 260)}px`);
    piece.style.setProperty("--y", `${Math.round(Math.sin(angle) * distance * 150)}px`);
    piece.style.setProperty("--turn", `${Math.round(Math.random() * 540 - 270)}deg`);
    confetti.append(piece);
  }
  place.append(confetti);
  setTimeout(() => confetti.remove(), 1500);
}

// ── Typing in times ───────────────────────────────────────────────────────────
// For people with a physical timer. The typing box takes the place of the timer, so
// while it is on, no key or touch can start a solve.
const ENTRY_HELP = "Type 1234 for 12.34, or 1:02.50";

function typingTimes() {
  return settings.typeTimes && !settings.scrambleOnlyMode;
}

// Reads a typed time as milliseconds, or null. Digits alone fill in from the hundredths.
function parseTime(text) {
  let clean = text.trim().replace(",", ".");
  if (/^\d{1,6}$/.test(clean)) {
    const digits = clean.padStart(3, "0");
    const minutes = digits.slice(0, -4);
    clean = `${minutes ? `${minutes}:` : ""}${digits.slice(-4, -2)}.${digits.slice(-2)}`;
  }
  const [, minutes, seconds, fraction = ""] = clean.match(/^(?:(\d{1,3}):)?(\d{1,3})(?:\.(\d{1,3}))?$/) ?? [];
  if (seconds === undefined || (minutes && Number(seconds) >= 60)) return null;
  const time = Number(minutes ?? 0) * 60000 + Number(seconds) * 1000 + Number(fraction.padEnd(3, "0"));
  return time > 0 ? time : null;
}

timeEntryInput.addEventListener("input", () => {
  timeEntryInput.removeAttribute("aria-invalid");
  if (!timeEntryInput.value) return showLastSolve();
  const time = parseTime(timeEntryInput.value);
  timeEntryNote.textContent = time === null ? ENTRY_HELP : `Saves as ${formatTime(time)}`;
});

timeEntry.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!typingTimes() || state !== "idle") return;
  const time = parseTime(timeEntryInput.value);
  if (time === null) {
    timeEntryInput.setAttribute("aria-invalid", "true");
    timeEntryNote.textContent = `That isn't a time. ${ENTRY_HELP}`;
    timeEntryInput.focus();
    return;
  }
  timeEntryInput.value = "";
  if (!recordSolve(time)) timeEntryNote.textContent = SAVE_ERROR;
  timeEntryInput.focus();
});

function activateTab(tabName) {
  if (tabName !== "timer") cancelInspection();
  tabButtons.forEach((button) => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", active.toString());
  });
  tabPanels.forEach((panel) => {
    const active = panel.id === `${tabName}-panel`;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
  if (tabName === "timer" && typingTimes() && !isTouchDevice) timeEntryInput.focus({ preventScroll: true });
  if (tabName === "statistics") {
    requestAnimationFrame(renderProgressionGraph);
  }
  if (tabName === "algorithms") {
    const grid = document.querySelector("#alg-grid");
    if (grid && !grid.children.length) initAlgPanel();
  }
  if (tabName !== "algorithms") {
    if (trainerMode) {
      resetTrainerTimer();
      buildAlgGrid(currentAlgSet);
    }
    trainerMode = false;
    const ref = document.querySelector("#alg-reference");
    const trainer = document.querySelector("#alg-trainer");
    const btn = document.querySelector("#alg-trainer-btn");
    if (ref) ref.hidden = false;
    if (trainer) trainer.hidden = true;
    if (btn) { btn.textContent = "Trainer"; btn.classList.remove("active"); }
  }
}

function handleStartInput() {
  if (state === "running") {
    stopRunning();
    return;
  }
  if (state === "inspecting") {
    beginReady("solve");
    return;
  }
  beginReady("inspection");
}

function handleEndInput() {
  if (state === "ready" || state === "holding") releaseReady();
}

const RESERVED_SHORTCUT_CODES = new Set(["KeyZ", "KeyD", "Digit2", "Numpad2"]);

function overlayOpen() {
  return !solveModal.hidden || !confirmBackdrop.hidden || _allDropdowns.some(({ dropdown }) => !dropdown.hidden);
}

function shouldUseKeyboardForTimer(event) {
  const interactiveTarget = event.target instanceof Element && event.target.closest("button, input, select, textarea, [role=option]");
  const timerTabVisible = !document.querySelector("#timer-panel").hidden;
  if (!timerTabVisible || overlayOpen() || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return false;
  if (typingTimes() && state === "idle") return false;
  // While running, every key must stop the timer, wherever the focus is.
  return state === "running" || (!interactiveTarget && event.key !== "Tab" && !RESERVED_SHORTCUT_CODES.has(event.code));
}

// A button or checkbox clicked with the mouse keeps focus, so Space would press it
// again instead of starting the timer. Keyboard users (detail 0) keep their focus.
document.addEventListener("click", (event) => {
  if (event.detail === 0) return;
  setTimeout(() => {
    const focused = document.activeElement;
    if (confirmBackdrop.hidden && focused?.matches("button, input[type=checkbox]")) focused.blur();
  });
}, true);

// The key's release is never seen if the window loses focus while it is held.
function dropHold() {
  activeKeyCode = null;
  if (state === "ready") state = "holding";
  cancelReady();
}
window.addEventListener("blur", () => {
  usedKeys.clear();
  stopKeys.clear();
  dropHold();
  trainerActiveKey = null;
  if (trainerState === "holding" || trainerState === "ready") resetTrainerTimer();
});

// ── Confirmation dialog ───────────────────────────────────────────────────────
const confirmBackdrop = document.querySelector("#confirm-backdrop");
const confirmTitle    = document.querySelector("#confirm-title");
const confirmMessage  = document.querySelector("#confirm-message");
const confirmOk       = document.querySelector("#confirm-ok");
const confirmCancel   = document.querySelector("#confirm-cancel");
const confirmIconWrap = document.querySelector("#confirm-icon-wrap");
const confirmIcon     = document.querySelector("#confirm-icon");

let confirmResolve = null;

function showConfirm({ title, message, okLabel, type = "danger", icon }) {
  return new Promise(resolve => {
    confirmResolve = resolve;
    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmOk.textContent = okLabel;
    confirmOk.className = `confirm-btn confirm-ok${type === "warn" ? " yellow" : type === "info" ? " blue" : ""}`;
    confirmIconWrap.className = `confirm-icon-wrap ${type}`;
    confirmIcon.innerHTML = icon;
    confirmBackdrop.hidden = false;
    confirmOk.focus();
  });
}

function closeConfirm(result) {
  confirmBackdrop.hidden = true;
  if (confirmResolve) { confirmResolve(result); confirmResolve = null; }
}

confirmOk.addEventListener("click",     () => closeConfirm(true));
confirmCancel.addEventListener("click", () => closeConfirm(false));
confirmBackdrop.addEventListener("click", e => { if (e.target === confirmBackdrop) closeConfirm(false); });
document.addEventListener("keydown", e => {
  if (confirmBackdrop.hidden) return;
  if (e.key === "Enter")  { e.preventDefault(); closeConfirm(document.activeElement !== confirmCancel); }
  if (e.key === "Escape") { e.preventDefault(); closeConfirm(false); }
});

const ICON_WARN   = `<path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>`;
const ICON_TRASH  = `<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/><path d="M10 11v6M14 11v6"/>`;
const ICON_CLOCK  = `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`;

function deleteLastSolve() {
  const last = filteredSolves()[0];
  if (last) confirmDeleteSolve(last, "Delete last solve?");
}

function confirmDeleteSolve(solve, title = "Delete this solve?") {
  showConfirm({
    title,
    message: `Remove ${displaySolveTime(solve)} from this session. This can't be undone.`,
    okLabel: "Delete",
    type: "danger",
    icon: ICON_TRASH
  }).then(ok => {
    const index = solves.indexOf(solve);
    if (!ok || index === -1) return;
    solves.splice(index, 1);
    saveSolves();
    closeSolveDetails();
    renderHistory();
  });
}

// Switches a penalty on the last solve on or off.
function applyPenaltyShortcut(penalty) {
  const solve = filteredSolves()[0];
  if (!solve) return;
  const adding = solve.penalty !== penalty;
  solve.penalty = adding ? penalty : "none";
  const saved = saveSolves();
  renderHistory();
  if (saved) statusDisplay.textContent = `${penalty === "dnf" ? "DNF" : "+2"} ${adding ? "added" : "removed"}`;
}

function penaltyShortcutFor(event) {
  if (event.code === "Digit2" || event.code === "Numpad2") return "plus2";
  if (event.code === "KeyD") return "dnf";
  return null;
}

let graphRange = 100;  // how many of the newest solves the graph shows
let graphPoints = [];  // what is drawn, for pointing at a solve

["100", "all"].forEach((name) => document.querySelector(`#graph-${name}`).addEventListener("click", () => {
  graphRange = name === "all" ? Infinity : 100;
  document.querySelector("#graph-100").setAttribute("aria-pressed", name === "100");
  document.querySelector("#graph-all").setAttribute("aria-pressed", name === "all");
  renderProgressionGraph();
}));

// The sentence above the graph says what its line shows, from its left end to its right end.
function graphAnswer(from, to) {
  const step = Number(settings.precision) === 3 ? 1 : 10;
  [from, to] = [from, to].map((time) => Math.round(time / step) * step); // so the difference matches the times shown
  const change = Math.abs(to - from);
  if (change < from * 0.01) return `About the same. Your average is ${showAverage(to)}.`;
  const amount = `${showAverage(change)}${change < 60000 ? " seconds" : ""}`;
  return `${to < from ? "Yes" : "Not lately"}. Your average went from ${showAverage(from)} to ${showAverage(to)}, ${amount} ${to < from ? "faster" : "slower"}.`;
}

// Round numbers for the lines across the graph: at most five, covering low to high.
function graphTicks(low, high) {
  const steps = [100, 200, 500, 1000, 2000, 5000, 10000, 15000, 30000, 60000, 120000, 300000, 600000, 1800000, 3600000];
  const step = steps.find((size) => Math.ceil(high / size) - Math.floor(low / size) <= 4) ?? high;
  const ticks = [];
  for (let time = Math.floor(low / step) * step; time < high + step || ticks.length < 2; time += step) ticks.push(time);
  return ticks;
}

// One line, the average over time, with a faint dot for each solve when there is room.
function renderProgressionGraph() {
  const canvas = document.querySelector("#progression-graph");
  const answer = document.querySelector("#graph-answer");
  const key = document.querySelector("#graph-key");
  const plot = document.querySelector("#graph-plot");
  const all = filteredSolves();
  graphPoints = [];
  document.querySelector("#graph-tip").hidden = document.querySelector("#graph-mark").hidden = true;
  document.querySelector("#graph-range").hidden = all.length <= 100;

  const count = Math.min(graphRange, all.length);
  const size = count > 500 ? 100 : count >= 24 ? 12 : 5; // solves in each average
  // Averages are worked out over everything first, so the first solves shown have them too.
  const averages = rollingAverages(size, all).slice(0, count).reverse();
  const times = all.slice(0, count).map(solveValue).reverse();
  const line = averages.map((time, i) => ({ time, i })).filter(({ time }) => time !== null && time !== Infinity);
  plot.hidden = key.hidden = line.length < 2;
  if (line.length < 2) {
    answer.textContent = all.length < 6 ? "Do at least 6 solves and this will show whether you're getting faster." : "Too many DNFs to tell yet.";
    return;
  }
  const [first, last] = [line[0], line[line.length - 1]];
  answer.textContent = graphAnswer(first.time, last.time);

  // A few very slow solves would squash everything else flat, so arrows at the top mark them instead.
  const showDots = count <= 100;
  const finished = times.filter(Number.isFinite).sort(byValue);
  const limit = finished[finished.length >> 1] * 1.8;
  const dots = showDots ? times.map((time, i) => ({ time, i })).filter(({ time }) => time <= limit) : [];
  const slow = showDots ? times.map((time, i) => ({ time, i })).filter(({ time }) => time > limit && time !== Infinity) : [];
  key.textContent = `Lower is faster. The line is your average over ${size} solves${showDots ? ", and each dot is one solve" : ""}.`
    + (slow.length ? " An arrow at the top is a solve too slow to fit." : "");

  const { width: W, height: H } = canvas.getBoundingClientRect();
  if (!W) return; // the page is hidden
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  const style = getComputedStyle(document.body);
  const color = (name) => style.getPropertyValue(name).trim();
  const write = (text, x, y, align, ink = "--muted", font = "12px") => {
    ctx.fillStyle = color(ink);
    ctx.font = `${font} ${style.fontFamily}`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  };
  const circle = (x, y, radius, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawn = [...dots, ...line].map(({ time }) => time);
  const ticks = graphTicks(drawn.reduce((a, b) => Math.min(a, b)), drawn.reduce((a, b) => Math.max(a, b)));
  const [low, high] = [ticks[0], ticks[ticks.length - 1]];
  const pad = { top: slow.length ? 38 : 14, right: 62, bottom: 28, left: 48 }; // the right side holds the latest average
  const xOf = (i) => pad.left + (i / (count - 1)) * (W - pad.left - pad.right);
  const yOf = (time) => H - pad.bottom - ((time - low) / (high - low)) * (H - pad.top - pad.bottom);

  ctx.strokeStyle = color("--line");
  ctx.lineWidth = 1;
  ticks.forEach((time) => {
    ctx.beginPath();
    ctx.moveTo(pad.left, yOf(time));
    ctx.lineTo(W - pad.right, yOf(time));
    ctx.stroke();
    const seconds = Math.round(time / 100) / 10;
    write(time >= 60000 ? formatTime(time).replace(/\.\d+$/, "") : `${seconds}s`, pad.left - 10, yOf(time) + 4, "right");
  });
  write(count < all.length ? `${count} solves ago` : "First solve", pad.left, H - 6, "left");
  write("Now", W - pad.right, H - 6, "right");

  ctx.globalAlpha = 0.32;
  dots.forEach(({ time, i }) => circle(xOf(i), yOf(time), 3, color("--muted")));
  ctx.globalAlpha = 1;

  const slowY = 12;
  let labelEnd = 0;
  slow.forEach(({ time, i }, at) => {
    const x = xOf(i);
    ctx.fillStyle = color("--orange");
    ctx.beginPath();
    ctx.moveTo(x, slowY - 6);
    ctx.lineTo(x + 6, slowY + 5);
    ctx.lineTo(x - 6, slowY + 5);
    ctx.fill();
    // The time goes beside its arrow if there is room. Pointing at the arrow always shows it.
    const text = formatTime(time);
    ctx.font = `600 12px ${style.fontFamily}`;
    const width = ctx.measureText(text).width + 10;
    const next = at + 1 < slow.length ? xOf(slow[at + 1].i) - 8 : W;
    const before = Math.max(labelEnd, at ? xOf(slow[at - 1].i) + 8 : 0);
    if (x + width <= next) {
      write(text, x + 10, slowY + 5, "left", "--ink", "600 12px");
      labelEnd = x + width;
    } else if (x - width >= before) write(text, x - 10, slowY + 5, "right", "--ink", "600 12px");
  });

  ctx.beginPath();
  line.forEach(({ time, i }, at) => (at ? ctx.lineTo(xOf(i), yOf(time)) : ctx.moveTo(xOf(i), yOf(time))));
  ctx.strokeStyle = color("--graph-line");
  ctx.lineWidth = 3;
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.stroke();
  circle(xOf(last.i), yOf(last.time), 5.5, color("--graph-line"));
  write(showAverage(last.time), xOf(last.i) + 11, yOf(last.time) + 5, "left", "--ink", "600 14px");

  // Each solve is found at its dot or arrow. Solves without one, such as a DNF, are found on the line.
  const dotted = new Set([...dots, ...slow].map(({ i }) => i));
  const slowest = new Set(slow.map(({ i }) => i));
  graphPoints = times.map((time, i) => ({
    x: xOf(i), dot: dotted.has(i),
    y: slowest.has(i) ? slowY : yOf(dotted.has(i) || averages[i] === null || averages[i] === Infinity ? Math.min(time, high) : averages[i]),
    number: all.length - count + i + 1, solve: all[count - 1 - i], average: averages[i], size
  }));
}

// The dot under the pointer, or the solve straight above or below it if no dot is close.
function graphPointNear(x, y) {
  const closest = (points, distance) => points.reduce((a, b) => (distance(b) < distance(a) ? b : a));
  const gap = (point) => Math.hypot(point.x - x, point.y - y);
  const dots = graphPoints.filter((point) => point.dot);
  const dot = dots.length ? closest(dots, gap) : null;
  return dot && gap(dot) <= 14 ? dot : closest(graphPoints, (point) => Math.abs(point.x - x));
}

// Pointing at the graph, or touching it, highlights a solve and names it.
{
  const canvas = document.querySelector("#progression-graph");
  const tip = document.querySelector("#graph-tip");
  const mark = document.querySelector("#graph-mark");
  const show = (event) => {
    if (!graphPoints.length) return;
    const near = graphPointNear(event.offsetX, event.offsetY);
    mark.hidden = false;
    mark.style.left = `${near.x}px`;
    mark.style.top = `${near.y}px`;
    tip.textContent = `Solve ${near.number}: ${displaySolveTime(near.solve)}${near.average === null ? "" : `\nAverage then: ${showAverage(near.average)}`}`;
    tip.hidden = false;
    tip.style.left = `${Math.min(Math.max(near.x, tip.offsetWidth / 2), canvas.clientWidth - tip.offsetWidth / 2)}px`;
    tip.style.top = `${near.y < tip.offsetHeight + 16 ? near.y + 14 : near.y - tip.offsetHeight - 14}px`;
  };
  canvas.addEventListener("pointermove", show);
  canvas.addEventListener("pointerdown", show);
  canvas.addEventListener("pointerleave", () => { tip.hidden = mark.hidden = true; });
}

function exportCsv() {
  if (!solves.length) return;
  const rows = [["session", "event", "time", "penalty", "scramble", "date"]];
  solves.forEach((solve) => {
    rows.push([sessionName(solve.sessionId), eventName(solve.event), displaySolveTime(solve), solve.penalty, solve.scramble, solve.createdAt]);
  });
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  downloadFile("smartcube-solves.csv", "text/csv", csv);
}

function downloadFile(name, type, text) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000); // some browsers start the download late
}

// ── Backup and restore ────────────────────────────────────────────────────────
// A backup file holds everything the app saves. Restoring only adds what is missing here.
const BACKUP_VERSION = 1;

function makeBackup() {
  return JSON.stringify({
    app: "smartcube", version: BACKUP_VERSION, savedAt: new Date().toISOString(),
    solves, sessions, algStats, algKnown,
    settings: { ...settings, event: currentEvent, activeSessionId }
  });
}

// csTimer's names for each puzzle. Its practice sets, such as "PLL" or "edges only", are left
// out on purpose: those times aren't whole solves.
const CSTIMER_PUZZLES = {
  "333": "333 333o 333noob", "222": "222so 222o 2223", "444": "444wca 444m 444 444yj", "555": "555wca 555",
  "666": "666wca 666si 666p 666s", "777": "777wca 777si 777p 777s", "333bld": "333ni", "333oh": "333oh",
  clock: "clkwca clkwcab clknf clk clko clkc clke", minx: "mgmp mgmc mgmo mgmso", pyram: "pyrso pyro pyrm",
  skewb: "skbso skbo skb", sq1: "sqrs sq1h sq1t", "444bld": "444bld", "555bld": "555bld"
};

const isObject = (value) => !!value && typeof value === "object" && !Array.isArray(value);
const validDate = (value) => typeof value === "string" && !Number.isNaN(Date.parse(value));

// Checks a backup file's text and returns only the parts the app can use safely.
// Throws a message for the user if it isn't a usable backup.
function readBackup(text) {
  let file = null;
  try { file = JSON.parse(text); } catch {}
  if (isObject(file) && !file.app && Object.keys(file).some((key) => /^session\d+$/.test(key))) return readCsTimer(file);
  if (!isObject(file) || file.app !== "smartcube" || !Array.isArray(file.solves)) {
    throw new Error("That file isn't a smartcube backup or a csTimer export.");
  }
  if (file.version > BACKUP_VERSION) throw new Error("That backup was made by a newer version of smartcube.");

  const usable = file.solves
    .filter((solve) => isObject(solve) && Number.isFinite(solve.time) && solve.time >= 0);
  // Old solves have no puzzle and are 3x3x3. An unknown puzzle is never turned into one.
  const knownPuzzle = (solve) => solve.event === undefined || solve.event === null || !!EVENT_CONFIG[solve.event];
  const cleanSolves = usable
    .filter(knownPuzzle)
    .map((solve) => ({
      id: typeof solve.id === "string" && solve.id ? solve.id : createId(),
      event: solve.event ?? "333",
      sessionId: typeof solve.sessionId === "string" && solve.sessionId ? solve.sessionId : "default-session",
      time: solve.time,
      penalty: ["plus2", "dnf"].includes(solve.penalty) ? solve.penalty : "none",
      scramble: typeof solve.scramble === "string" ? solve.scramble : "",
      createdAt: validDate(solve.createdAt) ? solve.createdAt : new Date(0).toISOString(),
      ...(Array.isArray(solve.splits) && solve.splits.length && solve.splits.every(Number.isFinite) ? { splits: solve.splits } : {}),
      ...(typeof solve.notes === "string" ? { notes: solve.notes } : {})
    }));

  const cleanSessions = (Array.isArray(file.sessions) ? file.sessions : [])
    .filter((session) => isObject(session) && typeof session.id === "string" && session.id && typeof session.name === "string")
    .map((session) => ({
      id: session.id,
      name: session.name,
      event: EVENT_CONFIG[session.event] ? session.event : "333",
      createdAt: validDate(session.createdAt) ? session.createdAt : new Date().toISOString()
    }));

  const stats = {};
  const known = {};
  Object.values(ALGS).flat().forEach(({ id }) => {
    const times = isObject(file.algStats) && file.algStats[id]?.times;
    const usableTimes = Array.isArray(times) ? times.filter((time) => Number.isFinite(time) && time >= 0) : [];
    if (usableTimes.length) stats[id] = { times: usableTimes };
    if (isObject(file.algKnown) && file.algKnown[id] === true) known[id] = true;
  });

  return {
    solves: cleanSolves, sessions: cleanSessions, algStats: stats, algKnown: known, settings: cleanSettings(file.settings),
    skipped: usable.length - cleanSolves.length, skippedFrom: []
  };
}

// Reads a csTimer export. Each session is a list of
// [[penalty, total time, end of each earlier phase, latest first], scramble, comment, start in seconds].
function readCsTimer(file) {
  const parse = (value) => {
    if (typeof value !== "string") return value;
    try { return JSON.parse(value); } catch { return null; }
  };
  const properties = parse(file.properties);
  const details = parse(isObject(properties) ? properties.sessionData : null) ?? {};
  const puzzleOf = (type) => Object.keys(CSTIMER_PUZZLES).find((id) => CSTIMER_PUZZLES[id].split(" ").includes(type));
  const found = { source: "csTimer", solves: [], sessions: [], algStats: {}, algKnown: {}, settings: null, skipped: 0, skippedFrom: [] };
  const seen = new Map();

  Object.keys(file).filter((key) => /^session\d+$/.test(key)).forEach((key) => {
    const number = key.slice(7);
    const list = parse(file[key]);
    const times = (Array.isArray(list) ? list : [])
      .filter((entry) => Array.isArray(entry) && Array.isArray(entry[0]) && Number.isFinite(entry[0][1]) && entry[0][1] >= 0);
    if (!times.length) return;
    const info = isObject(details[number]) ? details[number] : {};
    const name = String(info.name ?? number);
    const event = puzzleOf(info.opt?.scrType ?? info.scr ?? "333"); // csTimer leaves out 3x3x3
    if (!event) {
      found.skipped += times.length;
      found.skippedFrom.push(name);
      return;
    }
    const sessionId = `cstimer-session-${number}`;
    const solvesHere = times.map(([[penalty, total, ...ends], scrambleText, comment, started]) => {
      const seconds = Number.isFinite(started) && started > 0 && started < 1e11 ? started : 0;
      // The same solve gets the same id every time, so importing again adds nothing twice.
      const base = `cstimer-${seconds}-${total}`;
      const copy = seen.get(base) ?? 0;
      seen.set(base, copy + 1);
      const phases = ends.filter((end) => Number.isFinite(end)).reverse();
      const splits = phases.map((end, i) => end - (phases[i - 1] ?? 0));
      return {
        id: copy ? `${base}-${copy}` : base,
        event,
        sessionId,
        time: Math.round(total + (penalty > 2000 ? penalty - 2000 : 0)), // +4 and more are rare
        penalty: penalty < 0 ? "dnf" : penalty > 0 ? "plus2" : "none",
        scramble: typeof scrambleText === "string" ? scrambleText.trim() : "",
        createdAt: new Date(seconds * 1000).toISOString(),
        ...(splits.length && splits.every((split) => split >= 0) ? { splits } : {}),
        ...(typeof comment === "string" && comment ? { notes: comment } : {})
      };
    }).reverse(); // smartcube keeps the newest first
    found.solves.push(...solvesHere);
    found.sessions.push({ id: sessionId, name: /^\d+$/.test(name) ? `csTimer ${name}` : name, event, createdAt: solvesHere.at(-1).createdAt });
  });
  return found;
}

function cleanSettings(value) {
  const clean = { ...DEFAULT_SETTINGS };
  if (!isObject(value)) return clean;
  value = undoTrialLook(value);
  const menus = { theme: themeSelect, timerSize: timerSizeSelect, timerFont: timerFontSelect, scrambleSize: scrambleSizeSelect, precision: precisionSelect };
  const ranges = { readyHold: [150, 1500], inspectionTime: [5, 60], multiPhaseCount: [2, 10], metronomeBpm: [20, 300] };
  Object.keys(DEFAULT_SETTINGS).forEach((key) => {
    const saved = value[key];
    if (typeof saved !== typeof DEFAULT_SETTINGS[key]) return;
    if (menus[key] && ![...menus[key].options].some((option) => option.value === saved)) return;
    if (["cubeColor", "gradientA", "gradientB"].includes(key) && !/^#[0-9a-f]{6}$/i.test(saved)) return;
    if (key === "event" && !EVENT_CONFIG[saved]) return;
    const range = ranges[key];
    clean[key] = range && !(key === "inspectionTime" && saved === 0) ? clampNumber(saved, ...range, DEFAULT_SETTINGS[key]) : saved;
  });
  return clean;
}

// Works out what restoring would give, without changing anything yet.
function planRestore(backup) {
  const newDevice = !solves.length && !!backup.settings; // nothing here yet, so take the settings too
  const print = (solve) => JSON.stringify([solve.event ?? "333", solve.time, solve.createdAt, solve.scramble]);
  const ids = new Set(solves.map((solve) => solve.id));
  const prints = new Set(solves.map(print));
  const added = backup.solves.filter((solve) => {
    if (ids.has(solve.id) || (!backup.source && prints.has(print(solve)))) return false;
    ids.add(solve.id);
    prints.add(print(solve));
    return true;
  });
  // Averages depend on the order, so mix old and new by date, newest first.
  const date = (solve) => Date.parse(solve.createdAt) || 0;
  const allSolves = added.length ? [...solves, ...added].sort((a, b) => date(b) - date(a)) : solves;

  const theirs = new Map(backup.sessions.map((session) => [session.id, session]));
  const used = new Set(solves.map((solve) => solve.sessionId));
  // An unused session here, such as the first "Session 1", takes the name from the backup.
  const allSessions = sessions.map((session) => (!used.has(session.id) && theirs.get(session.id)) || session);
  const here = new Set(sessions.map((session) => session.id));
  theirs.forEach((session, id) => { if (!here.has(id)) allSessions.push(session); });

  const allStats = { ...algStats };
  let addedAttempts = 0;
  Object.entries(backup.algStats).forEach(([id, { times }]) => {
    const mine = algStats[id]?.times ?? [];
    const left = [...mine];
    const missing = times.filter((time) => {
      const at = left.indexOf(time);
      if (at === -1) return true;
      left.splice(at, 1);
      return false;
    });
    const merged = [...missing, ...mine].slice(-200);
    addedAttempts += merged.length - mine.length;
    allStats[id] = { ...algStats[id], times: merged };
  });
  const newMarks = Object.keys(backup.algKnown).filter((id) => algKnown[id] === undefined);
  const allKnown = { ...algKnown };
  newMarks.forEach((id) => { allKnown[id] = true; });

  return {
    newDevice, addedSolves: added.length, puzzles: [...new Set(added.map((solve) => eventName(solve.event)))],
    // After an import, open the newest imported solves so they are easy to find.
    open: backup.source && added.length ? added.reduce((a, b) => (date(b) > date(a) ? b : a)) : null,
    addsOther: addedAttempts > 0 || newMarks.length > 0 || allSessions.length > sessions.length,
    solves: allSolves, sessions: allSessions, algStats: allStats, algKnown: allKnown,
    settings: newDevice ? backup.settings : settings
  };
}

// Saves a restore plan. If it doesn't fit in the browser's storage, puts everything back.
function applyRestore(plan) {
  const before = { solves, sessions, algStats, algKnown, settings, activeSessionId, currentEvent };
  const saveAll = () => {
    saveSettings();
    return [saveSessions(), saveSolves(), saveAlgStats(), saveItem(ALG_KNOWN_KEY, JSON.stringify(algKnown)), !unsavedKeys.has(SETTINGS_KEY)].every(Boolean);
  };
  ({ solves, sessions, algStats, algKnown } = plan);
  settings = { ...plan.settings };
  if (plan.newDevice) {
    currentEvent = settings.event;
    const wanted = [settings.activeSessionId, solves[0]?.sessionId, activeSessionId];
    activeSessionId = wanted.find((id) => sessions.some((session) => session.id === id)) ?? activeSessionId;
  }
  if (plan.open) ({ sessionId: activeSessionId, event: currentEvent } = plan.open);
  restoreMissingSessions();
  const saved = saveAll();
  if (!saved) {
    ({ solves, sessions, algStats, algKnown, settings, activeSessionId, currentEvent } = before);
    saveAll();
  }
  applySettings();
  renderSessions();
  setCurrentEvent(currentEvent);
  if (document.querySelector("#alg-grid").children.length) buildAlgGrid(currentAlgSet);
  return saved;
}

const backupNote = document.querySelector("#backup-note");
const restoreFile = document.querySelector("#restore-file");

const LAST_BACKUP_KEY = "smartcube-last-backup-v1"; // when the newest backup file was made
const REMIND_AFTER = 50; // solves not in a backup yet

function showBackupState() {
  let last = null;
  try { last = localStorage.getItem(LAST_BACKUP_KEY); } catch {}
  const lastTime = validDate(last) ? Date.parse(last) : -Infinity;
  const waiting = solves.filter((solve) => !(Date.parse(solve.createdAt) <= lastTime)).length;
  document.querySelector("#backup-reminder").hidden = waiting < REMIND_AFTER;
  document.querySelector("#backup-reminder-text").textContent = `${countSolves(waiting)} not backed up yet`;
}

function saveBackup() {
  loadChangesFromOtherTabs();
  const now = new Date();
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  downloadFile(`smartcube-backup-${day}.json`, "application/json", makeBackup());
  backupNote.textContent = `Backup file made with ${countSolves(solves.length)}. Keep it somewhere safe.`;
  try { localStorage.setItem(LAST_BACKUP_KEY, now.toISOString()); } catch {}
  showBackupState();
}
["#save-backup", "#remind-backup"].forEach((id) => document.querySelector(id).addEventListener("click", saveBackup));

// Ask the browser not to clear saved solves by itself. It may say no.
// Firefox is left out because it would interrupt with a question.
if (solves.length && !/Firefox/.test(navigator.userAgent)) navigator.storage?.persist?.().catch(() => {});
document.querySelector("#safari-note").hidden = !/^((?!Chrome|Android).)*Safari/.test(navigator.userAgent);

// Put the address for feedback between the quotes. Everyone who opens the app can see it.
// While it is empty, the Feedback section stays hidden.
const FEEDBACK_EMAIL = "ec4001@columbia.edu";
function showFeedback(address) {
  document.querySelector("#feedback").hidden = !address;
  document.querySelector("#feedback-address").textContent = address;
  document.querySelector("#send-feedback").href = `mailto:${address}?subject=smartcube%20feedback`;
}
showFeedback(FEEDBACK_EMAIL);

["#restore-backup", "#import-cstimer"].forEach((id) => document.querySelector(id).addEventListener("click", () => restoreFile.click()));
restoreFile.addEventListener("change", async () => {
  const file = restoreFile.files[0];
  restoreFile.value = ""; // so the same file can be chosen again
  if (!file) return;
  try {
    await restoreFromText(await file.text());
  } catch (error) {
    backupNote.textContent = error.message || "That file couldn't be read.";
  }
});

async function restoreFromText(text) {
  const backup = readBackup(text);
  loadChangesFromOtherTabs();
  const plan = planRestore(backup);
  const from = backup.skippedFrom.length ? ` (${backup.skippedFrom.map((name) => `"${name}"`).join(", ")})` : "";
  const skipped = backup.skipped ? ` Left out ${countSolves(backup.skipped)} from puzzles or practice sets smartcube doesn't have${from}.` : "";
  if (!plan.addedSolves && !plan.addsOther) {
    backupNote.textContent = `Nothing to add: everything smartcube can use in that file is already here.${skipped}`;
    return;
  }
  const rest = plan.newDevice ? "Your saved settings come back too." : "Nothing already here is changed.";
  const ok = await showConfirm({
    title: backup.source ? "Import from csTimer?" : "Restore this backup?",
    message: (backup.source
      ? `Adds ${countSolves(plan.addedSolves)} (${plan.puzzles.join(", ")}) in their own sessions. ${rest}`
      : `Adds ${countSolves(plan.addedSolves)} you don't have here, plus any missing sessions and algorithm progress. ${rest}`) + skipped,
    okLabel: backup.source ? "Import" : "Restore",
    type: "info",
    icon: ICON_CLOCK
  });
  if (!ok) return;
  backupNote.textContent = applyRestore(plan)
    ? `${backup.source ? "Imported" : "Restored. Added"} ${countSolves(plan.addedSolves)}.${skipped}`
    : `Nothing was ${backup.source ? "imported" : "restored"}: this browser's storage is full.`;
}

// Keys a timer has used. Their repeats and release must not scroll the page or press a button.
const usedKeys = new Set();

// Keys and touches still down since one of them stopped a timer or ended a phase. Until all
// are lifted, further presses are ignored, so stopping with both hands does nothing extra.
const stopKeys = new Set();
function holdStop(code) {
  if (code !== "CapsLock") stopKeys.add(code); // Macs don't report its release
}
document.addEventListener("mousedown", () => stopKeys.clear()); // in case a release was missed

document.addEventListener("keydown", (event) => {
  if (!event.repeat) usedKeys.delete(event.code); // its last release may have been missed
  if (event.repeat && usedKeys.has(event.code)) {
    event.preventDefault();
    return;
  }
  if (!event.repeat) stopKeys.delete(event.code); // pressed again, so its release was missed
  if (!event.repeat && stopKeys.size && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    usedKeys.add(event.code);
    holdStop(event.code);
    return;
  }
  if (!event.defaultPrevented && !solveModal.hidden && event.code === "Escape") {
    event.preventDefault();
    closeSolveDetails();
    return;
  }
  if (event.repeat || event.defaultPrevented) return; // e.g. the key that closed a dialog
  if (event.code === "Escape" && inspectionOpen() && !overlayOpen()) {
    event.preventDefault();
    usedKeys.add(event.code);
    cancelInspection();
    return;
  }
  if (!shouldUseKeyboardForTimer(event)) {
    // Handle reserved shortcut keys — timer page only, when idle
    const timerTabVisible = !document.querySelector("#timer-panel").hidden;
    const modifier = event.metaKey || event.ctrlKey || event.altKey;
    if (typingTimes() && state === "idle") {
      // A digit typed with nothing selected goes into the typing box.
      if (timerTabVisible && !overlayOpen() && !modifier && /^\d$/.test(event.key) && !event.target.closest?.("button, input, [role=option]")) timeEntryInput.focus();
      return;
    }
    if (state === "idle" && timerTabVisible && !overlayOpen() && !modifier) {
      if (event.code === "KeyZ") { event.preventDefault(); deleteLastSolve(); return; }
      if (event.code === "Digit2" || event.code === "Numpad2") { event.preventDefault(); applyPenaltyShortcut("plus2"); return; }
      if (event.code === "KeyD") { event.preventDefault(); applyPenaltyShortcut("dnf"); return; }
    }
    return;
  }
  event.preventDefault();
  usedKeys.add(event.code);
  if (settings.scrambleOnlyMode) { setScramble(); return; }

  // While running: any key records a split (multi-phase) or stops the timer
  if (state === "running") {
    pressWhileRunning(event.code);
    return;
  }

  if (activeKeyCode !== null) return;
  activeKeyCode = event.code;
  handleStartInput();
});

document.addEventListener("keyup", (event) => {
  if (usedKeys.delete(event.code)) event.preventDefault();
  stopKeys.delete(event.code);
  if (event.key === "Meta") stopKeys.clear(); // Macs hide the release of keys held with Cmd
  if (settings.scrambleOnlyMode) return;
  if (event.code !== activeKeyCode) return;
  if (!shouldUseKeyboardForTimer(event)) {
    dropHold(); // released on another tab, in a dialog or with Ctrl held
    return;
  }
  handleEndInput();
  activeKeyCode = null;
});

function pressWhileRunning(code) {
  activeKeyCode = null;
  holdStop(code);
  if (settings.multiPhaseMode) recordSplit(); // stops the timer in the last phase
  else stopRunning();
}

// ── Touch ─────────────────────────────────────────────────────────────────────
// A touch works like holding a key. preventDefault() stops scrolling, zooming and the
// click that would otherwise follow on whatever is under the finger.
const TOUCH = "Touch";

document.addEventListener("touchstart", (event) => {
  if (event.touches.length === event.changedTouches.length) stopKeys.delete(TOUCH); // no finger was down before
  if (!stopKeys.has(TOUCH)) return;
  event.preventDefault();
  event.stopPropagation();
}, { capture: true, passive: false });
["touchend", "touchcancel"].forEach((type) => document.addEventListener(type, (event) => {
  if (!event.touches.length) stopKeys.delete(TOUCH);
}));

timerZone.addEventListener("touchstart", (event) => {
  if (overlayOpen()) return; // let the tap close the menu
  event.preventDefault();
  if (activeKeyCode !== null) return;
  activeKeyCode = TOUCH;
  handleStartInput();
}, { passive: false });

timerZone.addEventListener("touchend", (event) => {
  if (activeKeyCode !== TOUCH || event.targetTouches.length) return; // wait for the last finger
  handleEndInput();
  activeKeyCode = null;
});

timerZone.addEventListener("touchcancel", () => {
  if (activeKeyCode === TOUCH) dropHold();
});

// The full-screen timer covers the page during a solve.
document.querySelector("#timer-fullscreen-overlay").addEventListener("touchstart", (event) => {
  event.preventDefault();
  if (state === "running") pressWhileRunning(TOUCH);
}, { passive: false });

document.querySelector("#last-plus2").addEventListener("click", () => { if (state === "idle") applyPenaltyShortcut("plus2"); });
document.querySelector("#last-dnf").addEventListener("click", () => { if (state === "idle") applyPenaltyShortcut("dnf"); });
document.querySelector("#last-delete").addEventListener("click", () => { if (state === "idle") deleteLastSolve(); });

scramblePrevBtn.addEventListener("click", () => {
  if (inspectionOpen()) return; // the scramble being inspected must stay
  if (scrambleHistoryIndex > 0) {
    scrambleHistoryIndex--;
    applyScramble(scrambleHistory[scrambleHistoryIndex]);
  }
});

scrambleNextBtn.addEventListener("click", () => {
  if (inspectionOpen()) return;
  if (scrambleHistoryIndex < scrambleHistory.length - 1) {
    scrambleHistoryIndex++;
    applyScramble(scrambleHistory[scrambleHistoryIndex]);
  } else {
    setScramble(); // generate a new one
  }
});
eventSelect.addEventListener("change", () => setCurrentEvent(eventSelect.value));
sessionSelect.addEventListener("change", () => setActiveSession(sessionSelect.value));
newSessionButton.addEventListener("click", createSession);
deleteSessionButton.addEventListener("click", deleteActiveSession);
modalCloseButton.addEventListener("click", closeSolveDetails);
solveModal.addEventListener("click", (event) => {
  if (event.target === solveModal) closeSolveDetails();
});
modalPlus2Button.addEventListener("click", () => {
  if (activeModalSolveIndex !== -1) handleSolveAction(activeModalSolveIndex, "plus2");
});
modalDnfButton.addEventListener("click", () => {
  if (activeModalSolveIndex !== -1) handleSolveAction(activeModalSolveIndex, "dnf");
});
modalDeleteButton.addEventListener("click", () => {
  if (activeModalSolveIndex !== -1) confirmDeleteSolve(solves[activeModalSolveIndex]);
});
tabButtons.forEach((button) => {
  button.addEventListener("click", () => activateTab(button.dataset.tab));
});
themeSelect.addEventListener("change", () => updateSetting("theme", themeSelect.value));
// ── Global dropdown registry — only one open at a time ────────────────────────
const _allDropdowns = [];
function _closeAllDropdowns(except) {
  _allDropdowns.forEach(({ dropdown, btn, closeFn }) => {
    if (dropdown !== except) closeFn();
  });
}

// ── Shared reposition logic ───────────────────────────────────────────────────
function _repositionDropdown(btn, dropdown) {
  const r   = btn.getBoundingClientRect();
  const dw  = dropdown.offsetWidth || 240;
  const gap = 6;
  const margin = 8;

  // Open below, or above when there is little room below; cap height to available space
  const below = window.innerHeight - r.bottom - gap - margin;
  const above = r.top - gap - margin;
  const openUp = below < 220 && above > below;
  dropdown.style.maxHeight = Math.max(120, openUp ? above : below) + "px";
  dropdown.style.top = (openUp ? r.top - gap - dropdown.offsetHeight : r.bottom + gap) + "px";

  // Horizontal: align to left, shift if overflow right
  let left = r.left;
  if (left + dw > window.innerWidth - margin) left = Math.max(margin, window.innerWidth - dw - margin);
  dropdown.style.left     = left + "px";
  dropdown.style.minWidth = Math.max(r.width, 160) + "px";
}

// ── Color pickers (portal-based) ──────────────────────────────────────────────
function makeColorPicker({ btnId, dropdownId, wrapperId, swatchId, hexLabelId,
                           rId, gId, bId, hexInputId, settingKey }) {
  const btn      = document.querySelector(`#${btnId}`);
  const dropdown = document.querySelector(`#${dropdownId}`);
  const swatch   = document.querySelector(`#${swatchId}`);
  const hexLabel = document.querySelector(`#${hexLabelId}`);
  const rInput   = document.querySelector(`#${rId}`);
  const gInput   = document.querySelector(`#${gId}`);
  const bInput   = document.querySelector(`#${bId}`);
  const hexInput = document.querySelector(`#${hexInputId}`);
  const swatches = document.querySelector(`#${wrapperId}`).querySelectorAll(".color-swatch");

  document.body.appendChild(dropdown);
  dropdown.style.position = "fixed";
  dropdown.style.zIndex   = "9999";

  function reposition() { _repositionDropdown(btn, dropdown); }
  function open()  {
    _closeAllDropdowns(dropdown);
    dropdown.hidden = false;
    btn.setAttribute("aria-expanded","true");
    requestAnimationFrame(() => requestAnimationFrame(reposition));
  }
  function close() { dropdown.hidden = true; btn.setAttribute("aria-expanded","false"); }

  _allDropdowns.push({ dropdown, btn, closeFn: close });

  function hexToRgb(hex) {
    const h = hex.replace("#","");
    return { r: parseInt(h.substring(0,2),16), g: parseInt(h.substring(2,4),16), b: parseInt(h.substring(4,6),16) };
  }
  function rgbToHex(r,g,b) {
    return "#"+[r,g,b].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,"0")).join("");
  }
  let shown = "";
  function showColor(hex, source) {
    if (hex === shown) return;
    shown = hex;
    const {r,g,b} = hexToRgb(hex);
    swatch.style.background = hex;
    hexLabel.textContent = hex.replace("#","").toUpperCase();
    if (source !== "r") rInput.value = r;
    if (source !== "g") gInput.value = g;
    if (source !== "b") bInput.value = b;
    if (source !== "hex") hexInput.value = hex.replace("#","").toUpperCase();
    swatches.forEach(s => s.classList.toggle("active", s.dataset.color.toLowerCase() === hex.toLowerCase()));
  }
  function applyColor(hex, source) {
    showColor(hex, source);
    updateSetting(settingKey, hex);
  }

  btn.addEventListener("click", e => { e.stopPropagation(); dropdown.hidden ? open() : close(); });
  document.addEventListener("click", e => { if (!dropdown.contains(e.target) && e.target !== btn) close(); });
  window.addEventListener("resize", () => { if (!dropdown.hidden) reposition(); });
  window.addEventListener("scroll", () => { if (!dropdown.hidden) reposition(); }, true);
  swatches.forEach(s => s.addEventListener("click", () => applyColor(s.dataset.color, "swatch")));
  [rInput,gInput,bInput].forEach(input => input.addEventListener("input", () => applyColor(rgbToHex(+rInput.value,+gInput.value,+bInput.value), input.id.split("-").pop())));
  hexInput.addEventListener("input", () => { const v=hexInput.value.replace(/[^0-9a-fA-F]/g,""); hexInput.value=v; if(v.length===6) applyColor("#"+v,"hex"); });

  colorPickers.push(() => showColor(settings[settingKey]));
}

makeColorPicker({
  btnId: "grad-a-btn", dropdownId: "grad-a-dropdown", wrapperId: "grad-a-picker-wrap",
  swatchId: "grad-a-swatch", hexLabelId: "grad-a-hex",
  rId: "grad-a-r", gId: "grad-a-g", bId: "grad-a-b", hexInputId: "grad-a-hex-input",
  settingKey: "gradientA"
});

makeColorPicker({
  btnId: "grad-b-btn", dropdownId: "grad-b-dropdown", wrapperId: "grad-b-picker-wrap",
  swatchId: "grad-b-swatch", hexLabelId: "grad-b-hex",
  rId: "grad-b-r", gId: "grad-b-g", bId: "grad-b-b", hexInputId: "grad-b-hex-input",
  settingKey: "gradientB"
});

COLOR_THEMES.forEach(([name, a, b]) => {
  const button = document.createElement("button");
  button.type = "button";
  button.title = name;
  button.setAttribute("aria-label", name);
  button.style.setProperty("--colors", `linear-gradient(135deg, ${a}, ${b})`);
  button.addEventListener("click", () => {
    settings.gradientA = a;
    updateSetting("gradientB", b);
  });
  document.querySelector("#color-themes").append(button);
});
precisionSelect.addEventListener("change", () => updateSetting("precision", precisionSelect.value));
readyHoldInput.addEventListener("change", () => updateSetting("readyHold", clampNumber(readyHoldInput.value, 150, 1500, DEFAULT_SETTINGS.readyHold), true));
inspectionTimeInput.addEventListener("change", () => {
  // Blank or 0 turns inspection off.
  updateSetting("inspectionTime", Number(inspectionTimeInput.value) ? clampNumber(inspectionTimeInput.value, 5, 60, 15) : 0, true);
});
celebrateBestInput.addEventListener("change", () => {
  updateSetting("celebrate", celebrateBestInput.checked);
  if (settings.celebrate) throwConfetti(celebrateBestInput.closest(".settings-group")); // show what it looks like
});
generateAfterSolveInput.addEventListener("change", () => updateSetting("generateAfterSolve", generateAfterSolveInput.checked));
showScramblePreviewInput.addEventListener("change", () => updateSetting("showScramblePreview", showScramblePreviewInput.checked));
scrambleOnlyModeInput.addEventListener("change", () => updateSetting("scrambleOnlyMode", scrambleOnlyModeInput.checked));
multiPhaseModeInput.addEventListener("change", () => {
  updateSetting("multiPhaseMode", multiPhaseModeInput.checked);
  document.querySelector("#multi-phase-count-row").style.display = settings.multiPhaseMode ? "" : "none";
});
multiPhaseCountInput.addEventListener("change", () => {
  const val = Math.max(2, Math.min(10, parseInt(multiPhaseCountInput.value) || 3));
  multiPhaseCountInput.value = val;
  updateSetting("multiPhaseCount", val);
});

// ── Metronome engine ──────────────────────────────────────────────────────────
let metronomeCtx    = null;
let metronomeTimer  = null;
let metronomeBeat   = 0;

function getAudioCtx() {
  if (!metronomeCtx || metronomeCtx.state === "closed") {
    metronomeCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return metronomeCtx;
}

function scheduleClick(ctx, time, accent) {
  const osc  = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  // Accent beat: higher pitch click; regular: lower
  osc.frequency.value = accent ? 1800 : 1000;
  osc.type = "sine";

  gain.gain.setValueAtTime(accent ? 0.7 : 0.45, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

  osc.start(time);
  osc.stop(time + 0.05);
}

function startMetronome() {
  if (!settings.metronomeMode) return;
  stopMetronome();
  const ctx = getAudioCtx();
  if (ctx.state === "suspended") ctx.resume();

  const bpm      = Math.max(20, Math.min(300, settings.metronomeBpm));
  const interval = 60 / bpm;       // seconds per beat
  let nextBeat   = ctx.currentTime + 0.05;
  metronomeBeat  = 0;

  // Lookahead scheduler — schedules beats 100ms ahead, checks every 25ms
  function tick() {
    const lookahead = 0.1;
    while (nextBeat < ctx.currentTime + lookahead) {
      scheduleClick(ctx, nextBeat, metronomeBeat % 4 === 0);
      metronomeBeat++;
      nextBeat += interval;
    }
  }
  tick();
  metronomeTimer = setInterval(tick, 25);
}

// A few beats, so people can hear the speed while choosing it.
let metronomeSample = null;
function playMetronomeSample() {
  if (state !== "idle" || !settings.metronomeMode) return;
  startMetronome();
  metronomeSample = setTimeout(stopMetronome, Math.min(3000, 4 * 60000 / settings.metronomeBpm - 150));
}

function stopMetronome() {
  clearTimeout(metronomeSample); // so an old sample can't silence a solve
  clearInterval(metronomeTimer);
  metronomeTimer = null;
}

hideTimeInput.addEventListener("change", () => updateSetting("hideTime", hideTimeInput.checked));
typeTimesInput.addEventListener("change", () => updateSetting("typeTimes", typeTimesInput.checked, true));
metronomeModeInput.addEventListener("change", () => {
  updateSetting("metronomeMode", metronomeModeInput.checked);
  document.querySelector("#metronome-bpm-row").style.display = settings.metronomeMode ? "" : "none";
  if (settings.metronomeMode) playMetronomeSample();
  else stopMetronome();
});

metronomeBpmInput.addEventListener("change", playMetronomeSample);
metronomeBpmInput.addEventListener("input", () => {
  const bpm = parseInt(metronomeBpmInput.value);
  if (bpm >= 20 && bpm <= 300) {
    updateSetting("metronomeBpm", bpm);
    if (state === "running") startMetronome(); // restart with new BPM
  }
});
exportCsvButton.addEventListener("click", exportCsv);
document.querySelector("#reset-settings").addEventListener("click", () => {
  showConfirm({
    title: "Reset to defaults?",
    message: "All appearance and timer settings will be restored to their defaults. Your solves won't be affected.",
    okLabel: "Reset",
    type: "danger",
    icon: ICON_WARN
  }).then(ok => {
    if (!ok) return;
    const preserved = { activeSessionId: settings.activeSessionId, event: settings.event };
    Object.assign(settings, { ...DEFAULT_SETTINGS, ...preserved });
    saveSettings();
    applySettings();
    renderSessions();
    renderHistory();
    if (state !== "idle") resetTimerView();
  });
});
// ── Custom select dropdowns ───────────────────────────────────────────────────
// With previewKey, pointing at an option shows it in the Appearance preview before it is chosen.
function makeDropdown(wrapperId, onSelect, syncValueId, previewKey) {
  const wrap     = document.querySelector(`#${wrapperId}`);
  const btn      = wrap.querySelector(".custom-select-btn");
  const dropdown = wrap.querySelector(".cs-dropdown");
  const valueEl  = wrap.querySelector(".cs-value");

  document.body.appendChild(dropdown);
  dropdown.style.position = "fixed";
  dropdown.style.zIndex   = "9999";

  function reposition() { _repositionDropdown(btn, dropdown); }

  function open() {
    _closeAllDropdowns(dropdown);
    dropdown.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => requestAnimationFrame(reposition));
  }
  function close() {
    dropdown.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (previewKey) document.body.dataset[previewKey] = settings[previewKey];
  }

  _allDropdowns.push({ dropdown, btn, closeFn: close });

  function selectItem(li) {
    dropdown.querySelectorAll("[aria-selected]").forEach(el => el.removeAttribute("aria-selected"));
    li.setAttribute("aria-selected", "true");
    valueEl.textContent = li.textContent.trim();
    if (syncValueId) {
      const sel = document.querySelector(`#${syncValueId}`);
      if (sel) sel.value = li.dataset.value;
    }
    onSelect(li.dataset.value, li.textContent.trim());
    close();
  }

  btn.addEventListener("click", e => { e.stopPropagation(); dropdown.hidden ? open() : close(); });
  document.addEventListener("click", e => { if (!wrap.contains(e.target) && !dropdown.contains(e.target)) close(); });
  window.addEventListener("resize", () => { if (!dropdown.hidden) reposition(); });
  window.addEventListener("scroll", () => { if (!dropdown.hidden) reposition(); }, true);
  document.addEventListener("keydown", e => {
    if (dropdown.hidden) return;
    if (e.key === "Escape") { close(); btn.focus(); }
    if (e.key === "Enter" || e.key === " ") {
      const focused = dropdown.querySelector(":focus");
      if (focused && focused.dataset.value) { e.preventDefault(); selectItem(focused); }
    }
  });
  dropdown.querySelectorAll("li[role='option']").forEach(li => {
    li.setAttribute("tabindex", "0");
    li.addEventListener("click", () => selectItem(li));
    if (previewKey) ["pointerenter", "focus"].forEach((type) => li.addEventListener(type, () => { document.body.dataset[previewKey] = li.dataset.value; }));
    li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectItem(li); } });
  });

  return {
    setValue(value, label) {
      const li = dropdown.querySelector(`[data-value="${value}"]`);
      if (li) {
        dropdown.querySelectorAll("[aria-selected]").forEach(el => el.removeAttribute("aria-selected"));
        li.setAttribute("aria-selected", "true");
        valueEl.textContent = label ?? li.textContent.trim();
      }
    }
  };
}

const eventDropdown = makeDropdown("event-select-wrap", (val) => {
  eventSelect.value = val;
  eventSelect.dispatchEvent(new Event("change"));
}, "event-select");

const sessionDropdown = makeDropdown("session-select-wrap", (val) => {
  sessionSelect.value = val;
  sessionSelect.dispatchEvent(new Event("change"));
}, "session-select");

makeDropdown("theme-select-wrap", (val) => {
  themeSelect.value = val;
  updateSetting("theme", val);
}, "theme-select");

makeDropdown("timer-size-wrap", (val) => {
  timerSizeSelect.value = val;
  updateSetting("timerSize", val);
}, "timer-size", "timerSize");

makeDropdown("timer-font-wrap", (val) => {
  timerFontSelect.value = val;
  updateSetting("timerFont", val);
}, "timer-font", "timerFont");

makeDropdown("scramble-size-wrap", (val) => {
  scrambleSizeSelect.value = val;
  updateSetting("scrambleSize", val);
}, "scramble-size", "scrambleSize");

makeDropdown("precision-select-wrap", (val) => {
  precisionSelect.value = val;
  updateSetting("precision", val);
}, "precision-select");
clearSolvesButton.addEventListener("click", () => {
  const shown = filteredSolves(); // only the puzzle on screen
  if (!shown.length) return;
  const puzzle = eventName(currentEvent);
  showConfirm({
    title: `Clear ${puzzle} solves?`,
    message: `Permanently delete ${shown.length === 1 ? "1 solve" : `all ${shown.length} solves`} for ${puzzle} in "${currentSession().name}". Other puzzles are kept. This can't be undone.`,
    okLabel: "Clear",
    type: "danger",
    icon: ICON_TRASH
  }).then(ok => {
    if (!ok) return;
    const removed = new Set(shown);
    solves = solves.filter(s => !removed.has(s));
    saveSolves();
    renderHistory();
  });
});

drawNxNPreview(document.querySelector("#look-picture").getContext("2d"), 3, 600, 440, "R U2 F' D L2 B' U R2");
applySettings();
renderSessions();
setCurrentEvent(currentEvent);

// Re-render graph on window resize
const graphCanvas = document.querySelector("#progression-graph");
if (graphCanvas && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => { if (!document.querySelector("#statistics-panel").hidden) renderProgressionGraph(); }).observe(graphCanvas);
}

inspectionVoiceAlertsInput.addEventListener("change", () => {
  updateSetting("inspectionVoiceAlerts", inspectionVoiceAlertsInput.checked);
  if (settings.inspectionVoiceAlerts) say("8 seconds"); // lets people hear it
});
inspectionToggle.addEventListener("change", () => {
  settings.inspectionTime = inspectionToggle.checked ? (inspectionTimeInput.value > 0 ? Number(inspectionTimeInput.value) : 15) : 0;
  saveSettings();
  applySettings();
  if (state !== "idle") resetTimerView(); // an inspection under way no longer applies
});

// ── Algorithm Panel ────────────────────────────────────────────────────────────
// ── Algorithm Data ─────────────────────────────────────────────────────────────
const ALGS = {
  oll: [
    { id:"oll29", name:"29", group:"Awkward Shape", alg:"R U R' U' R U' R' F' U' F R U R'" },
    { id:"oll30", name:"30", group:"Awkward Shape", alg:"F R' F R2 U' R' U' R U R' F2" },
    { id:"oll41", name:"41", group:"Awkward Shape", alg:"R U R' U R U2 R' F R U R' U' F'" },
    { id:"oll42", name:"42", group:"Awkward Shape", alg:"R' U' R U' R' U2 R F R U R' U' F'" },
    { id:"oll39", name:"39", group:"Big Lightning Bolt", alg:"L F' L' U' L U F U' L'" },
    { id:"oll40", name:"40", group:"Big Lightning Bolt", alg:"R' F R U R' U' F' U R" },
    { id:"oll34", name:"34", group:"C Shape", alg:"R U R2 U' R' F R U R U' F'" },
    { id:"oll46", name:"46", group:"C Shape", alg:"R' U' R' F R F' U R" },
    { id:"oll28", name:"28", group:"Corners Oriented", alg:"r U R' U' r' R U R U' R'" },
    { id:"oll57", name:"57", group:"Corners Oriented", alg:"R U R' U' M' U R U' r'" },
    { id:"oll21", name:"21", group:"Cross", alg:"R U2 R' U' R U R' U' R U' R'" },
    { id:"oll22", name:"22", group:"Cross", alg:"R U2 R2 U' R2 U' R2 U2 R" },
    { id:"oll23", name:"23", group:"Cross", alg:"R2 D' R U2 R' D R U2 R" },
    { id:"oll24", name:"24", group:"Cross", alg:"r U R' U' r' F R F'" },
    { id:"oll25", name:"25", group:"Cross", alg:"F' r U R' U' r' F R" },
    { id:"oll26", name:"26", group:"Cross", alg:"R U2 R' U' R U' R'" },
    { id:"oll27", name:"27", group:"Cross", alg:"R U R' U R U2 R'" },
    { id:"oll01", name:"1",  group:"Dot", alg:"R U2 R2 F R F' U2 R' F R F'" },
    { id:"oll02", name:"2",  group:"Dot", alg:"r U r' U2 r U2 R' U2 R U' r'" },
    { id:"oll03", name:"3",  group:"Dot", alg:"r' R2 U R' U r U2 r' U M'" },
    { id:"oll04", name:"4",  group:"Dot", alg:"M U' r U2 r' U' R U' R' M'" },
    { id:"oll17", name:"17", group:"Dot", alg:"F R' F' R2 r' U R U' R' U' M'" },
    { id:"oll18", name:"18", group:"Dot", alg:"r U R' U R U2 r2 U' R U' R' U2 r" },
    { id:"oll19", name:"19", group:"Dot", alg:"r' R U R U R' U' M' R' F R F'" },
    { id:"oll20", name:"20", group:"Dot", alg:"r U R' U' M2 U R U' R' U' M'" },
    { id:"oll09", name:"9",  group:"Fish Shape", alg:"R U R' U' R' F R2 U R' U' F'" },
    { id:"oll10", name:"10", group:"Fish Shape", alg:"R U R' U R' F R F' R U2 R'" },
    { id:"oll35", name:"35", group:"Fish Shape", alg:"R U2 R2 F R F' R U2 R'" },
    { id:"oll37", name:"37", group:"Fish Shape", alg:"F R' F' R U R U' R'" },
    { id:"oll51", name:"51", group:"I Shape", alg:"F U R U' R' U R U' R' F'" },
    { id:"oll52", name:"52", group:"I Shape", alg:"R U R' U R U' B U' B' R'" },
    { id:"oll55", name:"55", group:"I Shape", alg:"R' F R U R U' R2 F' R2 U' R' U R U R'" },
    { id:"oll56", name:"56", group:"I Shape", alg:"r' U' r U' R' U R U' R' U R r' U r" },
    { id:"oll13", name:"13", group:"Knight Move Shape", alg:"F U R U' R2 F' R U R U' R'" },
    { id:"oll14", name:"14", group:"Knight Move Shape", alg:"R' F R U R' F' R F U' F'" },
    { id:"oll15", name:"15", group:"Knight Move Shape", alg:"l' U' l L' U' L U l' U l" },
    { id:"oll16", name:"16", group:"Knight Move Shape", alg:"r U r' R U R' U' r U' r'" },
    { id:"oll31", name:"31", group:"P Shape", alg:"R' U' F U R U' R' F' R" },
    { id:"oll32", name:"32", group:"P Shape", alg:"L U F' U' L' U L F L'" },
    { id:"oll43", name:"43", group:"P Shape", alg:"F' U' L' U L F" },
    { id:"oll44", name:"44", group:"P Shape", alg:"F U R U' R' F'" },
    { id:"oll47", name:"47", group:"Small L Shape", alg:"R' U' R' F R F' R' F R F' U R" },
    { id:"oll48", name:"48", group:"Small L Shape", alg:"F R U R' U' R U R' U' F'" },
    { id:"oll49", name:"49", group:"Small L Shape", alg:"r U' r2 U r2 U r2 U' r" },
    { id:"oll50", name:"50", group:"Small L Shape", alg:"r' U r2 U' r2 U' r2 U r'" },
    { id:"oll53", name:"53", group:"Small L Shape", alg:"l' U2 L U L' U' L U L' U l" },
    { id:"oll54", name:"54", group:"Small L Shape", alg:"r U2 R' U' R U R' U' R U' r'" },
    { id:"oll07", name:"7",  group:"Small Lightning Bolt", alg:"r U R' U R U2 r'" },
    { id:"oll08", name:"8",  group:"Small Lightning Bolt", alg:"l' U' L U' L' U2 l" },
    { id:"oll11", name:"11", group:"Small Lightning Bolt", alg:"r U R' U R' F R F' R U2 r'" },
    { id:"oll12", name:"12", group:"Small Lightning Bolt", alg:"M' R' U' R U' R' U2 R U' R r'" },
    { id:"oll05", name:"5",  group:"Square Shape", alg:"l' U2 L U L' U l" },
    { id:"oll06", name:"6",  group:"Square Shape", alg:"r U2 R' U' R U' r'" },
    { id:"oll33", name:"33", group:"T Shape", alg:"R U R' U' R' F R F'" },
    { id:"oll45", name:"45", group:"T Shape", alg:"F R U R' U' F'" },
    { id:"oll36", name:"36", group:"W Shape", alg:"L' U' L U' L' U L U L F' L' F" },
    { id:"oll38", name:"38", group:"W Shape", alg:"R U R' U R U' R' U' R' F R F'" },
  ],

  pll: [
    { id:"pll-aa", name:"Aa", group:"Adjacent Corner Swap", alg:"x L2 D2 L' U' L D2 L' U L'" },
    { id:"pll-ab", name:"Ab", group:"Adjacent Corner Swap", alg:"x' L2 D2 L U L' D2 L U' L" },
    { id:"pll-f",  name:"F",  group:"Adjacent Corner Swap", alg:"R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R" },
    { id:"pll-ga", name:"Ga", group:"Adjacent Corner Swap", alg:"R2 U R' U R' U' R U' R2 U' D R' U R D'" },
    { id:"pll-gb", name:"Gb", group:"Adjacent Corner Swap", alg:"R' U' R U D' R2 U R' U R U' R U' R2 D" },
    { id:"pll-gc", name:"Gc", group:"Adjacent Corner Swap", alg:"R2 U' R U' R U R' U R2 U D' R U' R' D" },
    { id:"pll-gd", name:"Gd", group:"Adjacent Corner Swap", alg:"R U R' U' D R2 U' R U' R' U R' U R2 D'" },
    { id:"pll-ja", name:"Ja", group:"Adjacent Corner Swap", alg:"x R2 F R F' R U2 r' U r U2" },
    { id:"pll-jb", name:"Jb", group:"Adjacent Corner Swap", alg:"R U R' F' R U R' U' R' F R2 U' R'" },
    { id:"pll-ra", name:"Ra", group:"Adjacent Corner Swap", alg:"R U' R' U' R U R D R' U' R D' R' U2 R'" },
    { id:"pll-rb", name:"Rb", group:"Adjacent Corner Swap", alg:"R2 F R U R U' R' F' R U2 R' U2 R" },
    { id:"pll-t",  name:"T",  group:"Adjacent Corner Swap", alg:"R U R' U' R' F R2 U' R' U' R U R' F'" },
    { id:"pll-e",  name:"E",  group:"Diagonal Corner Swap", alg:"x' L' U L D' L' U' L D L' U' L D' L' U L D" },
    { id:"pll-na", name:"Na", group:"Diagonal Corner Swap", alg:"R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'" },
    { id:"pll-nb", name:"Nb", group:"Diagonal Corner Swap", alg:"R' U R U' R' F' U' F R U R' F R' F' R U' R" },
    { id:"pll-v",  name:"V",  group:"Diagonal Corner Swap", alg:"R' U R' U' y R' F' R2 U' R' U R' F R F" },
    { id:"pll-y",  name:"Y",  group:"Diagonal Corner Swap", alg:"F R U' R' U' R U R' F' R U R' U' R' F R F'" },
    { id:"pll-h",  name:"H",  group:"Edges Only", alg:"M2 U M2 U2 M2 U M2" },
    { id:"pll-ua", name:"Ua", group:"Edges Only", alg:"M2 U M U2 M' U M2" },
    { id:"pll-ub", name:"Ub", group:"Edges Only", alg:"M2 U' M U2 M' U' M2" },
    { id:"pll-z",  name:"Z",  group:"Edges Only", alg:"M' U M2 U M2 U M' U2 M2" },
  ],

  coll: [
    { id:"coll-h1", name:"H1", group:"H", alg:"R U R' U R U' R' U R U2 R'" },
    { id:"coll-h2", name:"H2", group:"H", alg:"F R U' R' U R U2 R' U' R U R' U' F'" },
    { id:"coll-h3", name:"H3", group:"H", alg:"R U R' U R U L' U R' U' L" },
    { id:"coll-h4", name:"H4", group:"H", alg:"F R U R' U' R U R' U' R U R' U' F'" },
    { id:"coll-l1", name:"L1", group:"L", alg:"R' U2 R U R' U' R U R' U' R U R' U R" },
    { id:"coll-l2", name:"L2", group:"L", alg:"R' U2 R' D' R U2 R' D R2" },
    { id:"coll-l3", name:"L3", group:"L", alg:"R U2 R D R' U2 R D' R2" },
    { id:"coll-l4", name:"L4", group:"L", alg:"F R' F' r U R U' r'" },
    { id:"coll-l5", name:"L5", group:"L", alg:"x R' U R D' R' U' R D" },
    { id:"coll-l6", name:"L6", group:"L", alg:"R' U' R U R' F' R U R' U' R' F R2" },
    { id:"coll-p1", name:"P1", group:"Pi", alg:"R U2 R2 U' R2 U' R2 U2 R" },
    { id:"coll-p2", name:"P2", group:"Pi", alg:"R' F2 R U2 R U2 R' F2 U' R U' R'" },
    { id:"coll-p3", name:"P3", group:"Pi", alg:"R' U' F' R U R' U' R' F R2 U2 R' U2 R" },
    { id:"coll-p4", name:"P4", group:"Pi", alg:"R U R' U' R' F R2 U R' U' R U R' U' F'" },
    { id:"coll-p5", name:"P5", group:"Pi", alg:"R U' L' U R' U L U L' U L" },
    { id:"coll-p6", name:"P6", group:"Pi", alg:"R2 D' R U R' D R U R U' R' U R U R' U R" },
    { id:"coll-t1", name:"T1", group:"T", alg:"R U2 R' U' R U' R2 U2 R U R' U R" },
    { id:"coll-t2", name:"T2", group:"T", alg:"R' U R U2 R' L' U R U' L" },
    { id:"coll-t3", name:"T3", group:"T", alg:"l' U' L U l F' L' F" },
    { id:"coll-t4", name:"T4", group:"T", alg:"F R U R' U' R U' R' U' R U R' F'" },
    { id:"coll-t5", name:"T5", group:"T", alg:"r U R' U' r' F R F'" },
    { id:"coll-t6", name:"T6", group:"T", alg:"R' U R2 D r' U2 r D' R2 U' R" },
    { id:"coll-u1", name:"U1", group:"U", alg:"R' U' R U' R' U2 R2 U R' U R U2 R'" },
    { id:"coll-u2", name:"U2", group:"U", alg:"R' F R U' R' U' R U R' F' R U R' U' R' F R F' R" },
    { id:"coll-u3", name:"U3", group:"U", alg:"R2 D R' U2 R D' R' U2 R'" },
    { id:"coll-u4", name:"U4", group:"U", alg:"F R U' R' U R U R' U R U' R' F'" },
    { id:"coll-u5", name:"U5", group:"U", alg:"R2 D' R U2 R' D R U2 R" },
    { id:"coll-u6", name:"U6", group:"U", alg:"R2 D' R U R' D R U R U' R' U' R" },
  ],

  wv: [
    { id:"wv-oriented", name:"Oriented", group:"3 Corners", alg:"L' U2 R U R' U2 L" },
    { id:"wv-rect1",    name:"Rectangle", group:"2 Corners", alg:"U' R' F R U R U' R' F'" },
    { id:"wv-rect2",    name:"Rectangle", group:"2 Corners", alg:"R U' R'" },
    { id:"wv-snake1",   name:"Snake", group:"2 Corners", alg:"R U' R' U R' U' R U' R' U2 R" },
    { id:"wv-snake2",   name:"Snake", group:"2 Corners", alg:"R2 D R' U' R D' R2" },
    { id:"wv-tank1",    name:"Tank", group:"2 Corners", alg:"R U R' U' R U' R'" },
    { id:"wv-tank2",    name:"Tank", group:"2 Corners", alg:"U' R U' R' U2 R U' R' U2 R U R'" },
    { id:"wv-adj1",     name:"Adjacent", group:"1 Corner", alg:"R U' R D' R U2 R' D R U2 R" },
    { id:"wv-adj2",     name:"Adjacent", group:"1 Corner", alg:"U' R' F' R U2 R U2 R' F" },
    { id:"wv-adj3",     name:"Adjacent", group:"1 Corner", alg:"U R U2 R'" },
    { id:"wv-adj4",     name:"Adjacent", group:"1 Corner", alg:"U R U' R' U' R' F R U R U' R' F'" },
    { id:"wv-bow1",     name:"Bowtie", group:"1 Corner", alg:"U' L' U R U' R' L" },
    { id:"wv-bow2",     name:"Bowtie", group:"1 Corner", alg:"U R2 D R' U2 R D' R2" },
    { id:"wv-bow3",     name:"Bowtie", group:"1 Corner", alg:"U R U2 R2 U' R U' R' U2 R" },
    { id:"wv-bow4",     name:"Bowtie", group:"1 Corner", alg:"U' R' F2 R F2 U L' U L" },
    { id:"wv-gunb",     name:"Gun (Back)",  group:"1 Corner", alg:"R U R2 U' R2 U' R2 U2 R" },
    { id:"wv-gunf",     name:"Gun (Far)",   group:"1 Corner", alg:"U R' U' R2 U' R2 U2 R" },
    { id:"wv-gunn",     name:"Gun (Near)",  group:"1 Corner", alg:"U R U' R' U R U2 R'" },
    { id:"wv-guns",     name:"Gun (Sides)", group:"1 Corner", alg:"R U' R' U R U2 R2 U' R2 U' R2 U2 R" },
    { id:"wv-hfront",   name:"H (Front)", group:"0 Corners", alg:"U R' U L U' R2 U L' U R'" },
    { id:"wv-hside",    name:"H (Side)",  group:"0 Corners", alg:"U R U' R' U R U' R' U R U2 R'" },
    { id:"wv-pib",      name:"Pi (Back)",  group:"0 Corners", alg:"R2 D R' U R D' R' U2 R'" },
    { id:"wv-pif",      name:"Pi (Far)",   group:"0 Corners", alg:"R U' R2 U2 R U R' U R" },
    { id:"wv-pifr",     name:"Pi (Front)", group:"0 Corners", alg:"U R U2 R2 U2 R U R' U R" },
    { id:"wv-pin",      name:"Pi (Near)",  group:"0 Corners", alg:"R U' R2 U' R U' R' U2 R" },
    { id:"wv-sune1",    name:"Sune", group:"0 Corners", alg:"R U R' U' R U R' U' R U' R'" },
    { id:"wv-sune2",    name:"Sune", group:"0 Corners", alg:"R U' R' U' R U R' U R U2 R'" },
  ],
};

const ALG_STATS_KEY = "smartcube-alg-stats-v1";
let algStats = loadSaved(ALG_STATS_KEY, {});
function saveAlgStats() { return saveItem(ALG_STATS_KEY, JSON.stringify(algStats)); }

let currentAlgSet = "oll";
let trainerMode = false;
let trainerAlg = null;
let trainerStart = 0;
let trainerAnimFrame = null;
let trainerReadyTimeout = null;
let trainerActiveKey = null;
let trainerHistory = [];
let trainerHistoryIndex = -1;

// ── Sprite rendering ──────────────────────────────────────────────────────────
// With onlyTop, stickers of the top color are yellow and all others grey.
function renderAlgSprite(canvas, algStr, onlyTop = false) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  if (!algStr) return;
  const cube = nxnFromScramble(3, invertAlg(algStr));
  // Wide moves and rotations can move the centers; recolor so the top color stays on top.
  const colorOf = {};
  cube.forEach((face, f) => { colorOf[face[4]] = f; });
  // The top face, with each side's top row as a slim bar around it, all on one tile.
  const size = Math.min(W, H);
  const left = (W - size) / 2, top = (H - size) / 2;
  const pad = size * 0.07, gap = size * 0.022;
  const bar = size * 0.085;
  const s = (size - pad * 2 - bar * 2 - gap * 4) / 3;
  fillRounded(ctx, left, top, size, size, size * 0.13, CUBE_TILE);
  // Grid position: 0 and 4 are the bars, 1-3 the top face
  const start = (i) => pad + (i === 0 ? 0 : bar + gap + (i - 1) * (s + gap));
  const length = (i) => (i === 0 || i === 4 ? bar : s);
  function sq(col, row, fi, si) {
    const w = length(col), h = length(row);
    const face = FACE_NAMES[colorOf[cube[fi][si]]];
    const color = onlyTop && face !== "U" ? UNORIENTED : faceColors[YELLOW_TOP[face]];
    fillRounded(ctx, left + start(col), top + start(row), w, h, Math.min(s * 0.2, w / 2, h / 2), color);
  }
  // Seen from above with the front at the bottom. Each side shows its top row;
  // back and right run the other way because faces are stored as viewed from outside.
  for (let i = 0; i < 3; i++) {
    sq(i + 1, 0, FACE_B, 2 - i);
    sq(0, i + 1, FACE_L, i);
    sq(4, i + 1, FACE_R, 2 - i);
    sq(i + 1, 4, FACE_F, i);
    for (let c = 0; c < 3; c++) sq(c + 1, i + 1, FACE_U, i * 3 + c);
  }
}
function invertAlg(alg) {
  if (!alg) return "";
  return alg.trim().split(/\s+/).reverse().map(tok => {
    if (tok.endsWith("2")) return tok;
    if (tok.endsWith("'")) return tok.slice(0, -1);
    return tok + "'";
  }).join(" ");
}

// Moves that turn a solved cube, yellow on top and green in front, into the algorithm's case.
// Some algorithms turn the whole cube; for those, the setup starts by turning it to match.
const CUBE_TURNS = ["", "x", "x'", "x2", "y", "y'", "y2", "z", "z'", "z2"];
function setupMoves(alg) {
  const undo = invertAlg(alg);
  const centered = (moves) => nxnFromScramble(3, moves).every((face, f) => face[4] === f);
  const setups = CUBE_TURNS.map((turn) => `${turn} ${undo}`.trim());
  return setups.find(centered) ?? undo;
}

// ── Reference grid ─────────────────────────────────────────────────────────────
const ALG_KNOWN_KEY = "smartcube-alg-known-v1";
let algKnown = loadSaved(ALG_KNOWN_KEY, {});
function saveAlgKnown() { saveItem(ALG_KNOWN_KEY, JSON.stringify(algKnown)); }

function buildAlgGrid(setKey) {
  const grid = document.querySelector("#alg-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const algs = ALGS[setKey] || [];

  const table = document.createElement("table");
  table.className = "alg-table";

  const thead = document.createElement("thead");
  thead.innerHTML = `<tr>
    <th class="alg-th-know">✓</th>
    <th class="alg-th-sprite"></th>
    <th class="alg-th-name">Name</th>
    <th class="alg-th-group">Group</th>
    <th class="alg-th-alg">Algorithm</th>
    <th class="alg-th-stat">Best</th>
    <th class="alg-th-stat">Avg</th>
  </tr>`;
  table.append(thead);

  const tbody = document.createElement("tbody");
  algs.forEach(a => {
    const tr = document.createElement("tr");
    tr.className = "alg-row" + (algKnown[a.id] ? " alg-known" : "");

    // Checkmark cell
    const tdCheck = document.createElement("td");
    tdCheck.className = "alg-td-check";
    const checkBtn = document.createElement("button");
    checkBtn.className = "alg-check-btn" + (algKnown[a.id] ? " checked" : "");
    checkBtn.title = algKnown[a.id] ? "Mark as unknown" : "Mark as known";
    checkBtn.setAttribute("aria-label", `Known: ${a.name}`);
    checkBtn.setAttribute("aria-pressed", !!algKnown[a.id]);
    checkBtn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>`;
    checkBtn.addEventListener("click", () => {
      algKnown[a.id] = !algKnown[a.id];
      saveAlgKnown();
      checkBtn.classList.toggle("checked", algKnown[a.id]);
      checkBtn.setAttribute("aria-pressed", algKnown[a.id]);
      checkBtn.title = algKnown[a.id] ? "Mark as unknown" : "Mark as known";
      tr.classList.toggle("alg-known", algKnown[a.id]);
    });
    tdCheck.append(checkBtn);
    tr.append(tdCheck);

    // Sprite cell
    const tdSprite = document.createElement("td");
    tdSprite.className = "alg-td-sprite";
    const canvas = document.createElement("canvas");
    canvas.width = 200; canvas.height = 200;
    canvas.className = "alg-sprite";
    tdSprite.append(canvas);
    tr.append(tdSprite);

    // Name
    const tdName = document.createElement("td");
    tdName.className = "alg-td-name";
    tdName.textContent = a.name;
    tr.append(tdName);

    // Group
    const tdGroup = document.createElement("td");
    tdGroup.className = "alg-td-group";
    tdGroup.textContent = a.group;
    tr.append(tdGroup);

    // Algorithm
    const tdAlg = document.createElement("td");
    tdAlg.className = "alg-td-alg";
    tdAlg.textContent = a.alg;
    tr.append(tdAlg);

    // Stats
    const stats = algStats[a.id] || {};
    const times = stats.times || [];
    const best = times.length ? Math.min(...times) : null;
    const avg  = times.length ? times.reduce((s,t) => s+t, 0) / times.length : null;
    const tdBest = document.createElement("td");
    tdBest.className = "alg-td-stat";
    tdBest.textContent = best ? formatTime(best) : "—";
    const tdAvg = document.createElement("td");
    tdAvg.className = "alg-td-stat";
    tdAvg.textContent = avg ? showAverage(avg) : "—";
    tr.append(tdBest, tdAvg);

    tbody.append(tr);

    // Lazy render sprite
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        renderAlgSprite(canvas, a.alg, setKey === "oll");
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(tr);
  });

  table.append(tbody);
  grid.append(table);
}

// ── Trainer ────────────────────────────────────────────────────────────────────
const SLOWEST_COUNT = 5;
let trainerScope = "all"; // "all", "unknown" or "slowest"
let trainerTurn = "";      // the turn of the top layer that varies the angle of the case shown
let trainerLastAttempt = null; // the attempt that "Remove this time" removes

function pickRandomAlg(setKey) {
  const cases = ALGS[setKey].filter(a => a.alg);
  const pool = trainerScope === "slowest" ? slowestAlgs(cases)
    : trainerScope === "unknown" ? cases.filter(a => !algKnown[a.id]) : cases;
  const others = pool.filter(a => a !== trainerAlg); // not the same case twice in a row
  return randomItem(others.length ? others : pool);
}

// The slowest cases by their last 10 times, so a case drops out once it gets faster.
function slowestAlgs(cases) {
  const speed = (a) => {
    const recent = (algStats[a.id]?.times ?? []).slice(-10);
    return recent.length ? recent.reduce((sum, time) => sum + time, 0) / recent.length : null;
  };
  return cases.map(a => [a, speed(a)]).filter(([, time]) => time !== null)
    .sort((a, b) => b[1] - a[1]).slice(0, SLOWEST_COUNT).map(([a]) => a);
}

function restartTrainer() {
  trainerHistory = [];
  trainerHistoryIndex = -1;
  nextTrainerAlg();
}

const TRAINER_SCOPES = {
  all: "",
  unknown: "You've ticked every case in this set as known. Nice! Choose All cases to keep practising.",
  slowest: "No times in this set yet. Time some cases first, and your slowest ones will show up here."
};

function setTrainerScope(scope) {
  trainerScope = scope;
  Object.keys(TRAINER_SCOPES).forEach((name) => document.querySelector(`#trainer-${name}`).setAttribute("aria-pressed", name === scope));
  document.querySelector("#trainer-empty").textContent = TRAINER_SCOPES[scope];
  restartTrainer();
}

// Marks the case on screen as known, or not, without leaving the trainer.
function toggleTrainerKnown() {
  if (!trainerAlg) return;
  algKnown[trainerAlg.id] = !algKnown[trainerAlg.id];
  saveAlgKnown();
  updateTrainerKnown();
}

function updateTrainerKnown() {
  document.querySelector("#trainer-known").setAttribute("aria-pressed", !!algKnown[trainerAlg?.id]);
}

// Shows the trainer, or a message when there is no case left to practise.
function showTrainerEmpty(empty) {
  document.querySelector("#trainer-empty").hidden = !empty;
  document.querySelectorAll("#alg-trainer > :not(.trainer-scope, #trainer-empty)").forEach((el) => { el.hidden = empty; });
}

function updateTrainerNav() {
  const prev = document.querySelector("#trainer-prev");
  const next = document.querySelector("#trainer-next");
  if (prev) prev.disabled = trainerHistoryIndex <= 0;
  if (next) next.disabled = false;
}

// Showing a case from a random side means turning the top layer first, as in a real solve.
// Winter Variation is always met from one side, so it never needs that.
function randomTurnFor(alg) {
  return ALGS.wv.includes(alg) ? "" : randomItem(["", "U", "U'", "U2"]);
}

function loadTrainerAlg({ alg, turn }) {
  trainerAlg = alg;
  trainerTurn = turn;
  const moves = `${turn} ${alg.alg}`.trim();
  const canvas = document.querySelector("#trainer-canvas");
  if (canvas) renderAlgSprite(canvas, moves, ALGS.oll.includes(alg));
  document.querySelector("#trainer-case-label").textContent = alg.name;
  document.querySelector("#trainer-alg").textContent = turn ? `(${turn}) ${alg.alg}` : alg.alg;
  document.querySelector("#trainer-setup").textContent = setupMoves(moves);
  updateTrainerKnown();
  document.querySelector("#trainer-alg").hidden = true;
  document.querySelector("#trainer-reveal-btn").hidden = false;
  updateTrainerStats(alg.id);
  resetTrainerTimer();
  updateTrainerNav();
}

function updateTrainerStats(algId) {
  const s = algStats[algId] || { times: [] };
  const times = s.times || [];
  const best = times.length ? Math.min(...times) : null;
  const avg  = times.length ? times.reduce((a,b)=>a+b,0)/times.length : null;
  document.querySelector("#trainer-best").textContent = best ? formatTime(best) : "—";
  document.querySelector("#trainer-avg").textContent  = avg  ? showAverage(avg)  : "—";
  document.querySelector("#trainer-attempts").textContent = times.length || "—";
}

function resetTrainerTimer() {
  trainerState = "idle";
  updateWakeLock();
  clearTimeout(trainerReadyTimeout);
  cancelAnimationFrame(trainerAnimFrame);
  const zone = document.querySelector("#trainer-timer-zone");
  zone.className = "trainer-timer-zone";
  document.querySelector("#trainer-remove").hidden = true;
  document.querySelector("#trainer-status").textContent = `${HOLD_PROMPT} to start`;
  document.querySelector("#trainer-time").textContent = "0.00";
}

function trainerTick() {
  document.querySelector("#trainer-time").textContent =
    settings.hideTime ? "Solving" : formatTime(performance.now() - trainerStart, false);
  trainerAnimFrame = requestAnimationFrame(trainerTick);
}

function startTrainerTimer() {
  trainerState = "running";
  updateWakeLock();
  stopKeys.clear();
  trainerStart = performance.now();
  document.querySelector("#trainer-timer-zone").className = "trainer-timer-zone running";
  document.querySelector("#trainer-status").textContent = "Solving…";
  trainerAnimFrame = requestAnimationFrame(trainerTick);
}

function stopTrainerTimer() {
  if (trainerState !== "running") return;
  const elapsed = Math.round(performance.now() - trainerStart);
  cancelAnimationFrame(trainerAnimFrame);
  trainerState = "done";
  updateWakeLock();
  document.querySelector("#trainer-timer-zone").className = "trainer-timer-zone done";
  document.querySelector("#trainer-status").textContent = isTouchDevice ? "Done! Tap for next" : "Done! Press any key for next";
  document.querySelector("#trainer-time").textContent = formatTime(elapsed);
  // Save
  const id = trainerAlg.id;
  if (!algStats[id]) algStats[id] = { times: [] };
  algStats[id].times.push(elapsed);
  if (algStats[id].times.length > 200) algStats[id].times.shift();
  if (!saveAlgStats()) document.querySelector("#trainer-status").textContent = SAVE_ERROR;
  updateTrainerStats(id);
  trainerLastAttempt = { id, time: elapsed };
  document.querySelector("#trainer-remove").hidden = false;
}

function removeTrainerAttempt() {
  if (trainerState !== "done") return;
  const times = algStats[trainerLastAttempt.id]?.times ?? [];
  const at = times.lastIndexOf(trainerLastAttempt.time);
  if (at !== -1) times.splice(at, 1);
  const saved = saveAlgStats();
  updateTrainerStats(trainerLastAttempt.id);
  resetTrainerTimer();
  document.querySelector("#trainer-status").textContent = saved ? `Time removed. ${HOLD_PROMPT} to try again` : SAVE_ERROR;
}

function nextTrainerAlg() {
  if (trainerHistoryIndex < trainerHistory.length - 1) {
    trainerHistoryIndex++;
    loadTrainerAlg(trainerHistory[trainerHistoryIndex]);
  } else {
    const alg = pickRandomAlg(currentAlgSet);
    showTrainerEmpty(!alg);
    if (!alg) {
      trainerAlg = null;
      resetTrainerTimer();
      return;
    }
    trainerHistory = trainerHistory.slice(0, trainerHistoryIndex + 1);
    const entry = { alg, turn: randomTurnFor(alg) };
    trainerHistory.push(entry);
    if (trainerHistory.length > 100) trainerHistory.shift();
    trainerHistoryIndex = trainerHistory.length - 1;
    loadTrainerAlg(entry);
  }
}

function prevTrainerAlg() {
  if (trainerHistoryIndex > 0) {
    trainerHistoryIndex--;
    loadTrainerAlg(trainerHistory[trainerHistoryIndex]);
  }
}

// ── Trainer keyboard ──────────────────────────────────────────────────────────
document.addEventListener("keydown", e => {
  if (!trainerMode) return;
  if (e.repeat || e.defaultPrevented || overlayOpen()) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const busyTarget = e.target.closest("input, textarea, select, button, [role=option]");
  if (trainerState !== "running" && (e.key === "Tab" || busyTarget)) return;
  e.preventDefault(); // Space would scroll the page
  usedKeys.add(e.code);
  trainerPress(e.code);
});

function trainerPress(code) {
  if (!trainerAlg) return;
  if (trainerState === "done") {
    nextTrainerAlg();
    return;
  }
  if (trainerState === "running") {
    holdStop(code);
    stopTrainerTimer();
    return;
  }
  if (trainerState === "idle") {
    trainerActiveKey = code;
    trainerState = "holding";
    document.querySelector("#trainer-timer-zone").className = "trainer-timer-zone holding";
    document.querySelector("#trainer-status").textContent = "Hold…";
    trainerReadyTimeout = setTimeout(() => {
      if (trainerState === "holding") {
        trainerState = "ready";
        document.querySelector("#trainer-timer-zone").className = "trainer-timer-zone ready";
        document.querySelector("#trainer-status").textContent = "Release to start!";
      }
    }, 400);
  }
}

document.addEventListener("keyup", e => trainerRelease(e.code));

function trainerRelease(code) {
  if (!trainerMode || code !== trainerActiveKey) return;
  trainerActiveKey = null;
  if (trainerState === "holding") {
    clearTimeout(trainerReadyTimeout);
    resetTrainerTimer();
    return;
  }
  if (trainerState === "ready") startTrainerTimer();
}

// Touch the trainer's timer to hold and start; while it runs, a tap anywhere on the trainer stops it.
const trainerPanel = document.querySelector("#alg-trainer");
trainerPanel.addEventListener("touchstart", e => {
  if (overlayOpen()) return;
  if (trainerState !== "running" && (!e.target.closest("#trainer-timer-zone") || e.target.closest("button"))) return;
  e.preventDefault();
  if (trainerActiveKey === null) trainerPress(TOUCH);
}, { passive: false });
trainerPanel.addEventListener("touchend", e => {
  if (!e.targetTouches.length) trainerRelease(TOUCH);
});
trainerPanel.addEventListener("touchcancel", () => {
  if (trainerActiveKey !== TOUCH) return;
  trainerActiveKey = null;
  resetTrainerTimer();
});

// ── Changes made in other tabs ────────────────────────────────────────────────
// Every save writes a whole list, so a tab must catch up before it saves again.
function readChanged(key, isList) {
  const text = localStorage.getItem(key);
  if (text === null || text === lastSeen.get(key) || lockedKeys.has(key)) return null;
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== "object" || Array.isArray(value) !== isList) return null;
    lastSeen.set(key, text);
    return value;
  } catch {
    return null;
  }
}

function loadChangesFromOtherTabs() {
  const newStats = unsavedKeys.has(ALG_STATS_KEY) ? null : readChanged(ALG_STATS_KEY, false);
  const newKnown = unsavedKeys.has(ALG_KNOWN_KEY) ? null : readChanged(ALG_KNOWN_KEY, false);
  algStats = newStats ?? algStats;
  algKnown = newKnown ?? algKnown;
  if ((newStats || newKnown) && document.querySelector("#alg-grid").children.length) {
    buildAlgGrid(currentAlgSet);
    if (trainerAlg) updateTrainerStats(trainerAlg.id);
    updateTrainerKnown();
  }

  const newSolves = readChanged(STORAGE_KEY, true);
  const newSessions = unsavedKeys.has(SESSIONS_KEY) ? null : readChanged(SESSIONS_KEY, true);
  if (!newSolves && !newSessions?.length) return;
  // Open dialogs point at the old list.
  closeConfirm(false);
  closeSolveDetails();
  if (newSolves) solves = [...unsavedSolves.filter((solve) => solves.includes(solve)), ...newSolves];
  if (newSessions?.length) sessions = newSessions;
  if (restoreMissingSessions()) saveSessions();
  if (!sessions.some((session) => session.id === activeSessionId)) activeSessionId = sessions[0].id;
  renderSessions();
  renderHistory();
}
window.addEventListener("focus", loadChangesFromOtherTabs);
window.addEventListener("pageshow", loadChangesFromOtherTabs);

// ── Init ───────────────────────────────────────────────────────────────────────
function initAlgPanel() {
  buildAlgGrid(currentAlgSet);

  makeDropdown("alg-set-wrap", (val) => {
    currentAlgSet = val;
    buildAlgGrid(val);
    if (trainerMode) restartTrainer(); // its history holds cases from the previous set
  });

  document.querySelector("#alg-trainer-btn").addEventListener("click", () => {
    trainerMode = !trainerMode;
    document.querySelector("#alg-reference").hidden = trainerMode;
    document.querySelector("#alg-trainer").hidden = !trainerMode;
    document.querySelector("#alg-trainer-btn").textContent = trainerMode ? "Reference" : "Trainer";
    document.querySelector("#alg-trainer-btn").classList.toggle("active", trainerMode);
    if (trainerMode) {
      restartTrainer();
      document.querySelector("#trainer-timer-zone").focus({ preventScroll: true }); // so keys reach the timer
    } else {
      resetTrainerTimer();
      buildAlgGrid(currentAlgSet); // shows the new times
    }
  });

  Object.keys(TRAINER_SCOPES).forEach((name) => document.querySelector(`#trainer-${name}`).addEventListener("click", () => setTrainerScope(name)));
  document.querySelector("#trainer-known").addEventListener("click", toggleTrainerKnown);
  document.querySelector("#trainer-remove").addEventListener("click", removeTrainerAttempt);

  document.querySelector("#trainer-reveal-btn").addEventListener("click", () => {
    document.querySelector("#trainer-alg").hidden = false;
    document.querySelector("#trainer-reveal-btn").hidden = true;
  });

  document.querySelector("#trainer-prev").addEventListener("click", prevTrainerAlg);
  document.querySelector("#trainer-next").addEventListener("click", nextTrainerAlg);
}

