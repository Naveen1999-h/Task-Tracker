cat << 'EOF' > src/config/db.js
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const DB_FILE = process.env.DB_FILE || path.join(__dirname, '../../data.db');

function migrate() {
  const db = new Database(DB_FILE);
  db.prepare(\`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT DEFAULT 'Medium',
      status TEXT DEFAULT 'Open',
      dueDate INTEGER,
      createdAt INTEGER NOT NULL
    );
  \`).run();
  db.close();
  console.log('📘 Database migration complete.');
}

function connect() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return new Database(DB_FILE);
}

if (require.main === module) {
  migrate();
  process.exit(0);
}

module.exports = () => {
  migrate();
  return { getDb: connect };
};
EOF
