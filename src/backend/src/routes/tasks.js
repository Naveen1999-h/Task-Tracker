cat << 'EOF' > src/routes/tasks.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tasksController');
router.post('/', ctrl.createTask);
router.get('/', ctrl.listTasks);
module.exports = router;
EOF