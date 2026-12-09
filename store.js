// store.js: a tiny "database" kept in one JSON file. Good for learning and small demos.
// Every change rewrites the whole file, so it is not built for many people writing at once.
// When you outgrow it, the guide shows where a real database (SQLite, PostgreSQL, MongoDB) fits in.

const fs = require('node:fs');
const path = require('node:path');

function createStore(file, seed = []) {
  let memory = Array.isArray(seed) ? [...seed] : [];
  let useMemory = false;

  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(seed, null, 2)); // first run: start from the seed data
    }
  } catch (err) {
    console.warn(`Store falling back to in-memory storage (${err.code || err.message})`);
    useMemory = true;
  }

  return {
    // Every record, read fresh from the file.
    all() {
      if (useMemory) return [...memory];
      try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch {
        return [...memory];
      }
    },
    // Replace the whole list. Writing to a temporary file first means a crash never leaves half a file.
    save(items) {
      memory = Array.isArray(items) ? [...items] : [];
      if (useMemory) return;
      try {
        const tmp = `${file}.tmp`;
        fs.writeFileSync(tmp, JSON.stringify(items, null, 2));
        fs.renameSync(tmp, file);
      } catch (err) {
        console.warn(`Store write failed, using in-memory fallback (${err.code || err.message})`);
        useMemory = true;
      }
    },
  };
}

module.exports = { createStore };
