cat << 'EOF' > src/routes/insights.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/insightsController');
router.get('/', ctrl.getInsights);
module.exports = router;
EOF