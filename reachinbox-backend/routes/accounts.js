const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { id: 'user1@example.com', name: 'User 1' },
    { id: 'user2@example.com', name: 'User 2' },
  ]);
});

module.exports = router;
