cat << 'EOF' > src/controllers/tasksController.js
const dbModule = require('../config/db')();

exports.createTask = (req, res, next) => {
  try {
    const db = dbModule.getDb();
    const { title, description = '', priority = 'Medium', dueDate } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });

    const createdAt = Date.now();
    const due = dueDate ? new Date(dueDate).getTime() : null;
    const info = db.prepare(\`
      INSERT INTO tasks (title, description, priority, dueDate, createdAt)
      VALUES (?, ?, ?, ?, ?)
    \`).run(title, description, priority, due, createdAt);
    const task = db.prepare('SELECT * FROM tasks WHERE id=?').get(info.lastInsertRowid);
    res.status(201).json(task);
  } catch (err) { next(err); }
};

exports.listTasks = (req, res, next) => {
  try {
    const db = dbModule.getDb();
    const rows = db.prepare('SELECT * FROM tasks').all();
    res.json(rows);
  } catch (err) { next(err); }
};
EOF
