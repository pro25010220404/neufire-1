export const LS_KEY = "lucky-checkin-cafe-v1";
export const DU_KEY = "lucky-dungeon-v2";
export const TASK_CTX_KEY = "lucky-task-ctx";

function readJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") || {};
  } catch {
    return {};
  }
}

export function loadDungeon() {
  return readJSON(DU_KEY);
}

export function loadShared() {
  return readJSON(LS_KEY);
}

export function saveDungeon({
  semester,
  savedTasks,
  rewarded,
  homeCheckin,
  extras,
}) {
  try {
    localStorage.setItem(
      DU_KEY,
      JSON.stringify({
        semester,
        tasks: savedTasks,
        rewarded,
        homeCheckin,
        extras,
      }),
    );
  } catch {
    // Storage can be unavailable in private mode.
  }
}

export function saveShared({ points, pet }) {
  try {
    let raw = {};
    try {
      raw = JSON.parse(localStorage.getItem(LS_KEY) || "{}") || {};
    } catch {
      raw = {};
    }
    if (points !== undefined) raw.points = points;
    if (pet !== undefined) raw.pet = pet;
    localStorage.setItem(LS_KEY, JSON.stringify(raw));
  } catch {
    // Storage can be unavailable in private mode.
  }
}

export function saveTaskContext(context) {
  try {
    sessionStorage.setItem(TASK_CTX_KEY, JSON.stringify(context));
  } catch {
    // Storage can be unavailable in private mode.
  }
}
