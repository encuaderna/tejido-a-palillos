// LocalStorage helper for offline-first data persistence

const STORAGE_KEYS = {
  PROJECTS: "tp_projects",
  PROGRESS: "tp_progress",
  NOTES: "tp_notes",
  PHOTOS: "tp_photos",
  PREFERENCES: "tp_preferences",
  COMPLETED_STITCHES: "tp_completed_stitches",
};

function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or private mode
  }
}

function generateId() {
  try {
    return crypto.randomUUID();
  } catch {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}

// Projects
export function getProjects() {
  return getItem(STORAGE_KEYS.PROJECTS, []);
}

export function saveProject(project) {
  const projects = getProjects();
  const idx = projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    projects[idx] = { ...projects[idx], ...project, updatedAt: Date.now() };
  } else {
    projects.push({ ...project, id: generateId(), createdAt: Date.now(), updatedAt: Date.now() });
  }
  setItem(STORAGE_KEYS.PROJECTS, projects);
  return projects;
}

export function deleteProject(id) {
  const projects = getProjects().filter((p) => p.id !== id);
  setItem(STORAGE_KEYS.PROJECTS, projects);
  // Clean up orphaned notes for the deleted project
  const notes = getNotes().filter((n) => n.projectId !== id);
  setItem(STORAGE_KEYS.NOTES, notes);
  // Clean up orphaned shopping list state
  try { localStorage.removeItem(`tp_shopping_${id}`); } catch {}
  return projects;
}

// Progress (completed checklist items per project)
export function getProgress() {
  return getItem(STORAGE_KEYS.PROGRESS, {});
}

export function saveProgress(projectId, checklist) {
  const progress = getProgress();
  progress[projectId] = checklist;
  setItem(STORAGE_KEYS.PROGRESS, progress);
  return progress;
}

// Notes
export function getNotes() {
  return getItem(STORAGE_KEYS.NOTES, []);
}

export function saveNote(note) {
  const notes = getNotes();
  const idx = notes.findIndex((n) => n.id === note.id);
  if (idx >= 0) {
    notes[idx] = { ...notes[idx], ...note, updatedAt: Date.now() };
  } else {
    notes.push({ ...note, id: generateId(), createdAt: Date.now(), updatedAt: Date.now() });
  }
  setItem(STORAGE_KEYS.NOTES, notes);
  return notes;
}

export function deleteNote(id) {
  const notes = getNotes().filter((n) => n.id !== id);
  setItem(STORAGE_KEYS.NOTES, notes);
  return notes;
}

// Photos
export function getPhotos() {
  return getItem(STORAGE_KEYS.PHOTOS, []);
}

export function savePhoto(photo) {
  const photos = getPhotos();
  photos.push({ ...photo, id: generateId(), createdAt: Date.now() });
  setItem(STORAGE_KEYS.PHOTOS, photos);
  return photos;
}

export function deletePhoto(id) {
  const photos = getPhotos().filter((p) => p.id !== id);
  setItem(STORAGE_KEYS.PHOTOS, photos);
  return photos;
}

// Completed stitches tracking
export function getCompletedStitches() {
  return getItem(STORAGE_KEYS.COMPLETED_STITCHES, []);
}

export function toggleStitchCompleted(stitchId) {
  const completed = getCompletedStitches();
  const idx = completed.indexOf(stitchId);
  if (idx >= 0) {
    completed.splice(idx, 1);
  } else {
    completed.push(stitchId);
  }
  setItem(STORAGE_KEYS.COMPLETED_STITCHES, completed);
  return completed;
}

// Preferences
export function getPreferences() {
  return getItem(STORAGE_KEYS.PREFERENCES, { level: "all" });
}

export function savePreferences(prefs) {
  setItem(STORAGE_KEYS.PREFERENCES, prefs);
}