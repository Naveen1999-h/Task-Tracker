cat << 'EOF' > src/controllers/insightsController.js
const dbModule = require('../config/db')();

exports.getInsights = (req, res, next) => {
  try {
    const db = dbModule.getDb();
    const total = db.prepare('SELECT COUNT(*) AS c FROM tasks').get().c;
    res.json({ total, message: \`You have \${total} tasks.\` });
  } catch (err) { next(err); }
};
EOF